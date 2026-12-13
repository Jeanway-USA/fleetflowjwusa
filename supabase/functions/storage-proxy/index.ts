import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { uploadPathError } from './upload-path.ts';

// Allowed origins for CORS - restrict to known domains
const ALLOWED_ORIGINS = [
  'https://tms.jeanwayusa.com',
  'https://fleetflowjwusa.lovable.app',
  'https://id-preview--a815e5bc-e7f9-4eda-be65-87a78fb56f21.lovable.app',
  'http://localhost:5173',
  'http://localhost:8080',
];

function getCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const isAllowed = ALLOWED_ORIGINS.some(allowed =>
    origin === allowed ||
    origin.endsWith('.lovable.app') ||
    origin.endsWith('.lovableproject.com')
  );
  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  };
}


// ===== AES-GCM Encryption Helpers (shared with manage-credentials) =====

async function getEncryptionKey(): Promise<CryptoKey> {
  const keyString = Deno.env.get('CREDENTIAL_ENCRYPTION_KEY');
  if (!keyString || keyString.length < 16) {
    throw new Error('Server encryption configuration error');
  }
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.digest('SHA-256', encoder.encode(keyString));
  return crypto.subtle.importKey('raw', keyMaterial, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

async function decrypt(encryptedData: string): Promise<string> {
  if (!encryptedData.startsWith('enc:')) return encryptedData;
  const key = await getEncryptionKey();
  const base64Data = encryptedData.slice(4);
  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const iv = bytes.slice(0, 12);
  const ciphertext = bytes.slice(12);
  const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
  return new TextDecoder().decode(decrypted);
}

async function encrypt(plaintext: string): Promise<string> {
  const key = await getEncryptionKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoder = new TextEncoder();
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(plaintext));
  const combined = new Uint8Array(iv.length + new Uint8Array(ciphertext).length);
  combined.set(iv);
  combined.set(new Uint8Array(ciphertext), iv.length);
  let binary = '';
  for (const byte of combined) binary += String.fromCharCode(byte);
  return 'enc:' + btoa(binary);
}

// ===== Google Drive Helpers =====

interface DriveCredentials {
  client_id: string;
  client_secret: string;
  refresh_token: string;
  access_token?: string;
  token_expiry?: number;
}

async function getAccessToken(creds: DriveCredentials, supabase: any, orgId: string): Promise<string> {
  // If we have a valid access token, use it
  if (creds.access_token && creds.token_expiry && Date.now() < creds.token_expiry - 60000) {
    return creds.access_token;
  }

  // Use platform-level OAuth credentials (not stored per-org)
  const clientId = creds.client_id || Deno.env.get('GOOGLE_OAUTH_CLIENT_ID')!;
  const clientSecret = creds.client_secret || Deno.env.get('GOOGLE_OAUTH_CLIENT_SECRET')!;

  // Refresh the access token
  const resp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: creds.refresh_token,
      grant_type: 'refresh_token',
    }),
  });

  if (!resp.ok) {
    const err = await resp.text();
    console.error('Token refresh failed:', err);
    throw new Error('Failed to refresh Google Drive access token');
  }

  const data = await resp.json();
  const newAccessToken = data.access_token;
  const expiresIn = data.expires_in || 3600;

  // Update stored credentials with new access token
  creds.access_token = newAccessToken;
  creds.token_expiry = Date.now() + expiresIn * 1000;

  const encryptedCreds = await encrypt(JSON.stringify(creds));
  await supabase
    .from('org_storage_config')
    .update({ encrypted_credentials: encryptedCreds })
    .eq('org_id', orgId);

  return newAccessToken;
}

async function ensureFolderExists(accessToken: string, parentFolderId: string, folderName: string): Promise<string> {
  // Check if folder exists
  const searchResp = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(`'${parentFolderId}' in parents and name='${folderName}' and mimeType='application/vnd.google-apps.folder' and trashed=false`)}&fields=files(id,name)`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (searchResp.ok) {
    const searchData = await searchResp.json();
    if (searchData.files?.length > 0) {
      return searchData.files[0].id;
    }
  }

  // Create folder
  const createResp = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: folderName,
      mimeType: 'application/vnd.google-apps.folder',
      parents: [parentFolderId],
    }),
  });

  if (!createResp.ok) {
    const errText = await createResp.text();
    console.error(`Failed to create folder '${folderName}':`, errText);
    throw new Error(`Failed to create folder: ${folderName}`);
  }

  const folderData = await createResp.json();
  return folderData.id;
}

async function uploadToDrive(accessToken: string, folderId: string, fileName: string, fileData: Uint8Array, contentType: string): Promise<string> {
  const metadata = {
    name: fileName,
    parents: [folderId],
  };

  // Use multipart upload
  const boundary = 'storage_proxy_boundary';
  const metadataStr = JSON.stringify(metadata);

  const encoder = new TextEncoder();
  const parts = [
    encoder.encode(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadataStr}\r\n`),
    encoder.encode(`--${boundary}\r\nContent-Type: ${contentType}\r\n\r\n`),
    fileData,
    encoder.encode(`\r\n--${boundary}--`),
  ];

  const totalLength = parts.reduce((acc, p) => acc + p.length, 0);
  const body = new Uint8Array(totalLength);
  let offset = 0;
  for (const part of parts) {
    body.set(part, offset);
    offset += part.length;
  }

  const resp = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body,
  });

  if (!resp.ok) {
    const errText = await resp.text();
    console.error('Drive upload error:', errText);
    throw new Error('Failed to upload file to Google Drive');
  }

  const result = await resp.json();
  return result.id;
}

async function downloadFromDrive(accessToken: string, fileId: string): Promise<{ data: Uint8Array; contentType: string; fileName: string }> {
  // Get file metadata first
  const metaResp = await fetch(
    `https://www.googleapis.com/drive/v3/files/${fileId}?fields=name,mimeType`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (!metaResp.ok) throw new Error('File not found in Google Drive');
  const meta = await metaResp.json();

  // Download file content
  const downloadResp = await fetch(
    `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (!downloadResp.ok) throw new Error('Failed to download file from Google Drive');

  const data = new Uint8Array(await downloadResp.arrayBuffer());
  return { data, contentType: meta.mimeType || 'application/octet-stream', fileName: meta.name };
}

async function deleteFromDrive(accessToken: string, fileId: string): Promise<void> {
  const resp = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!resp.ok && resp.status !== 404) {
    throw new Error('Failed to delete file from Google Drive');
  }
}

// ===== Main Handler =====

Deno.serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;

    // Authenticate user
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Authorization required' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error: authError } = await supabaseAuth.auth.getUser(token);
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const callerId = user.id;

    // Get user's org
    const { data: profile } = await supabase
      .from('profiles')
      .select('org_id')
      .eq('user_id', user.id)
      .single();

    if (!profile?.org_id) {
      return new Response(JSON.stringify({ error: 'No organization found' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const orgId = profile.org_id;

    // A disabled company can no longer read or change its files through this function.
    const { data: orgStatus } = await supabase
      .from('organizations')
      .select('is_active')
      .eq('id', orgId)
      .maybeSingle();
    if (!orgStatus || orgStatus.is_active === false) {
      return new Response(JSON.stringify({ error: 'This company account is deactivated' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Role-based authorization: mirror the storage.objects RLS policies on the
    // documents bucket. Both mutating actions (upload/delete/migrate) AND read
    // actions (download/signed-url) on org-scoped buckets must enforce role,
    // because the proxy uses the service role key and bypasses storage RLS.
    const url = new URL(req.url);
    const action = url.searchParams.get('action');
    const isMutatingAction =
      (req.method === 'POST' && (action === 'upload' || action === 'delete' || action === 'migrate')) ||
      req.method === 'DELETE';
    const isReadAction =
      req.method === 'GET' && (action === 'download' || action === 'signed-url');

    // Resolve the bucket of the current request to decide whether role gating
    // is required. Org-scoped buckets (e.g. `documents`) are role-gated;
    // user-scoped buckets are gated by the per-user path check in
    // assertOwnsPath() and don't need an additional role restriction.
    let requestedBucket: string | null = null;
    if (isReadAction) {
      requestedBucket = url.searchParams.get('bucket') || 'documents';
    }
    const orgScopedBuckets = new Set(['documents']);
    const readNeedsRoleCheck = isReadAction && orgScopedBuckets.has(requestedBucket || '');

    let callerRole: string | null = null;
    if (isMutatingAction || readNeedsRoleCheck) {
      const { data: roleRows } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('org_id', orgId);

      const roles = (roleRows || []).map((r: any) => r.role);
      callerRole = roles[0] || null;
      const allowed = ['owner', 'dispatcher', 'safety', 'payroll_admin'];
      const hasAllowedRole = roles.some((r: string) => allowed.includes(r));

      if (!hasAllowedRole) {
        return new Response(JSON.stringify({ error: 'Forbidden: insufficient role' }), {
          status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Migrate is owner-only (org-wide data movement)
      if (action === 'migrate' && !roles.includes('owner')) {
        return new Response(JSON.stringify({ error: 'Forbidden: owner role required' }), {
          status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    // IDOR guard for built-in storage paths.
    // - documents bucket: must start with `${orgId}/`
    // - dvir-photos / dvir-signatures / branding-assets / beta_feedback: must start with `${user.id}/`
    function assertOwnsPath(bucket: string, fileRef: string): string | null {
      if (!fileRef || fileRef.startsWith('gdrive:') || fileRef.startsWith('http')) return null;
      if (fileRef.split('/').some((p) => p === '..' || p === '.' || p === '')) return 'Invalid path';
      const orgScoped = ['documents'];
      const userScoped = ['dvir-photos', 'dvir-signatures', 'branding-assets', 'beta_feedback'];
      if (orgScoped.includes(bucket)) {
        if (!fileRef.startsWith(`${orgId}/`)) return 'Forbidden: path does not belong to your organization';
      } else if (userScoped.includes(bucket)) {
        if (!fileRef.startsWith(`${callerId}/`)) return 'Forbidden: path does not belong to you';
      } else {
        return 'Forbidden: bucket not allowed';
      }
      return null;
    }

    // For Google Drive file refs (`gdrive:<id>`), defense-in-depth check that
    // the file id is referenced by a DB record owned by the caller's org.
    async function assertOwnsDriveFile(fileRef: string): Promise<string | null> {
      if (!fileRef.startsWith('gdrive:')) return null;
      const driveId = fileRef.slice(7);
      if (!driveId || !/^[A-Za-z0-9_-]{1,200}$/.test(driveId)) return 'Invalid file reference';

      const checks = await Promise.all([
        supabase.from('documents').select('id', { head: true, count: 'exact' })
          .eq('org_id', orgId).eq('file_path', fileRef),
        supabase.from('driver_inspections').select('id', { head: true, count: 'exact' })
          .eq('org_id', orgId).eq('signature_url', fileRef),
        supabase.from('company_settings').select('id', { head: true, count: 'exact' })
          .eq('org_id', orgId).eq('setting_value', fileRef),
        supabase.from('organizations').select('id', { head: true, count: 'exact' })
          .eq('id', orgId).eq('logo_url', fileRef),
        supabase.from('organizations').select('id', { head: true, count: 'exact' })
          .eq('id', orgId).eq('banner_url', fileRef),
      ]);

      const found = checks.some((c: any) => (c?.count ?? 0) > 0);
      if (!found) return 'Forbidden: file does not belong to your organization';
      return null;
    }


    // Check org storage config
    const { data: storageConfig } = await supabase
      .from('org_storage_config')
      .select('*')
      .eq('org_id', orgId)
      .eq('is_active', true)
      .maybeSingle();

    // (url and action already parsed above for role gating)


    // ===== UPLOAD =====
    if (req.method === 'POST' && action === 'upload') {
      const formData = await req.formData();
      const file = formData.get('file') as File;
      const bucket = formData.get('bucket') as string || 'documents';
      const filePath = formData.get('path') as string;

      if (!file || !filePath) {
        return new Response(JSON.stringify({ error: 'Missing file or path' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Drive document paths are relative to the authenticated org's root.
      // Built-in uploads and all read/delete operations keep prefix ownership checks.
      const denied = uploadPathError(bucket, filePath, orgId, callerId,
        storageConfig?.provider === 'google_drive' && !!storageConfig.encrypted_credentials);
      if (denied) {
        return new Response(JSON.stringify({ error: denied }), {
          status: denied === 'Invalid path' ? 400 : 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // File size / type limits per bucket
      const IMG = ['image/jpeg', 'image/png', 'image/webp'];
      const UPLOAD_LIMITS: Record<string, { max: number; types: string[] }> = {
        'documents': { max: 20 * 1024 * 1024, types: ['application/pdf', ...IMG, 'image/gif', 'image/heic', 'image/heif',
          'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'text/csv', 'text/plain'] },
        'dvir-photos': { max: 10 * 1024 * 1024, types: [...IMG, 'image/heic', 'image/heif'] },
        'dvir-signatures': { max: 2 * 1024 * 1024, types: ['image/jpeg', 'image/png'] },
        'branding-assets': { max: 2 * 1024 * 1024, types: [...IMG, 'image/gif'] },
        'beta_feedback': { max: 10 * 1024 * 1024, types: [...IMG, 'image/gif', 'application/pdf'] },
      };
      const limit = UPLOAD_LIMITS[bucket];
      const EXT_TYPES: Record<string, string> = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
        webp: 'image/webp', gif: 'image/gif', heic: 'image/heic', heif: 'image/heif', csv: 'text/csv', txt: 'text/plain',
        doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
      const ext = (filePath.split('.').pop() || '').toLowerCase();
      const fileType = ((file.type && file.type !== 'application/octet-stream') ? file.type : (EXT_TYPES[ext] || '')).toLowerCase();
      if (!limit || file.size > limit.max || !limit.types.includes(fileType)) {
        return new Response(JSON.stringify({ error: 'File type or size not allowed' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const fileData = new Uint8Array(await file.arrayBuffer());

      // Google Drive path
      if (storageConfig?.provider === 'google_drive' && storageConfig.encrypted_credentials) {
        try {
          const creds: DriveCredentials = JSON.parse(await decrypt(storageConfig.encrypted_credentials));
          const accessToken = await getAccessToken(creds, supabase, orgId);

          // Create bucket subfolder if needed
          const rootFolderId = storageConfig.root_folder_id || 'root';
          const bucketFolderId = await ensureFolderExists(accessToken, rootFolderId, bucket);

          // Create path subfolders
          const pathParts = filePath.split('/');
          const fileName = pathParts.pop();
          if (!fileName) throw new Error('Invalid path');
          let currentFolderId = bucketFolderId;
          for (const part of pathParts) {
            currentFolderId = await ensureFolderExists(accessToken, currentFolderId, part);
          }

          const driveFileId = await uploadToDrive(accessToken, currentFolderId, fileName, fileData, fileType);

          return new Response(JSON.stringify({
            path: `gdrive:${driveFileId}`,
            provider: 'google_drive',
          }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
        } catch (driveError) {
          console.error('Google Drive upload failed:', driveError);
          const message = driveError instanceof Error ? driveError.message : 'Google Drive upload failed';
          return new Response(JSON.stringify({ 
            error: `Google Drive upload failed: ${message}. Please ensure the Google Drive API is enabled in your Google Cloud project, then disconnect and reconnect Google Drive in Settings.` 
          }), {
            status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
      }

      // No Google Drive configured — use built-in storage
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, fileData, { contentType: fileType });

      if (uploadError) throw uploadError;

      return new Response(JSON.stringify({
        path: filePath,
        provider: 'built_in',
      }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    // ===== DOWNLOAD =====
    if (req.method === 'GET' && action === 'download') {
      const fileRef = url.searchParams.get('fileRef');
      const bucket = url.searchParams.get('bucket') || 'documents';

      if (!fileRef) {
        return new Response(JSON.stringify({ error: 'Missing fileRef' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Google Drive file
      if (fileRef.startsWith('gdrive:')) {
        if (!storageConfig?.encrypted_credentials) {
          return new Response(JSON.stringify({ error: 'Google Drive not configured' }), {
            status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const driveOwnDenied = await assertOwnsDriveFile(fileRef);
        if (driveOwnDenied) {
          return new Response(JSON.stringify({ error: driveOwnDenied }), {
            status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const driveFileId = fileRef.slice(7);
        const creds: DriveCredentials = JSON.parse(await decrypt(storageConfig.encrypted_credentials));
        const accessToken = await getAccessToken(creds, supabase, orgId);
        const { data, contentType, fileName } = await downloadFromDrive(accessToken, driveFileId);

        return new Response(new Blob([new Uint8Array(data)], { type: contentType }), {
          headers: {
            ...corsHeaders,
            'Content-Type': contentType,
            'Content-Disposition': `inline; filename="${fileName}"`,
          },
        });
      }

      // Built-in storage: generate signed URL — IDOR guard
      const denied = assertOwnsPath(bucket, fileRef);
      if (denied) {
        return new Response(JSON.stringify({ error: denied }), {
          status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: signedData, error: signedError } = await supabase.storage
        .from(bucket)
        .createSignedUrl(fileRef, 300);

      if (signedError || !signedData?.signedUrl) {
        return new Response(JSON.stringify({ error: 'File not found' }), {
          status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ url: signedData.signedUrl }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ===== GET SIGNED URL =====
    if (req.method === 'GET' && action === 'signed-url') {
      const fileRef = url.searchParams.get('fileRef');
      const bucket = url.searchParams.get('bucket') || 'documents';

      if (!fileRef) {
        return new Response(JSON.stringify({ error: 'Missing fileRef' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Google Drive: proxy URL through this function
      if (fileRef.startsWith('gdrive:')) {
        const proxyUrl = `${supabaseUrl}/functions/v1/storage-proxy?action=download&fileRef=${encodeURIComponent(fileRef)}`;
        return new Response(JSON.stringify({ url: proxyUrl, needsAuth: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Built-in: return signed URL
      // Handle old public URL format
      let storagePath = fileRef;
      if (fileRef.startsWith('http')) {
        const publicPattern = `/storage/v1/object/public/${bucket}/`;
        const idx = fileRef.indexOf(publicPattern);
        if (idx !== -1) {
          storagePath = fileRef.slice(idx + publicPattern.length);
        }
      }

      // IDOR guard
      const denied = assertOwnsPath(bucket, storagePath);
      if (denied) {
        return new Response(JSON.stringify({ error: denied }), {
          status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: signedData, error: signedError } = await supabase.storage
        .from(bucket)
        .createSignedUrl(storagePath, 300);

      if (signedError || !signedData?.signedUrl) {
        return new Response(JSON.stringify({ error: 'File not found', url: null }), {
          status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ url: signedData.signedUrl }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ===== DELETE =====
    if (req.method === 'DELETE' || (req.method === 'POST' && action === 'delete')) {
      const body = await req.json();
      const { fileRef, bucket = 'documents' } = body;

      if (!fileRef) {
        return new Response(JSON.stringify({ error: 'Missing fileRef' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Google Drive
      if (fileRef.startsWith('gdrive:')) {
        if (!storageConfig?.encrypted_credentials) {
          return new Response(JSON.stringify({ error: 'Google Drive not configured' }), {
            status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const driveOwnDenied = await assertOwnsDriveFile(fileRef);
        if (driveOwnDenied) {
          return new Response(JSON.stringify({ error: driveOwnDenied }), {
            status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const driveFileId = fileRef.slice(7);
        const creds: DriveCredentials = JSON.parse(await decrypt(storageConfig.encrypted_credentials));
        const accessToken = await getAccessToken(creds, supabase, orgId);
        await deleteFromDrive(accessToken, driveFileId);

        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Built-in storage — IDOR guard
      const denied = assertOwnsPath(bucket, fileRef);
      if (denied) {
        return new Response(JSON.stringify({ error: denied }), {
          status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      await supabase.storage.from(bucket).remove([fileRef]);

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ===== MIGRATE =====
    if (req.method === 'POST' && action === 'migrate') {
      if (!storageConfig?.provider || storageConfig.provider !== 'google_drive' || !storageConfig.encrypted_credentials) {
        return new Response(JSON.stringify({ error: 'Google Drive not connected' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const creds: DriveCredentials = JSON.parse(await decrypt(storageConfig.encrypted_credentials));
      const accessToken = await getAccessToken(creds, supabase, orgId);
      const rootFolderId = storageConfig.root_folder_id || 'root';

      let migrated = 0;
      let failed = 0;
      const errors: string[] = [];

      // Helper to migrate a single file
      async function migrateFile(
        bucket: string,
        storedPath: string,
        table: string,
        recordId: string,
        column: string,
      ) {
        try {
          // Skip already migrated
          if (storedPath.startsWith('gdrive:')) return;

          // Normalize path: strip any full URL prefix
          let cleanPath = storedPath;
          const publicPattern = `/storage/v1/object/public/${bucket}/`;
          const idx = cleanPath.indexOf(publicPattern);
          if (idx !== -1) {
            cleanPath = cleanPath.slice(idx + publicPattern.length);
          }

          // Only files inside this organization's own folder may be migrated
          if (!cleanPath.startsWith(`${orgId}/`) || cleanPath.includes('..')) {
            throw new Error('File is outside this organization');
          }

          // Download from built-in storage
          const { data: fileData, error: dlError } = await supabase.storage
            .from(bucket)
            .download(cleanPath);

          if (dlError || !fileData) {
            throw new Error(`Download failed: ${dlError?.message || 'no data'}`);
          }

          const fileBytes = new Uint8Array(await fileData.arrayBuffer());
          const fileName = cleanPath.split('/').pop() || 'file';
          const contentType = fileData.type || 'application/octet-stream';

          // Create bucket subfolder in Drive
          const bucketFolderId = await ensureFolderExists(accessToken, rootFolderId, bucket);

          // Create path subfolders (minus filename)
          const pathParts = cleanPath.split('/');
          pathParts.pop(); // remove filename
          let currentFolderId = bucketFolderId;
          for (const part of pathParts) {
            if (part) currentFolderId = await ensureFolderExists(accessToken, currentFolderId, part);
          }

          // Upload to Drive
          const driveFileId = await uploadToDrive(accessToken, currentFolderId, fileName, fileBytes, contentType);
          const newRef = `gdrive:${driveFileId}`;

          // Update DB record
          const { error: updateError } = await supabase
            .from(table)
            .update({ [column]: newRef })
            .eq('id', recordId);

          if (updateError) {
            // Rollback: delete from Drive
            try { await deleteFromDrive(accessToken, driveFileId); } catch {}
            throw new Error(`DB update failed: ${updateError.message}`);
          }

          // Delete from built-in storage
          await supabase.storage.from(bucket).remove([cleanPath]);
          migrated++;
        } catch (err) {
          failed++;
          const msg = err instanceof Error ? err.message : String(err);
          // Do not leak file paths or internal error details to the client
          errors.push('A file failed to migrate');
          console.error(`Migration failed for ${bucket}/${storedPath}:`, msg);
        }
      }

      // 1. documents table -> bucket "documents", column "file_path"
      const { data: docs } = await supabase
        .from('documents')
        .select('id, file_path')
        .eq('org_id', orgId)
        .not('file_path', 'like', 'gdrive:%');

      if (docs) {
        for (const doc of docs) {
          await migrateFile('documents', doc.file_path, 'documents', doc.id, 'file_path');
        }
      }

      // 2. driver_inspections -> bucket "dvir-photos", column "signature_url" (photos)
      const { data: inspections } = await supabase
        .from('driver_inspections')
        .select('id, signature_url')
        .eq('org_id', orgId)
        .not('signature_url', 'is', null)
        .not('signature_url', 'like', 'gdrive:%');

      if (inspections) {
        for (const insp of inspections) {
          if (insp.signature_url) {
            // Determine bucket from path pattern
            const isSignature = insp.signature_url.includes('dvir-signatures') || insp.signature_url.includes('signature');
            const bucket = isSignature ? 'dvir-signatures' : 'dvir-photos';
            await migrateFile(bucket, insp.signature_url, 'driver_inspections', insp.id, 'signature_url');
          }
        }
      }

      // 3. company_settings -> bucket "branding-assets", column "setting_value" for branding keys
      const { data: brandingSettings } = await supabase
        .from('company_settings')
        .select('id, setting_key, setting_value')
        .eq('org_id', orgId)
        .in('setting_key', ['logo_url', 'banner_url'])
        .not('setting_value', 'like', 'gdrive:%');

      if (brandingSettings) {
        for (const setting of brandingSettings) {
          if (setting.setting_value && !setting.setting_value.startsWith('gdrive:')) {
            await migrateFile('branding-assets', setting.setting_value, 'company_settings', setting.id, 'setting_value');
          }
        }
      }

      // 4. organizations -> bucket "branding-assets", columns "logo_url" and "banner_url"
      const { data: orgData } = await supabase
        .from('organizations')
        .select('id, logo_url, banner_url')
        .eq('id', orgId)
        .single();

      if (orgData) {
        if (orgData.logo_url && !orgData.logo_url.startsWith('gdrive:')) {
          await migrateFile('branding-assets', orgData.logo_url, 'organizations', orgData.id, 'logo_url');
        }
        if (orgData.banner_url && !orgData.banner_url.startsWith('gdrive:')) {
          await migrateFile('branding-assets', orgData.banner_url, 'organizations', orgData.id, 'banner_url');
        }
      }

      return new Response(JSON.stringify({ migrated, failed, errors }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ===== STATUS =====
    if (req.method === 'GET' && action === 'status') {
      return new Response(JSON.stringify({
        provider: storageConfig?.provider || 'built_in',
        is_active: storageConfig?.is_active || false,
        connected_at: storageConfig?.connected_at || null,
      }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Storage proxy error:', error);
    return new Response(JSON.stringify({ error: 'An internal error occurred' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
