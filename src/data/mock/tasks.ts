export interface Task {
  id: string;
  title: string;
  assigneeId: string;
  assigneeName: string;
  dueDate: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH";
}

export const mockTasks: Task[] = [
  {
    id: "t1",
    title: "Review pending astrologer KYC",
    assigneeId: "s1",
    assigneeName: "Admin User",
    dueDate: "2025-02-26",
    status: "IN_PROGRESS",
    priority: "HIGH",
  },
  {
    id: "t2",
    title: "Update FAQ content",
    assigneeId: "s1",
    assigneeName: "Admin User",
    dueDate: "2025-02-28",
    status: "TODO",
    priority: "MEDIUM",
  },
];
