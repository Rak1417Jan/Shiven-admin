export interface BlogPost {
  id: string;
  title: string;
  status: "DRAFT" | "PUBLISHED";
  publishedAt?: string;
  updatedAt: string;
}

export const mockBlogs: BlogPost[] = [
  { id: "1", title: "Understanding Kundli", status: "PUBLISHED", publishedAt: "2025-02-18T10:00:00Z", updatedAt: "2025-02-18T10:00:00Z" },
  { id: "2", title: "Tarot for Beginners", status: "DRAFT", updatedAt: "2025-02-22T14:00:00Z" },
];
