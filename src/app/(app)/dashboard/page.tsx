import { KpiCard } from "@/components/kpi-card";
import { OverviewChart } from "@/components/overview-chart";
import { RecentTickets } from "@/components/recent-tickets";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { tickets } from "@/lib/data";
import {
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";

export default function DashboardPage() {
  const totalTickets = tickets.length;
  const resolvedTickets = tickets.filter(
    (t) => t.status === "resolved" || t.status === "closed"
  ).length;
  const openTickets = totalTickets - resolvedTickets;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Dashboard
      </h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Tickets"
          value={totalTickets.toString()}
          description="All time tickets"
          Icon={Activity}
        />
        <KpiCard
          title="Resolved Tickets"
          value={resolvedTickets.toString()}
          description="+12% from last month"
          Icon={CheckCircle}
        />
        <KpiCard
          title="Open Tickets"
          value={openTickets.toString()}
          description="Awaiting specialist response"
          Icon={AlertCircle}
        />
        <KpiCard
          title="Avg. Resolution Time"
          value="2.5 hours"
          description="-5% from last month"
          Icon={Clock}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentTickets />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
