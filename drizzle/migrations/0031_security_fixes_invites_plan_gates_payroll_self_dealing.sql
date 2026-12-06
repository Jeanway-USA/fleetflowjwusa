-- 1. Invitations: the token is the proof of owning the mailbox; never expose it by e-mail claim.
DROP POLICY IF EXISTS "Invitees can view their own invitations" ON public.invitations;

-- 2. Plan feature gates on reads.
CREATE POLICY tier_gate_drivers_select ON public.drivers AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('drivers')) OR user_id = (SELECT auth.uid()));
CREATE POLICY tier_gate_trucks_select ON public.trucks AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('trucks')));
CREATE POLICY tier_gate_trailers_select ON public.trailers AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('trailers')));
CREATE POLICY tier_gate_incidents_select ON public.incidents AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('incidents')) OR driver_id = (SELECT public.get_driver_id_for_user(auth.uid())));
CREATE POLICY tier_gate_driver_settlements_select ON public.driver_settlements AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('settlements')) OR driver_id = (SELECT public.get_driver_id_for_user(auth.uid())));
CREATE POLICY tier_gate_driver_payroll_select ON public.driver_payroll AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('payroll')) OR driver_id = (SELECT public.get_driver_id_for_user(auth.uid())));

-- 3. Payroll permission check: only about the caller, never for signed-out callers.
CREATE OR REPLACE FUNCTION public.can_manage_pay_packages(_uid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT _uid IS NOT NULL
     AND (auth.uid() IS NULL OR _uid = auth.uid())
     AND (public.is_owner(_uid) OR public.has_role(_uid, 'payroll_admin'::app_role));
$function$;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE roles && array['public','anon']::name[]
             AND concat(qual, ' ', with_check) ~ 'can_manage_pay_packages\(') THEN
    RAISE EXCEPTION 'a policy that calls can_manage_pay_packages still applies to anon';
  END IF;
END $$;
REVOKE EXECUTE ON FUNCTION public.can_manage_pay_packages(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_manage_pay_packages(uuid) TO authenticated, service_role;

-- 4. "Is this pay record mine?" helpers.
CREATE OR REPLACE FUNCTION public.is_own_pay_target(_user_id uuid, _driver_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT auth.uid() IS NOT NULL AND (
    COALESCE(_user_id = auth.uid(), false)
    OR EXISTS (SELECT 1 FROM public.drivers d WHERE d.id = _driver_id AND d.user_id = auth.uid())
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.is_own_pay_target(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_own_pay_target(uuid, uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_own_payee_key(_key text)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT auth.uid() IS NOT NULL AND (
    _key = 'staff:' || auth.uid()::text
    OR EXISTS (SELECT 1 FROM public.drivers d WHERE d.user_id = auth.uid() AND _key = 'driver:' || d.id::text)
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.is_own_payee_key(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_own_payee_key(text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.pay_run_needs_owner_approval(_run_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT auth.uid() IS NOT NULL
     AND NOT public.is_owner(auth.uid())
     AND EXISTS (
       SELECT 1 FROM public.pay_run_items i
        WHERE i.run_id = _run_id
          AND i.org_id = public.get_user_org_id(auth.uid())
          AND public.is_own_payee_key(i.payee_key)
     );
$function$;
REVOKE EXECUTE ON FUNCTION public.pay_run_needs_owner_approval(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.pay_run_needs_owner_approval(uuid) TO authenticated, service_role;

-- 5. Only an owner may write pay records that benefit the writer.
CREATE POLICY no_self_pay_assignment_insert ON public.driver_pay_package_assignments AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(user_id, driver_id));
CREATE POLICY no_self_pay_assignment_update ON public.driver_pay_package_assignments AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(user_id, driver_id))
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(user_id, driver_id));

CREATE POLICY no_self_pay_override_insert ON public.pay_package_overrides AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(NULL::uuid, driver_id));
CREATE POLICY no_self_pay_override_update ON public.pay_package_overrides AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(NULL::uuid, driver_id))
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(NULL::uuid, driver_id));

CREATE POLICY no_self_payroll_insert ON public.driver_payroll AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(NULL::uuid, driver_id));
CREATE POLICY no_self_payroll_update ON public.driver_payroll AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(NULL::uuid, driver_id))
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_pay_target(NULL::uuid, driver_id));

-- 6. Pay runs: approval before payment; owner approval when the run pays the approver.
CREATE OR REPLACE FUNCTION public.protect_pay_runs()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF OLD.status = 'void' THEN
    RAISE EXCEPTION 'A voided pay run cannot be changed' USING ERRCODE = '42501';
  END IF;
  IF OLD.status = 'paid' AND (NEW.status <> 'paid' OR NEW.totals IS DISTINCT FROM OLD.totals OR NEW.pay_date IS DISTINCT FROM OLD.pay_date) THEN
    RAISE EXCEPTION 'A paid pay run cannot be changed' USING ERRCODE = '42501';
  END IF;
  IF OLD.status = 'approved' AND NEW.status = 'draft' THEN
    RAISE EXCEPTION 'An approved pay run cannot go back to a draft' USING ERRCODE = '42501';
  END IF;
  IF OLD.status = 'approved' AND NEW.status = 'approved' AND (NEW.totals IS DISTINCT FROM OLD.totals OR NEW.pay_date IS DISTINCT FROM OLD.pay_date) THEN
    RAISE EXCEPTION 'An approved pay run cannot be changed' USING ERRCODE = '42501';
  END IF;
  IF OLD.status = 'draft' AND NEW.status = 'paid' THEN
    RAISE EXCEPTION 'A pay run must be approved before it can be marked paid' USING ERRCODE = '42501';
  END IF;
  IF OLD.status = 'draft' AND NEW.status = 'approved' AND public.pay_run_needs_owner_approval(OLD.id) THEN
    RAISE EXCEPTION 'This pay run includes your own pay, so an owner must approve it.' USING ERRCODE = '42501';
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END $function$;

-- 7. Payments must match an approved run line and never exceed its net pay.
CREATE OR REPLACE FUNCTION public.guard_pay_run_payment()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _item public.pay_run_items%ROWTYPE;
  _status text;
BEGIN
  SELECT * INTO _item FROM public.pay_run_items WHERE id = NEW.item_id;
  IF _item.id IS NULL OR _item.run_id <> NEW.run_id OR _item.org_id <> NEW.org_id THEN
    RAISE EXCEPTION 'This payment does not match a line in the pay run' USING ERRCODE = '42501';
  END IF;
  IF NEW.payee_key <> _item.payee_key THEN
    RAISE EXCEPTION 'A payment must go to the person on the pay run line' USING ERRCODE = '42501';
  END IF;
  IF NEW.amount > GREATEST(round(_item.net, 2), 0) THEN
    RAISE EXCEPTION 'A payment cannot be more than the net pay on the pay run line' USING ERRCODE = '42501';
  END IF;
  IF TG_OP = 'INSERT' THEN
    SELECT status INTO _status FROM public.pay_runs WHERE id = NEW.run_id;
    IF _status IS NULL OR _status NOT IN ('approved', 'paid') THEN
      RAISE EXCEPTION 'Approve the pay run before setting up payments' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END $function$;
REVOKE EXECUTE ON FUNCTION public.guard_pay_run_payment() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_guard_pay_run_payment ON public.pay_run_payments;
CREATE TRIGGER trg_guard_pay_run_payment BEFORE INSERT OR UPDATE ON public.pay_run_payments
  FOR EACH ROW EXECUTE FUNCTION public.guard_pay_run_payment();

-- 8. Staff pay statements: nobody but an owner approves their own.
CREATE OR REPLACE FUNCTION public.set_staff_pay_statement_status(_id uuid, _action text)
 RETURNS staff_pay_statements
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _row public.staff_pay_statements;
BEGIN
  IF NOT public.can_manage_pay_packages(auth.uid()) THEN
    RAISE EXCEPTION 'Only owners and payroll admins can change staff pay statements';
  END IF;
  SELECT * INTO _row FROM public.staff_pay_statements WHERE id = _id AND org_id = public.get_user_org_id(auth.uid());
  IF _row.id IS NULL THEN RAISE EXCEPTION 'Statement not found'; END IF;

  IF _action = 'approve' THEN
    IF _row.status <> 'draft' OR _row.archived_at IS NOT NULL THEN RAISE EXCEPTION 'Only a draft can be approved'; END IF;
    IF _row.user_id = auth.uid() AND NOT public.is_owner(auth.uid()) THEN
      RAISE EXCEPTION 'You cannot approve your own pay statement. Ask the owner.';
    END IF;
    UPDATE public.staff_pay_statements SET status = 'approved', approved_at = now(), approved_by = auth.uid() WHERE id = _id RETURNING * INTO _row;
  ELSIF _action = 'pay' THEN
    IF _row.status <> 'approved' OR _row.archived_at IS NOT NULL THEN RAISE EXCEPTION 'Only an approved statement can be marked paid'; END IF;
    UPDATE public.staff_pay_statements SET status = 'paid', paid_at = now(), paid_by = auth.uid() WHERE id = _id RETURNING * INTO _row;
  ELSIF _action = 'archive' THEN
    IF _row.status = 'paid' THEN RAISE EXCEPTION 'A paid statement cannot be archived'; END IF;
    UPDATE public.staff_pay_statements SET archived_at = now(), archived_by = auth.uid() WHERE id = _id RETURNING * INTO _row;
  ELSIF _action = 'restore' THEN
    UPDATE public.staff_pay_statements SET archived_at = NULL, archived_by = NULL WHERE id = _id RETURNING * INTO _row;
  ELSE
    RAISE EXCEPTION 'Unknown action';
  END IF;
  RETURN _row;
END;
$function$;

-- 9. Onboarding documents submitted from the app always start as pending review.
CREATE OR REPLACE FUNCTION public.force_pending_review_on_signed_document_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NOT NULL THEN
    NEW.review_status := 'pending';
    NEW.revision_notes := NULL;
    NEW.reviewed_by := NULL;
    NEW.reviewed_at := NULL;
  END IF;
  RETURN NEW;
END $function$;
REVOKE EXECUTE ON FUNCTION public.force_pending_review_on_signed_document_insert() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_force_pending_review_on_insert ON public.driver_signed_documents;
CREATE TRIGGER trg_force_pending_review_on_insert BEFORE INSERT ON public.driver_signed_documents
  FOR EACH ROW EXECUTE FUNCTION public.force_pending_review_on_signed_document_insert();