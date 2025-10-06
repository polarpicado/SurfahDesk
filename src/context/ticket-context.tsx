
"use client";

import { tickets as initialTickets } from "@/lib/data";
import { Ticket, Comment } from "@/lib/types";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface TicketContextType {
  tickets: Ticket[];
  addTicket: (ticket: Ticket) => void;
  updateTicket: (ticket: Ticket) => void;
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export function TicketProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    if (typeof window === 'undefined') {
        return initialTickets('en');
    }
    const storedTickets = localStorage.getItem("tickets");
    if (storedTickets) {
      const parsedTickets = JSON.parse(storedTickets);
      // Check if any ticket has the old "TKT-" format
      const hasOldFormat = parsedTickets.some((t: Ticket) => t.id.startsWith('TKT-'));
      if (hasOldFormat) {
        // If old format is found, discard local storage and use initial data
        return initialTickets(document.documentElement.lang);
      }
      return parsedTickets;
    }
    return initialTickets(document.documentElement.lang);
  });

  useEffect(() => {
    const storedTickets = localStorage.getItem("tickets");
    if (storedTickets) {
      const parsedTickets = JSON.parse(storedTickets);
      const hasOldFormat = parsedTickets.some((t: Ticket) => t.id.startsWith('TKT-'));
      if (hasOldFormat) {
        const freshTickets = initialTickets(document.documentElement.lang);
        setTickets(freshTickets);
        localStorage.setItem("tickets", JSON.stringify(freshTickets));
      } else {
        setTickets(parsedTickets);
      }
    } else {
        const freshTickets = initialTickets(document.documentElement.lang)
        setTickets(freshTickets);
        localStorage.setItem("tickets", JSON.stringify(freshTickets));
    }
  }, []);


  const addTicket = (newTicket: Ticket) => {
    setTickets(prevTickets => {
        const updatedTickets = [...prevTickets, newTicket];
        localStorage.setItem("tickets", JSON.stringify(updatedTickets));
        return updatedTickets;
    });
  }

  const updateTicket = (updatedTicket: Ticket) => {
    setTickets(prevTickets => {
        const updatedTickets = prevTickets.map(t => t.id === updatedTicket.id ? updatedTicket : t);
        localStorage.setItem("tickets", JSON.stringify(updatedTickets));
        return updatedTickets;
    });
  }

  return (
    <TicketContext.Provider value={{ tickets, addTicket, updateTicket }}>
      {children}
    </TicketContext.Provider>
  );
}

export const useTicket = () => {
  const context = useContext(TicketContext);
  if (context === undefined) {
    throw new Error("useTicket must be used within a TicketProvider");
  }
  return context;
};
