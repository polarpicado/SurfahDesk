
"use client"

import { LoginForm } from "@/components/login-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AuthProvider } from "@/context/auth-context";
import { AppProvider } from "@/context/app-context";
import { useTranslation } from "@/hooks/use-translation";
import { Waves } from "lucide-react";

function HomePageContent() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary rounded-full text-primary-foreground">
              <Waves className="w-10 h-10" />
            </div>
          </div>
          <h1 className="mb-2 text-4xl font-bold font-headline text-primary">
            SurfahDesk
          </h1>
          <p className="mb-4 text-lg text-muted-foreground">
            {t('app_description')}
          </p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <AppProvider>
        <HomePageContent />
      </AppProvider>
    </AuthProvider>
  );
}
