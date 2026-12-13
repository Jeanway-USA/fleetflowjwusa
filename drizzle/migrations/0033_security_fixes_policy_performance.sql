DROP POLICY tier_gate_driver_locations_select ON public.driver_locations;
CREATE POLICY tier_gate_driver_locations_select ON public.driver_locations AS RESTRICTIVE FOR SELECT TO authenticated
  USING ((SELECT public.current_org_has_feature('gps_tracking')) OR driver_id = (SELECT public.get_driver_id_for_user((SELECT auth.uid()))));

DROP POLICY no_self_tax_withholding_insert ON public.tax_withholding_ledger;
DROP POLICY no_self_tax_withholding_update ON public.tax_withholding_ledger;
DROP POLICY no_self_tax_withholding_delete ON public.tax_withholding_ledger;
CREATE POLICY no_self_tax_withholding_insert ON public.tax_withholding_ledger AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_payroll_ledger(ledger_id));
CREATE POLICY no_self_tax_withholding_update ON public.tax_withholding_ledger AS RESTRICTIVE FOR UPDATE TO authenticated
  USING ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_payroll_ledger(ledger_id))
  WITH CHECK ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_payroll_ledger(ledger_id));
CREATE POLICY no_self_tax_withholding_delete ON public.tax_withholding_ledger AS RESTRICTIVE FOR DELETE TO authenticated
  USING ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_payroll_ledger(ledger_id));

DROP POLICY no_self_deduction_plan_insert ON public.payroll_deduction_plans;
DROP POLICY no_self_deduction_plan_update ON public.payroll_deduction_plans;
CREATE POLICY no_self_deduction_plan_insert ON public.payroll_deduction_plans AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_deduction_payee(payee_id));
CREATE POLICY no_self_deduction_plan_update ON public.payroll_deduction_plans AS RESTRICTIVE FOR UPDATE TO authenticated
  USING ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_deduction_payee(payee_id))
  WITH CHECK ((SELECT public.is_owner((SELECT auth.uid()))) OR NOT public.is_own_deduction_payee(payee_id));