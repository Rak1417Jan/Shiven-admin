import type { SupportTicket } from "@/types/admin";

export const mockSupportTickets: SupportTicket[] = [
  {
    id: "t-1",
    subject: "Unable to book a session",
    customerName: "Priya Sharma",
    assignedStaff: "Agent Rakesh",
    status: "IN_PROGRESS",
    priority: "HIGH",
    createdAt: "2025-03-01T10:00:00Z",
    updatedAt: "2025-03-02T11:00:00Z",
  },
  {
    id: "t-2",
    subject: "Account verification issue",
    customerName: "Amit Singh",
    assignedStaff: "Agent Sonal",
    status: "OPEN",
    priority: "MEDIUM",
    createdAt: "2025-02-28T14:30:00Z",
    updatedAt: "2025-02-28T14:30:00Z",
  },
  {
    id: "t-3",
    subject: "Refund not received",
    customerName: "Rahul Gupta",
    assignedStaff: "Agent Rakesh",
    status: "RESOLVED",
    priority: "HIGH",
    createdAt: "2025-02-25T09:00:00Z",
    updatedAt: "2025-02-26T16:00:00Z",
  },
];
