export interface EmailCampaign {
  id: string;
  name: string;
  schedule: string;
  status: "DRAFT" | "SCHEDULED" | "SENT";
  sentAt?: string;
}

export const mockCampaigns: EmailCampaign[] = [
  { id: "1", name: "Welcome series", schedule: "On signup", status: "SENT", sentAt: "2025-02-20T10:00:00Z" },
  { id: "2", name: "Weekly digest", schedule: "Mon 9:00 AM", status: "SCHEDULED" },
];
