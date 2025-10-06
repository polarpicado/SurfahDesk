
"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";

export default function LogsPage() {
  const { t } = useTranslation();
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        {t('logs')}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('system_logs')}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">{t('logs_placeholder')}</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
