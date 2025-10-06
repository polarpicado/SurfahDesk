import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Waves } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md shadow-2xl">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary rounded-full text-primary-foreground">
              <Waves className="w-10 h-10" />
            </div>
          </div>
          <h1 className="mb-2 text-4xl font-bold font-headline text-primary">
            SurfaDesk
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            Effortless Service Management is Here
          </p>
          <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/dashboard">
              Go to Dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
