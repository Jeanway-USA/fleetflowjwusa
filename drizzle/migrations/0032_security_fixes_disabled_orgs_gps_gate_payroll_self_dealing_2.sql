-- 1. Disabled companies lose access to their files, company record and storage settings.
CREATE OR REPLACE FUNCTION public.current_org_is_active()
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT NOT EXISTS (
    SELECT 1 FROM public.profiles p
      JOIN public.organizations o ON o.id = p.org_id
     WHERE p.user_id = auth.uid() AND o.is_active = false
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.current_org_is_active() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_org_is_active() TO authenticated, service_role;

CREATE POLICY "Disabled companies cannot use stored files" ON storage.objects AS RESTRICTIVE FOR ALL TO authenticated
  USING ((SELECT public.current_org_is_active()))
  WITH CHECK ((SELECT public.current_org_is_active()));

CREATE POLICY disabled_org_hidden_from_members ON public.organizations AS RESTRICTIVE FOR SELECT TO authenticated
  USING (is_active IS NOT FALSE OR (SELECT public.is_super_admin()));

CREATE POLICY disabled_org_storage_config_locked ON public.org_storage_config AS RESTRICTIVE FOR ALL TO authenticated
  USING ((SELECT public.current_org_is_active()))
  WITH CHECK ((SELECT public.current_org_is_active()));

-- 2. Live driver locations follow the plan's GPS tracking feature; drivers always see their own.
CREATE POLICY tier_gate_driver_locations_select ON public.driver_locations AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('gps_tracking')) OR driver_id = (SELECT public.get_driver_id_for_user(auth.uid())));

-- 3. Only an owner may write tax withholding or deduction records that affect the writer's own pay.
CREATE OR REPLACE FUNCTION public.is_own_payroll_ledger(_ledger_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.internal_payroll_ledger l
      JOIN public.drivers d ON d.id = l.driver_id
     WHERE l.id = _ledger_id AND d.user_id = auth.uid()
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.is_own_payroll_ledger(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_own_payroll_ledger(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_own_deduction_payee(_payee_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT auth.uid() IS NOT NULL AND (
    _payee_id = auth.uid()
    OR EXISTS (SELECT 1 FROM public.drivers d WHERE d.id = _payee_id AND d.user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.employees e WHERE e.id = _payee_id AND e.user_id = auth.uid())
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.is_own_deduction_payee(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_own_deduction_payee(uuid) TO authenticated, service_role;

CREATE POLICY no_self_tax_withholding_insert ON public.tax_withholding_ledger AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_payroll_ledger(ledger_id));
CREATE POLICY no_self_tax_withholding_update ON public.tax_withholding_ledger AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_owner(auth.uid()) OR NOT public.is_own_payroll_ledger(ledger_id))
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_payroll_ledger(ledger_id));
CREATE POLICY no_self_tax_withholding_delete ON public.tax_withholding_ledger AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.is_owner(auth.uid()) OR NOT public.is_own_payroll_ledger(ledger_id));

CREATE POLICY no_self_deduction_plan_insert ON public.payroll_deduction_plans AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_deduction_payee(payee_id));
CREATE POLICY no_self_deduction_plan_update ON public.payroll_deduction_plans AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.is_owner(auth.uid()) OR NOT public.is_own_deduction_payee(payee_id))
  WITH CHECK (public.is_owner(auth.uid()) OR NOT public.is_own_deduction_payee(payee_id));

-- 4. A document sent for signature can never start out as completed.
CREATE POLICY instances_insert_not_completed ON public.document_instances AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (status IN ('draft'::public.document_status, 'pending_signatures'::public.document_status));