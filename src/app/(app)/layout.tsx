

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
} from "@/components/ui/sidebar";
import { Menu, Waves } from "lucide-react";
import { AppProvider, useAppContext } from "@/context/app-context";
import { useTranslation } from "@/hooks/use-translation";
import { TicketProvider } from "@/context/ticket-context";
import { MainNav } from "@/components/main-nav";
import { Button } from "@/components/ui/button";

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const { toggleSidebar } = useSidebar();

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
    // While mustChangePassword is true, only render the profile page.
    // This is a simplified guard. A more robust solution would involve route inspection.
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
        <SidebarContent>
          <MainNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between h-14 px-4 border-b">
          <div className="flex items-center gap-2">
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={toggleSidebar}
            >
                <Menu className="w-5 h-5" />
            </Button>
          </div>
          <UserNav />
        </header>
        <main className="flex-1 p-4 overflow-auto md:p-8">{children}</main>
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
