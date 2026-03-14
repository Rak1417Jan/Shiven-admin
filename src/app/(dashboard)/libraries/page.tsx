"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockLibraryFolders, mockLibraryFiles } from "@/data/mock/libraries";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function LibrariesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight">Libraries</h2>
          <p className="text-sm text-muted-foreground">Media library and folder structure</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.info("New folder (demo)")}>New folder</Button>
          <Button onClick={() => toast.info("Upload (demo)")}>Upload</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Folders</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {mockLibraryFolders.map((f) => (
                <li key={f.id} className="flex items-center gap-2 rounded border px-3 py-2 text-sm">
                  <span className="font-medium">{f.name}</span>
                  <Button size="sm" variant="ghost" className="ml-auto h-6 w-6 p-0" onClick={() => toast.info("Open folder (demo)")}>→</Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Files</CardTitle>
            <p className="text-sm text-muted-foreground">Select a folder or view all</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-left font-medium">Name</th>
                    <th className="px-4 py-3 text-left font-medium">Type</th>
                    <th className="px-4 py-3 text-left font-medium">Size</th>
                    <th className="px-4 py-3 text-left font-medium">Updated</th>
                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockLibraryFiles.map((f) => (
                    <tr key={f.id} className="border-b last:border-0">
                      <td className="px-4 py-3 font-medium">{f.name}</td>
                      <td className="px-4 py-3">{f.type}</td>
                      <td className="px-4 py-3">{formatSize(f.size)}</td>
                      <td className="px-4 py-3">{formatDate(f.updatedAt)}</td>
                      <td className="px-4 py-3 text-right">
                        <Button size="sm" variant="outline" onClick={() => toast.info("Use in template (demo)")}>Use</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
