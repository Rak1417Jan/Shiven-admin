export interface DynamicForm {
  id: string;
  name: string;
  responseCount: number;
  updatedAt: string;
}

export const mockForms: DynamicForm[] = [
  { id: "1", name: "Enquiry form", responseCount: 45, updatedAt: "2025-02-22T10:00:00Z" },
  { id: "2", name: "Feedback form", responseCount: 120, updatedAt: "2025-02-24T09:00:00Z" },
];
