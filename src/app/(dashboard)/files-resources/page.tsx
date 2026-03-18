"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/store/auth";
import { deleteFile, listAdminFiles, uploadFile } from "@/lib/api/admin/files";

export default function FilesResourcesPage() {
  const { token } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<
    Array<{
      id: string;
      name: string;
      folder: string;
      type: string;
      size: string;
      created: string;
      onDelete?: () => void;
      url?: string;
    }>
  >([]);

  const columns: ColumnDef<(typeof rows)[number]>[] = useMemo(
    () => [
      { accessorKey: "name", header: "File Name" },
      { accessorKey: "folder", header: "Folder" },
      { accessorKey: "type", header: "Type" },
      { accessorKey: "size", header: "Size" },
      { accessorKey: "created", header: "Uploaded" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const r = row.original;
          return (
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (r.url) window.open(r.url, "_blank");
                  else toast.info("No download URL provided by backend.");
                }}
              >
                Download
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onDelete?.()}>
                Delete
              </Button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listAdminFiles(token, {
        limit: 200,
        folder: folder || undefined,
        type: type || undefined,
      });
      if (res.success && res.data) {
        const d = res.data as any;
        const list = d.items ?? d.files ?? d.data ?? [];
        setRows(
          (Array.isArray(list) ? list : []).map((f: any) => {
            const id = f.id ?? f.fileId ?? "";
            const bytes = typeof f.sizeBytes === "number" ? f.sizeBytes : typeof f.size === "number" ? f.size : null;
            const size =
              typeof bytes === "number"
                ? bytes > 1024 * 1024
                  ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
                  : `${Math.max(1, Math.round(bytes / 1024))} KB`
                : String(f.size ?? "—");
            return {
              id,
              name: f.name ?? f.filename ?? "—",
              folder: f.folder ?? "—",
              type: f.type ?? f.mimeType ?? "—",
              size,
              created: f.createdAt ? new Date(f.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              url: f.url ?? f.downloadUrl,
              onDelete: () => handleDelete(id),
            };
          }),
        );
      } else {
        setRows([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, folder, type]);

  const handleDelete = async (fileId: string) => {
    if (!token) return;
    const res = await deleteFile(token, fileId);
    if (res.success) {
      toast.success("Deleted.");
      load();
    } else {
      toast.error((res as any).error?.message ?? "Failed to delete.");
    }
  };

  const handleUpload = async (f: File) => {
    if (!token) return;
    const lower = f.type.toLowerCase();
    const fileType: "image" | "document" | "video" =
      lower.startsWith("image/") ? "image" : lower.startsWith("video/") ? "video" : "document";
    const folderKey: "profile" | "portfolio" | "documents" | "chat" = "documents";
    try {
      const res = await uploadFile(token, f, fileType, folderKey);
      if ((res as any)?.success === false) {
        toast.error((res as any)?.error?.message ?? "Upload failed.");
      } else {
        toast.success("Uploaded.");
        await load();
      }
    } catch {
      toast.error("Upload failed.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="File Manager"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Files & Folder" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Files</CardTitle>
        </CardHeader>
        <CardContent>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
          />

          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter by file name..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search files…"
                filters={
                  <div className="flex flex-wrap items-center gap-2">
                    <Select value={folder} onValueChange={(v) => setFolder(v === "__all__" ? "" : v)}>
                      <SelectTrigger className="h-8 w-[160px] text-xs">
                        <SelectValue placeholder="Folder" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__all__">All folders</SelectItem>
                        <SelectItem value="profile">profile</SelectItem>
                        <SelectItem value="portfolio">portfolio</SelectItem>
                        <SelectItem value="documents">documents</SelectItem>
                        <SelectItem value="chat">chat</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={type} onValueChange={(v) => setType(v === "__all__" ? "" : v)}>
                      <SelectTrigger className="h-8 w-[160px] text-xs">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__all__">All types</SelectItem>
                        <SelectItem value="image">image</SelectItem>
                        <SelectItem value="document">document</SelectItem>
                        <SelectItem value="video">video</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                }
                actions={
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={load}>
                      Refresh
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        fileInputRef.current?.click();
                      }}
                    >
                      + Upload File
                    </Button>
                    <Button size="sm" onClick={() => toast.info("Folder creation requires backend support.")}>
                      + New Folder
                    </Button>
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
