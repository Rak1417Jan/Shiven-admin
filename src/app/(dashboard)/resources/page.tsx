"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Resources Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Resources" },
        ]}
      />

      <Tabs defaultValue="blogs">
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="blogs">Blogs</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="casestudies">Case Studies</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="posters">Fotos & Posters</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Blogs / Articles</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Title</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Author</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Published</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Views</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "BLG001", title: "5 Vastu Tips for Home", author: "Dr. Vastu", platform: "Vastu", published: "15 Mar", views: "1,250", status: "Published" },
                { id: "BLG002", title: "Mangal Dosh Remedies", author: "Dr. Aashish", platform: "Astrology", published: "14 Mar", views: "2,100", status: "Published" },
                { id: "BLG003", title: "Plumbing Maintenance", author: "Rajesh Kumar", platform: "Handyman", published: "13 Mar", views: "850", status: "Published" },
                { id: "BLG004", title: "Satyanarayan Pooja", author: "Pandit Gopal", platform: "Poojari", published: "12 Mar", views: "1,500", status: "Draft" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 font-medium text-foreground">{row.title}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.author}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.published}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.views}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Gallery</CardTitle>
        </CardHeader>
        <CardContent className="text-xs">
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {["Astrology Gallery (45 images)", "Vastu Gallery (32 images)", "Poojari Gallery (28 images)", "Handyman Gallery (50 images)", "Events (75 images)", "Promotional (40 images)"].map((folder) => (
              <div key={folder} className="flex items-center gap-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <span className="font-medium text-foreground">📁 {folder}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
