export type UserRole = "admin" | "specialist" | "client";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  area: string;
  position: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  mustChangePassword?: boolean;
  password?: string;
};

export type TicketStatus = "open" | "in-progress" | "resolved" | "closed" | "new";
export type TicketPriority = "low" | "medium" | "high" | "urgent";
export type TicketType = "Requerimiento" | "Incidente";

export type Comment = {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  updatedAt: string;
  isInternal: boolean;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  requester: User;
  assignee?: User;
  createdAt: string;
  updatedAt: string;
  type: TicketType;
  category: string;
  subcategory?: string;
  comments?: Comment[];
  suggestedArticles?: string[];
};

export type KnowledgeBaseArticle = {
  id: string;
  title: string;
  content: string;
  category: string;
};
