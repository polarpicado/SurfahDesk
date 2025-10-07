

"use client";
import { AuthProvider, useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { UserNav } from "@/components/user-nav";
import {
  Sidebar,
  SidebarContent,
  SidebarProvider,
  SidebarInset,
  useSidebar,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Menu, Waves, PanelLeft } from "lucide-react";
import { AppProvider, useAppContext } from "@/context/app-context";
import { useTranslation } from "@/hooks/use-translation";
import { TicketProvider } from "@/context/ticket-context";
import { MainNav } from "@/components/main-nav";
import { Button } from "@/components/ui/button";

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const { toggleSidebar, state } = useSidebar();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    } else if (user?.mustChangePassword) {
      router.push("/settings/profile");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        {t('loading')}...
      </div>
    );
  }
  
  if (user.mustChangePassword) {
    return (
      <div className="flex flex-col h-screen">
        <header className="flex items-center justify-end h-14 px-4 border-b">
            <UserNav />
        </header>
        <main className="flex-1 p-4 overflow-auto md:p-8">{children}</main>
      </div>
    )
  }

  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-2 flex items-center justify-between">
             <div className="flex items-center gap-2">
                <Waves className="w-8 h-8 text-primary" />
                <span className="font-bold text-lg group-data-[collapsible=icon]:hidden">SurfahDesk</span>
            </div>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 group-data-[collapsible=icon]:rotate-180"
                onClick={toggleSidebar}
            >
                <PanelLeft className="w-5 h-5" />
            </Button>
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="absolute top-4 right-4">
            <UserNav />
        </div>
        <main className="flex-1 p-4 pt-16 overflow-auto md:p-8 md:pt-16">{children}</main>
      </SidebarInset>
    </>
  );
}


export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <AppProvider>
        <TicketProvider>
            <SidebarProvider>
                <AppLayoutContent>{children}</AppLayoutContent>
            </SidebarProvider>
        </TicketProvider>
      </AppProvider>
    </AuthProvider>
  );
}
