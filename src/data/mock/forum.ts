export interface ForumTopic {
  id: string;
  title: string;
  author: string;
  posts: number;
  status: "OPEN" | "PINNED" | "CLOSED";
  createdAt: string;
}

export const mockForumTopics: ForumTopic[] = [
  { id: "1", title: "Best time for marriage?", author: "User1", posts: 12, status: "OPEN", createdAt: "2025-02-22T10:00:00Z" },
  { id: "2", title: "Forum guidelines", author: "Admin", posts: 1, status: "PINNED", createdAt: "2025-02-20T09:00:00Z" },
];
