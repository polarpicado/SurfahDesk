
"use client";

import { tickets as initialTickets } from "@/lib/data";
import { Ticket } from "@/lib/types";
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
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export function TicketProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    if (typeof window === 'undefined') {
        // Can't use locale on server, so default to english
        return initialTickets('en');
    }
    const storedTickets = localStorage.getItem("tickets");
    return storedTickets ? JSON.parse(storedTickets) : initialTickets(document.documentElement.lang);
  });

  useEffect(() => {
    // This effect ensures that if the locale changes, we use the correct initial data if localStorage is empty.
    const storedTickets = localStorage.getItem("tickets");
    if (!storedTickets) {
        setTickets(initialTickets(document.documentElement.lang));
    }
  }, []);


  const addTicket = (newTicket: Ticket) => {
    setTickets(prevTickets => {
        const updatedTickets = [...prevTickets, newTicket];
        localStorage.setItem("tickets", JSON.stringify(updatedTickets));
        return updatedTickets;
    });
  }

  return (
    <TicketContext.Provider value={{ tickets, addTicket }}>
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
