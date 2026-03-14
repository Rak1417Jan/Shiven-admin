"use client";

import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockBlogs } from "@/data/mock";

type BlogRow = {
  id: string;
  title: string;
  author: string;
  category: string;
  publishedDate: string;
  views: number;
  status: string;
};

const categoryOptions = [
  "All",
  "Astrology",
  "Panchang",
  "Yoga",
  "Meditation",
  "Ayurveda",
  "Vastu",
  "Numerology",
  "Festivals",
  "Wellness",
  "Success Stories",
];

const statusOptions = ["All", "Draft", "Under Review", "Scheduled", "Published", "Archived"];

const columns: ColumnDef<BlogRow>[] = [
  { accessorKey: "id", header: "Blog ID" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "author", header: "Author" },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => <StatusBadge status={row.getValue("category")} />,
  },
  {
    accessorKey: "publishedDate",
    header: "Published",
  },
  { accessorKey: "views", header: "Views" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex gap-2 text-xs">
        <Button size="xs" variant="outline">
          Edit
        </Button>
        <Button size="xs" variant="outline">
          Delete
        </Button>
      </div>
    ),
  },
];

export default function ResourcesBlogsPage() {
  const rows: BlogRow[] = useMemo(
    () =>
      mockBlogs.map((b, index) => ({
        id: `BLG-${b.id}`,
        title: b.title,
        author: index % 2 === 0 ? "Content Team" : "Guest Author",
        category: index % 3 === 0 ? "Astrology" : index % 3 === 1 ? "Wellness" : "Festivals",
        publishedDate: b.publishedAt
          ? new Date(b.publishedAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "-",
        views: 1200 + index * 230,
        status: b.status,
      })),
    []
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Resources – Blogs"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Resources", href: "/resources/blogs" },
          { label: "Blogs" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Blog Library</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Input
              placeholder="Search by title or author..."
              className="max-w-xs"
            />
            <Select defaultValue="All">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select defaultValue="All">
              <SelectTrigger className="w-[170px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="ml-auto flex gap-2">
              <Button size="sm" variant="outline">
                New Blog
              </Button>
            </div>
          </div>

          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="title"
            filterPlaceholder="Filter blogs..."
          />
        </CardContent>
      </Card>
    </div>
  );
}

