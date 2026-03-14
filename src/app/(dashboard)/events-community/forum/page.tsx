"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ForumPage() {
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
              {[
                { topic: "Vastu Tips for Beginners", by: "Dr. Vastu", platform: "Vastu", posts: 45, last: "2 hours ago", status: "Active" },
                { topic: "Plumbing Best Practices", by: "Rajesh Kumar", platform: "Handyman", posts: 32, last: "5 hours ago", status: "Active" },
                { topic: "Astrology Predictions 2024", by: "Dr. Aashish", platform: "Astrology", posts: 78, last: "1 day ago", status: "Active" },
                { topic: "Pooja Rituals Question", by: "Pandit Gopal", platform: "Poojari", posts: 23, last: "2 days ago", status: "Active" },
              ].map((row) => (
                <tr key={row.topic} className="bg-white shadow-sm">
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
