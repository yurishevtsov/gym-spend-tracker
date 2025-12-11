import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MembershipConfig, Session, BillingEvent, MembershipMetrics } from '@/lib/types';
import { calculateBillingEvents, calculateMetrics } from '@/hooks/use-membership';
import { ThemeToggle } from './theme-toggle';
import { format, parseISO } from 'date-fns';
import { Settings, Calendar, DollarSign, TrendingUp, CreditCard, RotateCcw, Plus, Users, X } from 'lucide-react';

interface DashboardProps {
  config: MembershipConfig;
  sessions: Session[];
  onEdit: () => void;
  onReset: () => void;
  onAddSession: (date?: string) => void;
  onRemoveSession: (sessionId: string) => void;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d, yyyy');
}

export function Dashboard({ config, sessions, onEdit, onReset, onAddSession, onRemoveSession }: DashboardProps) {
  const [sessionDate, setSessionDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  
  const events = useMemo(() => calculateBillingEvents(config), [config]);
  const metrics = useMemo(() => calculateMetrics(config, events, sessions), [config, events, sessions]);

  const handleLogSession = () => {
    onAddSession(sessionDate || undefined);
    setSessionDate(format(new Date(), 'yyyy-MM-dd'));
  };

  const handleClearDate = () => {
    setSessionDate('');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-14">
            <h1 className="text-lg font-semibold text-foreground" data-testid="text-dashboard-title">
              Membership Tracker
            </h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                size="icon"
                variant="ghost"
                onClick={onEdit}
                data-testid="button-edit-settings"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MetricCard
              title="Total Spent"
              value={formatCurrency(metrics.totalSpent)}
              icon={<DollarSign className="h-4 w-4" />}
              description="Since membership started"
              testId="metric-total-spent"
              isPrimary
              className="col-span-2 sm:col-span-1"
            />
            <MetricCard
              title="Days Elapsed"
              value={metrics.daysElapsed.toLocaleString()}
              icon={<Calendar className="h-4 w-4" />}
              description={`Started ${formatDate(config.startDate)}`}
              testId="metric-days-elapsed"
            />
            <MetricCard
              title="Cost Per Day"
              value={formatCurrency(metrics.costPerDay)}
              icon={<TrendingUp className="h-4 w-4" />}
              description="Average daily cost"
              testId="metric-cost-per-day"
            />
            <MetricCard
              title="Cost Per Session"
              value={metrics.totalSessions > 0 ? formatCurrency(metrics.costPerSession) : 'N/A'}
              icon={<Users className="h-4 w-4" />}
              description={`${metrics.totalSessions} session${metrics.totalSessions !== 1 ? 's' : ''} total`}
              testId="metric-cost-per-session"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Log Session</h2>
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1 space-y-2 w-full">
                  <Label htmlFor="sessionDate">Session Date (optional)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="sessionDate"
                      type="date"
                      value={sessionDate}
                      onChange={(e) => setSessionDate(e.target.value)}
                      className="flex-1"
                      data-testid="input-session-date"
                    />
                    {sessionDate && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={handleClearDate}
                        data-testid="button-clear-date"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <Button onClick={handleLogSession} data-testid="button-log-session">
                  <Plus className="h-4 w-4 mr-2" />
                  Log Session
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {sessions.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-foreground">Recent Sessions</h2>
              <span className="text-sm text-muted-foreground">{sessions.length} logged</span>
            </div>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y max-h-48 overflow-y-auto">
                  {[...sessions].reverse().slice(0, 10).map((session, index) => (
                    <div
                      key={session.id}
                      className={`flex items-center justify-between gap-4 px-4 py-3 ${
                        index % 2 === 0 ? 'bg-background' : 'bg-muted/30'
                      }`}
                      data-testid={`session-${session.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">
                          {formatDate(session.date)}
                        </span>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onRemoveSession(session.id)}
                        className="h-8 w-8"
                        data-testid={`button-remove-session-${session.id}`}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-foreground">Billing Timeline</h2>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Monthly
              </span>
              {config.hasAnnualFee && (
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-chart-3" />
                  Annual
                </span>
              )}
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              {events.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <CreditCard className="h-8 w-8 mx-auto mb-3 opacity-50" />
                  <p>No billing events yet</p>
                </div>
              ) : (
                <div className="divide-y max-h-64 overflow-y-auto">
                  {events.map((event, index) => (
                    <BillingEventRow key={event.id} event={event} index={index} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Summary</h2>
          <Card>
            <CardContent className="p-6">
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Monthly Payments</dt>
                  <dd className="text-lg font-semibold text-foreground" data-testid="text-monthly-total">
                    {formatCurrency(metrics.monthlyPayments)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Annual Fees</dt>
                  <dd className="text-lg font-semibold text-foreground" data-testid="text-annual-total">
                    {formatCurrency(metrics.annualPayments)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Monthly Rate</dt>
                  <dd className="text-lg font-semibold text-foreground" data-testid="text-monthly-rate">
                    {formatCurrency(config.monthlyAmount)}/mo
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Total Sessions</dt>
                  <dd className="text-lg font-semibold text-foreground" data-testid="text-total-sessions">
                    {metrics.totalSessions}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </section>

        <section className="pt-4">
          <Button
            variant="outline"
            onClick={onReset}
            className="w-full text-muted-foreground"
            data-testid="button-reset"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset All Data
          </Button>
        </section>
      </main>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  description: string;
  testId: string;
  isPrimary?: boolean;
  className?: string;
}

function MetricCard({ title, value, icon, description, testId, isPrimary, className }: MetricCardProps) {
  return (
    <Card className={`${isPrimary ? 'bg-primary text-primary-foreground' : ''} ${className || ''}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className={`text-sm font-medium ${isPrimary ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
          {title}
        </CardTitle>
        <div className={isPrimary ? 'text-primary-foreground/60' : 'text-muted-foreground'}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl sm:text-3xl font-semibold tracking-tight" data-testid={testId}>
          {value}
        </div>
        <p className={`text-xs mt-1 ${isPrimary ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

interface BillingEventRowProps {
  event: BillingEvent;
  index: number;
}

function BillingEventRow({ event, index }: BillingEventRowProps) {
  const isAnnual = event.type === 'annual';

  return (
    <div
      className={`flex items-center justify-between gap-4 px-4 py-3 ${
        index % 2 === 0 ? 'bg-background' : 'bg-muted/30'
      }`}
      data-testid={`billing-event-${event.id}`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-2 h-2 rounded-full ${
            isAnnual ? 'bg-chart-3' : 'bg-primary'
          }`}
        />
        <div>
          <p className="text-sm font-medium text-foreground">
            {formatDate(event.date)}
          </p>
          <p className="text-xs text-muted-foreground">{event.description}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge
          variant={isAnnual ? 'secondary' : 'outline'}
          className="text-xs"
        >
          {isAnnual ? 'Annual' : 'Monthly'}
        </Badge>
        <span className="text-sm font-semibold text-foreground min-w-[80px] text-right">
          {formatCurrency(event.amount)}
        </span>
      </div>
    </div>
  );
}
