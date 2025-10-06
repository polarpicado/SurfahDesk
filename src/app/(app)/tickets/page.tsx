
"use client"
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { getColumns } from "./components/columns";
import { DataTable } from "./components/data-table";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";
import Link from "next/link";
import { useTicket } from "@/context/ticket-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TicketsPage() {
  const { user } = useAuth();
  const { t, locale } = useTranslation();
  const { tickets } = useTicket();
  const columns = getColumns(t);

  const userTickets =
    user?.role === "client"
      ? tickets.filter((ticket) => ticket.requester.id === user.id)
      : tickets;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('tickets')}
        </h1>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/tickets/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('new_ticket')}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent>
            <DataTable columns={columns} data={userTickets} />
        </CardContent>
      </Card>
    </div>
  );
}
