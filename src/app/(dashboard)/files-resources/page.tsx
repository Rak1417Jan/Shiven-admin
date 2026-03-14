"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FilesResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="File Manager"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Files & Folder" },
        ]}
      />

      <div className="flex flex-wrap gap-2">
        <Button size="sm" className="text-xs">+ New Folder</Button>
        <Button size="sm" variant="outline" className="text-xs">+ Upload File</Button>
        <Button size="sm" variant="outline" className="text-xs">Manage Storage</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Storage Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-xs md:grid-cols-4">
          <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
            <div className="text-[11px] text-muted-foreground">Total Storage</div>
            <div className="text-sm font-semibold text-foreground">100 GB</div>
          </div>
          <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
            <div className="text-[11px] text-muted-foreground">Used</div>
            <div className="text-sm font-semibold text-foreground">65 GB (65%)</div>
          </div>
          <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
            <div className="text-[11px] text-muted-foreground">Images</div>
            <div className="text-sm font-semibold text-foreground">40 GB</div>
          </div>
          <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
            <div className="text-[11px] text-muted-foreground">Documents / Videos</div>
            <div className="text-sm font-semibold text-foreground">25 GB</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Root Directory</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          {["Platform Assets (12 files)", "Subscriber Documents (1,250 files)", "Customer Uploads (3,450 files)", "Reports & Analytics (85 files)", "Templates (45 files)", "Backups (15 files)"].map((folder) => (
            <div key={folder} className="flex items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2">
              <span className="font-medium text-foreground">📁 {folder}</span>
              <div className="flex gap-1">
                <Button size="xs" variant="outline">Download</Button>
                <Button size="xs" variant="outline">Share</Button>
                <Button size="xs" variant="outline">Delete</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Platform Assets</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">File Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Size</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Uploaded By</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "logo-astrology.png", type: "Image", size: "45 KB", by: "Admin" },
                { name: "logo-vastu.png", type: "Image", size: "42 KB", by: "Admin" },
                { name: "banner-homepage.jpg", type: "Image", size: "2.5 MB", by: "Admin" },
              ].map((row) => (
                <tr key={row.name} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.size}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
