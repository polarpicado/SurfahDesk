"use client";

import { suggestKnowledgeBaseArticles } from "@/ai/flows/suggest-knowledge-base-articles";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { knowledgeBaseArticles as getKnowledgeBaseArticles } from "@/lib/data";
import { Book, BrainCircuit, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";

interface SuggestedArticlesProps {
  incidentDescription: string;
}

export function SuggestedArticles({
  incidentDescription,
}: SuggestedArticlesProps) {
  const { t, locale } = useTranslation();
  const [suggested, setSuggested] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const knowledgeBaseArticles = getKnowledgeBaseArticles(locale);

  useEffect(() => {
    const getSuggestions = async () => {
      setIsLoading(true);
      try {
        const result = await suggestKnowledgeBaseArticles({
          incidentDescription,
          knowledgeBaseArticles: knowledgeBaseArticles.map((a) => a.title),
        });
        setSuggested(result.suggestedArticles);
      } catch (error) {
        console.error("Failed to get suggestions:", error);
      } finally {
        setIsLoading(false);
      }
    };
    getSuggestions();
  }, [incidentDescription, knowledgeBaseArticles]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-primary" />
          <div>
            <CardTitle>{t('ai_suggested_articles')}</CardTitle>
            <CardDescription>
              {t('ai_suggested_articles_desc')}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-24">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">{t('analyzing_ticket')}...</p>
          </div>
        ) : suggested.length > 0 ? (
          <ul className="space-y-2">
            {suggested.map((title, index) => {
              const article = knowledgeBaseArticles.find(
                (a) => a.title === title
              );
              return (
                <li key={index}>
                  <Button variant="link" asChild className="p-0 h-auto">
                    <Link href={`/knowledge-base#${article?.id ?? ""}`}>
                      <Book className="w-4 h-4 mr-2" />
                      {title}
                    </Link>
                  </Button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-center text-muted-foreground">
            {t('no_relevant_articles_found')}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
