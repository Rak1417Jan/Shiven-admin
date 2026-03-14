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

type ArticleRow = {
  id: string;
  title: string;
  author: string;
  category: string;
  wordCount: number;
  publishedDate: string;
  views: number;
  peerReviewed: boolean;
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

const columns: ColumnDef<ArticleRow>[] = [
  { accessorKey: "id", header: "Article ID" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "author", header: "Author" },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => <StatusBadge status={row.getValue("category")} />,
  },
  { accessorKey: "wordCount", header: "Words" },
  { accessorKey: "publishedDate", header: "Published" },
  { accessorKey: "views", header: "Views" },
  {
    accessorKey: "peerReviewed",
    header: "Peer Reviewed",
    cell: ({ row }) => {
      const peerReviewed = row.getValue("peerReviewed") as boolean;
      return (
        <StatusBadge status={peerReviewed ? "APPROVED" : "PENDING"} />
      );
    },
  },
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

export default function ResourcesArticlesPage() {
  const rows: ArticleRow[] = useMemo(
    () =>
      mockBlogs.map((b, index) => ({
        id: `ART-${b.id}`,
        title: `${b.title} (Article)`,
        author: index % 2 === 0 ? "Research Team" : "Expert Contributor",
        category: index % 3 === 0 ? "Astrology" : index % 3 === 1 ? "Yoga" : "Wellness",
        wordCount: 1200 + index * 350,
        publishedDate: b.publishedAt
          ? new Date(b.publishedAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "-",
        views: 800 + index * 180,
        peerReviewed: index % 2 === 0,
        status: b.status,
      })),
    []
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Resources – Articles"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Resources", href: "/resources/articles" },
          { label: "Articles" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Article Library</CardTitle>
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
                New Article
              </Button>
            </div>
          </div>

          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="title"
            filterPlaceholder="Filter articles..."
          />
        </CardContent>
      </Card>
    </div>
  );
}

