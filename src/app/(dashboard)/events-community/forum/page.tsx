"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/store/auth";
import { listForumTopics } from "@/lib/api/admin/forum";

export default function ForumPage() {
  const { token } = useAuthStore();
  const [rows, setRows] = useState<{ topic: string; by: string; platform: string; posts: number; last: string; status: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    listForumTopics(token, { limit: 100 })
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data as { items?: any[]; topics?: any[] };
          const list = d.items ?? d.topics ?? [];
          setRows(
            list.map((t: any) => ({
              topic: t.title ?? "—",
              by: t.authorId ?? "—",
              platform: "—",
              posts: t.replyCount ?? 0,
              last: t.createdAt ? new Date(t.createdAt).toLocaleDateString() : "—",
              status: t.status ?? "Active",
            })),
          );
        } else {
          setRows([]);
        }
      })
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Delegate Forum Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Delegate Forum" },
        ]}
      />

      <Tabs defaultValue="discussions">
        <TabsList className="mb-4 grid w-full grid-cols-4 text-[11px]">
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="topics">Topics</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="moderation">Moderation</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Forum Overview</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Topic</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Started By</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Posts</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Post</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={6} className="px-3 py-4 text-center text-muted-foreground">Loading…</td></tr>}
              {rows.length === 0 && !loading && <tr><td colSpan={6} className="px-3 py-4 text-center text-muted-foreground">No topics.</td></tr>}
              {rows.map((row) => (
                <tr key={row.topic + row.by} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.topic}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.by}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.posts}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.last}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Moderation Queue</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Post</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Author</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Reported By</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Reason</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {[
                { post: "Controversial post...", author: "User123", reportedBy: "Subscriber45", reason: "Inappropriate", date: "15 Mar" },
                { post: "Spam link...", author: "Spammer01", reportedBy: "System", reason: "Spam", date: "15 Mar" },
              ].map((row, i) => (
                <tr key={i} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.post}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.author}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.reportedBy}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.reason}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
