
"use client";

import { Badge } from "@/components/ui/badge";
import type { Ticket } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTableRowActions } from "./data-table-row-actions";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export const getColumns = (t: (key: string) => string): ColumnDef<Ticket>[] => [
  {
    accessorKey: "id",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div className="ml-4">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "type",
    header: t('ticket_type'),
    cell: ({ row }) => {
      const type = row.getValue("type") as string;
      const isIncident = type === 'Incidente';
      return (
        <div className="flex items-center gap-2">
            <div className={cn("h-2.5 w-2.5 rounded-full", isIncident ? "bg-orange-500" : "bg-green-500")}></div>
            <span>{t(isIncident ? "incident" : "requirement")}</span>
        </div>
      )
    }
  },
  {
    accessorKey: "title",
    header: t('title'),
    cell: ({ row }) => (
      <div className="max-w-[300px] truncate">{row.getValue("title")}</div>
    ),
  },
  {
    accessorKey: "requester",
    header: t('client'),
    cell: ({ row }) => {
      const requester = row.getValue("requester") as Ticket["requester"];
      return <div>{`${requester.firstName} ${requester.lastName}`.trim() || requester.email}</div>;
    },
  },
  {
    accessorKey: "status",
    header: t('status'),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <TooltipProvider delayDuration={0}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Badge
                        className={cn("cursor-default", {
                            "bg-blue-200 text-blue-800": status === "open",
                            "bg-yellow-200 text-yellow-800": status === "in-progress",
                            "bg-green-200 text-green-800": status === "resolved",
                            "bg-gray-200 text-gray-800": status === "closed",
                            "bg-purple-200 text-purple-800": status === "new",
                        })}
                        >
                        {t(status)}
                    </Badge>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{t(`status_tooltip_${status}`)}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "priority",
    header: t('priority'),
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
          {t(priority)}
        </Badge>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "assignee",
    header: t('assignee'),
    cell: ({ row }) => {
      const assignee = row.getValue("assignee") as Ticket["assignee"];
      return <div>{assignee ? `${assignee.firstName} ${assignee.lastName}`.trim() || assignee.email : t('unassigned')}</div>;
    },
  },
  {
    id: "actions",
    cell: function Actions({ row }) {
      const { user } = useAuth();
      const { t } = useTranslation();
      if (user?.role === 'client') return null;
      return <DataTableRowActions row={row} t={t} />;
    },
  },
];
