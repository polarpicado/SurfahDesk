"use client";

import { Book, Home, Settings, Ticket, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";

const menuItems = [
  {
    href: "/dashboard",
    icon: Home,
    label: "Dashboard",
    roles: ["admin", "specialist", "client"],
  },
  {
    href: "/tickets",
    icon: Ticket,
    label: "Tickets",
    roles: ["admin", "specialist", "client"],
  },
  {
    href: "/knowledge-base",
    icon: Book,
    label: "Knowledge Base",
    roles: ["admin", "specialist", "client"],
  },
  {
    href: "/users",
    icon: Users,
    label: "Users",
    roles: ["admin"],
  },
  {
    href: "/settings",
    icon: Settings,
    label: "Settings",
    roles: ["admin", "specialist"],
  },
];

export function MainNav({ className }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();
  const { user } = useAuth();
  const userRole = user?.role ?? "client";

  return (
    <nav className={cn("flex-1", className)}>
      <SidebarMenu>
        {menuItems
          .filter((item) => item.roles.includes(userRole))
          .map(({ href, icon: Icon, label }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === href}
                tooltip={label}
              >
                <Link href={href}>
                  <Icon />
                  <span>{label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
      </SidebarMenu>
    </nav>
  );
}
