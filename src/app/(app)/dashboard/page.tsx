
"use client";
import { KpiCard } from "@/components/kpi-card";
import { OverviewChart } from "@/components/overview-chart";
import { RecentTickets } from "@/components/recent-tickets";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";
import { tickets as getTickets } from "@/lib/data";
import {
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";

export default function DashboardPage() {
  const { t, locale } = useTranslation();
  const { user } = useAuth();
  const tickets = getTickets(locale);
  const totalTickets = tickets.length;
  const resolvedTickets = tickets.filter(
    (t) => t.status === "resolved" || t.status === "closed"
  ).length;
  const openTickets = totalTickets - resolvedTickets;

  const isAdminOrSpecialist = user?.role === 'admin' || user?.role === 'specialist';

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        {t('dashboard')}
      </h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title={t('total_tickets')}
          value={totalTickets.toString()}
          description={t('all_time_tickets')}
          Icon={Activity}
        />
        <KpiCard
          title={t('resolved_tickets')}
          value={resolvedTickets.toString()}
          description={t('resolved_tickets_desc')}
          Icon={CheckCircle}
        />
        <KpiCard
          title={t('open_tickets')}
          value={openTickets.toString()}
          description={t('open_tickets_desc')}
          Icon={AlertCircle}
        />
        <KpiCard
          title={t('avg_resolution_time')}
          value={t('avg_resolution_time_value')}
          description={t('avg_resolution_time_desc')}
          Icon={Clock}
        />
      </div>
      <div className={`grid gap-4 ${isAdminOrSpecialist ? 'md:grid-cols-2 lg:grid-cols-7' : 'grid-cols-1'}`}>
        <Card className={isAdminOrSpecialist ? "col-span-4" : "col-span-1"}>
          <CardHeader>
            <CardTitle>{t('overview')}</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>
        {isAdminOrSpecialist && (
            <Card className="col-span-4 lg:col-span-3">
            <CardHeader>
                <CardTitle>{t('recent_tickets')}</CardTitle>
            </CardHeader>
            <CardContent>
                <RecentTickets />
            </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
