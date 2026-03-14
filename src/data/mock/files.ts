export interface FileFolder {
  id: string;
  name: string;
  type: "folder" | "file";
  parentId: string | null;
  size?: number;
  updatedAt: string;
}

export const mockFileFolders: FileFolder[] = [
  { id: "1", name: "Documents", type: "folder", parentId: null, updatedAt: "2025-02-24T10:00:00Z" },
  { id: "2", name: "Reports", type: "folder", parentId: null, updatedAt: "2025-02-23T14:00:00Z" },
  { id: "3", name: "export-feb.pdf", type: "file", parentId: "1", size: 1024000, updatedAt: "2025-02-24T09:00:00Z" },
];
