"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";

export default function SettingsPage() {
  const { t } = useTranslation();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        {t('settings')}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('application_settings')}</CardTitle>
          <CardDescription>{t('application_settings_desc')}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">{t('settings_placeholder')}</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
