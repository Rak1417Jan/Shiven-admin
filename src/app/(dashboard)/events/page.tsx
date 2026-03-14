"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const mockEvents = [
  { name: "Vastu Workshop", type: "Webinar", platform: "Vastu", host: "Dr. Vastu", date: "20 Mar", reg: "125/200", status: "Published" },
  { name: "Astrology Q&A", type: "Live Session", platform: "Astrology", host: "Dr. Aashish", date: "22 Mar", reg: "85/100", status: "Published" },
  { name: "Diwali Pooja Guide", type: "Webinar", platform: "Poojari", host: "Pandit Gopal", date: "25 Mar", reg: "45/150", status: "Draft" },
  { name: "Plumbing Tips", type: "Workshop", platform: "Handyman", host: "Rajesh", date: "28 Mar", reg: "30/50", status: "Published" },
];

export default function EventsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Events & Activities Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Events & Activities" },
        ]}
      />

      <Tabs defaultValue="upcoming">
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
          <TabsTrigger value="webinars">Webinars</TabsTrigger>
          <TabsTrigger value="workshops">Workshops</TabsTrigger>
          <TabsTrigger value="jobfairs">Job Fairs</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Event Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Host</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Registrations</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockEvents.map((row) => (
                <tr key={row.name} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.host}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.date}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.reg}</td>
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
