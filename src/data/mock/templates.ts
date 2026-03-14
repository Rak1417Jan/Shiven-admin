export interface Template {
  id: string;
  name: string;
  type: "website" | "reports" | "auto_message" | "advertising";
  updatedAt: string;
}

export const mockTemplates: Template[] = [
  { id: "1", name: "Welcome email", type: "auto_message", updatedAt: "2025-02-20T10:00:00Z" },
  { id: "2", name: "Booking confirmation", type: "website", updatedAt: "2025-02-18T14:00:00Z" },
  { id: "3", name: "Monthly report", type: "reports", updatedAt: "2025-02-15T09:00:00Z" },
];
