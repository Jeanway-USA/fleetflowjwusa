import { describe, expect, it } from 'vitest';
import { costCoverage, missingLoanMonths, takeHome, type TakeHomeInput } from '../take-home';

const base: TakeHomeInput = {
  loads: [
    { id: 'a', status: 'delivered', delivery_date: '2026-11-14', gross_revenue: 3000, net_revenue: 2200 },
    { id: 'b', status: 'assigned', delivery_date: '2026-11-17', gross_revenue: 900, net_revenue: 700 },
    { id: 'c', status: 'delivered', delivery_date: '2026-10-01', gross_revenue: 100, net_revenue: 80 },
  ],
  expenses: [
    { expense_type: 'Fuel', expense_date: '2026-11-13', amount: 500 },
    { expense_type: 'Fuel Discount', expense_date: '2026-11-13', amount: -50 },
    { expense_type: 'Insurance', expense_date: '2026-11-18', amount: 70 },
    { expense_type: 'Maintenance', expense_date: '2026-11-18', amount: 505.09, description: 'RP/RF/RP CMBO 11/12/26' },
    { expense_type: 'Tolls', expense_date: '2026-11-15', amount: 20 },
    { expense_type: 'Reimbursement', expense_date: '2026-11-16', amount: -100 },
    { expense_type: 'Advance', expense_date: '2026-11-13', amount: 800 },
    { expense_type: 'Truck Loan', expense_date: '2026-11-15', amount: 1793 },
  ],
  loadOperating: [],
  loanPayments: [{ payment_date: '2026-11-05', amount: 1793 }, { payment_date: '2026-11-15', amount: 10 }],
  settlements: [
    { driver_id: 'owner', period_end: '2026-11-18', status: 'paid', gross_pay: 900 },
    { driver_id: 'hired', period_end: '2026-11-18', status: 'paid', gross_pay: 300 },
  ],
  payroll: [],
  bonuses: [],
  commissions: [],
  ownerDriverIds: new Set(['owner']),
};

describe('takeHome', () => {
  const t = takeHome(base, '2026-11-12', '2026-11-18', 414);

  it('counts delivered loads only, as billed, Landstar share and truck revenue', () => {
    expect(t).toMatchObject({ billed: 3000, landstarShare: 800, truckRevenue: 2200, loadCount: 1 });
  });

  it('groups costs, nets fuel discounts, and ignores advances and the mirrored loan row', () => {
    expect(t.costs).toEqual({ fuel: 450, truckLoan: 414, fixed: 70, maintenance: 505.09, drivers: 300, other: 20 });
    expect(t.reimbursements).toBe(100);
  });

  it("never takes off the owner's own driver pay", () => {
    expect(t.costs.drivers).toBe(300);
  });

  it('adds up: revenue less costs plus money back', () => {
    expect(t.takeHome).toBe(540.91); // 2200 - (450+414+70+505.09+300+20) + 100
    expect(t.centsKept).toBe(25);
  });

  it('uses the loan ledger when no weekly share is given', () => {
    expect(takeHome(base, '2026-11-01', '2026-11-30').costs.truckLoan).toBe(1803);
  });

  it('has no cents-kept figure without revenue', () => {
    expect(takeHome(base, '2026-12-01', '2026-12-05').centsKept).toBeNull();
  });
});

describe('costCoverage', () => {
  const weekEnd = (day: string) => (day <= '2026-10-07' ? '2026-10-07' : '2026-11-18');
  it('counts weeks with loads and how many of them have costs recorded', () => {
    expect(costCoverage(base, '2026-10-01', '2026-11-30', weekEnd)).toEqual({ weeksWithLoads: 2, weeksWithCosts: 1 });
  });
});

describe('missingLoanMonths', () => {
  const paid = [{ payment_date: '2026-06-05' }, { payment_date: '2026-07-05' }];
  it('counts due months with no installment in the ledger', () => {
    expect(missingLoanMonths('2025-08-05', paid, '2026-01-01', '2026-07-31')).toBe(5);
  });
  it('does not expect a payment before it is due or in the month the loan began', () => {
    expect(missingLoanMonths('2025-08-05', paid, '2026-08-01', '2026-08-04')).toBe(0);
    expect(missingLoanMonths('2026-06-05', paid, '2026-06-01', '2026-07-31')).toBe(0);
  });
  it('is zero with no loan', () => {
    expect(missingLoanMonths(null, [], '2026-01-01', '2026-12-31')).toBe(0);
  });
});
