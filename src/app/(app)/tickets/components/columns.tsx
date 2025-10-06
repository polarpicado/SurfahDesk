"use client";

import { Badge } from "@/components/ui/badge";
import type { Ticket } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTableRowActions } from "./data-table-row-actions";
import { useAuth } from "@/context/auth-context";

export const columns: ColumnDef<Ticket>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Ticket ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div className="ml-4">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => (
      <div className="max-w-[300px] truncate">{row.getValue("title")}</div>
    ),
  },
  {
    accessorKey: "requester",
    header: "Requester",
    cell: ({ row }) => {
      const requester = row.getValue("requester") as Ticket["requester"];
      return <div>{requester.name}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          className={cn({
            "bg-blue-200 text-blue-800": status === "open",
            "bg-yellow-200 text-yellow-800": status === "in-progress",
            "bg-green-200 text-green-800": status === "resolved",
            "bg-gray-200 text-gray-800": status === "closed",
          })}
        >
          {status}
        </Badge>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => {
      const priority = row.getValue("priority") as string;
      return (
        <Badge
          variant="outline"
          className={cn({
            "border-red-500 text-red-500": priority === "urgent",
            "border-orange-500 text-orange-500": priority === "high",
            "border-yellow-500 text-yellow-500": priority === "medium",
            "border-gray-500 text-gray-400": priority === "low",
          })}
        >
          {priority}
        </Badge>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "assignee",
    header: "Assignee",
    cell: ({ row }) => {
      const assignee = row.getValue("assignee") as Ticket["assignee"];
      return <div>{assignee?.name ?? "Unassigned"}</div>;
    },
  },
  {
    id: "actions",
    cell: function Actions({ row }) {
      const { user } = useAuth();
      if (user?.role === 'client') return null;
      return <DataTableRowActions row={row} />;
    },
  },
];
