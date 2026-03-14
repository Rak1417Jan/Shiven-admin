export interface MailingList {
  id: string;
  name: string;
  count: number;
  updatedAt: string;
}

export const mockMailingLists: MailingList[] = [
  { id: "1", name: "Newsletter", count: 1250, updatedAt: "2025-02-24T10:00:00Z" },
  { id: "2", name: "Promotions", count: 890, updatedAt: "2025-02-23T14:00:00Z" },
];
