"use client"
import { Button } from "@/components/ui/button";
import { tickets } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import { columns } from "./components/columns";
import { DataTable } from "./components/data-table";
import { useAuth } from "@/context/auth-context";

export default function TicketsPage() {
  const { user } = useAuth();
  const userTickets =
    user?.role === "client"
      ? tickets.filter((ticket) => ticket.requester.id === user.id)
      : tickets;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Tickets
        </h1>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <PlusCircle className="mr-2 h-4 w-4" />
          New Ticket
        </Button>
      </div>
      <DataTable columns={columns} data={userTickets} />
    </div>
  );
}
