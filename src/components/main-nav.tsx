
"use client";

import { Book, Home, FileText, Ticket, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";

const menuItemsConfig = [
  {
    href: "/dashboard",
    icon: Home,
    labelKey: "dashboard",
    roles: ["admin", "specialist", "client"],
  },
  {
    href: "/tickets",
    icon: Ticket,
    labelKey: "tickets",
    roles: ["admin", "specialist", "client"],
  },
  {
    href: "/knowledge-base",
    icon: Book,
    labelKey: "knowledge_base",
    roles: ["admin", "specialist", "client"],
  },
  {
    href: "/users",
    icon: Users,
    labelKey: "users",
    roles: ["admin"],
  },
  {
    href: "/logs",
    icon: FileText,
    labelKey: "logs",
    roles: ["admin"],
  },
];

export function MainNav({ className }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { t } = useTranslation();
  const { setOpen } = useSidebar();
  const userRole = user?.role ?? "client";

  const isSettingsActive = pathname.startsWith('/settings');

  return (
    <nav className={cn("flex-1 p-2", className)}>
      <SidebarMenu>
        {menuItemsConfig
          .filter((item) => item.roles.includes(userRole))
          .map(({ href, icon: Icon, labelKey }) => {
            const isActive = href === '/settings' ? isSettingsActive : pathname === href;
            return (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={t(labelKey)}
                  onClick={() => setOpen(false)}
                >
                  <Link href={href}>
                    <Icon />
                    <span>{t(labelKey)}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
        })}
      </SidebarMenu>
    </nav>
  );
}
