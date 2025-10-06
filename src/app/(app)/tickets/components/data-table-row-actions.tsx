
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/auth-context";
import type { Row } from "@tanstack/react-table";
import { MoreHorizontal, Pen, Trash, Eye } from "lucide-react";
import Link from "next/link";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
  t: (key: string) => string;
}

export function DataTableRowActions<TData extends { id: string }>({
  row,
  t
}: DataTableRowActionsProps<TData>) {
  const ticket = row.original;
  const { user } = useAuth();
  const canEdit = user?.role === 'admin' || user?.role === 'specialist';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
        >
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">{t('open_menu')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <DropdownMenuItem asChild>
          <Link href={`/tickets/${ticket.id}`}>
            <Eye className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
            {t('view_ticket')}
          </Link>
        </DropdownMenuItem>
        {canEdit && (
            <DropdownMenuItem>
                <Pen className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
                {t('edit')}
            </DropdownMenuItem>
        )}
        {user?.role === 'admin' && (
            <>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-500 focus:text-red-500">
                <Trash className="mr-2 h-3.5 w-3.5 text-muted-foreground/70" />
                {t('delete')}
                </DropdownMenuItem>
            </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
