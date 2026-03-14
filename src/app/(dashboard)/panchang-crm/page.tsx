"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PanchangCRMPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Panchang CRM Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Panchang CRM" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Panchang Data</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Tithi</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Nakshatra</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Yoga</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Karana</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Sunrise</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Sunset</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: "18 Mar 2024", tithi: "Tritiya", nakshatra: "Mrigashirsha", yoga: "Vishkumbha", karana: "Bava", sunrise: "6:42 AM", sunset: "6:38 PM", status: "Published" },
                { date: "19 Mar 2024", tithi: "Chaturthi", nakshatra: "Ardra", yoga: "Priti", karana: "Vishti", sunrise: "6:41 AM", sunset: "6:39 PM", status: "Draft" },
                { date: "20 Mar 2024", tithi: "Panchami", nakshatra: "Punarvasu", yoga: "Ayushman", karana: "Bava", sunrise: "6:40 AM", sunset: "6:40 PM", status: "Draft" },
              ].map((row) => (
                <tr key={row.date} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.date}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.tithi}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.nakshatra}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.yoga}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.karana}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.sunrise}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.sunset}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Muhurat Management</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Muhurat Type</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Date</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Time</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type: "Abhijit", date: "18 Mar", time: "12:07-12:55", purpose: "General" },
                { type: "Amrit Kalam", date: "18 Mar", time: "7:30-9:00", purpose: "Auspicious" },
                { type: "Rahu Kalam", date: "18 Mar", time: "3:00-4:30", purpose: "Inauspicious" },
              ].map((row) => (
                <tr key={row.type} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.type}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.date}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.time}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" className="text-xs">Bulk Update</Button>
        <Button variant="outline" size="sm" className="text-xs">Import Data</Button>
        <Button variant="outline" size="sm" className="text-xs">Sync with API</Button>
      </div>
    </div>
  );
}
