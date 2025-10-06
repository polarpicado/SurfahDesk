import type { User, Ticket, KnowledgeBaseArticle } from "@/lib/types";

export const users: User[] = [
  {
    id: "USR-001",
    name: "Admin User",
    email: "admin@surfadesk.com",
    avatarUrl: "https://picsum.photos/seed/admin/40/40",
    role: "admin",
  },
  {
    id: "USR-002",
    name: "Alice Johnson",
    email: "specialist@surfadesk.com",
    avatarUrl: "https://picsum.photos/seed/alice/40/40",
    role: "specialist",
  },
  {
    id: "USR-003",
    name: "Bob Williams",
    email: "bob@surfadesk.com",
    avatarUrl: "https://picsum.photos/seed/bob/40/40",
    role: "specialist",
  },
  {
    id: "USR-004",
    name: "Charlie Brown",
    email: "client@surfadesk.com",
    avatarUrl: "https://picsum.photos/seed/charlie/40/40",
    role: "client",
  },
  {
    id: "USR-005",
    name: "Diana Prince",
    email: "diana@example.com",
    avatarUrl: "https://picsum.photos/seed/diana/40/40",
    role: "client",
  },
];

export const tickets: Ticket[] = [
  {
    id: "TKT-001",
    title: "Cannot login to the portal",
    description: "I'm trying to log into the customer portal, but I keep getting an 'Invalid Credentials' error even though I'm sure my password is correct. I have tried resetting my password, but I am not receiving the password reset email. Please help.",
    status: "open",
    priority: "high",
    requester: users[3],
    assignee: users[1],
    createdAt: "2024-07-20T10:00:00Z",
    updatedAt: "2024-07-20T10:00:00Z",
  },
  {
    id: "TKT-002",
    title: "Billing inquiry",
    description: "I have a question about my latest invoice. There is a charge I don't recognize. Can you please provide details on the 'Service Adjustment' fee?",
    status: "in-progress",
    priority: "medium",
    requester: users[4],
    assignee: users[2],
    createdAt: "2024-07-19T14:30:00Z",
    updatedAt: "2024-07-20T11:00:00Z",
  },
  {
    id: "TKT-003",
    title: "Feature request: Dark mode",
    description: "The application is great, but it would be even better with a dark mode option. It would be easier on the eyes, especially when working at night.",
    status: "open",
    priority: "low",
    requester: users[3],
    createdAt: "2024-07-19T09:00:00Z",
    updatedAt: "2024-07-19T09:00:00Z",
  },
  {
    id: "TKT-004",
    title: "Printer not working",
    description: "The main office printer is not responding. I've tried restarting it and checking the connections, but it still won't print. The error message says 'Toner Low', but we just replaced the toner cartridge yesterday.",
    status: "resolved",
    priority: "high",
    requester: users[4],
    assignee: users[1],
    createdAt: "2024-07-18T11:00:00Z",
    updatedAt: "2024-07-18T16:45:00Z",
  },
  {
    id: "TKT-005",
    title: "Email sync issues",
    description: "My email client is not syncing new emails from the server. I haven't received any new messages in the last 2 hours. My internet connection is working fine for other applications.",
    status: "closed",
    priority: "urgent",
    requester: users[3],
    assignee: users[2],
    createdAt: "2024-07-17T15:00:00Z",
    updatedAt: "2024-07-17T18:00:00Z",
  },
];

export const knowledgeBaseArticles: KnowledgeBaseArticle[] = [
    {
      id: "KB-001",
      title: "How to Reset Your Password",
      content: "If you've forgotten your password, you can reset it by clicking the 'Forgot Password' link on the login page. You will receive an email with instructions on how to create a new password.",
      category: "Account Management",
    },
    {
      id: "KB-002",
      title: "Understanding Your Invoice",
      content: "This article explains the different sections of your invoice, including service charges, adjustments, and taxes. If you have specific questions, please contact our billing department.",
      category: "Billing",
    },
    {
      id: "KB-003",
      title: "Troubleshooting Printer Connection Issues",
      content: "If your printer is not responding, first check that it is powered on and connected to the network. Restarting both your computer and the printer can often resolve the issue. Also, ensure the correct printer driver is installed.",
      category: "Hardware",
    },
    {
      id: "KB-004",
      title: "Fixing Email Sync Problems",
      content: "Common causes for email sync issues include incorrect server settings, outdated client software, or network firewalls. Check your account settings (IMAP/POP3) and ensure your email client is up to date.",
      category: "Software",
    },
     {
      id: "KB-005",
      title: "Password Reset Email Not Arriving",
      content: "If you are not receiving the password reset email, please check your spam or junk folder. Also, ensure that you have entered the correct email address associated with your account. It may take a few minutes for the email to arrive.",
      category: "Account Management",
    },
  ];
