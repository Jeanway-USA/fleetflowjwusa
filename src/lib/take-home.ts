import { isCreditExpense } from '@/lib/expense-types';
import { driverPayEvents, expenseCost, MIRRORED_LOAN_EXPENSE_TYPE } from '@/lib/pl-metrics';

/**
 * What the owner takes home for a period: truck revenue less everything it cost to run, before taxes (a tax
 * specialist handles those outside this app).
 *
 * The owner is a driver, and his driver pay IS his take-home, so pay to the owner's own driver record is never taken
 * off. Pay to any other driver is a cost like any other.
 *
 * The money rules are the ones the Money page already uses (pl-metrics): card advances and escrow returns are not
 * costs, fuel discounts and reimbursements bring money back, revenue counts on delivery, and the truck loan comes from
 * the loan ledger (mirrored "Truck Loan" expense rows are skipped). Every cost is counted on its own date.
 */

export interface TakeHomeLoad {
  id: string;
  status?: string | null;
  pickup_date?: string | null;
  delivery_date?: string | null;
  gross_revenue?: number | string | null;
  net_revenue?: number | string | null;
}
export interface TakeHomeExpense {
  expense_type?: string | null;
  expense_date?: string | null;
  amount?: number | string | null;
  notes?: string | null;
  description?: string | null;
}
interface PayRow { driver_id?: string | null; period_end?: string | null }

export interface TakeHomeInput {
  loads: TakeHomeLoad[];
  expenses: TakeHomeExpense[];
  /** Older per-load operating costs (load_expenses), counted on their load's date. */
  loadOperating: Array<{ load_id: string; operating_total?: number | string | null }>;
  loanPayments: Array<{ payment_date: string; amount: number | string | null }>;
  settlements: Array<PayRow & { status?: string | null; gross_pay?: number | string | null; reimbursements?: number | string | null }>;
  payroll: Array<PayRow & { net_pay?: number | string | null }>;
  bonuses: Array<PayRow & { status?: string | null; earned_amount?: number | string | null; paid_in_settlement_id?: string | null }>;
  commissions: Array<{ created_at?: string | null; commission_amount?: number | string | null }>;
  /** Driver records that belong to an owner: their pay is take-home, not a cost. */
  ownerDriverIds: Set<string>;
}

export type CostKey = 'fuel' | 'truckLoan' | 'fixed' | 'maintenance' | 'drivers' | 'other';

export const COST_LABELS: Record<CostKey, string> = {
  fuel: 'Fuel and DEF (after discounts)',
  truckLoan: 'Truck loan',
  fixed: 'Insurance, permits and Landstar fees',
  maintenance: 'Maintenance and repair loans',
  drivers: 'Pay to other drivers',
  other: 'Everything else',
};
export const COST_ORDER: CostKey[] = ['fuel', 'truckLoan', 'fixed', 'maintenance', 'drivers', 'other'];

const FUEL = new Set(['Fuel', 'DEF', 'Fuel Discount']);
const FIXED = new Set([
  'Insurance', 'CPP/Benefits', 'Truck Warranty', 'Licensing/Permits', 'Registration/Plates', 'LCN/Satellite',
  'Card Fee', 'Trip Scanning', 'Direct Deposit Fee', 'Interest', 'Taxes', 'IFTA', 'PrePass/Scale',
]);

export interface TakeHome {
  billed: number;
  landstarShare: number;
  truckRevenue: number;
  commissions: number;
  loadCount: number;
  costs: Record<CostKey, number>;
  /** What makes up each cost line, by expense type (positive is cost, negative money back). */
  detail: Record<CostKey, Record<string, number>>;
  reimbursements: number;
  totalCosts: number;
  takeHome: number;
  /** Cents of each revenue dollar kept, or null with no revenue. */
  centsKept: number | null;
}

const num = (v: unknown) => Number(v) || 0;
const cents = (v: number) => Math.round(v * 100) / 100;

/**
 * Take-home for dates from `start` to `end`, both included (YYYY-MM-DD). `truckLoanOverride` replaces the ledger with
 * a planned share, used for a single week, where one monthly installment would swamp the week it falls in.
 */
export function takeHome(input: TakeHomeInput, start: string, end: string, truckLoanOverride?: number): TakeHome {
  const within = (d: string | null | undefined) => {
    if (!d) return false;
    const day = d.slice(0, 10);
    return day >= start && day <= end;
  };
  const costs: Record<CostKey, number> = { fuel: 0, truckLoan: 0, fixed: 0, maintenance: 0, drivers: 0, other: 0 };
  const detail: Record<CostKey, Record<string, number>> = { fuel: {}, truckLoan: {}, fixed: {}, maintenance: {}, drivers: {}, other: {} };
  const add = (key: CostKey, label: string, amount: number) => {
    if (!amount) return;
    costs[key] += amount;
    detail[key][label] = cents((detail[key][label] ?? 0) + amount);
  };

  const inPeriodLoads = input.loads.filter((l) => within(l.delivery_date || l.pickup_date));
  const delivered = inPeriodLoads.filter((l) => l.status === 'delivered');
  const billed = delivered.reduce((s, l) => s + num(l.gross_revenue), 0);
  const truckRevenue = delivered.reduce((s, l) => s + num(l.net_revenue), 0);
  const commissions = input.commissions.filter((c) => within(c.created_at)).reduce((s, c) => s + num(c.commission_amount), 0);

  let reimbursements = 0;
  for (const e of input.expenses) {
    if (!within(e.expense_date) || e.expense_type === MIRRORED_LOAN_EXPENSE_TYPE) continue;
    const amount = expenseCost(e);
    if (!amount) continue;
    const type = String(e.expense_type || 'Misc').trim();
    if (FUEL.has(type)) add('fuel', type, amount);
    else if (isCreditExpense(e as never)) reimbursements += -amount;
    else if (FIXED.has(type)) add('fixed', type, amount);
    else if (type === 'Maintenance') add('maintenance', type, amount);
    else add('other', type, amount);
  }

  const inPeriodIds = new Set(inPeriodLoads.map((l) => l.id));
  for (const row of input.loadOperating) if (inPeriodIds.has(row.load_id)) add('other', 'Older load entries', num(row.operating_total));

  if (truckLoanOverride !== undefined) add('truckLoan', 'Weekly share of the note', truckLoanOverride);
  else for (const p of input.loanPayments) if (within(p.payment_date)) add('truckLoan', 'Installments paid', num(p.amount));

  const others = <T extends PayRow>(rows: T[]) => rows.filter((r) => !(r.driver_id && input.ownerDriverIds.has(r.driver_id)));
  for (const pay of driverPayEvents(others(input.settlements), others(input.payroll), others(input.bonuses))) {
    if (within(pay.date)) add('drivers', 'Settlements, payroll and bonuses', pay.amount);
  }

  for (const key of COST_ORDER) costs[key] = cents(costs[key]);
  const totalCosts = cents(COST_ORDER.reduce((s, k) => s + costs[k], 0));
  const home = cents(truckRevenue + commissions - totalCosts + reimbursements);
  const income = truckRevenue + commissions;
  return {
    billed: cents(billed),
    landstarShare: cents(billed - truckRevenue),
    truckRevenue: cents(truckRevenue),
    commissions: cents(commissions),
    loadCount: delivered.length,
    costs,
    detail,
    reimbursements: cents(reimbursements),
    totalCosts,
    takeHome: home,
    centsKept: income > 0 ? Math.round((home / income) * 100) : null,
  };
}

export interface Coverage {
  /** Settlement weeks in the period that had a delivered load. */
  weeksWithLoads: number;
  /** Of those, weeks with at least one recorded expense, which is the sign the statements were imported. */
  weeksWithCosts: number;
}

/**
 * How much of a period's cost picture is in: revenue appears as soon as loads deliver, but most costs only arrive with
 * the weekly statement import. `weekEndOf` gives the settlement week's last day for a date.
 */
export function costCoverage(input: Pick<TakeHomeInput, 'loads' | 'expenses'>, start: string, end: string, weekEndOf: (day: string) => string): Coverage {
  const within = (d: string | null | undefined) => !!d && d.slice(0, 10) >= start && d.slice(0, 10) <= end;
  const loadWeeks = new Set(
    input.loads.filter((l) => l.status === 'delivered' && within(l.delivery_date || l.pickup_date)).map((l) => weekEndOf(String(l.delivery_date || l.pickup_date).slice(0, 10))),
  );
  const costWeeks = new Set(
    input.expenses.filter((e) => e.expense_date && e.expense_type !== MIRRORED_LOAN_EXPENSE_TYPE && expenseCost(e) > 0).map((e) => weekEndOf(String(e.expense_date).slice(0, 10))),
  );
  return { weeksWithLoads: loadWeeks.size, weeksWithCosts: [...loadWeeks].filter((w) => costWeeks.has(w)).length };
}

/** Months in the period whose installment should be in the loan ledger but is not (the day the loan started, monthly). */
export function missingLoanMonths(loanStart: string | null | undefined, payments: Array<{ payment_date: string }>, start: string, end: string): number {
  if (!loanStart) return 0;
  const day = Number(loanStart.slice(8, 10));
  const paid = new Set(payments.map((p) => p.payment_date.slice(0, 7)));
  let y = Number(start.slice(0, 4));
  let m = Number(start.slice(5, 7));
  let missing = 0;
  for (;;) {
    const month = `${y}-${String(m).padStart(2, '0')}`;
    if (month > end.slice(0, 7)) break;
    const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const due = `${month}-${String(Math.min(day, lastDay)).padStart(2, '0')}`;
    if (due >= start && due <= end && month > loanStart.slice(0, 7) && !paid.has(month)) missing += 1;
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return missing;
}
