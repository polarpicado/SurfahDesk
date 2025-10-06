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
import { Book, BrainCircuit, Loader2, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { Ticket } from "@/lib/types";

interface SuggestedArticlesProps {
  ticket: Ticket;
  onTicketUpdate: (ticket: Ticket) => void;
}

export function SuggestedArticles({
  ticket,
  onTicketUpdate,
}: SuggestedArticlesProps) {
  const { t, locale } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const knowledgeBaseArticles = getKnowledgeBaseArticles(locale);

  const getSuggestions = useCallback(
    async (forceRefresh = false) => {
      if (!forceRefresh && ticket.suggestedArticles && ticket.suggestedArticles.length > 0) {
        return;
      }
      
      setIsLoading(true);
      try {
        const result = await suggestKnowledgeBaseArticles({
          incidentDescription: ticket.description,
          knowledgeBaseArticles: knowledgeBaseArticles.map((a) => a.title),
        });
        
        onTicketUpdate({
          ...ticket,
          suggestedArticles: result.suggestedArticles,
        });

      } catch (error) {
        console.error("Failed to get suggestions:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [ticket, onTicketUpdate, knowledgeBaseArticles]
  );

  useEffect(() => {
    // Only fetch suggestions if they don't already exist
    if (!ticket.suggestedArticles) {
      getSuggestions();
    }
  }, [ticket.suggestedArticles, getSuggestions]);

  const suggested = ticket.suggestedArticles || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <BrainCircuit className="w-6 h-6 text-primary" />
                <div>
                    <CardTitle>{t('ai_suggested_articles')}</CardTitle>
                    <CardDescription>
                    {t('ai_suggested_articles_desc')}
                    </CardDescription>
                </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => getSuggestions(true)} disabled={isLoading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                {t('reanalyze')}
            </Button>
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
