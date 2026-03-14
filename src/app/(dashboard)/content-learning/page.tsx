"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function LearningManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Learning Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Learning" },
        ]}
      />

      <Tabs defaultValue="courses">
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="video">Video Lessons</TabsTrigger>
          <TabsTrigger value="myths">Myths & Facts</TabsTrigger>
          <TabsTrigger value="rightwrong">Right & Wrong</TabsTrigger>
          <TabsTrigger value="books">Online Books</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Courses</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Course ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Course Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Instructor</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Students</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "CRS001", name: "Vedic Astrology 101", platform: "Astrology", instructor: "Dr. Aashish", students: 450, status: "Published" },
                { id: "CRS002", name: "Vastu Basics", platform: "Vastu", instructor: "Dr. Vastu", students: 320, status: "Published" },
                { id: "CRS003", name: "Pooja Rituals Guide", platform: "Poojari", instructor: "Pandit Gopal", students: 280, status: "Draft" },
                { id: "CRS004", name: "DIY Home Repairs", platform: "Handyman", instructor: "Rajesh Kumar", students: 150, status: "Published" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.instructor}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.students}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
