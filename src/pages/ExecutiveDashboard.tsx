import { useState, useMemo, lazy, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfQuarter, endOfQuarter, startOfYear, subWeeks, subMonths, subQuarters, subYears, addDays } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import { supabase } from '@/integrations/supabase/client';
import { ChevronDown, FileText } from 'lucide-react';

import { PeriodSelector, TimePeriod } from '@/components/executive/PeriodSelector';
import { type WeekDay } from '@/lib/settlement-week';
import { useSettlementWeekSetting } from '@/hooks/useSettlementWeekSetting';
import { LogbookWeek } from '@/components/executive/LogbookWeek';
import { WeekMoneyHero } from '@/components/executive/WeekMoneyHero';
import { ActiveLoadsNow } from '@/components/executive/ActiveLoadsNow';
import { NeedsYou } from '@/components/executive/NeedsYou';
import { usePhoneLayout } from '@/hooks/usePhoneLayout';
import { MoneyLines } from '@/components/executive/MoneyLines';
import { ChartSkeleton } from '@/components/shared/LazyFallbacks';
const RevenueOverview = lazy(() =>
  import('@/components/finance/RevenueOverview').then(m => ({ default: m.RevenueOverview })),
);
const RevenueTrendsChart = lazy(() =>
  import('@/components/executive/RevenueTrendsChart').then(m => ({ default: m.RevenueTrendsChart })),
);
import { OperationalMetrics } from '@/components/executive/OperationalMetrics';
const CostBreakdownChart = lazy(() =>
  import('@/components/executive/CostBreakdownChart').then(m => ({ default: m.CostBreakdownChart })),
);
import { TopPerformerCards } from '@/components/executive/TopPerformerCards';
import { QuickInsights, Insight } from '@/components/executive/QuickInsights';
import { FleetStatusCard } from '@/components/executive/FleetStatusCard';
import { DriverAvailabilityCard } from '@/components/executive/DriverAvailabilityCard';
import { CriticalAlertsBar, CriticalAlert } from '@/components/executive/CriticalAlertsBar';
import { MorningBriefingWidget } from '@/components/executive/MorningBriefingWidget';
import { PendingActionsCard, PendingAction } from '@/components/executive/PendingActionsCard';
import { weekFrame } from '@/lib/week-import';
import { useTruckNote } from '@/hooks/useTruckNote';
import { parseRecord, proveWeekActions, provedWeekKey, sortActions } from '@/lib/prove-week-actions';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/PageHeader';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { PrintableExecutiveSummary } from '@/components/executive/PrintableExecutiveSummary';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';

// Statuses that mean a truck and driver are committed to a load (matches dispatcher views).
const ACTIVE_LOAD_STATUSES = ['assigned', 'loading', 'at_pickup', 'in_transit', 'at_delivery', 'unloading'];
// Arrival timestamps are UTC; convert to a US calendar day before comparing to the scheduled date.
const ARRIVAL_TZ = 'America/Chicago';

const PERIOD_LABEL: Record<TimePeriod, string> = {
  week: 'settlement week',
  month: 'month to date',
  quarter: 'quarter to date',
  ytd: 'year to date',
};

/**
 * Current period plus the same elapsed slice of the prior period, so
 * "Oct 1-3" is compared with "Sep 1-3" rather than all of September.
 */
function getDateRange(period: TimePeriod, weekStartsOn: WeekDay) {
  const range = getFullPeriodRange(period, weekStartsOn);
  const elapsed = Date.now() - range.start.getTime();
  const toDatePrevEnd = new Date(Math.min(range.prevStart.getTime() + elapsed, range.prevEnd.getTime()));
  return { ...range, prevEnd: toDatePrevEnd };
}

function getFullPeriodRange(period: TimePeriod, weekStartsOn: WeekDay) {
  const now = new Date();
  switch (period) {
    case 'week':
      // The settlement week (Landstar: Thursday through the period-ending Wednesday).
      return {
        start: startOfWeek(now, { weekStartsOn }),
        end: endOfWeek(now, { weekStartsOn }),
        prevStart: startOfWeek(subWeeks(now, 1), { weekStartsOn }),
        prevEnd: endOfWeek(subWeeks(now, 1), { weekStartsOn }),
      };
    case 'month':
      return {
        start: startOfMonth(now),
        end: endOfMonth(now),
        prevStart: startOfMonth(subMonths(now, 1)),
        prevEnd: endOfMonth(subMonths(now, 1)),
      };
    case 'quarter':
      return {
        start: startOfQuarter(now),
        end: endOfQuarter(now),
        prevStart: startOfQuarter(subQuarters(now, 1)),
        prevEnd: endOfQuarter(subQuarters(now, 1)),
      };
    case 'ytd':
      return {
        start: startOfYear(now),
        end: now,
        prevStart: startOfYear(subYears(now, 1)),
        prevEnd: subYears(now, 1),
      };
  }
}

export default function ExecutiveDashboard() {
  // Defaults to the settlement week so the money matches the logbook above it.
  const [period, setPeriod] = useState<TimePeriod>('week');
  const [showReport, setShowReport] = useState(false);
  // On a phone the page opens on the answers (alerts, this week's money, the load on the road) and keeps the analytics behind "More detail".
  const isPhone = usePhoneLayout();
  const [showMore, setShowMore] = useState(false);
  const { startsOn, loading: weekLoading } = useSettlementWeekSetting();
  const dateRange = useMemo(() => getDateRange(period, startsOn), [period, startsOn]);
  // The truck note for the period on screen, by the one rule in lib/truck-note.
  const truckNote = useTruckNote(format(dateRange.start, 'yyyy-MM-dd'), format(dateRange.end, 'yyyy-MM-dd'));

  // Fetch KPI data
  // NOTE: In this business model:
  // - Gross Revenue = Total load value from Landstar
  // - Net Revenue = Company's portion after Landstar percentage (this IS the company profit from hauling)
  // - The "expenses" table contains driver-specific deductions (fuel, advances) - NOT company operating costs
  // - Operating Profit = Net Revenue (the company's take)
  // - Profit Margin = Net Revenue / Gross Revenue (company retention rate)
  const { data: kpiData, isLoading: kpiLoading } = useQuery({
    queryKey: ['executive-kpi', period, startsOn],
    enabled: !weekLoading,
    queryFn: async () => {
      const formatDate = (d: Date) => format(d, 'yyyy-MM-dd');

      // Current period loads - only delivered
      const [{ data: currentLoads }, { data: prevLoads }] = await Promise.all([
        supabase
          .from('fleet_loads')
          .select('gross_revenue, net_revenue, actual_miles, booked_miles')
          .eq('status', 'delivered')
          .is('deleted_at', null)
          .gte('delivery_date', formatDate(dateRange.start))
          .lte('delivery_date', formatDate(dateRange.end)),
        // Previous period loads (same elapsed slice) - only delivered
        supabase
          .from('fleet_loads')
          .select('gross_revenue, net_revenue, actual_miles, booked_miles')
          .eq('status', 'delivered')
          .is('deleted_at', null)
          .gte('delivery_date', formatDate(dateRange.prevStart))
          .lte('delivery_date', formatDate(dateRange.prevEnd)),
      ]);
      const sumMiles = (rows: typeof currentLoads) =>
        rows?.reduce((sum, l) => sum + (l.actual_miles || l.booked_miles || 0), 0) || 0;

      const deliveredLoadCount = currentLoads?.length || 0;
      const grossRevenue = currentLoads?.reduce((sum, l) => sum + (l.gross_revenue || 0), 0) || 0;
      const netRevenue = currentLoads?.reduce((sum, l) => sum + (l.net_revenue || 0), 0) || 0;
      // Operating profit IS net revenue - it's what the company keeps after Landstar's cut
      const operatingProfit = netRevenue;
      // Profit margin = what percentage of gross the company retains
      const profitMargin = grossRevenue > 0 ? (netRevenue / grossRevenue) * 100 : 0;

      const prevDeliveredLoadCount = prevLoads?.length || 0;
      const prevGrossRevenue = prevLoads?.reduce((sum, l) => sum + (l.gross_revenue || 0), 0) || 0;
      const prevNetRevenue = prevLoads?.reduce((sum, l) => sum + (l.net_revenue || 0), 0) || 0;
      const prevOperatingProfit = prevNetRevenue;
      const prevProfitMargin = prevGrossRevenue > 0 ? (prevNetRevenue / prevGrossRevenue) * 100 : 0;

      return {
        grossRevenue,
        netRevenue,
        operatingProfit,
        profitMargin,
        prevGrossRevenue,
        prevNetRevenue,
        prevOperatingProfit,
        prevProfitMargin,
        deliveredLoadCount,
        prevDeliveredLoadCount,
        totalMiles: sumMiles(currentLoads),
        prevTotalMiles: sumMiles(prevLoads),
      };
    },
  });

  // Fetch trends data
  const { data: trendsData = [], isLoading: trendsLoading } = useQuery({
    queryKey: ['executive-trends', period],
    queryFn: async () => {
      // Simplified: get last 6 months of data
      const months = [];
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const monthStart = startOfMonth(subMonths(now, i));
        const monthEnd = endOfMonth(subMonths(now, i));
        // The current month is partial; label it so a short month doesn't read as a collapse.
        months.push({ start: monthStart, end: monthEnd, label: i === 0 ? `${format(monthStart, 'MMM')} MTD` : format(monthStart, 'MMM') });
      }

      const results = await Promise.all(
        months.map(async ({ start, end, label }) => {
          const formatDate = (d: Date) => format(d, 'yyyy-MM-dd');

          const { data: loads } = await supabase
            .from('fleet_loads')
            .select('gross_revenue, net_revenue')
            .eq('status', 'delivered')
            .gte('delivery_date', formatDate(start))
            .lte('delivery_date', formatDate(end));

          const { data: expenses } = await supabase
            .from('expenses')
            .select('amount')
            .is('deleted_at', null)
            .gte('expense_date', formatDate(start))
            .lte('expense_date', formatDate(end));

          return {
            period: label,
            grossRevenue: loads?.reduce((sum, l) => sum + (l.gross_revenue || 0), 0) || 0,
            netRevenue: loads?.reduce((sum, l) => sum + (l.net_revenue || 0), 0) || 0,
            operatingCosts: expenses?.reduce((sum, e) => sum + (e.amount || 0), 0) || 0,
          };
        })
      );

      return results;
    },
  });

  // Fetch operational metrics
  const { data: operationalData, isLoading: operationalLoading } = useQuery({
    queryKey: ['executive-operational', period, startsOn],
    enabled: !weekLoading,
    queryFn: async () => {
      const formatDate = (d: Date) => format(d, 'yyyy-MM-dd');

      const [{ data: loads }, { data: trucks }, { data: activeLoads }] = await Promise.all([
        supabase
          .from('fleet_loads')
          .select('id, delivery_date, actual_miles, booked_miles, empty_miles, net_revenue')
          .eq('status', 'delivered')
          .is('deleted_at', null)
          .gte('delivery_date', formatDate(dateRange.start))
          .lte('delivery_date', formatDate(dateRange.end)),
        supabase.from('trucks').select('id, status').is('deleted_at', null),
        supabase
          .from('fleet_loads')
          .select('truck_id')
          .is('deleted_at', null)
          .in('status', ACTIVE_LOAD_STATUSES),
      ]);

      const totalLoads = loads?.length || 0;
      const totalMiles = loads?.reduce((sum, l) => sum + (l.actual_miles || l.booked_miles || 0), 0) || 0;
      const totalNetRevenue = loads?.reduce((sum, l) => sum + (l.net_revenue || 0), 0) || 0;
      const revenuePerMile = totalMiles > 0 ? totalNetRevenue / totalMiles : 0;

      const activeTrucks = trucks?.filter((t) => t.status === 'active').length || 0;
      const trucksWithLoads = new Set(activeLoads?.map((l) => l.truck_id)).size;
      const fleetUtilization = activeTrucks > 0 ? (trucksWithLoads / activeTrucks) * 100 : 0;

      // On-time = truck reached the receiver on or before the scheduled delivery
      // date. Measured by day because appointment times are stored without a
      // timezone; arrival is the first unloading/at_delivery/delivered log entry.
      let onTimeRate: number | null = null;
      const loadIds = (loads ?? []).map((l) => l.id);
      if (loadIds.length > 0) {
        const { data: arrivals } = await supabase
          .from('load_status_logs')
          .select('load_id, changed_at')
          .in('load_id', loadIds)
          .in('new_status', ['unloading', 'at_delivery', 'delivered'])
          .order('changed_at', { ascending: true });
        const firstArrival = new Map<string, string>();
        arrivals?.forEach((a) => {
          if (!firstArrival.has(a.load_id)) firstArrival.set(a.load_id, a.changed_at);
        });
        const measured = (loads ?? []).filter((l) => l.delivery_date && firstArrival.has(l.id));
        if (measured.length > 0) {
          const onTime = measured.filter(
            (l) => formatInTimeZone(firstArrival.get(l.id)!, ARRIVAL_TZ, 'yyyy-MM-dd') <= l.delivery_date!,
          ).length;
          onTimeRate = (onTime / measured.length) * 100;
        }
      }

      const totalEmptyMiles = loads?.reduce((sum, l) => sum + (l.empty_miles || 0), 0) || 0;
      const emptyMilesRatio = totalMiles + totalEmptyMiles > 0 ? (totalEmptyMiles / (totalMiles + totalEmptyMiles)) * 100 : 0;

      return {
        totalLoads,
        totalMiles,
        revenuePerMile,
        fleetUtilization,
        onTimeRate,
        totalEmptyMiles,
        emptyMilesRatio,
      };
    },
  });

  // Fetch fleet status
  const { data: fleetStatus, isLoading: fleetLoading } = useQuery({
    queryKey: ['executive-fleet-status'],
    queryFn: async () => {
      const { data: trucks } = await supabase.from('trucks').select('id, status').is('deleted_at', null);
      const { data: activeLoads } = await supabase
        .from('fleet_loads')
        .select('truck_id')
        .in('status', ACTIVE_LOAD_STATUSES);

      const trucksOnLoads = new Set(activeLoads?.map((l) => l.truck_id));
      const truckList = trucks || [];

      const active = truckList.filter(t => t.status === 'active' && trucksOnLoads.has(t.id)).length;
      const available = truckList.filter(t => t.status === 'active' && !trucksOnLoads.has(t.id)).length;
      const maintenance = truckList.filter(t => t.status === 'maintenance').length;
      const outOfService = truckList.filter(t => t.status === 'out_of_service').length;

      return {
        active,
        available,
        maintenance,
        outOfService,
        total: truckList.length,
      };
    },
  });

  // Fetch driver availability
  const { data: driverAvailability, isLoading: driverLoading } = useQuery({
    queryKey: ['executive-driver-availability'],
    queryFn: async () => {
      const { data: drivers } = await supabase.from('drivers').select('id, status, license_expiry, medical_card_expiry').is('deleted_at', null);
      const { data: activeLoads } = await supabase
        .from('fleet_loads')
        .select('driver_id')
        .in('status', ACTIVE_LOAD_STATUSES);

      const driversOnLoads = new Set(activeLoads?.map((l) => l.driver_id));
      const driverList = drivers || [];
      const now = new Date();
      const thirtyDaysFromNow = addDays(now, 30);

      // Check for credential issues (expired or expiring soon)
      const hasCredentialIssues = (d: typeof driverList[0]) => {
        const licenseExpiry = d.license_expiry ? new Date(d.license_expiry) : null;
        const medicalExpiry = d.medical_card_expiry ? new Date(d.medical_card_expiry) : null;
        return (licenseExpiry && licenseExpiry < now) || (medicalExpiry && medicalExpiry < now);
      };

      const onLoad = driverList.filter(d => d.status === 'active' && driversOnLoads.has(d.id)).length;
      const credentialIssues = driverList.filter(d => hasCredentialIssues(d)).length;
      const available = driverList.filter(d => d.status === 'active' && !driversOnLoads.has(d.id) && !hasCredentialIssues(d)).length;
      const offDuty = driverList.filter(d => d.status !== 'active').length;

      return {
        onLoad,
        available,
        offDuty,
        credentialIssues,
        total: driverList.length,
      };
    },
  });

  // Fetch critical alerts
  const { data: criticalAlerts = [], isLoading: alertsLoading } = useQuery({
    queryKey: ['executive-critical-alerts'],
    queryFn: async () => {
      const alerts: CriticalAlert[] = [];
      const now = new Date();

      // Check for trucks in maintenance/out of service
      const { data: trucks } = await supabase.from('trucks').select('status').is('deleted_at', null);
      const maintenanceTrucks = trucks?.filter(t => t.status === 'maintenance').length || 0;
      const outOfServiceTrucks = trucks?.filter(t => t.status === 'out_of_service').length || 0;

      if (outOfServiceTrucks > 0) {
        alerts.push({
          id: 'trucks-oos',
          type: 'truck',
          message: `${outOfServiceTrucks} truck${outOfServiceTrucks > 1 ? 's' : ''} out of service`,
          count: outOfServiceTrucks,
        });
      }

      if (maintenanceTrucks > 0) {
        alerts.push({
          id: 'trucks-maintenance',
          type: 'maintenance',
          message: `${maintenanceTrucks} truck${maintenanceTrucks > 1 ? 's' : ''} in maintenance`,
          count: maintenanceTrucks,
        });
      }

      // Check for drivers with expired credentials
      const { data: drivers } = await supabase.from('drivers').select('license_expiry, medical_card_expiry').is('deleted_at', null);
      const expiredCredentials = drivers?.filter(d => {
        const licenseExpiry = d.license_expiry ? new Date(d.license_expiry) : null;
        const medicalExpiry = d.medical_card_expiry ? new Date(d.medical_card_expiry) : null;
        return (licenseExpiry && licenseExpiry < now) || (medicalExpiry && medicalExpiry < now);
      }).length || 0;

      if (expiredCredentials > 0) {
        alerts.push({
          id: 'expired-credentials',
          type: 'driver',
          message: `${expiredCredentials} driver${expiredCredentials > 1 ? 's' : ''} with expired credentials`,
          count: expiredCredentials,
        });
      }

      // DVIR/inspection defects removed — feature deprecated.


      return alerts;
    },
  });

  // Fetch pending actions
  const { data: pendingActions = [], isLoading: actionsLoading } = useQuery({
    queryKey: ['executive-pending-actions', startsOn],
    queryFn: async () => {
      const actions: PendingAction[] = [];
      const now = new Date();
      const thirtyDaysFromNow = addDays(now, 30);

      // Pending settlements (draft or pending status)
      const { data: pendingSettlements } = await supabase
        .from('settlements')
        .select('id, status')
        .in('status', ['draft', 'pending'])
        .is('deleted_at', null);

      if (pendingSettlements && pendingSettlements.length > 0) {
        actions.push({
          id: 'pending-settlements',
          type: 'settlement',
          title: 'Settlements Pending Approval',
          count: pendingSettlements.length,
          priority: 'medium',
          link: '/finance?view=settlement',
        });
      }

      // Pending maintenance requests
      const { data: maintenanceRequests } = await supabase
        .from('maintenance_requests')
        .select('id, priority')
        .eq('status', 'submitted');

      if (maintenanceRequests && maintenanceRequests.length > 0) {
        const highPriority = maintenanceRequests.filter(m => m.priority === 'high').length;
        actions.push({
          id: 'maintenance-requests',
          type: 'maintenance',
          title: 'Maintenance Requests',
          count: maintenanceRequests.length,
          priority: highPriority > 0 ? 'high' : 'medium',
          link: '/shop',
        });
      }

      // DVIR/inspection defects removed — feature deprecated.


      // Expiring credentials (within 30 days)
      const { data: drivers } = await supabase.from('drivers').select('license_expiry, medical_card_expiry').is('deleted_at', null);
      const expiringCredentials = drivers?.filter(d => {
        const licenseExpiry = d.license_expiry ? new Date(d.license_expiry) : null;
        const medicalExpiry = d.medical_card_expiry ? new Date(d.medical_card_expiry) : null;
        return (licenseExpiry && licenseExpiry >= now && licenseExpiry <= thirtyDaysFromNow) ||
               (medicalExpiry && medicalExpiry >= now && medicalExpiry <= thirtyDaysFromNow);
      }).length || 0;

      if (expiringCredentials > 0) {
        actions.push({
          id: 'expiring-credentials',
          type: 'credential',
          title: 'Credentials Expiring Soon',
          count: expiringCredentials,
          priority: 'medium',
          link: '/drivers',
        });
      }

      // Landstar money: is the last finished settlement week proved, and is anything still open? Each read is
      // allowed to fail on its own so a missing table or setting never hides the rest of the list.
      try {
        const frame = weekFrame(new Date(), -1, startsOn);
        const [delivered, setting, discrepancies] = await Promise.all([
          supabase
            .from('fleet_loads')
            .select('id', { count: 'exact', head: true })
            .eq('status', 'delivered')
            .is('deleted_at', null)
            .gte('delivery_date', frame.startIso)
            .lte('delivery_date', frame.endIso),
          supabase.from('company_settings').select('setting_value').eq('setting_key', provedWeekKey(frame.endIso)).maybeSingle(),
          supabase.from('settlement_discrepancies').select('id', { count: 'exact', head: true }).is('resolved_at', null),
        ]);
        actions.push(
          ...proveWeekActions({
            frame,
            record: parseRecord(setting.data?.setting_value),
            deliveredInWeek: delivered.count ?? 0,
            unresolvedDiscrepancies: discrepancies.count ?? 0,
          }),
        );
      } catch {
        // leave the other actions as they are
      }

      return sortActions(actions);
    },
  });

  // Fetch cost breakdown - grouped into broader categories
  const { data: costBreakdown = [], isLoading: costLoading } = useQuery({
    queryKey: ['executive-costs', period, startsOn],
    enabled: !weekLoading,
    queryFn: async () => {
      const formatDate = (d: Date) => format(d, 'yyyy-MM-dd');

      const { data: expenses } = await supabase
        .from('expenses')
        .select('expense_type, amount')
        .is('deleted_at', null)
        .gte('expense_date', formatDate(dateRange.start))
        .lte('expense_date', formatDate(dateRange.end));

      // Category mappings for grouping expense types
      const categoryMap: Record<string, string> = {
        // Fuel & DEF
        'Fuel': 'Fuel & DEF',
        'DEF': 'Fuel & DEF',
        'Fuel Discount': 'Fuel & DEF',
        
        // Operations & Road Expenses
        'Tolls': 'Operations',
        'PrePass/Scale': 'Operations',
        'Trip Scanning': 'Operations',
        'LCN/Satellite': 'Operations',
        
        // Insurance & Benefits
        'Insurance': 'Insurance & Benefits',
        'CPP/Benefits': 'Insurance & Benefits',
        
        // Payments & Advances
        'Cash Advance': 'Payments & Advances',
        'Card Pre-Trip': 'Payments & Advances',
        'Card Load': 'Payments & Advances',
        'Card Fee': 'Payments & Advances',
        'Direct Deposit Fee': 'Payments & Advances',
        
      };

      // Group expenses by category
      const grouped = (expenses || []).reduce<Record<string, number>>((acc, e) => {
        const type = e.expense_type || 'Other';
        const category = categoryMap[type] || 'Other';
        acc[category] = (acc[category] || 0) + (e.amount || 0);
        return acc;
      }, {});

      // Brand palette: dark gold, black, gold, gray
      const categoryColors: Record<string, string> = {
        'Fuel & DEF': 'hsl(var(--chart-1))',     // Dark gold
        'Operations': 'hsl(var(--chart-2))',     // Black
        'Insurance & Benefits': 'hsl(var(--chart-3))', // Gold
        'Payments & Advances': 'hsl(var(--chart-4))',  // Brand gray
        'Other': 'hsl(var(--chart-4) / 0.5)',  // Light gray
      };

      const entries = Object.entries(grouped).filter(([_, value]) => value !== 0);
      return entries.map(([name, value]) => ({
        name,
        value,
        color: categoryColors[name] || 'hsl(220 20% 50%)',
      }));
    },
  });

  // Fetch top performers
  const { data: topPerformers, isLoading: performersLoading } = useQuery({
    queryKey: ['executive-performers', period, startsOn],
    enabled: !weekLoading,
    queryFn: async () => {
      const formatDate = (d: Date) => format(d, 'yyyy-MM-dd');

      // Get loads with driver and truck info
      const { data: loads } = await supabase
        .from('fleet_loads')
        .select('driver_id, truck_id, gross_revenue, actual_miles, booked_miles')
        .eq('status', 'delivered')
        .gte('delivery_date', formatDate(dateRange.start))
        .lte('delivery_date', formatDate(dateRange.end));

      // Aggregate by driver
      const driverStats = (loads || []).reduce<Record<string, { revenue: number; miles: number; loads: number }>>((acc, l) => {
        if (l.driver_id) {
          if (!acc[l.driver_id]) acc[l.driver_id] = { revenue: 0, miles: 0, loads: 0 };
          acc[l.driver_id].revenue += l.gross_revenue || 0;
          acc[l.driver_id].miles += l.actual_miles || l.booked_miles || 0;
          acc[l.driver_id].loads += 1;
        }
        return acc;
      }, {});

      // Aggregate by truck
      const truckStats = (loads || []).reduce<Record<string, { revenue: number; miles: number; loads: number }>>((acc, l) => {
        if (l.truck_id) {
          if (!acc[l.truck_id]) acc[l.truck_id] = { revenue: 0, miles: 0, loads: 0 };
          acc[l.truck_id].revenue += l.gross_revenue || 0;
          acc[l.truck_id].miles += l.actual_miles || l.booked_miles || 0;
          acc[l.truck_id].loads += 1;
        }
        return acc;
      }, {});

      // Find top driver
      const topDriverEntry = Object.entries(driverStats).sort((a, b) => b[1].revenue - a[1].revenue)[0];
      let topDriver = undefined;
      if (topDriverEntry) {
        const { data: driverData } = await supabase
          .from('drivers')
          .select('first_name, last_name, avatar_url')
          .eq('id', topDriverEntry[0])
          .single();

        if (driverData) {
          topDriver = {
            id: topDriverEntry[0],
            name: `${driverData.first_name} ${driverData.last_name}`,
            avatarUrl: driverData.avatar_url || undefined,
            revenue: topDriverEntry[1].revenue,
            miles: topDriverEntry[1].miles,
            loads: topDriverEntry[1].loads,
          };
        }
      }

      // Find top truck
      const topTruckEntry = Object.entries(truckStats).sort((a, b) => b[1].revenue - a[1].revenue)[0];
      let topTruck = undefined;
      if (topTruckEntry) {
        const { data: truckData } = await supabase
          .from('trucks')
          .select('unit_number, status')
          .eq('id', topTruckEntry[0])
          .single();

        if (truckData) {
          topTruck = {
            id: topTruckEntry[0],
            unitNumber: truckData.unit_number,
            revenue: topTruckEntry[1].revenue,
            miles: topTruckEntry[1].miles,
            loads: topTruckEntry[1].loads,
            status: truckData.status,
          };
        }
      }

      return { topDriver, topTruck };
    },
  });


  // Generate insights
  const insights: Insight[] = useMemo(() => {
    const result: Insight[] = [];

    if (kpiData) {
      // Revenue change insight
      const revenueChange = kpiData.prevGrossRevenue > 0
        ? ((kpiData.grossRevenue - kpiData.prevGrossRevenue) / kpiData.prevGrossRevenue) * 100
        : 0;
      if (revenueChange > 10) {
        result.push({
          id: '1',
          type: 'success',
          message: `Gross is up ${revenueChange.toFixed(0)}% on the same point last period`,
        });
      } else if (revenueChange < -10) {
        result.push({
          id: '2',
          type: 'alert',
          message: `Gross is down ${Math.abs(revenueChange).toFixed(0)}% on the same point last period`,
        });
      }

      // No "profit margin" note here: kpiData.profitMargin is the share of gross
      // kept after Landstar's split (fixed by contract), not profit. Estimated
      // operating profit and margin live in the Money lines.
    }

    if (operationalData) {
      if (operationalData.fleetUtilization < 70) {
        result.push({
          id: '5',
          type: 'warning',
          message: `Only ${operationalData.fleetUtilization.toFixed(0)}% of trucks are on a load right now`,
        });
      } else if (operationalData.fleetUtilization > 90) {
        result.push({
          id: '6',
          type: 'success',
          message: `${operationalData.fleetUtilization.toFixed(0)}% of trucks are on a load right now`,
        });
      }
    }

    // Top performers already have their own block; no note repeats them.


    return result.slice(0, 5);
  }, [kpiData, operationalData, topPerformers]);

  const isLoading = kpiLoading || trendsLoading || operationalLoading || costLoading || performersLoading;

  return (
    <>
      <div className="space-y-4 lg:space-y-6">
        <PageHeader title="Today" description={format(new Date(), 'EEEE, MMMM d')}>
          <Button variant="outline" onClick={() => setShowReport(true)} className="h-11 gap-2 sm:h-10 w-full sm:w-auto">
            <FileText className="h-4 w-4" />
            EOW report
          </Button>
        </PageHeader>

        {isPhone && (
          <>
            <NeedsYou alerts={criticalAlerts} actions={pendingActions} isLoading={alertsLoading || actionsLoading} />
            <WeekMoneyHero data={kpiData} isLoading={kpiLoading} periodLabel={PERIOD_LABEL[period]} truckNote={truckNote} />
            <ActiveLoadsNow fleet={fleetStatus} fleetLoading={fleetLoading} />
            <Button
              variant="outline"
              className="h-12 w-full justify-between text-base"
              onClick={() => setShowMore((v) => !v)}
              aria-expanded={showMore}
              aria-controls="today-more-detail"
            >
              {showMore ? 'Hide detail' : 'More detail'}
              <ChevronDown className={`h-5 w-5 transition-transform ${showMore ? 'rotate-180' : ''}`} />
            </Button>
          </>
        )}

        {(!isPhone || showMore) && (
          <div id="today-more-detail" className="space-y-4 lg:space-y-6">
            {/* The week on a log page, and the period's money as statement lines */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-6" data-tour="revenue-kpi">
              <div className="lg:col-span-3">
                <ErrorBoundary compact>
                  <LogbookWeek />
                </ErrorBoundary>
              </div>
              <div className="lg:col-span-2">
                <MoneyLines
                  data={kpiData}
                  isLoading={kpiLoading}
                  periodLabel={PERIOD_LABEL[period]}
                  truckNote={truckNote}
                  controls={<PeriodSelector value={period} onChange={setPeriod} />}
                />
              </div>
            </div>

            {/* Alerts are already at the top on a phone */}
            {!isPhone && (
              <ErrorBoundary compact>
                <CriticalAlertsBar alerts={criticalAlerts} isLoading={alertsLoading} />
              </ErrorBoundary>
            )}

            <ErrorBoundary compact>
              <MorningBriefingWidget />
            </ErrorBoundary>

            {/* Fleet & Driver Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
              <ErrorBoundary compact>
                <FleetStatusCard data={fleetStatus} isLoading={fleetLoading} />
              </ErrorBoundary>
              <ErrorBoundary compact>
                <DriverAvailabilityCard data={driverAvailability} isLoading={driverLoading} />
              </ErrorBoundary>
            </div>

            {/* Revenue Trends Chart */}
            <ErrorBoundary compact>
              <Suspense fallback={<ChartSkeleton height={320} />}>
                <RevenueTrendsChart data={trendsData} isLoading={trendsLoading} />
              </Suspense>
            </ErrorBoundary>

            {/* The all-in rate and the year against last year, the way Landstar's BCO Analytics shows it */}
            <ErrorBoundary compact>
              <Suspense fallback={<ChartSkeleton height={320} />}>
                <RevenueOverview />
              </Suspense>
            </ErrorBoundary>

            {/* Operations + Costs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
              <ErrorBoundary compact>
                <OperationalMetrics data={operationalData} isLoading={operationalLoading} />
              </ErrorBoundary>
              <ErrorBoundary compact>
                <Suspense fallback={<ChartSkeleton height={320} />}>
                  <CostBreakdownChart data={costBreakdown} isLoading={costLoading} />
                </Suspense>
              </ErrorBoundary>
            </div>

            {/* Actions + Performers + Insights (the to-do list is already at the top on a phone) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              {!isPhone && <PendingActionsCard actions={pendingActions} isLoading={actionsLoading} />}
              <TopPerformerCards
                topDriver={topPerformers?.topDriver}
                topTruck={topPerformers?.topTruck}
                isLoading={performersLoading}
              />
              <QuickInsights insights={insights} isLoading={isLoading} />
            </div>
          </div>
        )}
      </div>

      <Dialog open={showReport} onOpenChange={setShowReport}>
        <DialogContent className="max-w-[100vw] w-full h-[100vh] max-h-[100vh] overflow-y-auto p-0 rounded-none border-none [&>button]:hidden">
          <PrintableExecutiveSummary
            kpiData={kpiData}
            fleetStatus={fleetStatus}
            driverAvailability={driverAvailability}
            operationalData={operationalData}
            topPerformers={topPerformers}
            period={period}
            onClose={() => setShowReport(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
