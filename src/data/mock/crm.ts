export interface Deal {
  id: string;
  title: string;
  stage: "LEAD" | "CONTACTED" | "QUALIFIED" | "WON" | "LOST";
  value: number;
  contactName: string;
  updatedAt: string;
}

export const mockDeals: Deal[] = [
  { id: "1", title: "Enterprise plan", stage: "QUALIFIED", value: 50000, contactName: "Ravi K.", updatedAt: "2025-02-24T10:00:00Z" },
  { id: "2", title: "Bulk booking", stage: "CONTACTED", value: 15000, contactName: "Sneha P.", updatedAt: "2025-02-23T14:00:00Z" },
];
