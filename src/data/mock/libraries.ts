export interface LibraryFolder {
  id: string;
  name: string;
  parentId: string | null;
  children: LibraryFolder[];
}

export interface LibraryFile {
  id: string;
  name: string;
  folderId: string;
  size: number;
  type: string;
  updatedAt: string;
}

export const mockLibraryFolders: LibraryFolder[] = [
  { id: "f1", name: "Banners", parentId: null, children: [] },
  { id: "f2", name: "Icons", parentId: null, children: [] },
];

export const mockLibraryFiles: LibraryFile[] = [
  { id: "1", name: "banner-hero.png", folderId: "f1", size: 245000, type: "image/png", updatedAt: "2025-02-22T10:00:00Z" },
  { id: "2", name: "logo.svg", folderId: "f2", size: 12000, type: "image/svg+xml", updatedAt: "2025-02-20T14:00:00Z" },
];
