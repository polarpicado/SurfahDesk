
"use client";
import { AuthProvider, useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { UserNav } from "@/components/user-nav";
import {
  Sidebar,
  SidebarContent,
  SidebarProvider,
  useSidebar,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Menu, Waves } from "lucide-react";
import { AppProvider } from "@/context/app-context";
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
        <Sidebar>
            <SidebarHeader>
                 <div className="flex items-center gap-2">
                    <Waves className="w-8 h-8 text-primary" />
                    <span className="font-bold text-lg">SurfahDesk</span>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <MainNav />
            </SidebarContent>
        </Sidebar>

        <div className="flex flex-col flex-1">
            <header className="flex items-center h-14 px-4 border-b shrink-0">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
                        <Menu className="w-5 h-5" />
                    </Button>
                     <div className="hidden items-center gap-2 md:flex">
                        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
                            <Menu className="w-5 h-5" />
                        </Button>
                        <Waves className="w-7 h-7 text-primary" />
                        <span className="font-bold text-lg">SurfahDesk</span>
                    </div>
                </div>
                <div className="ml-auto">
                    <UserNav />
                </div>
            </header>
            <main className="flex-1 p-4 overflow-auto md:p-8">{children}</main>
        </div>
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
