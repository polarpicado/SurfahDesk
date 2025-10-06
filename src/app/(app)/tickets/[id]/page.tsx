
"use client";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { notFound, useParams } from "next/navigation";
import { SuggestedArticles } from "./components/suggested-articles";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTranslation } from "@/hooks/use-translation";
import { useTicket } from "@/context/ticket-context";
import { TicketComments } from "./components/ticket-comments";

export default function TicketDetailPage() {
  const params = useParams<{ id: string }>();
  const { t, locale } = useTranslation();
  const { tickets, updateTicket } = useTicket();
  const ticket = tickets.find(t => t.id === params.id);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
                <div>
                    <CardTitle className="font-headline text-2xl">{ticket.title}</CardTitle>
                    <CardDescription>{t('ticket_id')}: {ticket.id}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="secondary">{t(ticket.status)}</Badge>
                    <Badge variant="outline">{t(ticket.priority)}</Badge>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{ticket.description}</p>
          </CardContent>
        </Card>
        
        <TicketComments ticket={ticket} onTicketUpdate={updateTicket} />
        
        <SuggestedArticles ticket={ticket} onTicketUpdate={updateTicket} />
      </div>

      <div className="space-y-6 lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>{t('details')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('requester')}</span>
              <div className="flex items-center gap-2">
                 <Avatar className="h-6 w-6">
                    <AvatarImage src={ticket.requester.avatarUrl} />
                    <AvatarFallback>{ticket.requester.firstName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{`${ticket.requester.firstName} ${ticket.requester.lastName}`}</span>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('assignee')}</span>
              <div className="flex items-center gap-2">
                {ticket.assignee ? (
                  <>
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={ticket.assignee.avatarUrl} />
                        <AvatarFallback>{ticket.assignee.firstName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{`${ticket.assignee.firstName} ${ticket.assignee.lastName}`}</span>
                  </>
                ) : (
                  <span className="font-medium text-muted-foreground">{t('unassigned')}</span>
                )}
              </div>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('created_at')}</span>
              <span className="font-medium">
                {new Date(ticket.createdAt).toLocaleString()}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('last_updated')}</span>
              <span className="font-medium">
                {new Date(ticket.updatedAt).toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
