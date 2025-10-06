"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTranslation } from "@/hooks/use-translation";
import { tickets as getTickets } from "@/lib/data";

export function RecentTickets() {
  const { locale } = useTranslation();
  const tickets = getTickets(locale);
  const recentTickets = tickets.slice(0, 5);

  return (
    <div className="space-y-8">
      {recentTickets.map((ticket) => (
        <div className="flex items-center" key={ticket.id}>
          <Avatar className="h-9 w-9">
            <AvatarImage
              src={ticket.requester.avatarUrl}
              alt="Avatar"
              data-ai-hint="person face"
            />
            <AvatarFallback>
              {ticket.requester.firstName.charAt(0)}{ticket.requester.lastName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">
              {`${ticket.requester.firstName} ${ticket.requester.lastName}`}
            </p>
            <p className="text-sm text-muted-foreground">
              {ticket.requester.email}
            </p>
          </div>
          <div className="ml-auto font-medium">{ticket.id}</div>
        </div>
      ))}
    </div>
  );
}
