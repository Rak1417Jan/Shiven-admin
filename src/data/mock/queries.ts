export interface SupportQuery {
  id: string;
  subject: string;
  customerName: string;
  status: "OPEN" | "REPLIED" | "RESOLVED";
  createdAt: string;
}

export const mockQueries: SupportQuery[] = [
  { id: "q1", subject: "Refund request", customerName: "Amit S.", status: "OPEN", createdAt: "2025-02-24T09:00:00Z" },
  { id: "q2", subject: "Booking reschedule", customerName: "Priya K.", status: "RESOLVED", createdAt: "2025-02-22T11:00:00Z" },
];
