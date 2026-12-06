import { Fragment, useMemo, useState } from 'react';
import { addDays, format, parseISO, startOfMonth, startOfYear } from 'date-fns';
import { ChevronDown, AlertTriangle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Panel } from '@/components/finance/statement-ui';
import { useSettlementWeekSetting } from '@/hooks/useSettlementWeekSetting';
import { useTakeHomeData } from '@/hooks/useTakeHomeData';
import { periodEndOnOrAfter } from '@/lib/settlement-week';
import { weekFrame } from '@/lib/week-import';
import { truckNoteForPeriod } from '@/lib/truck-note';
import { COST_LABELS, COST_ORDER, costCoverage, missingLoanMonths, takeHome, type CostKey, type TakeHome } from '@/lib/take-home';
import { cn } from '@/lib/utils';

const usd = (v: number) =>
  `${v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
/** A cost line reads as money going out; a negative cost (net money back) reads as money coming in. */
const out = (v: number) => (v === 0 ? usd(0) : v > 0 ? `−${usd(v)}` : `+${usd(-v)}`);

type ColumnKey = 'week' | 'month' | 'year';

interface Column {
  key: ColumnKey;
  label: string;
  range: string;
  result: TakeHome;
  coverage: { text: string; incomplete: boolean };
}

const iso = (d: Date) => format(d, 'yyyy-MM-dd');
const short = (d: string) => format(parseISO(d), 'MMM d');

/**
 * What the owner took home last week, this month and this year, side by side: truck revenue less everything it cost to
 * run, before taxes. His own driver pay is part of this figure, not a cost. The row at the bottom says how complete the
 * costs are, because revenue shows up on delivery while most costs wait for the weekly statement import.
 */
export function TakeHomeCard() {
  const { startsOn, endDay } = useSettlementWeekSetting();
  const [weekOffset, setWeekOffset] = useState<0 | -1>(-1);
  const [shown, setShown] = useState<ColumnKey>('week');
  const [openRow, setOpenRow] = useState<CostKey | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const today = iso(new Date());
  const week = useMemo(() => weekFrame(new Date(), weekOffset, startsOn), [weekOffset, startsOn]);
  const yearStart = iso(startOfYear(new Date()));
  const monthStart = iso(startOfMonth(new Date()));
  // In early January last week reaches into the old year, so read from whichever starts first.
  const lastWeekStart = weekFrame(new Date(), -1, startsOn).startIso;
  const { data, isLoading, isError } = useTakeHomeData(lastWeekStart < yearStart ? lastWeekStart : yearStart);

  const columns = useMemo<Column[] | null>(() => {
    if (!data) return null;
    const weekEndOf = (day: string) => iso(periodEndOnOrAfter(addDays(parseISO(day), 0), endDay));
    const coverage = (start: string, end: string, single: boolean) => {
      const c = costCoverage(data, start, end, weekEndOf);
      if (c.weeksWithLoads === 0) return { text: 'No delivered loads', incomplete: false };
      const incomplete = c.weeksWithCosts < c.weeksWithLoads;
      if (single) return { text: incomplete ? 'Not imported yet' : 'Recorded', incomplete };
      return { text: `${c.weeksWithCosts} of ${c.weeksWithLoads} weeks`, incomplete };
    };
    return [
      {
        key: 'week',
        label: weekOffset === -1 ? 'Last week' : 'This week',
        range: `${short(week.startIso)} to ${short(week.endIso)}`,
        result: takeHome(data, week.startIso, week.endIso, truckNoteForPeriod(data.trucks, week.startIso, week.endIso).amount),
        coverage: coverage(week.startIso, week.endIso, true),
      },
      { key: 'month', label: 'This month', range: `${short(monthStart)} to ${short(today)}`, result: takeHome(data, monthStart, today), coverage: coverage(monthStart, today, false) },
      { key: 'year', label: 'This year', range: `${short(yearStart)} to ${short(today)}`, result: takeHome(data, yearStart, today), coverage: coverage(yearStart, today, false) },
    ];
  }, [data, week, weekOffset, monthStart, yearStart, today, endDay]);

  const loanGaps = useMemo(
    () => (data ? data.trucks.reduce((s, t) => s + (Number(t.monthly_payment) > 0 ? missingLoanMonths(t.loan_start_date, data.loanPayments, yearStart, today) : 0), 0) : 0),
    [data, yearStart, today],
  );

  if (isError) {
    return (
      <Panel title="Take-home">
        <p className="pb-3 text-[15px] text-muted-foreground">The figures could not be loaded. Refresh the page to try again.</p>
      </Panel>
    );
  }
  if (isLoading || !columns) {
    return (
      <Panel title="Take-home">
        <Skeleton className="mb-3 h-16 w-full" />
      </Panel>
    );
  }

  const current = columns.find((c) => c.key === shown)!;
  const hasCommissions = columns.some((c) => c.result.commissions !== 0);
  // On a phone only the chosen column shows; from the md breakpoint all three do.
  const cell = (key: ColumnKey) => cn('py-1 pl-3 text-right tabular-nums', key !== shown && 'hidden md:table-cell');

  const line = (label: React.ReactNode, value: (r: TakeHome) => string, opts?: { strong?: boolean; muted?: boolean; rule?: boolean; note?: string }) => (
    <tr className={cn(opts?.rule && 'border-t')}>
      <th scope="row" className={cn('py-1 pr-2 text-left text-sm font-normal', opts?.strong && 'font-semibold', opts?.muted && 'text-muted-foreground')}>
        {label}
        {opts?.note && <span className="block text-[13px] text-muted-foreground">{opts.note}</span>}
      </th>
      {columns.map((c) => (
        <td key={c.key} className={cn(cell(c.key), 'figure', opts?.strong ? 'text-lg font-bold' : 'text-base font-semibold', opts?.muted && 'text-muted-foreground')}>
          {value(c.result)}
        </td>
      ))}
    </tr>
  );

  return (
    <Panel
      id="take-home-title"
      title="Take-home"
      description="Left after running costs, before taxes. All trucks, whatever the period and truck chosen above."
      aside={
        <button type="button" className="min-h-[36px] text-[13px] font-medium text-primary underline-offset-4 hover:underline" onClick={() => setWeekOffset((w) => (w === -1 ? 0 : -1))}>
          {weekOffset === -1 ? 'Show this week' : 'Show last week'}
        </button>
      }
    >
      {/* The three answers. On a phone, tapping one chooses the column the breakdown shows. */}
      <div className="grid grid-cols-3 divide-x border-y">
        {columns.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setShown(c.key)}
            aria-pressed={shown === c.key}
            className={cn('min-w-0 px-2 py-2.5 text-left sm:px-4 sm:first:pl-1', shown === c.key && 'bg-muted/50 md:bg-transparent')}
          >
            <span className="block text-sm text-muted-foreground">{c.label}</span>
            <span className={cn('figure block text-2xl font-bold leading-tight tabular-nums', c.result.takeHome < 0 && 'text-destructive')}>{usd(c.result.takeHome)}</span>
            <span className={cn('block truncate text-[13px]', c.coverage.incomplete ? 'text-warning' : 'text-muted-foreground')}>
              {c.coverage.incomplete ? 'Costs not all in' : c.range}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="flex min-h-[40px] items-center gap-1 text-sm font-medium"
        aria-expanded={showBreakdown}
        onClick={() => setShowBreakdown((v) => !v)}
      >
        {showBreakdown ? 'Hide breakdown' : 'Show breakdown'}
        <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform', showBreakdown && 'rotate-180')} />
      </button>

      {showBreakdown && (
      <>
      <table className="w-full border-collapse">
        <thead className="hidden md:table-header-group">
          <tr className="border-b">
            <th scope="col" className="sr-only">Line</th>
            {columns.map((c) => (
              <th key={c.key} scope="col" className="pb-1.5 pl-3 text-right align-bottom">
                <span className="block text-sm font-semibold">{c.label}</span>
                <span className="block text-[12px] font-normal text-muted-foreground">{c.range}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {line('Billed to customers', (r) => usd(r.billed), { muted: true })}
          {line("Landstar's share", (r) => out(r.landstarShare), { muted: true })}
          {line('Truck revenue', (r) => usd(r.truckRevenue), { strong: true, rule: true })}
          {hasCommissions && line('Agent commissions', (r) => `+${usd(r.commissions)}`)}
          {COST_ORDER.map((key) => {
            const types = [...new Set(columns.flatMap((c) => Object.keys(c.result.detail[key])))].sort();
            if (types.length === 0) return null;
            const open = openRow === key;
            return (
              <Fragment key={key}>
                {line(
                  <button type="button" className="flex min-h-[28px] items-center gap-1 text-left" aria-expanded={open} onClick={() => setOpenRow(open ? null : key)}>
                    {COST_LABELS[key]}
                    <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} />
                  </button>,
                  (r) => out(r.costs[key]),
                )}
                {open && types.map((type) => (
                  <tr key={type} className="text-muted-foreground">
                    <th scope="row" className="py-0.5 pl-4 pr-2 text-left text-[13px] font-normal">{type}</th>
                    {columns.map((c) => (
                      <td key={c.key} className={cn(cell(c.key), 'py-0.5 text-[13px]')}>{out(c.result.detail[key][type] ?? 0)}</td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            );
          })}
          {line('Reimbursements and money back', (r) => (r.reimbursements ? `+${usd(r.reimbursements)}` : usd(0)))}
          <tr className="border-t-[3px] border-double border-foreground/70">
            <th scope="row" className="py-2 pr-2 text-left text-[15px] font-semibold">Take-home</th>
            {columns.map((c) => (
              <td key={c.key} className={cn(cell(c.key), 'figure py-1.5 text-lg font-bold', c.result.takeHome < 0 ? 'text-destructive' : 'text-success')}>{usd(c.result.takeHome)}</td>
            ))}
          </tr>
          {line('Kept of each revenue dollar', (r) => (r.centsKept === null ? '—' : `${r.centsKept}¢`), { muted: true })}
          <tr className="border-t">
            <th scope="row" className="py-1.5 pr-2 text-left text-[15px] font-normal text-muted-foreground">Costs recorded</th>
            {columns.map((c) => (
              <td key={c.key} className={cn(cell(c.key), 'text-sm', c.coverage.incomplete ? 'font-semibold text-warning' : 'text-muted-foreground')}>{c.coverage.text}</td>
            ))}
          </tr>
        </tbody>
      </table>

      {columns.some((c) => c.coverage.incomplete) && (
        <p className="mt-2 text-[13px] text-warning">Where costs are missing, take-home reads higher than it was. Import that week&apos;s Landstar statements to fill it in.</p>
      )}
      {loanGaps > 0 && (
        <p className="mt-1 text-[13px] text-warning">The loan ledger has no installment for {loanGaps} month{loanGaps === 1 ? '' : 's'} this year, so the yearly truck loan is short. Add them on the Trucks page.</p>
      )}
      <p className="mt-2 text-[12px] text-muted-foreground">Your own driver pay is part of this figure. The week carries an even share of the truck note; month and year count the installments paid. Card advances and escrow returns are not costs.</p>
      </>
      )}
    </Panel>
  );
}
