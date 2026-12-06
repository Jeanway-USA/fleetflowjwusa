import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { TakeHomeInput } from '@/lib/take-home';
import type { NoteTruck } from '@/lib/truck-note';
import { allRows } from '@/lib/fetch-all';

export interface TakeHomeData extends TakeHomeInput {
  trucks: Array<NoteTruck & { loan_start_date?: string | null }>;
}

/** Everything the take-home figures are made from, for dates on or after `fromIso`. */
export function useTakeHomeData(fromIso: string) {
  return useQuery({
    queryKey: ['take-home', fromIso],
    staleTime: 60_000,
    queryFn: async (): Promise<TakeHomeData> => {
      const db = supabase as any;
      const [loads, expenses, loadOperating, loanPayments, settlements, payroll, bonuses, commissions, drivers, roles, trucks] = await Promise.all([
        allRows<any>((a, b) => db.from('fleet_loads').select('id, status, pickup_date, delivery_date, gross_revenue, net_revenue').is('deleted_at', null).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('expenses').select('expense_type, expense_date, amount, notes, description').is('deleted_at', null).gte('expense_date', fromIso).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('load_expenses').select('load_id, operating_total').is('deleted_at', null).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('truck_loan_payments').select('payment_date, amount').gte('payment_date', fromIso).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('driver_settlements').select('driver_id, period_end, status, gross_pay, reimbursements').is('deleted_at', null).gte('period_end', fromIso).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('driver_payroll').select('driver_id, period_end, net_pay').is('deleted_at', null).gte('period_end', fromIso).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('safety_bonus_payouts').select('driver_id, period_end, status, earned_amount, paid_in_settlement_id').is('deleted_at', null).gte('period_end', fromIso).order('id').range(a, b)),
        allRows<any>((a, b) => db.from('agent_commissions').select('created_at, commission_amount').is('deleted_at', null).order('id').range(a, b)),
        // Removed drivers too: their past pay is still a cost.
        allRows<any>((a, b) => db.from('drivers').select('id, user_id').order('id').range(a, b)),
        allRows<any>((a, b) => db.from('user_roles').select('user_id, role').eq('role', 'owner').order('user_id').range(a, b)),
        allRows<any>((a, b) => db.from('trucks').select('unit_number, status, deleted_at, monthly_payment, loan_balance, loan_start_date').is('deleted_at', null).order('id').range(a, b)),
      ]);
      const ownerUsers = new Set(roles.map((r) => r.user_id));
      return {
        loads,
        expenses,
        loadOperating,
        loanPayments,
        settlements,
        payroll,
        bonuses,
        commissions,
        trucks,
        ownerDriverIds: new Set(drivers.filter((d) => d.user_id && ownerUsers.has(d.user_id)).map((d) => d.id as string)),
      };
    },
  });
}
