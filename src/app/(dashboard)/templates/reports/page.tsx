"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/shared/PageHeader";

type ReportTemplate = {
  id: string;
  name: string;
  description: string;
};

const reportTemplates: ReportTemplate[] = [
  { id: "rev-monthly", name: "Monthly Revenue Summary", description: "Revenue, payouts, net income by month." },
  { id: "subs-cohort", name: "Subscriber Cohort Report", description: "New, active, churned cohorts." },
  { id: "engagement", name: "Engagement by Module", description: "Usage of Learning, Panchang, Events, etc." },
  { id: "crm-funnel", name: "CRM Funnel Performance", description: "Leads, prospects, trials, conversions." },
  { id: "events", name: "Events & Webinars Performance", description: "Registrations, attendance, feedback." },
];

const periods = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "Last Quarter",
  "Last Year",
  "Custom Range",
];

const exportFormats = ["PDF", "Excel", "CSV", "Print View"];

export default function ReportTemplatesPage() {
  const [selected, setSelected] = useState<ReportTemplate | null>(
    reportTemplates[0]
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Report Templates"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management", href: "/templates/reports" },
          { label: "Reports" },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-[2fr,3fr]">
        <Card>
          <CardHeader>
            <CardTitle>Available Templates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            {reportTemplates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelected(tpl)}
                className="flex w-full flex-col rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 text-left hover:bg-white"
              >
                <span className="text-[13px] font-medium text-foreground">
                  {tpl.name}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {tpl.description}
                </span>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{selected?.name ?? "Select a report"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  Period
                </span>
                <Select defaultValue="Last 30 Days">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {periods.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  Export As
                </span>
                <Select defaultValue="PDF">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {exportFormats.map((f) => (
                      <SelectItem key={f} value={f}>
                        {f}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
              <p className="text-[11px] text-muted-foreground">
                Preview (static): below is an example data table that would be
                generated for this report using mock data.
              </p>
            </div>

            <div className="overflow-auto rounded-md border border-[#C8D0DC]">
              <table className="w-full text-[11px]">
                <thead className="bg-[#F2F4F8] text-left">
                  <tr>
                    <th className="px-3 py-2 font-medium">Metric</th>
                    <th className="px-3 py-2 font-medium">Current Period</th>
                    <th className="px-3 py-2 font-medium">Previous Period</th>
                    <th className="px-3 py-2 font-medium">Change</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#C8D0DC]">
                    <td className="px-3 py-2">Total Subscribers</td>
                    <td className="px-3 py-2">12,450</td>
                    <td className="px-3 py-2">11,940</td>
                    <td className="px-3 py-2 text-[#28A745]">+4.3%</td>
                  </tr>
                  <tr className="border-t border-[#C8D0DC] bg-[#F9FAFC]">
                    <td className="px-3 py-2">Active Plans</td>
                    <td className="px-3 py-2">8</td>
                    <td className="px-3 py-2">7</td>
                    <td className="px-3 py-2 text-[#28A745]">+1</td>
                  </tr>
                  <tr className="border-t border-[#C8D0DC]">
                    <td className="px-3 py-2">Revenue</td>
                    <td className="px-3 py-2">₹1,84,200</td>
                    <td className="px-3 py-2">₹1,63,500</td>
                    <td className="px-3 py-2 text-[#28A745]">+12.6%</td>
                  </tr>
                  <tr className="border-t border-[#C8D0DC] bg-[#F9FAFC]">
                    <td className="px-3 py-2">Churned Users</td>
                    <td className="px-3 py-2">120</td>
                    <td className="px-3 py-2">145</td>
                    <td className="px-3 py-2 text-[#28A745]">-17.2%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button variant="outline" size="sm">
                Download
              </Button>
              <Button size="sm">Generate Report</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

