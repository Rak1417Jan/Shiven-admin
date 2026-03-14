export interface Contact {
  id: string;
  name: string;
  email: string;
  type: "customer" | "lead" | "partner";
  source: string;
  createdAt: string;
}

export const mockContacts: Contact[] = [
  { id: "1", name: "Ravi K.", email: "ravi@example.com", type: "customer", source: "App", createdAt: "2025-02-20T10:00:00Z" },
  { id: "2", name: "Sneha P.", email: "sneha@example.com", type: "lead", source: "Website", createdAt: "2025-02-22T14:00:00Z" },
];
