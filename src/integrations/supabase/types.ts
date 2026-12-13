export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      accessorial_types: {
        Row: {
          created_at: string
          default_is_driver_pay: boolean
          id: string
          is_active: boolean
          name: string
          org_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_is_driver_pay?: boolean
          id?: string
          is_active?: boolean
          name: string
          org_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_is_driver_pay?: boolean
          id?: string
          is_active?: boolean
          name?: string
          org_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "accessorial_types_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accessorial_types_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "accessorial_types_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_loads: {
        Row: {
          archived_by: string | null
          bco_split_pct: number
          broker_name: string | null
          broker_rate: number | null
          carrier_name: string | null
          carrier_rate: number | null
          created_at: string
          deleted_at: string | null
          delivery_at: string | null
          delivery_date: string | null
          delivery_tz: string | null
          destination: string
          exception_status: string
          fuel_surcharge: number | null
          gross_linehaul: number | null
          id: string
          load_reference: string | null
          margin: number | null
          notes: string | null
          org_id: string
          origin: string
          pay2day: boolean
          pickup_at: string | null
          pickup_date: string | null
          pickup_tz: string | null
          status: string
          tarp_fee: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          bco_split_pct?: number
          broker_name?: string | null
          broker_rate?: number | null
          carrier_name?: string | null
          carrier_rate?: number | null
          created_at?: string
          deleted_at?: string | null
          delivery_at?: string | null
          delivery_date?: string | null
          delivery_tz?: string | null
          destination: string
          exception_status?: string
          fuel_surcharge?: number | null
          gross_linehaul?: number | null
          id?: string
          load_reference?: string | null
          margin?: never
          notes?: string | null
          org_id: string
          origin: string
          pay2day?: boolean
          pickup_at?: string | null
          pickup_date?: string | null
          pickup_tz?: string | null
          status?: string
          tarp_fee?: number | null
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          bco_split_pct?: number
          broker_name?: string | null
          broker_rate?: number | null
          carrier_name?: string | null
          carrier_rate?: number | null
          created_at?: string
          deleted_at?: string | null
          delivery_at?: string | null
          delivery_date?: string | null
          delivery_tz?: string | null
          destination?: string
          exception_status?: string
          fuel_surcharge?: number | null
          gross_linehaul?: number | null
          id?: string
          load_reference?: string | null
          margin?: never
          notes?: string | null
          org_id?: string
          origin?: string
          pay2day?: boolean
          pickup_at?: string | null
          pickup_date?: string | null
          pickup_tz?: string | null
          status?: string
          tarp_fee?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "agency_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_commissions: {
        Row: {
          agent_name: string
          archived_by: string | null
          commission_amount: number
          commission_rate: number
          created_at: string
          deleted_at: string | null
          id: string
          load_id: string | null
          notes: string | null
          org_id: string | null
          payout_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_name: string
          archived_by?: string | null
          commission_amount?: number
          commission_rate?: number
          created_at?: string
          deleted_at?: string | null
          id?: string
          load_id?: string | null
          notes?: string | null
          org_id?: string | null
          payout_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          agent_name?: string
          archived_by?: string | null
          commission_amount?: number
          commission_rate?: number
          created_at?: string
          deleted_at?: string | null
          id?: string
          load_id?: string | null
          notes?: string | null
          org_id?: string | null
          payout_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_commissions_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "agency_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_commissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_commissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "agent_commissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          id: string
          ip_address: string | null
          new_values: Json | null
          org_id: string | null
          previous_values: Json | null
          record_id: string | null
          resource_type: string | null
          table_name: string
          user_id: string | null
          user_name: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          org_id?: string | null
          previous_values?: Json | null
          record_id?: string | null
          resource_type?: never
          table_name: string
          user_id?: string | null
          user_name?: string | null
          user_role?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          org_id?: string | null
          previous_values?: Json | null
          record_id?: string | null
          resource_type?: never
          table_name?: string
          user_id?: string | null
          user_name?: string | null
          user_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      changelog: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string
          id: string
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description: string
          id?: string
          title: string
          type: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string
          id?: string
          title?: string
          type?: string
        }
        Relationships: []
      }
      company_resources: {
        Row: {
          address: string | null
          agent_code: string | null
          agent_status: string | null
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          email: string | null
          id: string
          name: string
          notes: string | null
          org_id: string | null
          phone: string | null
          resource_type: string
          service_area: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agent_code?: string | null
          agent_status?: string | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          resource_type: string
          service_area?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          agent_code?: string | null
          agent_status?: string | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          resource_type?: string
          service_area?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_resources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_resources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "company_resources_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          org_id: string | null
          setting_key: string
          setting_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          org_id?: string | null
          setting_key: string
          setting_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          org_id?: string | null
          setting_key?: string
          setting_value?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "company_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_activities: {
        Row: {
          activity_date: string
          activity_type: string
          contact_id: string
          created_at: string
          description: string | null
          id: string
          org_id: string | null
          subject: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_date?: string
          activity_type?: string
          contact_id: string
          created_at?: string
          description?: string | null
          id?: string
          org_id?: string | null
          subject: string
          user_id: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          contact_id?: string
          created_at?: string
          description?: string | null
          id?: string
          org_id?: string | null
          subject?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "crm_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_contact_loads: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          load_id: string
          org_id: string | null
          relationship_type: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          load_id: string
          org_id?: string | null
          relationship_type: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          load_id?: string
          org_id?: string | null
          relationship_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_contact_loads_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_contact_loads_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_contact_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_contact_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "crm_contact_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_contacts: {
        Row: {
          address: string | null
          agent_code: string | null
          agent_status: string | null
          archived_by: string | null
          city: string | null
          company_name: string
          contact_name: string | null
          contact_type: string
          created_at: string
          deleted_at: string | null
          email: string | null
          id: string
          is_active: boolean
          notes: string | null
          org_id: string | null
          phone: string | null
          state: string | null
          tags: string[] | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agent_code?: string | null
          agent_status?: string | null
          archived_by?: string | null
          city?: string | null
          company_name: string
          contact_name?: string | null
          contact_type: string
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          state?: string | null
          tags?: string[] | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          agent_code?: string | null
          agent_status?: string | null
          archived_by?: string | null
          city?: string | null
          company_name?: string
          contact_name?: string | null
          contact_type?: string
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          notes?: string | null
          org_id?: string | null
          phone?: string | null
          state?: string | null
          tags?: string[] | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "crm_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      detention_requests: {
        Row: {
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          driver_id: string
          id: string
          load_id: string
          notes: string | null
          org_id: string | null
          responded_at: string | null
          responded_by: string | null
          response_notes: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          driver_id: string
          id?: string
          load_id: string
          notes?: string | null
          org_id?: string | null
          responded_at?: string | null
          responded_by?: string | null
          response_notes?: string | null
          status?: string
        }
        Update: {
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          driver_id?: string
          id?: string
          load_id?: string
          notes?: string | null
          org_id?: string | null
          responded_at?: string | null
          responded_by?: string | null
          response_notes?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "detention_requests_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "detention_requests_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "detention_requests_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "detention_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "detention_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "detention_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      detention_rules: {
        Row: {
          created_at: string
          free_time_minutes: number
          hourly_rate: number
          id: string
          max_charge_per_day: number
          org_id: string
          trailer_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          free_time_minutes?: number
          hourly_rate?: number
          id?: string
          max_charge_per_day?: number
          org_id: string
          trailer_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          free_time_minutes?: number
          hourly_rate?: number
          id?: string
          max_charge_per_day?: number
          org_id?: string
          trailer_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "detention_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "detention_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "detention_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      document_instances: {
        Row: {
          assigned_to_user: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          current_step: number
          driver_id: string | null
          id: string
          metadata: NonNullable<Json>
          org_id: string
          pdf_storage_path: string | null
          signatory_roles: string[]
          status: Database["public"]["Enums"]["document_status"]
          template_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to_user?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          current_step?: number
          driver_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          org_id: string
          pdf_storage_path?: string | null
          signatory_roles?: string[]
          status?: Database["public"]["Enums"]["document_status"]
          template_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to_user?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          current_step?: number
          driver_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          org_id?: string
          pdf_storage_path?: string | null
          signatory_roles?: string[]
          status?: Database["public"]["Enums"]["document_status"]
          template_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_instances_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_instances_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_instances_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "document_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      document_signatures: {
        Row: {
          created_at: string
          id: string
          instance_id: string
          ip_address: string | null
          org_id: string
          role_label: string
          signature_data_url: string
          signed_at: string
          signer_id: string
          step_index: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          instance_id: string
          ip_address?: string | null
          org_id: string
          role_label: string
          signature_data_url: string
          signed_at?: string
          signer_id: string
          step_index: number
        }
        Update: {
          created_at?: string
          id?: string
          instance_id?: string
          ip_address?: string | null
          org_id?: string
          role_label?: string
          signature_data_url?: string
          signed_at?: string
          signer_id?: string
          step_index?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_signatures_instance_id_fkey"
            columns: ["instance_id"]
            isOneToOne: false
            referencedRelation: "document_instances"
            referencedColumns: ["id"]
          },
        ]
      }
      document_templates: {
        Row: {
          applies_to: string
          archived_at: string | null
          archived_by: string | null
          content: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          document_type: string
          id: string
          is_active: boolean
          name: string | null
          org_id: string
          required_fields: NonNullable<Json>
          signatory_roles: string[]
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          applies_to?: string
          archived_at?: string | null
          archived_by?: string | null
          content: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_type: string
          id?: string
          is_active?: boolean
          name?: string | null
          org_id: string
          required_fields?: NonNullable<Json>
          signatory_roles?: string[]
          updated_at?: string
          version?: number
        }
        Update: {
          applies_to?: string
          archived_at?: string | null
          archived_by?: string | null
          content?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          document_type?: string
          id?: string
          is_active?: boolean
          name?: string | null
          org_id?: string
          required_fields?: NonNullable<Json>
          signatory_roles?: string[]
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      documents: {
        Row: {
          created_at: string
          document_type: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          notes: string | null
          org_id: string | null
          related_id: string | null
          related_type: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          related_id?: string | null
          related_type?: string | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_type?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          notes?: string | null
          org_id?: string | null
          related_id?: string | null
          related_type?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_banking_info: {
        Row: {
          account_number_encrypted: string | null
          account_number_last4: string | null
          account_type: string | null
          bank_name: string | null
          created_at: string
          driver_id: string
          id: string
          org_id: string
          routing_number_encrypted: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number_encrypted?: string | null
          account_number_last4?: string | null
          account_type?: string | null
          bank_name?: string | null
          created_at?: string
          driver_id: string
          id?: string
          org_id: string
          routing_number_encrypted?: string | null
          updated_at?: string
        }
        Update: {
          account_number_encrypted?: string | null
          account_number_last4?: string | null
          account_type?: string | null
          bank_name?: string | null
          created_at?: string
          driver_id?: string
          id?: string
          org_id?: string
          routing_number_encrypted?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      driver_i9_info: {
        Row: {
          address: string
          alien_number: string | null
          attested_at: string
          citizenship: string
          created_at: string
          dob: string
          driver_id: string
          email: string
          full_name: string
          id: string
          org_id: string
          other_last_names: string | null
          phone: string
          ssn_encrypted: string | null
          ssn_last4: string | null
          updated_at: string
          work_auth_doc_number: string | null
          work_auth_expiry: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          alien_number?: string | null
          attested_at?: string
          citizenship: string
          created_at?: string
          dob: string
          driver_id: string
          email: string
          full_name: string
          id?: string
          org_id: string
          other_last_names?: string | null
          phone: string
          ssn_encrypted?: string | null
          ssn_last4?: string | null
          updated_at?: string
          work_auth_doc_number?: string | null
          work_auth_expiry?: string | null
        }
        Update: {
          address?: string
          alien_number?: string | null
          attested_at?: string
          citizenship?: string
          created_at?: string
          dob?: string
          driver_id?: string
          email?: string
          full_name?: string
          id?: string
          org_id?: string
          other_last_names?: string | null
          phone?: string
          ssn_encrypted?: string | null
          ssn_last4?: string | null
          updated_at?: string
          work_auth_doc_number?: string | null
          work_auth_expiry?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_i9_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_i9_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_ioo_agreement: {
        Row: {
          ack_ic_status: boolean
          agree_terms: boolean
          business_name: string | null
          created_at: string
          dot_number: string
          driver_id: string
          effective_date: string
          id: string
          legal_name: string
          mc_number: string
          org_id: string
          signed_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ack_ic_status?: boolean
          agree_terms?: boolean
          business_name?: string | null
          created_at?: string
          dot_number: string
          driver_id: string
          effective_date: string
          id?: string
          legal_name: string
          mc_number: string
          org_id: string
          signed_at?: string
          updated_at?: string
        }
        Update: {
          ack_ic_status?: boolean
          agree_terms?: boolean
          business_name?: string | null
          created_at?: string
          dot_number?: string
          driver_id?: string
          effective_date?: string
          id?: string
          legal_name?: string
          mc_number?: string
          org_id?: string
          signed_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_ioo_agreement_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_ioo_agreement_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_locations: {
        Row: {
          accuracy: number | null
          created_at: string
          driver_id: string
          heading: number | null
          id: string
          is_sharing: boolean
          latitude: number
          load_id: string | null
          longitude: number
          org_id: string | null
          speed: number | null
          truck_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          created_at?: string
          driver_id: string
          heading?: number | null
          id?: string
          is_sharing?: boolean
          latitude: number
          load_id?: string | null
          longitude: number
          org_id?: string | null
          speed?: number | null
          truck_id?: string | null
          updated_at?: string
        }
        Update: {
          accuracy?: number | null
          created_at?: string
          driver_id?: string
          heading?: number | null
          id?: string
          is_sharing?: boolean
          latitude?: number
          load_id?: string | null
          longitude?: number
          org_id?: string | null
          speed?: number | null
          truck_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_locations_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_locations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_locations_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_notifications: {
        Row: {
          created_at: string
          driver_id: string
          id: string
          is_read: boolean
          message: string
          notification_type: string
          org_id: string | null
          related_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          driver_id: string
          id?: string
          is_read?: boolean
          message: string
          notification_type?: string
          org_id?: string | null
          related_id?: string | null
          title: string
        }
        Update: {
          created_at?: string
          driver_id?: string
          id?: string
          is_read?: boolean
          message?: string
          notification_type?: string
          org_id?: string | null
          related_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_notifications_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_notifications_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_pay_package_assignments: {
        Row: {
          created_at: string
          created_by: string | null
          driver_id: string | null
          effective_end: string | null
          effective_start: string
          id: string
          note: string | null
          org_id: string
          package_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          effective_end?: string | null
          effective_start: string
          id?: string
          note?: string | null
          org_id: string
          package_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          effective_end?: string | null
          effective_start?: string
          id?: string
          note?: string | null
          org_id?: string
          package_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_pay_package_assignments_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_pay_package_assignments_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_pay_package_assignments_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_payroll: {
        Row: {
          additional_medicare_tax: number | null
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          driver_id: string
          employer_fica_total: number | null
          employer_medicare_tax: number | null
          employer_ss_tax: number | null
          employment_type: string | null
          federal_income_tax: number | null
          filing_status: string | null
          fl_suta_tax: number | null
          fl_suta_wage_base_applied: number | null
          fuel_deductions: number | null
          gross_pay: number
          id: string
          medicare_tax: number | null
          net_pay: number | null
          notes: string | null
          org_id: string
          other_deductions: number | null
          payment_date: string | null
          period_end: string
          period_start: string
          repair_deductions: number | null
          social_security_tax: number | null
          state_income_tax: number
          status: string
          stub_generated_at: string | null
          stub_pdf_path: string | null
          tax_calculation: Json | null
          tax_override_by: string | null
          tax_override_reason: string | null
          tax_state: string | null
          updated_at: string
          w4_dependents_amount: number | null
          w4_extra_withholding: number | null
        }
        ComputedFields: never
        Insert: {
          additional_medicare_tax?: number | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          driver_id: string
          employer_fica_total?: number | null
          employer_medicare_tax?: number | null
          employer_ss_tax?: number | null
          employment_type?: string | null
          federal_income_tax?: number | null
          filing_status?: string | null
          fl_suta_tax?: number | null
          fl_suta_wage_base_applied?: number | null
          fuel_deductions?: number | null
          gross_pay?: number
          id?: string
          medicare_tax?: number | null
          net_pay?: never
          notes?: string | null
          org_id: string
          other_deductions?: number | null
          payment_date?: string | null
          period_end: string
          period_start: string
          repair_deductions?: number | null
          social_security_tax?: number | null
          state_income_tax?: number
          status?: string
          stub_generated_at?: string | null
          stub_pdf_path?: string | null
          tax_calculation?: Json | null
          tax_override_by?: string | null
          tax_override_reason?: string | null
          tax_state?: string | null
          updated_at?: string
          w4_dependents_amount?: number | null
          w4_extra_withholding?: number | null
        }
        Update: {
          additional_medicare_tax?: number | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          driver_id?: string
          employer_fica_total?: number | null
          employer_medicare_tax?: number | null
          employer_ss_tax?: number | null
          employment_type?: string | null
          federal_income_tax?: number | null
          filing_status?: string | null
          fl_suta_tax?: number | null
          fl_suta_wage_base_applied?: number | null
          fuel_deductions?: number | null
          gross_pay?: number
          id?: string
          medicare_tax?: number | null
          net_pay?: never
          notes?: string | null
          org_id?: string
          other_deductions?: number | null
          payment_date?: string | null
          period_end?: string
          period_start?: string
          repair_deductions?: number | null
          social_security_tax?: number | null
          state_income_tax?: number
          status?: string
          stub_generated_at?: string | null
          stub_pdf_path?: string | null
          tax_calculation?: Json | null
          tax_override_by?: string | null
          tax_override_reason?: string | null
          tax_state?: string | null
          updated_at?: string
          w4_dependents_amount?: number | null
          w4_extra_withholding?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_payroll_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_payroll_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_payroll_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_payroll_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_payroll_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_performance_metrics: {
        Row: {
          created_at: string
          driver_id: string
          dvir_compliance_rate: number | null
          fuel_efficiency_mpg: number | null
          id: string
          incidents_count: number | null
          late_deliveries: number | null
          on_time_deliveries: number | null
          org_id: string | null
          overall_score: number | null
          period_end: string
          period_start: string
          period_type: string
          safety_score: number | null
          total_loads: number | null
          total_miles: number | null
          total_revenue: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          driver_id: string
          dvir_compliance_rate?: number | null
          fuel_efficiency_mpg?: number | null
          id?: string
          incidents_count?: number | null
          late_deliveries?: number | null
          on_time_deliveries?: number | null
          org_id?: string | null
          overall_score?: number | null
          period_end: string
          period_start: string
          period_type?: string
          safety_score?: number | null
          total_loads?: number | null
          total_miles?: number | null
          total_revenue?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          driver_id?: string
          dvir_compliance_rate?: number | null
          fuel_efficiency_mpg?: number | null
          id?: string
          incidents_count?: number | null
          late_deliveries?: number | null
          on_time_deliveries?: number | null
          org_id?: string | null
          overall_score?: number | null
          period_end?: string
          period_start?: string
          period_type?: string
          safety_score?: number | null
          total_loads?: number | null
          total_miles?: number | null
          total_revenue?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_performance_metrics_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_performance_metrics_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_performance_metrics_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_performance_metrics_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_performance_metrics_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_requests: {
        Row: {
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          driver_id: string
          end_date: string | null
          id: string
          load_id: string | null
          org_id: string | null
          priority: string
          request_type: string
          responded_at: string | null
          responded_by: string | null
          response_notes: string | null
          start_date: string | null
          status: string
          subject: string
          truck_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          driver_id: string
          end_date?: string | null
          id?: string
          load_id?: string | null
          org_id?: string | null
          priority?: string
          request_type: string
          responded_at?: string | null
          responded_by?: string | null
          response_notes?: string | null
          start_date?: string | null
          status?: string
          subject: string
          truck_id?: string | null
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          driver_id?: string
          end_date?: string | null
          id?: string
          load_id?: string | null
          org_id?: string | null
          priority?: string
          request_type?: string
          responded_at?: string | null
          responded_by?: string | null
          response_notes?: string | null
          start_date?: string | null
          status?: string
          subject?: string
          truck_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_requests_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_requests_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_requests_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_requests_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_settings: {
        Row: {
          created_at: string
          driver_id: string
          goal_type: string
          id: string
          landstar_username: string | null
          org_id: string | null
          pay_week_start_day: number
          target_miles: number | null
          theme_preference: string | null
          updated_at: string
          weekly_miles_goal: number | null
          weekly_revenue_goal: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          driver_id: string
          goal_type?: string
          id?: string
          landstar_username?: string | null
          org_id?: string | null
          pay_week_start_day?: number
          target_miles?: number | null
          theme_preference?: string | null
          updated_at?: string
          weekly_miles_goal?: number | null
          weekly_revenue_goal?: number | null
        }
        Update: {
          created_at?: string
          driver_id?: string
          goal_type?: string
          id?: string
          landstar_username?: string | null
          org_id?: string | null
          pay_week_start_day?: number
          target_miles?: number | null
          theme_preference?: string | null
          updated_at?: string
          weekly_miles_goal?: number | null
          weekly_revenue_goal?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_settings_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_settings_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_settlement_items: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          expense_id: string | null
          id: string
          is_escrow: boolean
          item_type: string
          load_id: string | null
          org_id: string
          plan_id: string | null
          quantity: number | null
          rate: number | null
          settlement_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          description?: string | null
          expense_id?: string | null
          id?: string
          is_escrow?: boolean
          item_type: string
          load_id?: string | null
          org_id: string
          plan_id?: string | null
          quantity?: number | null
          rate?: number | null
          settlement_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          expense_id?: string | null
          id?: string
          is_escrow?: boolean
          item_type?: string
          load_id?: string | null
          org_id?: string
          plan_id?: string | null
          quantity?: number | null
          rate?: number | null
          settlement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_settlement_items_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "driver_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_settlements: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          archived_by: string | null
          created_at: string
          deductions: number
          deleted_at: string | null
          driver_id: string
          escrow_credited_amount: number
          generated_at: string
          generated_by: string | null
          gross_pay: number
          id: string
          net_pay: number | null
          notes: string | null
          org_id: string
          paid_at: string | null
          payment_date: string | null
          period_end: string
          period_start: string
          reimbursements: number
          status: string
          tax_calculation: Json | null
          tax_override_by: string | null
          tax_override_reason: string | null
          tax_withholding: number
          updated_at: string
          ytd_deductions: number
          ytd_gross: number
          ytd_net: number
          ytd_reimbursements: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          archived_by?: string | null
          created_at?: string
          deductions?: number
          deleted_at?: string | null
          driver_id: string
          escrow_credited_amount?: number
          generated_at?: string
          generated_by?: string | null
          gross_pay?: number
          id?: string
          net_pay?: never
          notes?: string | null
          org_id: string
          paid_at?: string | null
          payment_date?: string | null
          period_end: string
          period_start: string
          reimbursements?: number
          status?: string
          tax_calculation?: Json | null
          tax_override_by?: string | null
          tax_override_reason?: string | null
          tax_withholding?: number
          updated_at?: string
          ytd_deductions?: number
          ytd_gross?: number
          ytd_net?: number
          ytd_reimbursements?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          archived_by?: string | null
          created_at?: string
          deductions?: number
          deleted_at?: string | null
          driver_id?: string
          escrow_credited_amount?: number
          generated_at?: string
          generated_by?: string | null
          gross_pay?: number
          id?: string
          net_pay?: never
          notes?: string | null
          org_id?: string
          paid_at?: string | null
          payment_date?: string | null
          period_end?: string
          period_start?: string
          reimbursements?: number
          status?: string
          tax_calculation?: Json | null
          tax_override_by?: string | null
          tax_override_reason?: string | null
          tax_withholding?: number
          updated_at?: string
          ytd_deductions?: number
          ytd_gross?: number
          ytd_net?: number
          ytd_reimbursements?: number
        }
        Relationships: []
      }
      driver_signed_documents: {
        Row: {
          admin_file_path: string | null
          archived_at: string | null
          archived_by: string | null
          attachment_file_path: string | null
          created_at: string
          document_type: string
          driver_address: string | null
          driver_id: string
          file_path: string
          id: string
          org_id: string
          review_status: Database["public"]["Enums"]["onboarding_review_status"]
          reviewed_at: string | null
          reviewed_by: string | null
          revision_notes: string | null
          signature_data_url: string | null
          signed_at: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_file_path?: string | null
          archived_at?: string | null
          archived_by?: string | null
          attachment_file_path?: string | null
          created_at?: string
          document_type: string
          driver_address?: string | null
          driver_id: string
          file_path: string
          id?: string
          org_id: string
          review_status?: Database["public"]["Enums"]["onboarding_review_status"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          revision_notes?: string | null
          signature_data_url?: string | null
          signed_at?: string
          template_id?: string | null
        }
        Update: {
          admin_file_path?: string | null
          archived_at?: string | null
          archived_by?: string | null
          attachment_file_path?: string | null
          created_at?: string
          document_type?: string
          driver_address?: string | null
          driver_id?: string
          file_path?: string
          id?: string
          org_id?: string
          review_status?: Database["public"]["Enums"]["onboarding_review_status"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          revision_notes?: string | null
          signature_data_url?: string | null
          signed_at?: string
          template_id?: string | null
        }
        Relationships: []
      }
      driver_state_tax_info: {
        Row: {
          additional_withholding: number
          allowances: number
          created_at: string
          driver_id: string
          exempt: boolean
          filing_status: string
          id: string
          org_id: string
          residence_state: string
          signed_at: string | null
          updated_at: string
          work_state: string
        }
        ComputedFields: never
        Insert: {
          additional_withholding?: number
          allowances?: number
          created_at?: string
          driver_id: string
          exempt?: boolean
          filing_status?: string
          id?: string
          org_id: string
          residence_state: string
          signed_at?: string | null
          updated_at?: string
          work_state: string
        }
        Update: {
          additional_withholding?: number
          allowances?: number
          created_at?: string
          driver_id?: string
          exempt?: boolean
          filing_status?: string
          id?: string
          org_id?: string
          residence_state?: string
          signed_at?: string | null
          updated_at?: string
          work_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_state_tax_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_state_tax_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_state_tax_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_state_tax_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_state_tax_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_w4_info: {
        Row: {
          created_at: string
          deductions: number
          dependents_amount: number
          driver_id: string
          extra_withholding: number
          filing_status: string
          id: string
          multiple_jobs: boolean
          org_id: string
          other_income: number
          step_2c_checkbox: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deductions?: number
          dependents_amount?: number
          driver_id: string
          extra_withholding?: number
          filing_status?: string
          id?: string
          multiple_jobs?: boolean
          org_id: string
          other_income?: number
          step_2c_checkbox?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          deductions?: number
          dependents_amount?: number
          driver_id?: string
          extra_withholding?: number
          filing_status?: string
          id?: string
          multiple_jobs?: boolean
          org_id?: string
          other_income?: number
          step_2c_checkbox?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_w4_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_w4_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_w4_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_w4_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_w4_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_w9_info: {
        Row: {
          address: string
          business_name: string | null
          certify_accurate: boolean
          certify_backup_withholding: boolean
          created_at: string
          driver_id: string
          id: string
          legal_name: string
          org_id: string
          signed_at: string
          tax_class: string
          tin_encrypted: string | null
          tin_last4: string | null
          tin_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          business_name?: string | null
          certify_accurate?: boolean
          certify_backup_withholding?: boolean
          created_at?: string
          driver_id: string
          id?: string
          legal_name: string
          org_id: string
          signed_at?: string
          tax_class: string
          tin_encrypted?: string | null
          tin_last4?: string | null
          tin_type: string
          updated_at?: string
        }
        Update: {
          address?: string
          business_name?: string | null
          certify_accurate?: boolean
          certify_backup_withholding?: boolean
          created_at?: string
          driver_id?: string
          id?: string
          legal_name?: string
          org_id?: string
          signed_at?: string
          tax_class?: string
          tin_encrypted?: string | null
          tin_last4?: string | null
          tin_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_w9_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_w9_info_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      drivers: {
        Row: {
          archived_by: string | null
          assigned_work_address_id: string | null
          avatar_url: string | null
          base_salary_per_period: number
          classification_set_by_office: boolean
          created_at: string
          credentials_review_status: Database["public"]["Enums"]["onboarding_review_status"]
          credentials_reviewed_at: string | null
          credentials_reviewed_by: string | null
          credentials_revision_notes: string | null
          deleted_at: string | null
          direct_deposit_attachment_url: string | null
          dod_clearance_level: string
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          employment_type: Database["public"]["Enums"]["employment_type_enum"]
          endorsements: string[] | null
          fast_card_passport_expiry: string | null
          first_name: string
          gusto_employee_id: string | null
          has_twic: boolean | null
          hazmat_expiry: string | null
          hire_date: string | null
          hos_last_updated: string | null
          id: string
          landstar_approved_on: string | null
          landstar_operator_id: string | null
          last_name: string
          license_expiry: string | null
          license_number: string | null
          license_state: string | null
          medical_card_expiry: string | null
          mvr_expiry: string | null
          onboarding_status: string
          org_id: string
          pay_rate: number | null
          pay_type: string | null
          phone: string | null
          remaining_cycle_hours: number | null
          remaining_drive_hours: number | null
          status: string
          tax_state: string | null
          twic_expiry: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          assigned_work_address_id?: string | null
          avatar_url?: string | null
          base_salary_per_period?: number
          classification_set_by_office?: boolean
          created_at?: string
          credentials_review_status?: Database["public"]["Enums"]["onboarding_review_status"]
          credentials_reviewed_at?: string | null
          credentials_reviewed_by?: string | null
          credentials_revision_notes?: string | null
          deleted_at?: string | null
          direct_deposit_attachment_url?: string | null
          dod_clearance_level?: string
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          employment_type?: Database["public"]["Enums"]["employment_type_enum"]
          endorsements?: string[] | null
          fast_card_passport_expiry?: string | null
          first_name: string
          gusto_employee_id?: string | null
          has_twic?: boolean | null
          hazmat_expiry?: string | null
          hire_date?: string | null
          hos_last_updated?: string | null
          id?: string
          landstar_approved_on?: string | null
          landstar_operator_id?: string | null
          last_name: string
          license_expiry?: string | null
          license_number?: string | null
          license_state?: string | null
          medical_card_expiry?: string | null
          mvr_expiry?: string | null
          onboarding_status?: string
          org_id: string
          pay_rate?: number | null
          pay_type?: string | null
          phone?: string | null
          remaining_cycle_hours?: number | null
          remaining_drive_hours?: number | null
          status?: string
          tax_state?: string | null
          twic_expiry?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          archived_by?: string | null
          assigned_work_address_id?: string | null
          avatar_url?: string | null
          base_salary_per_period?: number
          classification_set_by_office?: boolean
          created_at?: string
          credentials_review_status?: Database["public"]["Enums"]["onboarding_review_status"]
          credentials_reviewed_at?: string | null
          credentials_reviewed_by?: string | null
          credentials_revision_notes?: string | null
          deleted_at?: string | null
          direct_deposit_attachment_url?: string | null
          dod_clearance_level?: string
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          employment_type?: Database["public"]["Enums"]["employment_type_enum"]
          endorsements?: string[] | null
          fast_card_passport_expiry?: string | null
          first_name?: string
          gusto_employee_id?: string | null
          has_twic?: boolean | null
          hazmat_expiry?: string | null
          hire_date?: string | null
          hos_last_updated?: string | null
          id?: string
          landstar_approved_on?: string | null
          landstar_operator_id?: string | null
          last_name?: string
          license_expiry?: string | null
          license_number?: string | null
          license_state?: string | null
          medical_card_expiry?: string | null
          mvr_expiry?: string | null
          onboarding_status?: string
          org_id?: string
          pay_rate?: number | null
          pay_type?: string | null
          phone?: string | null
          remaining_cycle_hours?: number | null
          remaining_drive_hours?: number | null
          status?: string
          tax_state?: string | null
          twic_expiry?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drivers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drivers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "drivers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_banking_info: {
        Row: {
          account_number_encrypted: string | null
          account_number_last4: string | null
          account_type: string | null
          bank_name: string | null
          created_at: string
          employee_id: string
          id: string
          org_id: string
          routing_number_encrypted: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number_encrypted?: string | null
          account_number_last4?: string | null
          account_type?: string | null
          bank_name?: string | null
          created_at?: string
          employee_id: string
          id?: string
          org_id: string
          routing_number_encrypted?: string | null
          updated_at?: string
        }
        Update: {
          account_number_encrypted?: string | null
          account_number_last4?: string | null
          account_type?: string | null
          bank_name?: string | null
          created_at?: string
          employee_id?: string
          id?: string
          org_id?: string
          routing_number_encrypted?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_banking_info_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_banking_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_banking_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employee_banking_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_i9_info: {
        Row: {
          address: string
          alien_number: string | null
          attested_at: string
          citizenship: string
          created_at: string
          dob: string
          email: string
          employee_id: string
          full_name: string
          id: string
          org_id: string
          other_last_names: string | null
          phone: string
          ssn_encrypted: string | null
          ssn_last4: string | null
          updated_at: string
          work_auth_doc_number: string | null
          work_auth_expiry: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          alien_number?: string | null
          attested_at?: string
          citizenship: string
          created_at?: string
          dob: string
          email: string
          employee_id: string
          full_name: string
          id?: string
          org_id: string
          other_last_names?: string | null
          phone: string
          ssn_encrypted?: string | null
          ssn_last4?: string | null
          updated_at?: string
          work_auth_doc_number?: string | null
          work_auth_expiry?: string | null
        }
        Update: {
          address?: string
          alien_number?: string | null
          attested_at?: string
          citizenship?: string
          created_at?: string
          dob?: string
          email?: string
          employee_id?: string
          full_name?: string
          id?: string
          org_id?: string
          other_last_names?: string | null
          phone?: string
          ssn_encrypted?: string | null
          ssn_last4?: string | null
          updated_at?: string
          work_auth_doc_number?: string | null
          work_auth_expiry?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_i9_info_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_i9_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_i9_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employee_i9_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_signed_documents: {
        Row: {
          address: string | null
          admin_file_path: string | null
          attachment_file_path: string | null
          created_at: string
          document_type: string
          employee_id: string
          file_path: string
          id: string
          org_id: string
          signature_data_url: string | null
          signed_at: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          admin_file_path?: string | null
          attachment_file_path?: string | null
          created_at?: string
          document_type: string
          employee_id: string
          file_path: string
          id?: string
          org_id: string
          signature_data_url?: string | null
          signed_at?: string
          template_id?: string | null
        }
        Update: {
          address?: string | null
          admin_file_path?: string | null
          attachment_file_path?: string | null
          created_at?: string
          document_type?: string
          employee_id?: string
          file_path?: string
          id?: string
          org_id?: string
          signature_data_url?: string | null
          signed_at?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_signed_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_signed_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_signed_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employee_signed_documents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_state_tax_info: {
        Row: {
          additional_withholding: number
          allowances: number
          created_at: string
          employee_id: string
          exempt: boolean
          filing_status: string
          id: string
          org_id: string
          residence_state: string
          signed_at: string | null
          updated_at: string
          work_state: string
        }
        ComputedFields: never
        Insert: {
          additional_withholding?: number
          allowances?: number
          created_at?: string
          employee_id: string
          exempt?: boolean
          filing_status?: string
          id?: string
          org_id: string
          residence_state: string
          signed_at?: string | null
          updated_at?: string
          work_state: string
        }
        Update: {
          additional_withholding?: number
          allowances?: number
          created_at?: string
          employee_id?: string
          exempt?: boolean
          filing_status?: string
          id?: string
          org_id?: string
          residence_state?: string
          signed_at?: string | null
          updated_at?: string
          work_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_state_tax_info_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_state_tax_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_state_tax_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employee_state_tax_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_w4_info: {
        Row: {
          created_at: string
          deductions: number
          dependents_amount: number
          employee_id: string
          extra_withholding: number
          filing_status: string
          id: string
          multiple_jobs: boolean
          org_id: string
          other_income: number
          step_2c_checkbox: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deductions?: number
          dependents_amount?: number
          employee_id: string
          extra_withholding?: number
          filing_status?: string
          id?: string
          multiple_jobs?: boolean
          org_id: string
          other_income?: number
          step_2c_checkbox?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          deductions?: number
          dependents_amount?: number
          employee_id?: string
          extra_withholding?: number
          filing_status?: string
          id?: string
          multiple_jobs?: boolean
          org_id?: string
          other_income?: number
          step_2c_checkbox?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_w4_info_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_w4_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_w4_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employee_w4_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_w9_info: {
        Row: {
          address: string
          business_name: string | null
          certify_accurate: boolean
          certify_backup_withholding: boolean
          created_at: string
          employee_id: string
          id: string
          legal_name: string
          org_id: string
          signed_at: string
          tax_class: string
          tin_encrypted: string | null
          tin_last4: string | null
          tin_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          business_name?: string | null
          certify_accurate?: boolean
          certify_backup_withholding?: boolean
          created_at?: string
          employee_id: string
          id?: string
          legal_name: string
          org_id: string
          signed_at?: string
          tax_class: string
          tin_encrypted?: string | null
          tin_last4?: string | null
          tin_type: string
          updated_at?: string
        }
        Update: {
          address?: string
          business_name?: string | null
          certify_accurate?: boolean
          certify_backup_withholding?: boolean
          created_at?: string
          employee_id?: string
          id?: string
          legal_name?: string
          org_id?: string
          signed_at?: string
          tax_class?: string
          tin_encrypted?: string | null
          tin_last4?: string | null
          tin_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_w9_info_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_w9_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_w9_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employee_w9_info_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          address: string | null
          archived_at: string | null
          created_at: string
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          employment_type: string
          first_name: string | null
          hire_date: string | null
          id: string
          last_name: string | null
          org_id: string
          phone: string | null
          status: string
          tax_state: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          archived_at?: string | null
          created_at?: string
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          employment_type?: string
          first_name?: string | null
          hire_date?: string | null
          id?: string
          last_name?: string | null
          org_id: string
          phone?: string | null
          status?: string
          tax_state?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          archived_at?: string | null
          created_at?: string
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          employment_type?: string
          first_name?: string | null
          hire_date?: string | null
          id?: string
          last_name?: string | null
          org_id?: string
          phone?: string | null
          status?: string
          tax_state?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "employees_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          expense_date: string
          expense_type: string
          gallons: number | null
          id: string
          is_approved: boolean
          jurisdiction: string | null
          load_id: string | null
          notes: string | null
          org_id: string
          truck_id: string | null
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          expense_date?: string
          expense_type: string
          gallons?: number | null
          id?: string
          is_approved?: boolean
          jurisdiction?: string | null
          load_id?: string | null
          notes?: string | null
          org_id: string
          truck_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          expense_date?: string
          expense_type?: string
          gallons?: number | null
          id?: string
          is_approved?: boolean
          jurisdiction?: string | null
          load_id?: string | null
          notes?: string | null
          org_id?: string
          truck_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      facilities: {
        Row: {
          address: string
          appointment_required: boolean | null
          archived_by: string | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          deleted_at: string | null
          dock_info: string | null
          facility_type: string
          id: string
          name: string
          notes: string | null
          operating_hours: string | null
          org_id: string | null
          state: string | null
          updated_at: string
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          appointment_required?: boolean | null
          archived_by?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          deleted_at?: string | null
          dock_info?: string | null
          facility_type?: string
          id?: string
          name: string
          notes?: string | null
          operating_hours?: string | null
          org_id?: string | null
          state?: string | null
          updated_at?: string
          zip?: string | null
        }
        Update: {
          address?: string
          appointment_required?: boolean | null
          archived_by?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          deleted_at?: string | null
          dock_info?: string | null
          facility_type?: string
          id?: string
          name?: string
          notes?: string | null
          operating_hours?: string | null
          org_id?: string | null
          state?: string | null
          updated_at?: string
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facilities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facilities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "facilities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      fleet_loads: {
        Row: {
          accessorials: number | null
          actual_miles: number | null
          advance_available: number | null
          advance_taken: number | null
          agency_code: string | null
          archived_by: string | null
          auto_email_updates: boolean
          booked_miles: number | null
          cf_7512_number: string | null
          created_at: string
          current_route_congestion: Json | null
          current_route_distance_m: number | null
          current_route_duration_s: number | null
          current_route_geometry: Json | null
          current_route_origin: Json | null
          current_route_updated_at: string | null
          deleted_at: string | null
          delivery_at: string | null
          delivery_date: string | null
          delivery_end_time: string | null
          delivery_time: string | null
          delivery_time_type: string
          delivery_tz: string | null
          destination: string
          detention_hours: number | null
          detention_pay: number | null
          driver_id: string | null
          empty_miles: number | null
          end_miles: number | null
          factoring_status: string | null
          factoring_submission_id: string | null
          fsc_amount: number
          fuel_advance: number | null
          fuel_surcharge: number | null
          gross_revenue: number | null
          has_statement_discrepancy: boolean
          height_inches: number | null
          id: string
          invoice_email: string | null
          invoice_number: string | null
          invoice_status: string | null
          invoice_url: string | null
          invoiced_at: string | null
          is_in_bond: boolean
          is_power_only: boolean | null
          is_spotted_trailer: boolean
          landstar_load_id: string | null
          length_inches: number | null
          lumper: number | null
          negotiation_notes: string | null
          net_revenue: number | null
          notes: string | null
          org_id: string
          origin: string
          pickup_at: string | null
          pickup_date: string | null
          pickup_end_time: string | null
          pickup_number: string | null
          pickup_time: string | null
          pickup_time_type: string
          pickup_tz: string | null
          pod_required: boolean
          pod_signature_path: string | null
          pod_transflo_link: string | null
          rate: number | null
          settlement: number | null
          start_miles: number | null
          status: string
          tracking_id: string | null
          trailer_id: string | null
          trailer_revenue: number | null
          truck_id: string | null
          truck_revenue: number | null
          updated_at: string
          width_inches: number | null
        }
        ComputedFields: never
        Insert: {
          accessorials?: number | null
          actual_miles?: number | null
          advance_available?: number | null
          advance_taken?: number | null
          agency_code?: string | null
          archived_by?: string | null
          auto_email_updates?: boolean
          booked_miles?: number | null
          cf_7512_number?: string | null
          created_at?: string
          current_route_congestion?: Json | null
          current_route_distance_m?: number | null
          current_route_duration_s?: number | null
          current_route_geometry?: Json | null
          current_route_origin?: Json | null
          current_route_updated_at?: string | null
          deleted_at?: string | null
          delivery_at?: string | null
          delivery_date?: string | null
          delivery_end_time?: string | null
          delivery_time?: string | null
          delivery_time_type?: string
          delivery_tz?: string | null
          destination: string
          detention_hours?: number | null
          detention_pay?: number | null
          driver_id?: string | null
          empty_miles?: number | null
          end_miles?: number | null
          factoring_status?: string | null
          factoring_submission_id?: string | null
          fsc_amount?: number
          fuel_advance?: number | null
          fuel_surcharge?: number | null
          gross_revenue?: number | null
          has_statement_discrepancy?: boolean
          height_inches?: number | null
          id?: string
          invoice_email?: string | null
          invoice_number?: string | null
          invoice_status?: string | null
          invoice_url?: string | null
          invoiced_at?: string | null
          is_in_bond?: boolean
          is_power_only?: boolean | null
          is_spotted_trailer?: boolean
          landstar_load_id?: string | null
          length_inches?: number | null
          lumper?: number | null
          negotiation_notes?: string | null
          net_revenue?: number | null
          notes?: string | null
          org_id: string
          origin: string
          pickup_at?: string | null
          pickup_date?: string | null
          pickup_end_time?: string | null
          pickup_number?: string | null
          pickup_time?: string | null
          pickup_time_type?: string
          pickup_tz?: string | null
          pod_required?: boolean
          pod_signature_path?: string | null
          pod_transflo_link?: string | null
          rate?: number | null
          settlement?: number | null
          start_miles?: number | null
          status?: string
          tracking_id?: string | null
          trailer_id?: string | null
          trailer_revenue?: number | null
          truck_id?: string | null
          truck_revenue?: number | null
          updated_at?: string
          width_inches?: number | null
        }
        Update: {
          accessorials?: number | null
          actual_miles?: number | null
          advance_available?: number | null
          advance_taken?: number | null
          agency_code?: string | null
          archived_by?: string | null
          auto_email_updates?: boolean
          booked_miles?: number | null
          cf_7512_number?: string | null
          created_at?: string
          current_route_congestion?: Json | null
          current_route_distance_m?: number | null
          current_route_duration_s?: number | null
          current_route_geometry?: Json | null
          current_route_origin?: Json | null
          current_route_updated_at?: string | null
          deleted_at?: string | null
          delivery_at?: string | null
          delivery_date?: string | null
          delivery_end_time?: string | null
          delivery_time?: string | null
          delivery_time_type?: string
          delivery_tz?: string | null
          destination?: string
          detention_hours?: number | null
          detention_pay?: number | null
          driver_id?: string | null
          empty_miles?: number | null
          end_miles?: number | null
          factoring_status?: string | null
          factoring_submission_id?: string | null
          fsc_amount?: number
          fuel_advance?: number | null
          fuel_surcharge?: number | null
          gross_revenue?: number | null
          has_statement_discrepancy?: boolean
          height_inches?: number | null
          id?: string
          invoice_email?: string | null
          invoice_number?: string | null
          invoice_status?: string | null
          invoice_url?: string | null
          invoiced_at?: string | null
          is_in_bond?: boolean
          is_power_only?: boolean | null
          is_spotted_trailer?: boolean
          landstar_load_id?: string | null
          length_inches?: number | null
          lumper?: number | null
          negotiation_notes?: string | null
          net_revenue?: number | null
          notes?: string | null
          org_id?: string
          origin?: string
          pickup_at?: string | null
          pickup_date?: string | null
          pickup_end_time?: string | null
          pickup_number?: string | null
          pickup_time?: string | null
          pickup_time_type?: string
          pickup_tz?: string | null
          pod_required?: boolean
          pod_signature_path?: string | null
          pod_transflo_link?: string | null
          rate?: number | null
          settlement?: number | null
          start_miles?: number | null
          status?: string
          tracking_id?: string | null
          trailer_id?: string | null
          trailer_revenue?: number | null
          truck_id?: string | null
          truck_revenue?: number | null
          updated_at?: string
          width_inches?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fleet_loads_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_loads_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "fleet_loads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fleet_loads_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      fuel_purchases: {
        Row: {
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          driver_id: string | null
          gallons: number
          id: string
          jurisdiction: string
          org_id: string | null
          price_per_gallon: number
          purchase_date: string
          receipt_url: string | null
          source_expense_id: string | null
          total_cost: number
          truck_id: string | null
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          driver_id?: string | null
          gallons?: number
          id?: string
          jurisdiction: string
          org_id?: string | null
          price_per_gallon?: number
          purchase_date?: string
          receipt_url?: string | null
          source_expense_id?: string | null
          total_cost?: number
          truck_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          driver_id?: string | null
          gallons?: number
          id?: string
          jurisdiction?: string
          org_id?: string | null
          price_per_gallon?: number
          purchase_date?: string
          receipt_url?: string | null
          source_expense_id?: string | null
          total_cost?: number
          truck_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuel_purchases_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_purchases_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_purchases_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_purchases_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "fuel_purchases_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_purchases_source_expense_id_fkey"
            columns: ["source_expense_id"]
            isOneToOne: true
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuel_purchases_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      general_ledger: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string
          id: string
          notes: string | null
          org_id: string | null
          reference_id: string | null
          reference_type: string | null
          transaction_date: string
          transaction_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          description: string
          id?: string
          notes?: string | null
          org_id?: string | null
          reference_id?: string | null
          reference_type?: string | null
          transaction_date?: string
          transaction_type: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string
          id?: string
          notes?: string | null
          org_id?: string | null
          reference_id?: string | null
          reference_type?: string | null
          transaction_date?: string
          transaction_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "general_ledger_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "general_ledger_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "general_ledger_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      gusto_integration: {
        Row: {
          access_token_encrypted: string | null
          active_pay_schedule_uuid: string | null
          bank_account_uuid: string | null
          bank_verification_attempts: number
          bank_verification_status: string | null
          created_at: string
          federal_tax_status: string | null
          gusto_company_uuid: string | null
          last_synced_at: string | null
          onboarding_status: string
          onboarding_steps: Json | null
          onboarding_steps_synced_at: string | null
          org_id: string
          pay_schedule_frequency: string | null
          refresh_token_encrypted: string | null
          signatory_status: string | null
          state_tax_requirements: NonNullable<Json>
          token_expires_at: string | null
          tos_accepted_at: string | null
          tos_accepted_ip: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token_encrypted?: string | null
          active_pay_schedule_uuid?: string | null
          bank_account_uuid?: string | null
          bank_verification_attempts?: number
          bank_verification_status?: string | null
          created_at?: string
          federal_tax_status?: string | null
          gusto_company_uuid?: string | null
          last_synced_at?: string | null
          onboarding_status?: string
          onboarding_steps?: Json | null
          onboarding_steps_synced_at?: string | null
          org_id: string
          pay_schedule_frequency?: string | null
          refresh_token_encrypted?: string | null
          signatory_status?: string | null
          state_tax_requirements?: NonNullable<Json>
          token_expires_at?: string | null
          tos_accepted_at?: string | null
          tos_accepted_ip?: string | null
          updated_at?: string
        }
        Update: {
          access_token_encrypted?: string | null
          active_pay_schedule_uuid?: string | null
          bank_account_uuid?: string | null
          bank_verification_attempts?: number
          bank_verification_status?: string | null
          created_at?: string
          federal_tax_status?: string | null
          gusto_company_uuid?: string | null
          last_synced_at?: string | null
          onboarding_status?: string
          onboarding_steps?: Json | null
          onboarding_steps_synced_at?: string | null
          org_id?: string
          pay_schedule_frequency?: string | null
          refresh_token_encrypted?: string | null
          signatory_status?: string | null
          state_tax_requirements?: NonNullable<Json>
          token_expires_at?: string | null
          tos_accepted_at?: string | null
          tos_accepted_ip?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gusto_integration_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gusto_integration_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "gusto_integration_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      hire_plans: {
        Row: {
          applied_at: string | null
          apply_note: string | null
          areas: NonNullable<Json>
          created_at: string
          created_by: string | null
          effective_start: string
          email: string
          employment_type: string | null
          id: string
          limit_to_areas: boolean
          org_id: string
          pay_package_id: string | null
          position_id: string | null
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          apply_note?: string | null
          areas?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          effective_start?: string
          email: string
          employment_type?: string | null
          id?: string
          limit_to_areas?: boolean
          org_id: string
          pay_package_id?: string | null
          position_id?: string | null
        }
        Update: {
          applied_at?: string | null
          apply_note?: string | null
          areas?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          effective_start?: string
          email?: string
          employment_type?: string | null
          id?: string
          limit_to_areas?: boolean
          org_id?: string
          pay_package_id?: string | null
          position_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hire_plans_pay_package_id_fkey"
            columns: ["pay_package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hire_plans_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      ifta_records: {
        Row: {
          created_at: string
          fuel_cost: number | null
          fuel_gallons: number | null
          id: string
          jurisdiction: string
          org_id: string | null
          quarter: string
          tax_owed: number | null
          tax_rate: number | null
          taxable_miles: number | null
          total_miles: number | null
          truck_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fuel_cost?: number | null
          fuel_gallons?: number | null
          id?: string
          jurisdiction: string
          org_id?: string | null
          quarter: string
          tax_owed?: number | null
          tax_rate?: number | null
          taxable_miles?: number | null
          total_miles?: number | null
          truck_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          fuel_cost?: number | null
          fuel_gallons?: number | null
          id?: string
          jurisdiction?: string
          org_id?: string | null
          quarter?: string
          tax_owed?: number | null
          tax_rate?: number | null
          taxable_miles?: number | null
          total_miles?: number | null
          truck_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ifta_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ifta_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "ifta_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ifta_records_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_photos: {
        Row: {
          description: string | null
          id: string
          incident_id: string
          org_id: string | null
          photo_url: string
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          incident_id: string
          org_id?: string | null
          photo_url: string
          uploaded_at?: string
        }
        Update: {
          description?: string | null
          id?: string
          incident_id?: string
          org_id?: string | null
          photo_url?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "incident_photos_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_photos_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_photos_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "incident_photos_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      incident_witnesses: {
        Row: {
          created_at: string
          email: string | null
          id: string
          incident_id: string
          name: string
          org_id: string | null
          phone: string | null
          statement: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          incident_id: string
          name: string
          org_id?: string | null
          phone?: string | null
          statement?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          incident_id?: string
          name?: string
          org_id?: string | null
          phone?: string | null
          statement?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "incident_witnesses_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_witnesses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incident_witnesses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "incident_witnesses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      incidents: {
        Row: {
          archived_by: string | null
          citation_issued: boolean | null
          created_at: string
          deleted_at: string | null
          description: string
          driver_id: string | null
          estimated_damage: number | null
          id: string
          incident_date: string
          incident_type: string
          injuries_reported: boolean | null
          injury_details: string | null
          insurance_claim_number: string | null
          latitude: number | null
          location_description: string | null
          longitude: number | null
          org_id: string | null
          police_report_number: string | null
          reported_by: string | null
          resolution_notes: string | null
          severity: string
          status: string
          trailer_id: string | null
          truck_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          citation_issued?: boolean | null
          created_at?: string
          deleted_at?: string | null
          description: string
          driver_id?: string | null
          estimated_damage?: number | null
          id?: string
          incident_date?: string
          incident_type?: string
          injuries_reported?: boolean | null
          injury_details?: string | null
          insurance_claim_number?: string | null
          latitude?: number | null
          location_description?: string | null
          longitude?: number | null
          org_id?: string | null
          police_report_number?: string | null
          reported_by?: string | null
          resolution_notes?: string | null
          severity?: string
          status?: string
          trailer_id?: string | null
          truck_id?: string | null
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          citation_issued?: boolean | null
          created_at?: string
          deleted_at?: string | null
          description?: string
          driver_id?: string | null
          estimated_damage?: number | null
          id?: string
          incident_date?: string
          incident_type?: string
          injuries_reported?: boolean | null
          injury_details?: string | null
          insurance_claim_number?: string | null
          latitude?: number | null
          location_description?: string | null
          longitude?: number | null
          org_id?: string | null
          police_report_number?: string | null
          reported_by?: string | null
          resolution_notes?: string | null
          severity?: string
          status?: string
          trailer_id?: string | null
          truck_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "incidents_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incidents_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incidents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incidents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "incidents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incidents_trailer_id_fkey"
            columns: ["trailer_id"]
            isOneToOne: false
            referencedRelation: "trailers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incidents_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_config: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      internal_payroll_ledger: {
        Row: {
          base_salary: number
          bonus_pay: number
          created_at: string
          driver_id: string
          employment_type: string
          federal_withholding_override: number | null
          finalized_at: string | null
          finalized_by: string | null
          gross_line_haul: number
          gross_taxable_pay: number
          holiday_pay: number
          id: string
          one_time_bonus: number
          one_time_deduction: number
          org_id: string
          pass_through_fsc: number
          pay_model: string
          period_end: string
          period_start: string
          status: string
          tax_calculation: Json | null
          tax_override_by: string | null
          tax_override_reason: string | null
          total_miles: number
          updated_at: string
          voided_at: string | null
          voided_by: string | null
        }
        ComputedFields: never
        Insert: {
          base_salary?: number
          bonus_pay?: number
          created_at?: string
          driver_id: string
          employment_type?: string
          federal_withholding_override?: number | null
          finalized_at?: string | null
          finalized_by?: string | null
          gross_line_haul?: number
          gross_taxable_pay?: number
          holiday_pay?: number
          id?: string
          one_time_bonus?: number
          one_time_deduction?: number
          org_id: string
          pass_through_fsc?: number
          pay_model: string
          period_end: string
          period_start: string
          status?: string
          tax_calculation?: Json | null
          tax_override_by?: string | null
          tax_override_reason?: string | null
          total_miles?: number
          updated_at?: string
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          base_salary?: number
          bonus_pay?: number
          created_at?: string
          driver_id?: string
          employment_type?: string
          federal_withholding_override?: number | null
          finalized_at?: string | null
          finalized_by?: string | null
          gross_line_haul?: number
          gross_taxable_pay?: number
          holiday_pay?: number
          id?: string
          one_time_bonus?: number
          one_time_deduction?: number
          org_id?: string
          pass_through_fsc?: number
          pay_model?: string
          period_end?: string
          period_start?: string
          status?: string
          tax_calculation?: Json | null
          tax_override_by?: string | null
          tax_override_reason?: string | null
          total_miles?: number
          updated_at?: string
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "internal_payroll_ledger_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internal_payroll_ledger_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          driver_id: string | null
          email: string
          expires_at: string
          id: string
          invited_by: string
          invited_user_id: string | null
          is_existing_user: boolean
          org_id: string
          requires_onboarding: boolean
          role: Database["public"]["Enums"]["app_role"]
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          driver_id?: string | null
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          invited_user_id?: string | null
          is_existing_user?: boolean
          org_id: string
          requires_onboarding?: boolean
          role: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          driver_id?: string | null
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          invited_user_id?: string | null
          is_existing_user?: boolean
          org_id?: string
          requires_onboarding?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Relationships: []
      }
      lease_purchase_agreements: {
        Row: {
          created_at: string
          current_escrow_balance: number
          driver_id: string
          escrow_cpm_rate: number
          id: string
          notes: string | null
          org_id: string
          status: string
          total_weeks_remaining: number
          truck_id: string | null
          updated_at: string
          weekly_lease_amount: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_escrow_balance?: number
          driver_id: string
          escrow_cpm_rate?: number
          id?: string
          notes?: string | null
          org_id: string
          status?: string
          total_weeks_remaining?: number
          truck_id?: string | null
          updated_at?: string
          weekly_lease_amount?: number
        }
        Update: {
          created_at?: string
          current_escrow_balance?: number
          driver_id?: string
          escrow_cpm_rate?: number
          id?: string
          notes?: string | null
          org_id?: string
          status?: string
          total_weeks_remaining?: number
          truck_id?: string | null
          updated_at?: string
          weekly_lease_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "lease_purchase_agreements_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lease_purchase_agreements_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lease_purchase_agreements_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      load_accessorials: {
        Row: {
          accessorial_type: string
          amount: number
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          id: string
          is_driver_pay: boolean
          load_id: string
          notes: string | null
          org_id: string | null
          percentage: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accessorial_type: string
          amount?: number
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_driver_pay?: boolean
          load_id: string
          notes?: string | null
          org_id?: string | null
          percentage?: number | null
          updated_at?: string
        }
        Update: {
          accessorial_type?: string
          amount?: number
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_driver_pay?: boolean
          load_id?: string
          notes?: string | null
          org_id?: string | null
          percentage?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "load_accessorials_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "load_accessorials_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "load_accessorials_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "load_accessorials_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      load_expenses: {
        Row: {
          archived_by: string | null
          card_load: number | null
          cell_phone: number | null
          created_at: string
          deleted_at: string | null
          food_bev: number | null
          fuel_cost: number | null
          fuel_gallons: number | null
          household: number | null
          id: string
          insurance: number | null
          laundry: number | null
          lcn_satellite: number | null
          licensing_permits: number | null
          load_id: string
          lumper: number | null
          maintenance_fund: number | null
          misc_operating: number | null
          motel: number | null
          notes: string | null
          office_supplies: number | null
          oil: number | null
          operating_total: number | null
          org_id: string | null
          other_personal: number | null
          parking: number | null
          personal_total: number | null
          prepass_scale: number | null
          repairs_parts: number | null
          retirement: number | null
          road_fuel_tax: number | null
          savings: number | null
          shower: number | null
          tires: number | null
          tolls: number | null
          trailer_payment: number | null
          trip_scanning: number | null
          truck_payment: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          card_load?: number | null
          cell_phone?: number | null
          created_at?: string
          deleted_at?: string | null
          food_bev?: number | null
          fuel_cost?: number | null
          fuel_gallons?: number | null
          household?: number | null
          id?: string
          insurance?: number | null
          laundry?: number | null
          lcn_satellite?: number | null
          licensing_permits?: number | null
          load_id: string
          lumper?: number | null
          maintenance_fund?: number | null
          misc_operating?: number | null
          motel?: number | null
          notes?: string | null
          office_supplies?: number | null
          oil?: number | null
          operating_total?: number | null
          org_id?: string | null
          other_personal?: number | null
          parking?: number | null
          personal_total?: number | null
          prepass_scale?: number | null
          repairs_parts?: number | null
          retirement?: number | null
          road_fuel_tax?: number | null
          savings?: number | null
          shower?: number | null
          tires?: number | null
          tolls?: number | null
          trailer_payment?: number | null
          trip_scanning?: number | null
          truck_payment?: number | null
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          card_load?: number | null
          cell_phone?: number | null
          created_at?: string
          deleted_at?: string | null
          food_bev?: number | null
          fuel_cost?: number | null
          fuel_gallons?: number | null
          household?: number | null
          id?: string
          insurance?: number | null
          laundry?: number | null
          lcn_satellite?: number | null
          licensing_permits?: number | null
          load_id?: string
          lumper?: number | null
          maintenance_fund?: number | null
          misc_operating?: number | null
          motel?: number | null
          notes?: string | null
          office_supplies?: number | null
          oil?: number | null
          operating_total?: number | null
          org_id?: string | null
          other_personal?: number | null
          parking?: number | null
          personal_total?: number | null
          prepass_scale?: number | null
          repairs_parts?: number | null
          retirement?: number | null
          road_fuel_tax?: number | null
          savings?: number | null
          shower?: number | null
          tires?: number | null
          tolls?: number | null
          trailer_payment?: number | null
          trip_scanning?: number | null
          truck_payment?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "load_expenses_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "load_expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "load_expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "load_expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      load_intermediate_stops: {
        Row: {
          archived_by: string | null
          completed_at: string | null
          created_at: string
          deleted_at: string | null
          facility_name: string | null
          id: string
          load_id: string
          location: string
          org_id: string
          remaining_hos: number | null
          scheduled_date: string | null
          status: string
          stop_number: number
          stop_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          completed_at?: string | null
          created_at?: string
          deleted_at?: string | null
          facility_name?: string | null
          id?: string
          load_id: string
          location: string
          org_id: string
          remaining_hos?: number | null
          scheduled_date?: string | null
          status?: string
          stop_number: number
          stop_type?: string | null
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          completed_at?: string | null
          created_at?: string
          deleted_at?: string | null
          facility_name?: string | null
          id?: string
          load_id?: string
          location?: string
          org_id?: string
          remaining_hos?: number | null
          scheduled_date?: string | null
          status?: string
          stop_number?: number
          stop_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "load_intermediate_stops_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
        ]
      }
      load_status_logs: {
        Row: {
          archived_by: string | null
          changed_at: string
          changed_by: string | null
          deleted_at: string | null
          id: string
          load_id: string
          new_status: string
          notes: string | null
          org_id: string | null
          previous_status: string | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          changed_at?: string
          changed_by?: string | null
          deleted_at?: string | null
          id?: string
          load_id: string
          new_status: string
          notes?: string | null
          org_id?: string | null
          previous_status?: string | null
        }
        Update: {
          archived_by?: string | null
          changed_at?: string
          changed_by?: string | null
          deleted_at?: string | null
          id?: string
          load_id?: string
          new_status?: string
          notes?: string | null
          org_id?: string | null
          previous_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "load_status_logs_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "load_status_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "load_status_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "load_status_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_logs: {
        Row: {
          archived_by: string | null
          cost: number | null
          created_at: string
          deleted_at: string | null
          description: string | null
          id: string
          next_service_date: string | null
          org_id: string | null
          service_date: string
          service_type: string
          truck_id: string
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          cost?: number | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          id?: string
          next_service_date?: string | null
          org_id?: string | null
          service_date?: string
          service_type: string
          truck_id: string
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          archived_by?: string | null
          cost?: number | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          id?: string
          next_service_date?: string | null
          org_id?: string | null
          service_date?: string
          service_type?: string
          truck_id?: string
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "maintenance_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_logs_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_request_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          message_type: string
          org_id: string
          recommendation: Json | null
          request_id: string
          sender_name: string | null
          sender_role: string
          sender_user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          message_type?: string
          org_id: string
          recommendation?: Json | null
          request_id: string
          sender_name?: string | null
          sender_role: string
          sender_user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          message_type?: string
          org_id?: string
          recommendation?: Json | null
          request_id?: string
          sender_name?: string | null
          sender_role?: string
          sender_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_request_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_request_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "maintenance_request_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_request_messages_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "maintenance_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_requests: {
        Row: {
          admin_notes: string | null
          archived_by: string | null
          created_at: string
          deleted_at: string | null
          description: string
          driver_id: string
          id: string
          issue_type: string
          org_id: string | null
          priority: string
          status: string
          truck_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          description: string
          driver_id: string
          id?: string
          issue_type: string
          org_id?: string | null
          priority?: string
          status?: string
          truck_id: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          archived_by?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string
          driver_id?: string
          id?: string
          issue_type?: string
          org_id?: string | null
          priority?: string
          status?: string
          truck_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_requests_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "maintenance_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_requests_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      manufacturer_pm_profiles: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          interval_days: number | null
          interval_miles: number | null
          manufacturer: string
          service_code: string
          service_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          interval_days?: number | null
          interval_miles?: number | null
          manufacturer: string
          service_code: string
          service_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          interval_days?: number | null
          interval_miles?: number | null
          manufacturer?: string
          service_code?: string
          service_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_read: boolean
          org_id: string
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_read?: boolean
          org_id: string
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_read?: boolean
          org_id?: string
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      new_hire_reports: {
        Row: {
          created_at: string
          id: string
          note: string | null
          org_id: string
          payee_key: string
          reported_by: string | null
          reported_on: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          org_id: string
          payee_key: string
          reported_by?: string | null
          reported_on: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          org_id?: string
          payee_key?: string
          reported_by?: string | null
          reported_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "new_hire_reports_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "new_hire_reports_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "new_hire_reports_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_storage_config: {
        Row: {
          connected_at: string | null
          created_at: string
          encrypted_credentials: string | null
          id: string
          is_active: boolean
          org_id: string
          provider: string
          root_folder_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          connected_at?: string | null
          created_at?: string
          encrypted_credentials?: string | null
          id?: string
          is_active?: boolean
          org_id: string
          provider?: string
          root_folder_id?: string | null
          updated_at?: string
        }
        Update: {
          connected_at?: string | null
          created_at?: string
          encrypted_credentials?: string | null
          id?: string
          is_active?: boolean
          org_id?: string
          provider?: string
          root_folder_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_storage_config_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_storage_config_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "org_storage_config_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          applied_promo_code_id: string | null
          banner_url: string | null
          business_address_line1: string | null
          business_address_line2: string | null
          business_city: string | null
          business_state: string | null
          business_zip: string | null
          company_timezone: string
          complimentary_ends_at: string | null
          created_at: string
          date_format: string
          dot_number: string | null
          ein: string | null
          factoring_enabled: boolean | null
          factoring_fee_percentage: number | null
          factoring_provider_name: string | null
          factoring_remit_address: string | null
          hide_promotions: boolean
          id: string
          is_active: boolean
          is_complimentary: boolean
          logo_url: string | null
          mc_number: string | null
          name: string
          primary_color: string | null
          settlement_week_end_day: number
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_period_end: string | null
          subscription_status: string | null
          subscription_tier: string
          tms_mode: string
          trial_ends_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          applied_promo_code_id?: string | null
          banner_url?: string | null
          business_address_line1?: string | null
          business_address_line2?: string | null
          business_city?: string | null
          business_state?: string | null
          business_zip?: string | null
          company_timezone?: string
          complimentary_ends_at?: string | null
          created_at?: string
          date_format?: string
          dot_number?: string | null
          ein?: string | null
          factoring_enabled?: boolean | null
          factoring_fee_percentage?: number | null
          factoring_provider_name?: string | null
          factoring_remit_address?: string | null
          hide_promotions?: boolean
          id?: string
          is_active?: boolean
          is_complimentary?: boolean
          logo_url?: string | null
          mc_number?: string | null
          name: string
          primary_color?: string | null
          settlement_week_end_day?: number
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_period_end?: string | null
          subscription_status?: string | null
          subscription_tier?: string
          tms_mode?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          applied_promo_code_id?: string | null
          banner_url?: string | null
          business_address_line1?: string | null
          business_address_line2?: string | null
          business_city?: string | null
          business_state?: string | null
          business_zip?: string | null
          company_timezone?: string
          complimentary_ends_at?: string | null
          created_at?: string
          date_format?: string
          dot_number?: string | null
          ein?: string | null
          factoring_enabled?: boolean | null
          factoring_fee_percentage?: number | null
          factoring_provider_name?: string | null
          factoring_remit_address?: string | null
          hide_promotions?: boolean
          id?: string
          is_active?: boolean
          is_complimentary?: boolean
          logo_url?: string | null
          mc_number?: string | null
          name?: string
          primary_color?: string | null
          settlement_week_end_day?: number
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_period_end?: string | null
          subscription_status?: string | null
          subscription_tier?: string
          tms_mode?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organizations_applied_promo_code_id_fkey"
            columns: ["applied_promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      over_dimension_rules: {
        Row: {
          cents_per_mile: number
          created_at: string
          dimension: string
          id: string
          max_inches: number | null
          min_charge: number
          min_inches: number
          org_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cents_per_mile?: number
          created_at?: string
          dimension: string
          id?: string
          max_inches?: number | null
          min_charge?: number
          min_inches: number
          org_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          cents_per_mile?: number
          created_at?: string
          dimension?: string
          id?: string
          max_inches?: number | null
          min_charge?: number
          min_inches?: number
          org_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "over_dimension_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "over_dimension_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "over_dimension_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      parts_inventory: {
        Row: {
          archived_by: string | null
          category: string | null
          created_at: string
          deleted_at: string | null
          id: string
          last_restocked: string | null
          min_threshold: number
          notes: string | null
          org_id: string
          part_name: string
          part_number: string | null
          quantity_on_hand: number
          reorder_requested_at: string | null
          reorder_url: string | null
          unit: string
          unit_cost: number | null
          updated_at: string
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          category?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          last_restocked?: string | null
          min_threshold?: number
          notes?: string | null
          org_id: string
          part_name: string
          part_number?: string | null
          quantity_on_hand?: number
          reorder_requested_at?: string | null
          reorder_url?: string | null
          unit?: string
          unit_cost?: number | null
          updated_at?: string
          vendor_name?: string | null
        }
        Update: {
          archived_by?: string | null
          category?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          last_restocked?: string | null
          min_threshold?: number
          notes?: string | null
          org_id?: string
          part_name?: string
          part_number?: string | null
          quantity_on_hand?: number
          reorder_requested_at?: string | null
          reorder_url?: string | null
          unit?: string
          unit_cost?: number | null
          updated_at?: string
          vendor_name?: string | null
        }
        Relationships: []
      }
      pay_package_components: {
        Row: {
          calculation_method: string
          component_type: string
          created_at: string
          formula: string | null
          id: string
          is_active: boolean
          is_deduction: boolean
          is_taxable: boolean
          label: string
          org_id: string
          package_id: string
          removed_at: string | null
          sort_order: number
          unit: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          calculation_method: string
          component_type: string
          created_at?: string
          formula?: string | null
          id?: string
          is_active?: boolean
          is_deduction?: boolean
          is_taxable?: boolean
          label: string
          org_id: string
          package_id: string
          removed_at?: string | null
          sort_order?: number
          unit?: string
          updated_at?: string
          value?: number
        }
        Update: {
          calculation_method?: string
          component_type?: string
          created_at?: string
          formula?: string | null
          id?: string
          is_active?: boolean
          is_deduction?: boolean
          is_taxable?: boolean
          label?: string
          org_id?: string
          package_id?: string
          removed_at?: string | null
          sort_order?: number
          unit?: string
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "pay_package_components_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      pay_package_overrides: {
        Row: {
          component_overrides: NonNullable<Json>
          created_at: string
          created_by: string | null
          driver_id: string
          extra_lines: NonNullable<Json>
          id: string
          org_id: string
          package_id: string | null
          period_end: string
          period_start: string
          reason: string | null
          voided_at: string | null
        }
        ComputedFields: never
        Insert: {
          component_overrides?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          driver_id: string
          extra_lines?: NonNullable<Json>
          id?: string
          org_id: string
          package_id?: string | null
          period_end: string
          period_start: string
          reason?: string | null
          voided_at?: string | null
        }
        Update: {
          component_overrides?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          driver_id?: string
          extra_lines?: NonNullable<Json>
          id?: string
          org_id?: string
          package_id?: string | null
          period_end?: string
          period_start?: string
          reason?: string | null
          voided_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pay_package_overrides_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_package_overrides_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_package_overrides_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      pay_package_versions: {
        Row: {
          change_note: string | null
          created_at: string
          created_by: string | null
          id: string
          org_id: string
          package_id: string
          snapshot: NonNullable<Json>
          version_number: number
        }
        ComputedFields: never
        Insert: {
          change_note?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          org_id: string
          package_id: string
          snapshot: NonNullable<Json>
          version_number: number
        }
        Update: {
          change_note?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          org_id?: string
          package_id?: string
          snapshot?: NonNullable<Json>
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "pay_package_versions_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      pay_packages: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          effective_end: string | null
          effective_start: string | null
          id: string
          is_active: boolean
          name: string
          org_id: string
          position_type: string
          updated_at: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          effective_end?: string | null
          effective_start?: string | null
          id?: string
          is_active?: boolean
          name: string
          org_id: string
          position_type?: string
          updated_at?: string
          version_number?: number
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          effective_end?: string | null
          effective_start?: string | null
          id?: string
          is_active?: boolean
          name?: string
          org_id?: string
          position_type?: string
          updated_at?: string
          version_number?: number
        }
        Relationships: []
      }
      pay_run_items: {
        Row: {
          created_at: string
          deductions: number
          gross: number
          id: string
          net: number
          non_taxable: number
          org_id: string
          payee_key: string
          payee_name: string
          run_id: string
          source: string
          source_id: string
          taxes: number
          warnings: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deductions?: number
          gross?: number
          id?: string
          net?: number
          non_taxable?: number
          org_id: string
          payee_key: string
          payee_name: string
          run_id: string
          source: string
          source_id: string
          taxes?: number
          warnings?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          deductions?: number
          gross?: number
          id?: string
          net?: number
          non_taxable?: number
          org_id?: string
          payee_key?: string
          payee_name?: string
          run_id?: string
          source?: string
          source_id?: string
          taxes?: number
          warnings?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "pay_run_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_run_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "pay_run_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_run_items_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "pay_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      pay_run_payments: {
        Row: {
          account_last4: string | null
          amount: number
          batch_ref: string | null
          check_number: number | null
          created_at: string
          created_by: string | null
          id: string
          item_id: string
          method: string
          note: string | null
          org_id: string
          payee_key: string
          payee_name: string
          run_id: string
          sent_at: string | null
          sent_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_last4?: string | null
          amount: number
          batch_ref?: string | null
          check_number?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          item_id: string
          method: string
          note?: string | null
          org_id: string
          payee_key: string
          payee_name: string
          run_id: string
          sent_at?: string | null
          sent_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          account_last4?: string | null
          amount?: number
          batch_ref?: string | null
          check_number?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          item_id?: string
          method?: string
          note?: string | null
          org_id?: string
          payee_key?: string
          payee_name?: string
          run_id?: string
          sent_at?: string | null
          sent_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pay_run_payments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "pay_run_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_run_payments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_run_payments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "pay_run_payments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_run_payments_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "pay_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      pay_runs: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          driver_period_end: string | null
          driver_period_start: string | null
          id: string
          note: string | null
          org_id: string
          paid_at: string | null
          paid_by: string | null
          pay_date: string
          run_type: string
          staff_period_end: string | null
          staff_period_start: string | null
          status: string
          totals: NonNullable<Json>
          updated_at: string
          void_reason: string | null
          voided_at: string | null
          voided_by: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          driver_period_end?: string | null
          driver_period_start?: string | null
          id?: string
          note?: string | null
          org_id: string
          paid_at?: string | null
          paid_by?: string | null
          pay_date: string
          run_type?: string
          staff_period_end?: string | null
          staff_period_start?: string | null
          status?: string
          totals?: NonNullable<Json>
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          driver_period_end?: string | null
          driver_period_start?: string | null
          id?: string
          note?: string | null
          org_id?: string
          paid_at?: string | null
          paid_by?: string | null
          pay_date?: string
          run_type?: string
          staff_period_end?: string | null
          staff_period_start?: string | null
          status?: string
          totals?: NonNullable<Json>
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pay_runs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pay_runs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "pay_runs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_deduction_applied: {
        Row: {
          amount: number
          created_at: string
          employer_amount: number
          id: string
          kind: string
          org_id: string
          pay_date: string
          plan_id: string
          source: string
          source_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          employer_amount?: number
          id?: string
          kind: string
          org_id: string
          pay_date: string
          plan_id: string
          source: string
          source_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          employer_amount?: number
          id?: string
          kind?: string
          org_id?: string
          pay_date?: string
          plan_id?: string
          source?: string
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_deduction_applied_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_deduction_applied_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "payroll_deduction_applied_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_deduction_applied_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "payroll_deduction_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_deduction_plans: {
        Row: {
          amount: number
          annual_limit_override: number | null
          archived_at: string | null
          arrears_over_12_weeks: boolean
          case_reference: string | null
          catch_up: string | null
          created_at: string
          created_by: string | null
          employer_amount: number
          end_date: string | null
          family_coverage: boolean
          id: string
          kind: string
          label: string
          levy_exempt_per_period: number | null
          method: string
          note: string | null
          org_id: string
          pay_to: string | null
          payee_id: string
          payee_type: string
          priority: number | null
          start_date: string
          supporting_family: boolean
          total_to_collect: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          annual_limit_override?: number | null
          archived_at?: string | null
          arrears_over_12_weeks?: boolean
          case_reference?: string | null
          catch_up?: string | null
          created_at?: string
          created_by?: string | null
          employer_amount?: number
          end_date?: string | null
          family_coverage?: boolean
          id?: string
          kind: string
          label: string
          levy_exempt_per_period?: number | null
          method?: string
          note?: string | null
          org_id: string
          pay_to?: string | null
          payee_id: string
          payee_type: string
          priority?: number | null
          start_date: string
          supporting_family?: boolean
          total_to_collect?: number | null
          updated_at?: string
        }
        Update: {
          amount?: number
          annual_limit_override?: number | null
          archived_at?: string | null
          arrears_over_12_weeks?: boolean
          case_reference?: string | null
          catch_up?: string | null
          created_at?: string
          created_by?: string | null
          employer_amount?: number
          end_date?: string | null
          family_coverage?: boolean
          id?: string
          kind?: string
          label?: string
          levy_exempt_per_period?: number | null
          method?: string
          note?: string | null
          org_id?: string
          pay_to?: string | null
          payee_id?: string
          payee_type?: string
          priority?: number | null
          start_date?: string
          supporting_family?: boolean
          total_to_collect?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_deduction_plans_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_deduction_plans_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "payroll_deduction_plans_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_settings: {
        Row: {
          ach_bank_name: string | null
          ach_bank_routing: string | null
          ach_company_id: string | null
          ach_company_name: string | null
          ach_next_check_number: number
          additional_medicare_rate: number
          additional_medicare_threshold: number
          created_at: string
          default_tax_state: string
          fit_brackets: NonNullable<Json>
          id: string
          medicare_rate: number
          org_id: string
          pay_frequency: string
          social_security_rate: number
          social_security_wage_base: number
          standard_deduction: NonNullable<Json>
          suta_rate: number
          suta_wage_base: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ach_bank_name?: string | null
          ach_bank_routing?: string | null
          ach_company_id?: string | null
          ach_company_name?: string | null
          ach_next_check_number?: number
          additional_medicare_rate?: number
          additional_medicare_threshold?: number
          created_at?: string
          default_tax_state?: string
          fit_brackets?: NonNullable<Json>
          id?: string
          medicare_rate?: number
          org_id: string
          pay_frequency?: string
          social_security_rate?: number
          social_security_wage_base?: number
          standard_deduction?: NonNullable<Json>
          suta_rate?: number
          suta_wage_base?: number
          updated_at?: string
        }
        Update: {
          ach_bank_name?: string | null
          ach_bank_routing?: string | null
          ach_company_id?: string | null
          ach_company_name?: string | null
          ach_next_check_number?: number
          additional_medicare_rate?: number
          additional_medicare_threshold?: number
          created_at?: string
          default_tax_state?: string
          fit_brackets?: NonNullable<Json>
          id?: string
          medicare_rate?: number
          org_id?: string
          pay_frequency?: string
          social_security_rate?: number
          social_security_wage_base?: number
          standard_deduction?: NonNullable<Json>
          suta_rate?: number
          suta_wage_base?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "payroll_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      pm_notifications: {
        Row: {
          created_at: string
          days_or_miles_remaining: number | null
          dismissed_at: string | null
          id: string
          is_read: boolean
          notification_type: string
          org_id: string | null
          service_code: string | null
          service_name: string
          truck_id: string
          unit: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days_or_miles_remaining?: number | null
          dismissed_at?: string | null
          id?: string
          is_read?: boolean
          notification_type: string
          org_id?: string | null
          service_code?: string | null
          service_name: string
          truck_id: string
          unit?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          days_or_miles_remaining?: number | null
          dismissed_at?: string | null
          id?: string
          is_read?: boolean
          notification_type?: string
          org_id?: string | null
          service_code?: string | null
          service_name?: string
          truck_id?: string
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pm_notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pm_notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "pm_notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pm_notifications_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      position_assignments: {
        Row: {
          checklist_progress: NonNullable<Json>
          created_at: string
          created_by: string | null
          driver_id: string | null
          effective_end: string | null
          effective_start: string
          id: string
          note: string | null
          org_id: string
          position_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          checklist_progress?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          effective_end?: string | null
          effective_start?: string
          id?: string
          note?: string | null
          org_id: string
          position_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          checklist_progress?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          effective_end?: string | null
          effective_start?: string
          id?: string
          note?: string | null
          org_id?: string
          position_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "position_assignments_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      positions: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          created_at: string
          created_by: string | null
          default_employment_type: string | null
          default_pay_package_id: string | null
          default_permissions: NonNullable<Json>
          default_role: string | null
          description: string | null
          id: string
          is_builtin: boolean
          key: string
          name: string
          onboarding_checklist: NonNullable<Json>
          org_id: string
          required_documents: NonNullable<Json>
          requires_onboarding: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          created_at?: string
          created_by?: string | null
          default_employment_type?: string | null
          default_pay_package_id?: string | null
          default_permissions?: NonNullable<Json>
          default_role?: string | null
          description?: string | null
          id?: string
          is_builtin?: boolean
          key: string
          name: string
          onboarding_checklist?: NonNullable<Json>
          org_id: string
          required_documents?: NonNullable<Json>
          requires_onboarding?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          created_at?: string
          created_by?: string | null
          default_employment_type?: string | null
          default_pay_package_id?: string | null
          default_permissions?: NonNullable<Json>
          default_role?: string | null
          description?: string | null
          id?: string
          is_builtin?: boolean
          key?: string
          name?: string
          onboarding_checklist?: NonNullable<Json>
          org_id?: string
          required_documents?: NonNullable<Json>
          requires_onboarding?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "positions_default_pay_package_id_fkey"
            columns: ["default_pay_package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          address: string | null
          created_at: string
          deactivated_at: string | null
          default_signing_title: string | null
          email: string | null
          first_name: string | null
          has_completed_onboarding_tour: boolean
          id: string
          last_name: string | null
          onboarding_completed: boolean
          org_id: string | null
          phone: string | null
          requires_onboarding: boolean
          time_display_pref: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          deactivated_at?: string | null
          default_signing_title?: string | null
          email?: string | null
          first_name?: string | null
          has_completed_onboarding_tour?: boolean
          id?: string
          last_name?: string | null
          onboarding_completed?: boolean
          org_id?: string | null
          phone?: string | null
          requires_onboarding?: boolean
          time_display_pref?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          created_at?: string
          deactivated_at?: string | null
          default_signing_title?: string | null
          email?: string | null
          first_name?: string | null
          has_completed_onboarding_tour?: boolean
          id?: string
          last_name?: string | null
          onboarding_completed?: boolean
          org_id?: string | null
          phone?: string | null
          requires_onboarding?: boolean
          time_display_pref?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string
          description: string | null
          discount_amount: number | null
          discount_percentage: number | null
          id: string
          is_global_event: boolean
          max_uses: number | null
          times_used: number
          updated_at: string
          valid_from: string
          valid_until: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          discount_amount?: number | null
          discount_percentage?: number | null
          id?: string
          is_global_event?: boolean
          max_uses?: number | null
          times_used?: number
          updated_at?: string
          valid_from?: string
          valid_until: string
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          discount_amount?: number | null
          discount_percentage?: number | null
          id?: string
          is_global_event?: boolean
          max_uses?: number | null
          times_used?: number
          updated_at?: string
          valid_from?: string
          valid_until?: string
        }
        Relationships: []
      }
      safety_bonus_payouts: {
        Row: {
          archived_by: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          driver_id: string
          earned_amount: number
          id: string
          notes: string | null
          org_id: string
          paid_at: string | null
          paid_in_settlement_id: string | null
          period_end: string
          period_start: string
          safe_miles: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          driver_id: string
          earned_amount?: number
          id?: string
          notes?: string | null
          org_id: string
          paid_at?: string | null
          paid_in_settlement_id?: string | null
          period_end: string
          period_start: string
          safe_miles?: number
          status?: string
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          driver_id?: string
          earned_amount?: number
          id?: string
          notes?: string | null
          org_id?: string
          paid_at?: string | null
          paid_in_settlement_id?: string | null
          period_end?: string
          period_start?: string
          safe_miles?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      safety_bonus_settings: {
        Row: {
          created_at: string
          id: string
          max_bonus_amount: number
          org_id: string
          period_length_days: number
          requires_zero_accidents: boolean
          requires_zero_csa_points: boolean
          requires_zero_service_failures: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_bonus_amount?: number
          org_id: string
          period_length_days?: number
          requires_zero_accidents?: boolean
          requires_zero_csa_points?: boolean
          requires_zero_service_failures?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          max_bonus_amount?: number
          org_id?: string
          period_length_days?: number
          requires_zero_accidents?: boolean
          requires_zero_csa_points?: boolean
          requires_zero_service_failures?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      safety_bonus_tiers: {
        Row: {
          created_at: string
          id: string
          max_miles: number | null
          min_miles: number
          org_id: string
          rate_per_mile: number
          setting_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_miles?: number | null
          min_miles: number
          org_id: string
          rate_per_mile?: number
          setting_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          max_miles?: number | null
          min_miles?: number
          org_id?: string
          rate_per_mile?: number
          setting_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "safety_bonus_tiers_setting_id_fkey"
            columns: ["setting_id"]
            isOneToOne: false
            referencedRelation: "safety_bonus_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_files: {
        Row: {
          archived_at: string | null
          created_at: string
          doc_date: string | null
          expires_on: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          kind: string
          note: string | null
          org_id: string
          subject_id: string
          subject_type: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          doc_date?: string | null
          expires_on?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          kind: string
          note?: string | null
          org_id: string
          subject_id: string
          subject_type: string
          uploaded_by?: string | null
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          doc_date?: string | null
          expires_on?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          kind?: string
          note?: string | null
          org_id?: string
          subject_id?: string
          subject_type?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "safety_files_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_files_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "safety_files_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      service_schedules: {
        Row: {
          created_at: string
          id: string
          interval_days: number | null
          interval_miles: number | null
          last_performed_date: string | null
          last_performed_miles: number | null
          org_id: string | null
          profile_service_id: string | null
          service_name: string
          truck_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          interval_days?: number | null
          interval_miles?: number | null
          last_performed_date?: string | null
          last_performed_miles?: number | null
          org_id?: string | null
          profile_service_id?: string | null
          service_name: string
          truck_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          interval_days?: number | null
          interval_miles?: number | null
          last_performed_date?: string | null
          last_performed_miles?: number | null
          org_id?: string | null
          profile_service_id?: string | null
          service_name?: string
          truck_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "service_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_schedules_profile_service_id_fkey"
            columns: ["profile_service_id"]
            isOneToOne: false
            referencedRelation: "manufacturer_pm_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_schedules_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      settlement_discrepancies: {
        Row: {
          actual_amount: number
          created_at: string
          created_by: string | null
          delta_amount: number
          detail: string | null
          expected_amount: number
          id: string
          load_id: string | null
          org_id: string
          reason_code: string
          resolved_at: string | null
          resolved_by: string | null
          settlement_id: string | null
          trip_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_amount?: number
          created_at?: string
          created_by?: string | null
          delta_amount?: number
          detail?: string | null
          expected_amount?: number
          id?: string
          load_id?: string | null
          org_id: string
          reason_code: string
          resolved_at?: string | null
          resolved_by?: string | null
          settlement_id?: string | null
          trip_number?: string | null
          updated_at?: string
        }
        Update: {
          actual_amount?: number
          created_at?: string
          created_by?: string | null
          delta_amount?: number
          detail?: string | null
          expected_amount?: number
          id?: string
          load_id?: string | null
          org_id?: string
          reason_code?: string
          resolved_at?: string | null
          resolved_by?: string | null
          settlement_id?: string | null
          trip_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "settlement_discrepancies_load_id_fkey"
            columns: ["load_id"]
            isOneToOne: false
            referencedRelation: "fleet_loads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_discrepancies_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "driver_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      settlement_line_items: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string
          id: string
          load_id: string | null
          org_id: string | null
          settlement_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          description: string
          id?: string
          load_id?: string | null
          org_id?: string | null
          settlement_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string
          id?: string
          load_id?: string | null
          org_id?: string | null
          settlement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "settlement_line_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_line_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "settlement_line_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_line_items_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      settlement_pay_snapshots: {
        Row: {
          assignment_id: string | null
          created_at: string
          created_by: string | null
          driver_id: string | null
          id: string
          lines: NonNullable<Json>
          org_id: string
          override_id: string | null
          package_id: string | null
          package_name: string | null
          settlement_id: string
          snapshot: NonNullable<Json>
          totals: NonNullable<Json>
          version_id: string | null
          version_number: number | null
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          id?: string
          lines: NonNullable<Json>
          org_id: string
          override_id?: string | null
          package_id?: string | null
          package_name?: string | null
          settlement_id: string
          snapshot: NonNullable<Json>
          totals: NonNullable<Json>
          version_id?: string | null
          version_number?: number | null
        }
        Update: {
          assignment_id?: string | null
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          id?: string
          lines?: NonNullable<Json>
          org_id?: string
          override_id?: string | null
          package_id?: string | null
          package_name?: string | null
          settlement_id?: string
          snapshot?: NonNullable<Json>
          totals?: NonNullable<Json>
          version_id?: string | null
          version_number?: number | null
        }
        Relationships: []
      }
      settlements: {
        Row: {
          archived_by: string | null
          cash_advances: number | null
          cpp_benefits: number | null
          created_at: string
          deleted_at: string | null
          driver_id: string
          driver_pay: number
          escrow_deduction: number | null
          fuel_advances: number | null
          gross_revenue: number
          id: string
          insurance_liability: number | null
          lcn_satellite_fees: number | null
          net_pay: number | null
          notes: string | null
          org_id: string | null
          other_deductions: number | null
          pdf_url: string | null
          period_end: string
          period_start: string
          plates_permits: number | null
          prepass_scale_fees: number | null
          status: string
          trailer_rental: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          cash_advances?: number | null
          cpp_benefits?: number | null
          created_at?: string
          deleted_at?: string | null
          driver_id: string
          driver_pay?: number
          escrow_deduction?: number | null
          fuel_advances?: number | null
          gross_revenue?: number
          id?: string
          insurance_liability?: number | null
          lcn_satellite_fees?: number | null
          net_pay?: number | null
          notes?: string | null
          org_id?: string | null
          other_deductions?: number | null
          pdf_url?: string | null
          period_end: string
          period_start: string
          plates_permits?: number | null
          prepass_scale_fees?: number | null
          status?: string
          trailer_rental?: number | null
          updated_at?: string
        }
        Update: {
          archived_by?: string | null
          cash_advances?: number | null
          cpp_benefits?: number | null
          created_at?: string
          deleted_at?: string | null
          driver_id?: string
          driver_pay?: number
          escrow_deduction?: number | null
          fuel_advances?: number | null
          gross_revenue?: number
          id?: string
          insurance_liability?: number | null
          lcn_satellite_fees?: number | null
          net_pay?: number | null
          notes?: string | null
          org_id?: string | null
          other_deductions?: number | null
          pdf_url?: string | null
          period_end?: string
          period_start?: string
          plates_permits?: number | null
          prepass_scale_fees?: number | null
          status?: string
          trailer_rental?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "settlements_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlements_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "settlements_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_entries: {
        Row: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          created_at: string
          ended_at: string | null
          id: string
          meal_minutes: number
          meal_started_at: string | null
          needs_review: boolean
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          auto_stopped?: boolean
          created_at?: string
          ended_at?: string | null
          id?: string
          meal_minutes?: number
          meal_started_at?: string | null
          needs_review?: boolean
          org_id: string
          started_at?: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          auto_stopped?: boolean
          created_at?: string
          ended_at?: string | null
          id?: string
          meal_minutes?: number
          meal_started_at?: string | null
          needs_review?: boolean
          org_id?: string
          started_at?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      staff_pay_statements: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          archived_at: string | null
          archived_by: string | null
          assignment_id: string | null
          created_at: string
          created_by: string | null
          deductions: number
          gross_pay: number
          id: string
          lines: NonNullable<Json>
          net_pay: number
          non_taxable: number
          note: string | null
          org_id: string
          package_id: string | null
          package_name: string | null
          paid_at: string | null
          paid_by: string | null
          period_end: string
          period_start: string
          snapshot: Json | null
          status: string
          tax_calculation: Json | null
          tax_withholding: number
          updated_at: string
          user_id: string
          version_id: string | null
          version_number: number | null
          week: Json | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          archived_at?: string | null
          archived_by?: string | null
          assignment_id?: string | null
          created_at?: string
          created_by?: string | null
          deductions?: number
          gross_pay?: number
          id?: string
          lines?: NonNullable<Json>
          net_pay?: number
          non_taxable?: number
          note?: string | null
          org_id: string
          package_id?: string | null
          package_name?: string | null
          paid_at?: string | null
          paid_by?: string | null
          period_end: string
          period_start: string
          snapshot?: Json | null
          status?: string
          tax_calculation?: Json | null
          tax_withholding?: number
          updated_at?: string
          user_id: string
          version_id?: string | null
          version_number?: number | null
          week?: Json | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          archived_at?: string | null
          archived_by?: string | null
          assignment_id?: string | null
          created_at?: string
          created_by?: string | null
          deductions?: number
          gross_pay?: number
          id?: string
          lines?: NonNullable<Json>
          net_pay?: number
          non_taxable?: number
          note?: string | null
          org_id?: string
          package_id?: string | null
          package_name?: string | null
          paid_at?: string | null
          paid_by?: string | null
          period_end?: string
          period_start?: string
          snapshot?: Json | null
          status?: string
          tax_calculation?: Json | null
          tax_withholding?: number
          updated_at?: string
          user_id?: string
          version_id?: string | null
          version_number?: number | null
          week?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "staff_pay_statements_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pay_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      state_tax_configurations: {
        Row: {
          agency_notes: string | null
          created_at: string
          deposit_frequency: string | null
          has_state_income_tax: boolean
          id: string
          org_id: string
          sit_account_number: string | null
          sit_rate: number
          state_code: string
          suta_account_number: string | null
          suta_rate: number
          suta_wage_base: number
          tax_year: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_notes?: string | null
          created_at?: string
          deposit_frequency?: string | null
          has_state_income_tax?: boolean
          id?: string
          org_id: string
          sit_account_number?: string | null
          sit_rate?: number
          state_code: string
          suta_account_number?: string | null
          suta_rate?: number
          suta_wage_base?: number
          tax_year?: number
          updated_at?: string
        }
        Update: {
          agency_notes?: string | null
          created_at?: string
          deposit_frequency?: string | null
          has_state_income_tax?: boolean
          id?: string
          org_id?: string
          sit_account_number?: string | null
          sit_rate?: number
          state_code?: string
          suta_account_number?: string | null
          suta_rate?: number
          suta_wage_base?: number
          tax_year?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "state_tax_configurations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "state_tax_configurations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "state_tax_configurations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_plans: {
        Row: {
          base_price_annual: number
          base_price_monthly: number
          created_at: string
          features_json: Json | null
          id: string
          is_active: boolean
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_price_annual?: number
          base_price_monthly?: number
          created_at?: string
          features_json?: Json | null
          id?: string
          is_active?: boolean
          tier: string
          updated_at?: string
        }
        Update: {
          base_price_annual?: number
          base_price_monthly?: number
          created_at?: string
          features_json?: Json | null
          id?: string
          is_active?: boolean
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      super_admins: {
        Row: {
          created_at: string
          original_org_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          original_org_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          original_org_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tax_documents: {
        Row: {
          created_at: string
          document_type: string
          driver_id: string
          file_path: string
          id: string
          org_id: string
          status: string
          tax_year: number
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type?: string
          driver_id: string
          file_path: string
          id?: string
          org_id: string
          status?: string
          tax_year: number
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_type?: string
          driver_id?: string
          file_path?: string
          id?: string
          org_id?: string
          status?: string
          tax_year?: number
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_documents_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tax_documents_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_filing_completions: {
        Row: {
          confirmation_reference: string | null
          created_at: string
          exempt_reason: string | null
          filed_by: string | null
          filed_on: string | null
          form_key: string
          id: string
          is_exempt: boolean
          org_id: string
        }
        ComputedFields: never
        Insert: {
          confirmation_reference?: string | null
          created_at?: string
          exempt_reason?: string | null
          filed_by?: string | null
          filed_on?: string | null
          form_key: string
          id?: string
          is_exempt?: boolean
          org_id: string
        }
        Update: {
          confirmation_reference?: string | null
          created_at?: string
          exempt_reason?: string | null
          filed_by?: string | null
          filed_on?: string | null
          form_key?: string
          id?: string
          is_exempt?: boolean
          org_id?: string
        }
        Relationships: []
      }
      tax_withholding_ledger: {
        Row: {
          additional_medicare: number
          created_at: string
          ee_medicare: number
          ee_social_security: number
          employer_medicare: number
          er_social_security: number
          federal_income_withholding: number
          fl_reemployment: number
          id: string
          ledger_id: string
          org_id: string
          state_code: string | null
          state_sit: number
          state_suta: number
          tx_twc_unemployment: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          additional_medicare?: number
          created_at?: string
          ee_medicare?: number
          ee_social_security?: number
          employer_medicare?: number
          er_social_security?: number
          federal_income_withholding?: number
          fl_reemployment?: number
          id?: string
          ledger_id: string
          org_id: string
          state_code?: string | null
          state_sit?: number
          state_suta?: number
          tx_twc_unemployment?: number
          updated_at?: string
        }
        Update: {
          additional_medicare?: number
          created_at?: string
          ee_medicare?: number
          ee_social_security?: number
          employer_medicare?: number
          er_social_security?: number
          federal_income_withholding?: number
          fl_reemployment?: number
          id?: string
          ledger_id?: string
          org_id?: string
          state_code?: string | null
          state_sit?: number
          state_suta?: number
          tx_twc_unemployment?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_withholding_ledger_ledger_id_fkey"
            columns: ["ledger_id"]
            isOneToOne: true
            referencedRelation: "internal_payroll_ledger"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_year_configs: {
        Row: {
          additional_medicare_rate: number
          additional_medicare_threshold: number
          created_at: string
          dependent_credit_other: number
          dependent_credit_qualifying_child: number
          fit_tables: NonNullable<Json>
          fit_tables_multiple_jobs: NonNullable<Json>
          futa_rate: number
          futa_wage_base: number
          id: string
          is_locked: boolean
          medicare_rate: number
          org_id: string
          social_security_rate: number
          social_security_wage_base: number
          standard_deduction: NonNullable<Json>
          tax_year: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          additional_medicare_rate?: number
          additional_medicare_threshold?: number
          created_at?: string
          dependent_credit_other?: number
          dependent_credit_qualifying_child?: number
          fit_tables?: NonNullable<Json>
          fit_tables_multiple_jobs?: NonNullable<Json>
          futa_rate?: number
          futa_wage_base?: number
          id?: string
          is_locked?: boolean
          medicare_rate?: number
          org_id: string
          social_security_rate?: number
          social_security_wage_base?: number
          standard_deduction?: NonNullable<Json>
          tax_year: number
          updated_at?: string
        }
        Update: {
          additional_medicare_rate?: number
          additional_medicare_threshold?: number
          created_at?: string
          dependent_credit_other?: number
          dependent_credit_qualifying_child?: number
          fit_tables?: NonNullable<Json>
          fit_tables_multiple_jobs?: NonNullable<Json>
          futa_rate?: number
          futa_wage_base?: number
          id?: string
          is_locked?: boolean
          medicare_rate?: number
          org_id?: string
          social_security_rate?: number
          social_security_wage_base?: number
          standard_deduction?: NonNullable<Json>
          tax_year?: number
          updated_at?: string
        }
        Relationships: []
      }
      time_edit_log: {
        Row: {
          action: string
          created_at: string
          edited_by: string | null
          entry_id: string
          id: string
          kind: string
          new_ended: string | null
          new_started: string | null
          old_ended: string | null
          old_started: string | null
          org_id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          edited_by?: string | null
          entry_id: string
          id?: string
          kind: string
          new_ended?: string | null
          new_started?: string | null
          old_ended?: string | null
          old_started?: string | null
          org_id: string
          reason?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          edited_by?: string | null
          entry_id?: string
          id?: string
          kind?: string
          new_ended?: string | null
          new_started?: string | null
          old_ended?: string | null
          old_started?: string | null
          org_id?: string
          reason?: string | null
        }
        Relationships: []
      }
      time_off_entries: {
        Row: {
          archived_at: string | null
          created_at: string
          created_by: string | null
          effective_date: string
          entry_type: string
          hours: number
          id: string
          kind: string
          note: string | null
          org_id: string
          source_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          effective_date: string
          entry_type: string
          hours: number
          id?: string
          kind: string
          note?: string | null
          org_id: string
          source_id?: string | null
          user_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          effective_date?: string
          entry_type?: string
          hours?: number
          id?: string
          kind?: string
          note?: string | null
          org_id?: string
          source_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_off_entries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_off_entries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "time_off_entries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      trailer_assignments: {
        Row: {
          assigned_at: string
          created_at: string
          driver_id: string | null
          id: string
          org_id: string | null
          released_at: string | null
          trailer_id: string
          truck_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          created_at?: string
          driver_id?: string | null
          id?: string
          org_id?: string | null
          released_at?: string | null
          trailer_id: string
          truck_id?: string | null
        }
        Update: {
          assigned_at?: string
          created_at?: string
          driver_id?: string | null
          id?: string
          org_id?: string | null
          released_at?: string | null
          trailer_id?: string
          truck_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trailer_assignments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trailer_assignments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "trailer_assignments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trailer_assignments_trailer_id_fkey"
            columns: ["trailer_id"]
            isOneToOne: false
            referencedRelation: "trailers"
            referencedColumns: ["id"]
          },
        ]
      }
      trailers: {
        Row: {
          archived_by: string | null
          created_at: string
          current_driver_id: string | null
          deleted_at: string | null
          id: string
          last_inspection_date: string | null
          license_plate: string | null
          license_plate_state: string | null
          make: string | null
          model: string | null
          monthly_payment: number | null
          next_inspection_date: string | null
          notes: string | null
          org_id: string | null
          owned_or_leased: string | null
          status: string
          trailer_type: string
          unit_number: string
          updated_at: string
          vin: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          created_at?: string
          current_driver_id?: string | null
          deleted_at?: string | null
          id?: string
          last_inspection_date?: string | null
          license_plate?: string | null
          license_plate_state?: string | null
          make?: string | null
          model?: string | null
          monthly_payment?: number | null
          next_inspection_date?: string | null
          notes?: string | null
          org_id?: string | null
          owned_or_leased?: string | null
          status?: string
          trailer_type?: string
          unit_number: string
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Update: {
          archived_by?: string | null
          created_at?: string
          current_driver_id?: string | null
          deleted_at?: string | null
          id?: string
          last_inspection_date?: string | null
          license_plate?: string | null
          license_plate_state?: string | null
          make?: string | null
          model?: string | null
          monthly_payment?: number | null
          next_inspection_date?: string | null
          notes?: string | null
          org_id?: string | null
          owned_or_leased?: string | null
          status?: string
          trailer_type?: string
          unit_number?: string
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "trailers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trailers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "trailers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      truck_loan_payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          note: string | null
          org_id: string
          payment_date: string
          truck_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          org_id: string
          payment_date?: string
          truck_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          org_id?: string
          payment_date?: string
          truck_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "truck_loan_payments_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
      truck_stops: {
        Row: {
          amenities: string[] | null
          archived_by: string | null
          brand: string | null
          city: string | null
          created_at: string
          deleted_at: string | null
          fetched_at: string
          id: string
          latitude: number
          longitude: number
          name: string
          org_id: string | null
          osm_id: number
          source: string | null
          state: string
        }
        ComputedFields: never
        Insert: {
          amenities?: string[] | null
          archived_by?: string | null
          brand?: string | null
          city?: string | null
          created_at?: string
          deleted_at?: string | null
          fetched_at?: string
          id?: string
          latitude: number
          longitude: number
          name: string
          org_id?: string | null
          osm_id: number
          source?: string | null
          state: string
        }
        Update: {
          amenities?: string[] | null
          archived_by?: string | null
          brand?: string | null
          city?: string | null
          created_at?: string
          deleted_at?: string | null
          fetched_at?: string
          id?: string
          latitude?: number
          longitude?: number
          name?: string
          org_id?: string | null
          osm_id?: number
          source?: string | null
          state?: string
        }
        Relationships: []
      }
      trucks: {
        Row: {
          archived_by: string | null
          created_at: string
          current_driver_id: string | null
          current_odometer: number | null
          deleted_at: string | null
          down_payment: number | null
          duty_cycle: string
          engine_make: string | null
          engine_model: string | null
          financing_fees: number | null
          id: string
          interest_rate: number | null
          last_120_inspection_date: string | null
          last_120_inspection_miles: number | null
          lender_name: string | null
          license_plate: string | null
          license_plate_state: string | null
          loan_balance: number | null
          loan_start_date: string | null
          loan_term_months: number | null
          make: string | null
          model: string | null
          monthly_payment: number | null
          next_inspection_date: string | null
          org_id: string
          original_loan_amount: number | null
          purchase_mileage: number | null
          status: string
          transmission: string | null
          unit_number: string
          updated_at: string
          vin: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          created_at?: string
          current_driver_id?: string | null
          current_odometer?: number | null
          deleted_at?: string | null
          down_payment?: number | null
          duty_cycle?: string
          engine_make?: string | null
          engine_model?: string | null
          financing_fees?: number | null
          id?: string
          interest_rate?: number | null
          last_120_inspection_date?: string | null
          last_120_inspection_miles?: number | null
          lender_name?: string | null
          license_plate?: string | null
          license_plate_state?: string | null
          loan_balance?: number | null
          loan_start_date?: string | null
          loan_term_months?: number | null
          make?: string | null
          model?: string | null
          monthly_payment?: number | null
          next_inspection_date?: string | null
          org_id: string
          original_loan_amount?: number | null
          purchase_mileage?: number | null
          status?: string
          transmission?: string | null
          unit_number: string
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Update: {
          archived_by?: string | null
          created_at?: string
          current_driver_id?: string | null
          current_odometer?: number | null
          deleted_at?: string | null
          down_payment?: number | null
          duty_cycle?: string
          engine_make?: string | null
          engine_model?: string | null
          financing_fees?: number | null
          id?: string
          interest_rate?: number | null
          last_120_inspection_date?: string | null
          last_120_inspection_miles?: number | null
          lender_name?: string | null
          license_plate?: string | null
          license_plate_state?: string | null
          loan_balance?: number | null
          loan_start_date?: string | null
          loan_term_months?: number | null
          make?: string | null
          model?: string | null
          monthly_payment?: number | null
          next_inspection_date?: string | null
          org_id?: string
          original_loan_amount?: number | null
          purchase_mileage?: number | null
          status?: string
          transmission?: string | null
          unit_number?: string
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "trucks_current_driver_id_fkey"
            columns: ["current_driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trucks_current_driver_id_fkey"
            columns: ["current_driver_id"]
            isOneToOne: false
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trucks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trucks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "trucks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      truist_payout_logs: {
        Row: {
          created_at: string
          id: string
          ledger_id: string
          marked_paid_at: string
          net_payout_amount: number
          org_id: string
          processed_by: string | null
          truist_ach_ref_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ledger_id: string
          marked_paid_at?: string
          net_payout_amount?: number
          org_id: string
          processed_by?: string | null
          truist_ach_ref_code: string
        }
        Update: {
          created_at?: string
          id?: string
          ledger_id?: string
          marked_paid_at?: string
          net_payout_amount?: number
          org_id?: string
          processed_by?: string | null
          truist_ach_ref_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "truist_payout_logs_ledger_id_fkey"
            columns: ["ledger_id"]
            isOneToOne: false
            referencedRelation: "internal_payroll_ledger"
            referencedColumns: ["id"]
          },
        ]
      }
      user_area_access: {
        Row: {
          areas: NonNullable<Json>
          changed_by: string | null
          created_at: string
          id: string
          is_active: boolean
          org_id: string
          position_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          areas?: NonNullable<Json>
          changed_by?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          org_id: string
          position_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          areas?: NonNullable<Json>
          changed_by?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          org_id?: string
          position_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_area_access_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_feedback: {
        Row: {
          created_at: string
          description: string
          feedback_type: string
          id: string
          org_id: string | null
          page_url: string | null
          screenshot_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          feedback_type: string
          id?: string
          org_id?: string | null
          page_url?: string | null
          screenshot_url?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          feedback_type?: string
          id?: string
          org_id?: string | null
          page_url?: string | null
          screenshot_url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_feedback_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_feedback_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "user_feedback_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          org_id: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "user_roles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_events: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string
          org_id: string
          photo_path: string | null
          user_id: string | null
          user_name: string | null
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          org_id: string
          photo_path?: string | null
          user_id?: string | null
          user_name?: string | null
          work_order_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          org_id?: string
          photo_path?: string | null
          user_id?: string | null
          user_name?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_events_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_parts: {
        Row: {
          id: string
          logged_at: string
          logged_by: string | null
          logged_by_name: string | null
          org_id: string
          part_id: string | null
          part_name: string
          part_number: string | null
          quantity: number
          unit_cost: number
          voided_at: string | null
          voided_by: string | null
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          logged_at?: string
          logged_by?: string | null
          logged_by_name?: string | null
          org_id: string
          part_id?: string | null
          part_name: string
          part_number?: string | null
          quantity: number
          unit_cost?: number
          voided_at?: string | null
          voided_by?: string | null
          work_order_id: string
        }
        Update: {
          id?: string
          logged_at?: string
          logged_by?: string | null
          logged_by_name?: string | null
          org_id?: string
          part_id?: string | null
          part_name?: string
          part_number?: string | null
          quantity?: number
          unit_cost?: number
          voided_at?: string | null
          voided_by?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_parts_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_tasks: {
        Row: {
          created_at: string
          done_at: string | null
          done_by_name: string | null
          hidden_at: string | null
          id: string
          is_done: boolean
          label: string
          org_id: string
          sort_order: number
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done_at?: string | null
          done_by_name?: string | null
          hidden_at?: string | null
          id?: string
          is_done?: boolean
          label: string
          org_id: string
          sort_order?: number
          work_order_id: string
        }
        Update: {
          created_at?: string
          done_at?: string | null
          done_by_name?: string | null
          hidden_at?: string | null
          id?: string
          is_done?: boolean
          label?: string
          org_id?: string
          sort_order?: number
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_tasks_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_time_entries: {
        Row: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          ended_at: string | null
          id: string
          needs_review: boolean
          note: string | null
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          auto_stopped?: boolean
          ended_at?: string | null
          id?: string
          needs_review?: boolean
          note?: string | null
          org_id: string
          started_at?: string
          user_id: string
          user_name?: string | null
          work_order_id: string
        }
        Update: {
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          auto_stopped?: boolean
          ended_at?: string | null
          id?: string
          needs_review?: boolean
          note?: string | null
          org_id?: string
          started_at?: string
          user_id?: string
          user_name?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_time_entries_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_orders: {
        Row: {
          archived_by: string | null
          assigned_name: string | null
          assigned_to: string | null
          bay: string | null
          blocked_reason: string | null
          completed_at: string | null
          cost_estimate: number | null
          created_at: string
          days_down: number | null
          deleted_at: string | null
          description: string | null
          entry_date: string
          estimated_completion: string | null
          final_cost: number | null
          id: string
          invoice_url: string | null
          is_reimbursable: boolean | null
          notes: string | null
          odometer_reading: number | null
          org_id: string | null
          priority: string
          service_type: string
          service_types: string[] | null
          started_at: string | null
          status: string
          truck_id: string
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          archived_by?: string | null
          assigned_name?: string | null
          assigned_to?: string | null
          bay?: string | null
          blocked_reason?: string | null
          completed_at?: string | null
          cost_estimate?: number | null
          created_at?: string
          days_down?: number | null
          deleted_at?: string | null
          description?: string | null
          entry_date?: string
          estimated_completion?: string | null
          final_cost?: number | null
          id?: string
          invoice_url?: string | null
          is_reimbursable?: boolean | null
          notes?: string | null
          odometer_reading?: number | null
          org_id?: string | null
          priority?: string
          service_type: string
          service_types?: string[] | null
          started_at?: string | null
          status?: string
          truck_id: string
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          archived_by?: string | null
          assigned_name?: string | null
          assigned_to?: string | null
          bay?: string | null
          blocked_reason?: string | null
          completed_at?: string | null
          cost_estimate?: number | null
          created_at?: string
          days_down?: number | null
          deleted_at?: string | null
          description?: string | null
          entry_date?: string
          estimated_completion?: string | null
          final_cost?: number | null
          id?: string
          invoice_url?: string | null
          is_reimbursable?: boolean | null
          notes?: string | null
          odometer_reading?: number | null
          org_id?: string | null
          priority?: string
          service_type?: string
          service_types?: string[] | null
          started_at?: string | null
          status?: string
          truck_id?: string
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "work_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_truck_id_fkey"
            columns: ["truck_id"]
            isOneToOne: false
            referencedRelation: "trucks"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      driver_settings_safe: {
        Row: {
          created_at: string | null
          driver_id: string | null
          goal_type: string | null
          id: string | null
          landstar_username: string | null
          org_id: string | null
          pay_week_start_day: number | null
          target_miles: number | null
          theme_preference: string | null
          updated_at: string | null
          weekly_miles_goal: number | null
          weekly_revenue_goal: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          driver_id?: string | null
          goal_type?: string | null
          id?: string | null
          landstar_username?: string | null
          org_id?: string | null
          pay_week_start_day?: number | null
          target_miles?: number | null
          theme_preference?: string | null
          updated_at?: string | null
          weekly_miles_goal?: number | null
          weekly_revenue_goal?: number | null
        }
        Update: {
          created_at?: string | null
          driver_id?: string | null
          goal_type?: string | null
          id?: string | null
          landstar_username?: string | null
          org_id?: string | null
          pay_week_start_day?: number | null
          target_miles?: number | null
          theme_preference?: string | null
          updated_at?: string | null
          weekly_miles_goal?: number | null
          weekly_revenue_goal?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_settings_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_settings_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "driver_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      drivers_public_view: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          deleted_at: string | null
          email: string | null
          endorsements: string[] | null
          first_name: string | null
          has_twic: boolean | null
          hazmat_expiry: string | null
          hire_date: string | null
          hos_last_updated: string | null
          id: string | null
          last_name: string | null
          license_expiry: string | null
          medical_card_expiry: string | null
          org_id: string | null
          phone: string | null
          remaining_drive_hours: number | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          deleted_at?: string | null
          email?: string | null
          endorsements?: string[] | null
          first_name?: string | null
          has_twic?: boolean | null
          hazmat_expiry?: string | null
          hire_date?: string | null
          hos_last_updated?: string | null
          id?: string | null
          last_name?: string | null
          license_expiry?: string | null
          medical_card_expiry?: string | null
          org_id?: string | null
          phone?: string | null
          remaining_drive_hours?: number | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          deleted_at?: string | null
          email?: string | null
          endorsements?: string[] | null
          first_name?: string | null
          has_twic?: boolean | null
          hazmat_expiry?: string | null
          hire_date?: string | null
          hos_last_updated?: string | null
          id?: string | null
          last_name?: string | null
          license_expiry?: string | null
          medical_card_expiry?: string | null
          org_id?: string | null
          phone?: string | null
          remaining_drive_hours?: number | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drivers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drivers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "drivers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      super_admin_audit_logs: {
        Row: {
          action: string | null
          created_at: string | null
          details: Json | null
          id: string | null
          org_id: string | null
          org_name: string | null
          record_id: string | null
          table_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_infrastructure_stats"
            referencedColumns: ["org_id"]
          },
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "super_admin_organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      super_admin_dashboard_data: {
        Row: {
          signups_30d: number | null
          signups_7d: number | null
          tier_distribution: Json | null
          total_orgs: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      super_admin_infrastructure_stats: {
        Row: {
          document_count: number | null
          driver_count: number | null
          is_active: boolean | null
          load_count: number | null
          org_id: string | null
          org_name: string | null
          storage_connected: boolean | null
          storage_connected_at: string | null
          storage_provider: string | null
          truck_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      super_admin_organizations: {
        Row: {
          applied_promo_code_id: string | null
          banner_url: string | null
          complimentary_ends_at: string | null
          created_at: string | null
          dot_number: string | null
          factoring_enabled: boolean | null
          factoring_provider_name: string | null
          id: string | null
          is_active: boolean | null
          is_complimentary: boolean | null
          logo_url: string | null
          mc_number: string | null
          name: string | null
          primary_color: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_period_end: string | null
          subscription_status: string | null
          subscription_tier: string | null
          tms_mode: string | null
          trial_ends_at: string | null
          updated_at: string | null
          user_count: number | null
        }
        ComputedFields: never
        Insert: {
          applied_promo_code_id?: string | null
          banner_url?: string | null
          complimentary_ends_at?: string | null
          created_at?: string | null
          dot_number?: string | null
          factoring_enabled?: boolean | null
          factoring_provider_name?: string | null
          id?: string | null
          is_active?: boolean | null
          is_complimentary?: boolean | null
          logo_url?: string | null
          mc_number?: string | null
          name?: string | null
          primary_color?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_period_end?: string | null
          subscription_status?: string | null
          subscription_tier?: string | null
          tms_mode?: string | null
          trial_ends_at?: string | null
          updated_at?: string | null
          user_count?: never
        }
        Update: {
          applied_promo_code_id?: string | null
          banner_url?: string | null
          complimentary_ends_at?: string | null
          created_at?: string | null
          dot_number?: string | null
          factoring_enabled?: boolean | null
          factoring_provider_name?: string | null
          id?: string | null
          is_active?: boolean | null
          is_complimentary?: boolean | null
          logo_url?: string | null
          mc_number?: string | null
          name?: string | null
          primary_color?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_period_end?: string | null
          subscription_status?: string | null
          subscription_tier?: string | null
          tms_mode?: string | null
          trial_ends_at?: string | null
          updated_at?: string | null
          user_count?: never
        }
        Relationships: [
          {
            foreignKeyName: "organizations_applied_promo_code_id_fkey"
            columns: ["applied_promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      super_admin_usage_metrics: {
        Row: {
          loads_per_day_30d: Json | null
          total_agency_loads: number | null
          total_drivers: number | null
          total_fleet_loads: number | null
          total_trailers: number | null
          total_trucks: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      _pay_package_snapshot: { Args: { _package_id: string }; Returns: Json }
      apply_hire_plan_for: {
        Args: { _driver?: string; _email: string; _org: string; _user: string }
        Returns: boolean
      }
      archive_record: {
        Args: { _id: string; _table: string }
        Returns: undefined
      }
      assign_pay_package: {
        Args: {
          _driver_id: string
          _note?: string
          _package_id: string
          _start: string
          _user_id: string
        }
        Returns: {
          created_at: string
          created_by: string | null
          driver_id: string | null
          effective_end: string | null
          effective_start: string
          id: string
          note: string | null
          org_id: string
          package_id: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "driver_pay_package_assignments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      assign_position: {
        Args: {
          _driver_id: string
          _note: string
          _position_id: string
          _start: string
          _user_id: string
        }
        Returns: {
          checklist_progress: NonNullable<Json>
          created_at: string
          created_by: string | null
          driver_id: string | null
          effective_end: string | null
          effective_start: string
          id: string
          note: string | null
          org_id: string
          position_id: string
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "position_assignments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      auto_cleanup_empty_orgs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      can_manage_pay_packages: { Args: { _uid: string }; Returns: boolean }
      can_sign_document_step: {
        Args: { _instance_id: string; _step: number }
        Returns: boolean
      }
      can_view_pay_package: { Args: { _package_id: string }; Returns: boolean }
      can_view_position: { Args: { _position_id: string }; Returns: boolean }
      can_view_shop: { Args: { _uid: string }; Returns: boolean }
      can_work_shop: { Args: { _uid: string }; Returns: boolean }
      complete_my_staff_onboarding: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      create_audit_log: {
        Args: {
          p_action: string
          p_details?: Json
          p_ip_address?: string
          p_record_id?: string
          p_table_name: string
          p_user_id: string
        }
        Returns: string
      }
      create_onboarding_org:
        | { Args: { _name: string; _tier?: string }; Returns: string }
        | {
            Args: { _name: string; _tier?: string; _tms_mode?: string }
            Returns: string
          }
      current_org_has_feature: { Args: { _feature: string }; Returns: boolean }
      current_org_is_active: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      deactivate_user: { Args: { _user_id: string }; Returns: undefined }
      employee_write_org: { Args: { _employee_id: string }; Returns: string }
      ensure_employee: {
        Args: {
          _email: string
          _first: string
          _last: string
          _org: string
          _user: string
        }
        Returns: string
      }
      ensure_my_employee: { Args: Record<PropertyKey, never>; Returns: string }
      generate_driver_settlements: {
        Args: {
          _driver_ids: string[]
          _payment_date: string
          _period_end: string
          _period_start: string
        }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          archived_by: string | null
          created_at: string
          deductions: number
          deleted_at: string | null
          driver_id: string
          escrow_credited_amount: number
          generated_at: string
          generated_by: string | null
          gross_pay: number
          id: string
          net_pay: number | null
          notes: string | null
          org_id: string
          paid_at: string | null
          payment_date: string | null
          period_end: string
          period_start: string
          reimbursements: number
          status: string
          tax_calculation: Json | null
          tax_override_by: string | null
          tax_override_reason: string | null
          tax_withholding: number
          updated_at: string
          ytd_deductions: number
          ytd_gross: number
          ytd_net: number
          ytd_reimbursements: number
        }[]
        SetofOptions: {
          from: "*"
          to: "driver_settlements"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      generate_safety_bonus_payouts: {
        Args: { _period_start: string }
        Returns: {
          driver_id: string
          earned_amount: number
          safe_miles: number
          status: string
        }[]
      }
      get_1099_totals: {
        Args: { _year: number }
        Returns: {
          address: string
          business_name: string
          driver_id: string
          fed_tax_withheld_box4: number
          first_name: string
          last_name: string
          legal_name: string
          nonemployee_comp_box1: number
          state_tax_withheld_box5: number
          tax_state: string
          tin_last4: string
        }[]
      }
      get_driver_banking: {
        Args: { _driver_id: string }
        Returns: {
          account_number: string
          account_number_last4: string
          account_type: string
          bank_name: string
          routing_number: string
          updated_at: string
        }[]
      }
      get_driver_id_for_user: { Args: { _user_id: string }; Returns: string }
      get_driver_ssn: { Args: { _driver_id: string }; Returns: string }
      get_driver_tin: {
        Args: { _driver_id: string }
        Returns: {
          business_name: string
          legal_name: string
          tin: string
          tin_type: string
        }[]
      }
      get_employee_id_for_user: { Args: { _user_id: string }; Returns: string }
      get_employee_ssn: { Args: { _employee_id: string }; Returns: string }
      get_public_load_by_tracking: {
        Args: { _tracking_id: string }
        Returns: Json
      }
      get_run_bank_details: {
        Args: { _run_id: string }
        Returns: {
          account_number: string
          account_type: string
          bank_name: string
          item_id: string
          routing_number: string
        }[]
      }
      get_run_bank_status: {
        Args: { _run_id: string }
        Returns: {
          account_last4: string
          account_type: string
          bank_name: string
          item_id: string
        }[]
      }
      get_user_org_id: { Args: { _user_id: string }; Returns: string }
      get_user_role: { Args: { _user_id: string }; Returns: string }
      get_w2_totals: {
        Args: { _year: number }
        Returns: {
          driver_id: string
          first_name: string
          fit_box2: number
          has_i9: boolean
          has_state_tax: boolean
          has_w4: boolean
          i9_address: string
          i9_full_name: string
          last_name: string
          medicare_tax_box6: number
          medicare_wages_box5: number
          ss_tax_box4: number
          ss_wages_box3: number
          state_tax_box17: number
          state_wages_box16: number
          tax_state: string
          wages_box1: number
        }[]
      }
      gusto_get_tokens: {
        Args: { _org_id: string }
        Returns: {
          access_token: string
          gusto_company_uuid: string
          onboarding_status: string
          refresh_token: string
          token_expires_at: string
        }[]
      }
      gusto_set_tokens: {
        Args: {
          _access_token: string
          _company_uuid: string
          _onboarding_status?: string
          _org_id: string
          _refresh_token: string
          _token_expires_at: string
        }
        Returns: undefined
      }
      has_admin_access: { Args: { _user_id: string }; Returns: boolean }
      has_archive_access: {
        Args: { _table: string; _user_id: string }
        Returns: boolean
      }
      has_area: { Args: { _area: string; _uid: string }; Returns: boolean }
      has_operations_access: { Args: { _user_id: string }; Returns: boolean }
      has_payroll_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_safety_access: { Args: { _user_id: string }; Returns: boolean }
      holds_pay_package: { Args: { _package_id: string }; Returns: boolean }
      holds_position: { Args: { _position_id: string }; Returns: boolean }
      is_own_deduction_payee: { Args: { _payee_id: string }; Returns: boolean }
      is_own_pay_target: {
        Args: { _driver_id: string; _user_id: string }
        Returns: boolean
      }
      is_own_payee_key: { Args: { _key: string }; Returns: boolean }
      is_own_payroll_ledger: { Args: { _ledger_id: string }; Returns: boolean }
      is_owner: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      my_employee_type: { Args: Record<PropertyKey, never>; Returns: string }
      parse_legacy_time: { Args: { _t: string }; Returns: string }
      pay_run_needs_owner_approval: {
        Args: { _run_id: string }
        Returns: boolean
      }
      post_due_truck_loan_payments: {
        Args: { p_today?: string; p_truck_id?: string }
        Returns: {
          amount: number
          payment_date: string
          truck_id: string
          unit_number: string
        }[]
      }
      reactivate_user: { Args: { _user_id: string }; Returns: undefined }
      recalc_settlement_totals: {
        Args: { _settlement_id: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          archived_by: string | null
          created_at: string
          deductions: number
          deleted_at: string | null
          driver_id: string
          escrow_credited_amount: number
          generated_at: string
          generated_by: string | null
          gross_pay: number
          id: string
          net_pay: number | null
          notes: string | null
          org_id: string
          paid_at: string | null
          payment_date: string | null
          period_end: string
          period_start: string
          reimbursements: number
          status: string
          tax_calculation: Json | null
          tax_override_by: string | null
          tax_override_reason: string | null
          tax_withholding: number
          updated_at: string
          ytd_deductions: number
          ytd_gross: number
          ytd_net: number
          ytd_reimbursements: number
        }
        SetofOptions: {
          from: "*"
          to: "driver_settlements"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reset_driver_onboarding: {
        Args: { _driver_id: string }
        Returns: undefined
      }
      reset_staff_onboarding: { Args: { _user_id: string }; Returns: undefined }
      restore_record: {
        Args: { _id: string; _table: string }
        Returns: undefined
      }
      save_my_employee_profile: {
        Args: {
          _address: string
          _emergency_name: string
          _emergency_phone: string
          _emergency_relationship: string
          _phone: string
        }
        Returns: string
      }
      save_pay_package: {
        Args: {
          _components: Json
          _note?: string
          _package: Json
          _package_id: string
        }
        Returns: {
          archived_at: string | null
          archived_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          effective_end: string | null
          effective_start: string | null
          id: string
          is_active: boolean
          name: string
          org_id: string
          position_type: string
          updated_at: string
          version_number: number
        }
        SetofOptions: {
          from: "*"
          to: "pay_packages"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      seed_state_tax_configurations: {
        Args: { _org_id: string }
        Returns: undefined
      }
      set_checklist_item: {
        Args: { _assignment_id: string; _done: boolean; _item_id: string }
        Returns: {
          checklist_progress: NonNullable<Json>
          created_at: string
          created_by: string | null
          driver_id: string | null
          effective_end: string | null
          effective_start: string
          id: string
          note: string | null
          org_id: string
          position_id: string
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "position_assignments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_pay_package_archived: {
        Args: { _archived: boolean; _package_id: string }
        Returns: {
          archived_at: string | null
          archived_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          effective_end: string | null
          effective_start: string | null
          id: string
          is_active: boolean
          name: string
          org_id: string
          position_type: string
          updated_at: string
          version_number: number
        }
        SetofOptions: {
          from: "*"
          to: "pay_packages"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_position_archived: {
        Args: { _archived: boolean; _position_id: string }
        Returns: {
          archived_at: string | null
          archived_by: string | null
          created_at: string
          created_by: string | null
          default_employment_type: string | null
          default_pay_package_id: string | null
          default_permissions: NonNullable<Json>
          default_role: string | null
          description: string | null
          id: string
          is_builtin: boolean
          key: string
          name: string
          onboarding_checklist: NonNullable<Json>
          org_id: string
          required_documents: NonNullable<Json>
          requires_onboarding: boolean
          sort_order: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "positions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_staff_pay_statement_status: {
        Args: { _action: string; _id: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          archived_at: string | null
          archived_by: string | null
          assignment_id: string | null
          created_at: string
          created_by: string | null
          deductions: number
          gross_pay: number
          id: string
          lines: NonNullable<Json>
          net_pay: number
          non_taxable: number
          note: string | null
          org_id: string
          package_id: string | null
          package_name: string | null
          paid_at: string | null
          paid_by: string | null
          period_end: string
          period_start: string
          snapshot: Json | null
          status: string
          tax_calculation: Json | null
          tax_withholding: number
          updated_at: string
          user_id: string
          version_id: string | null
          version_number: number | null
          week: Json | null
        }
        SetofOptions: {
          from: "*"
          to: "staff_pay_statements"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_user_area_access: {
        Args: {
          _active: boolean
          _areas: Json
          _position_id?: string
          _user_id: string
        }
        Returns: {
          areas: NonNullable<Json>
          changed_by: string | null
          created_at: string
          id: string
          is_active: boolean
          org_id: string
          position_id: string | null
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "user_area_access"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shift_clock_in: {
        Args: { _user_name?: string }
        Returns: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          created_at: string
          ended_at: string | null
          id: string
          meal_minutes: number
          meal_started_at: string | null
          needs_review: boolean
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
        }
        SetofOptions: {
          from: "*"
          to: "shift_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shift_clock_out: {
        Args: Record<PropertyKey, never>
        Returns: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          created_at: string
          ended_at: string | null
          id: string
          meal_minutes: number
          meal_started_at: string | null
          needs_review: boolean
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
        }
        SetofOptions: {
          from: "*"
          to: "shift_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shift_meal_end: {
        Args: Record<PropertyKey, never>
        Returns: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          created_at: string
          ended_at: string | null
          id: string
          meal_minutes: number
          meal_started_at: string | null
          needs_review: boolean
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
        }
        SetofOptions: {
          from: "*"
          to: "shift_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shift_meal_start: {
        Args: Record<PropertyKey, never>
        Returns: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          created_at: string
          ended_at: string | null
          id: string
          meal_minutes: number
          meal_started_at: string | null
          needs_review: boolean
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
        }
        SetofOptions: {
          from: "*"
          to: "shift_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shop_close_stale_clocks: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      shop_edit_time: {
        Args: {
          _ended: string
          _id: string
          _kind: string
          _meal_minutes: number
          _reason: string
          _started: string
        }
        Returns: undefined
      }
      shop_log_part: {
        Args: {
          _part_id: string
          _quantity: number
          _user_name?: string
          _work_order_id: string
        }
        Returns: {
          id: string
          logged_at: string
          logged_by: string | null
          logged_by_name: string | null
          org_id: string
          part_id: string | null
          part_name: string
          part_number: string | null
          quantity: number
          unit_cost: number
          voided_at: string | null
          voided_by: string | null
          work_order_id: string
        }
        SetofOptions: {
          from: "*"
          to: "work_order_parts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shop_review_time: {
        Args: { _action: string; _id: string; _kind: string; _reason: string }
        Returns: undefined
      }
      shop_start_timer: {
        Args: { _user_name?: string; _work_order_id: string }
        Returns: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          ended_at: string | null
          id: string
          needs_review: boolean
          note: string | null
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
          work_order_id: string
        }
        SetofOptions: {
          from: "*"
          to: "work_order_time_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shop_stop_timer: {
        Args: { _user_name?: string }
        Returns: {
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          auto_stopped: boolean
          ended_at: string | null
          id: string
          needs_review: boolean
          note: string | null
          org_id: string
          started_at: string
          user_id: string
          user_name: string | null
          work_order_id: string
        }
        SetofOptions: {
          from: "*"
          to: "work_order_time_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      shop_void_part: {
        Args: { _id: string; _user_name?: string }
        Returns: {
          id: string
          logged_at: string
          logged_by: string | null
          logged_by_name: string | null
          org_id: string
          part_id: string | null
          part_name: string
          part_number: string | null
          quantity: number
          unit_cost: number
          voided_at: string | null
          voided_by: string | null
          work_order_id: string
        }
        SetofOptions: {
          from: "*"
          to: "work_order_parts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      state_to_iana: { Args: { _location: string }; Returns: string }
      storage_user_same_org: {
        Args: { folder_owner_id: string }
        Returns: boolean
      }
      super_admin_delete_org: {
        Args: { target_org_id: string }
        Returns: undefined
      }
      super_admin_end_beta: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      super_admin_get_owner_email: {
        Args: { target_org_id: string }
        Returns: string
      }
      super_admin_impersonation_state: {
        Args: Record<PropertyKey, never>
        Returns: {
          impersonating_org_id: string
          impersonating_org_name: string
          original_org_id: string
        }[]
      }
      super_admin_reset_demo: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      super_admin_resume_beta: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      super_admin_start_impersonation: {
        Args: { target_org_id: string }
        Returns: undefined
      }
      super_admin_stop_impersonation: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      super_admin_update_org: {
        Args: {
          new_complimentary_ends_at?: string
          new_is_active?: boolean
          new_is_complimentary?: boolean
          new_subscription_tier?: string
          new_tms_mode?: string
          new_trial_ends_at?: string
          target_org_id: string
        }
        Returns: undefined
      }
      upsert_driver_banking: {
        Args: {
          _account_number: string
          _account_type: string
          _bank_name: string
          _driver_id: string
          _routing_number: string
        }
        Returns: string
      }
      upsert_driver_i9: {
        Args: {
          _address: string
          _alien_number: string
          _citizenship: string
          _dob: string
          _driver_id: string
          _email: string
          _full_name: string
          _other_last_names: string
          _phone: string
          _ssn: string
          _work_auth_doc_number: string
          _work_auth_expiry: string
        }
        Returns: string
      }
      upsert_driver_ioo: {
        Args: {
          _ack_ic_status: boolean
          _agree_terms: boolean
          _business_name: string
          _dot_number: string
          _driver_id: string
          _effective_date: string
          _legal_name: string
          _mc_number: string
        }
        Returns: string
      }
      upsert_driver_state_tax: {
        Args: {
          _additional_withholding: number
          _allowances: number
          _driver_id: string
          _exempt: boolean
          _filing_status: string
          _residence_state: string
          _work_state: string
        }
        Returns: string
      }
      upsert_driver_w4: {
        Args: {
          _deductions: number
          _dependents_amount: number
          _driver_id: string
          _extra_withholding: number
          _filing_status: string
          _multiple_jobs: boolean
          _other_income: number
          _step_2c_checkbox: boolean
        }
        Returns: string
      }
      upsert_driver_w9: {
        Args: {
          _address: string
          _business_name: string
          _certify_accurate: boolean
          _certify_backup_withholding: boolean
          _driver_id: string
          _legal_name: string
          _tax_class: string
          _tin: string
          _tin_type: string
        }
        Returns: string
      }
      upsert_employee_banking: {
        Args: {
          _account_number: string
          _account_type: string
          _bank_name: string
          _employee_id: string
          _routing_number: string
        }
        Returns: string
      }
      upsert_employee_i9: {
        Args: {
          _address: string
          _alien_number: string
          _citizenship: string
          _dob: string
          _email: string
          _employee_id: string
          _full_name: string
          _other_last_names: string
          _phone: string
          _ssn: string
          _work_auth_doc_number: string
          _work_auth_expiry: string
        }
        Returns: string
      }
      upsert_employee_state_tax: {
        Args: {
          _additional_withholding: number
          _allowances: number
          _employee_id: string
          _exempt: boolean
          _filing_status: string
          _residence_state: string
          _work_state: string
        }
        Returns: string
      }
      upsert_employee_w4: {
        Args: {
          _deductions: number
          _dependents_amount: number
          _employee_id: string
          _extra_withholding: number
          _filing_status: string
          _multiple_jobs: boolean
          _other_income: number
          _step_2c_checkbox: boolean
        }
        Returns: string
      }
      upsert_employee_w9: {
        Args: {
          _address: string
          _business_name: string
          _certify_accurate: boolean
          _certify_backup_withholding: boolean
          _employee_id: string
          _legal_name: string
          _tax_class: string
          _tin: string
          _tin_type: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "owner"
        | "payroll_admin"
        | "dispatcher"
        | "safety"
        | "driver"
        | "maintenance"
        | "admin"
      document_status: "draft" | "pending_signatures" | "completed" | "voided"
      employment_type_enum: "w2_company" | "1099_contractor" | "lease_purchase"
      onboarding_review_status: "pending" | "approved" | "revision_requested"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "owner",
        "payroll_admin",
        "dispatcher",
        "safety",
        "driver",
        "maintenance",
        "admin",
      ],
      document_status: ["draft", "pending_signatures", "completed", "voided"],
      employment_type_enum: ["w2_company", "1099_contractor", "lease_purchase"],
      onboarding_review_status: ["pending", "approved", "revision_requested"],
    },
  },
} as const
