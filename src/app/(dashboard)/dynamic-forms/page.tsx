"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/shared/PageHeader";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { StatusBadge } from "@/components/shared/StatusBadge";

const statusOptions = ["Draft", "Active", "Paused", "Archived"];

type BuilderField = {
  id: string;
  label: string;
  type: string;
};

const fieldTypeOptions = [
  "Text",
  "Email",
  "Phone",
  "Date",
  "Dropdown",
  "Radio",
  "Checkbox",
  "Textarea",
  "File Upload",
  "Rating",
];

export default function DynamicFormsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fields] = useState<BuilderField[]>([
    { id: "1", label: "Full Name", type: "Text" },
    { id: "2", label: "Email", type: "Email" },
    { id: "3", label: "Topic", type: "Dropdown" },
  ]);

  return (
    <>
      <PageHeader
        title="Dynamic Forms"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Dynamic Forms" },
        ]}
        primaryActionLabel="Create Form"
        onPrimaryAction={() => setDrawerOpen(true)}
      />

      <Card>
        <CardHeader>
          <CardTitle>Dynamic Forms</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Form ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Form Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Purpose</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Fields</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Submissions</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Updated</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "FRM001", name: "Subscriber Registration", platform: "All", purpose: "New subscriber signup", fields: 15, submissions: "1,250", updated: "15 Mar" },
                { id: "FRM002", name: "Customer Feedback", platform: "All", purpose: "Post-service feedback", fields: 8, submissions: "8,450", updated: "14 Mar" },
                { id: "FRM003", name: "Booking Form - Astrology", platform: "Astrology", purpose: "Service booking", fields: 12, submissions: "2,850", updated: "13 Mar" },
                { id: "FRM004", name: "Pooja Booking", platform: "Poojari", purpose: "Pooja service booking", fields: 14, submissions: "2,100", updated: "13 Mar" },
                { id: "FRM005", name: "Service Request", platform: "Handyman", purpose: "Handyman booking", fields: 10, submissions: "1,650", updated: "12 Mar" },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.purpose}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.fields}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.submissions}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.updated}</td>
                  <td className="rounded-r-md px-3 py-2">
                    <div className="flex gap-1">
                      <Button size="xs" variant="outline">Edit</Button>
                      <Button size="xs" variant="outline">View Data</Button>
                      <Button size="xs" variant="outline">Disable</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Form Builder (Dynamic Forms)"
        footer={
          <div className="flex w-full gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-1/2"
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button type="button" className="w-1/2">
              Save Form
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-xs">
          <div className="space-y-1.5">
            <Label>
              Form Name<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Input placeholder="e.g. Enquiry – Subscription Plans" />
          </div>
          <div className="space-y-1.5">
            <Label>Module</Label>
            <Input placeholder="e.g. CRM, Events, Panchang" />
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select defaultValue="Draft">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr,2fr]">
            <div className="space-y-2">
              <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <p className="mb-2 text-[11px] font-medium">
                  Field Types
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {fieldTypeOptions.map((ft) => (
                    <button
                      key={ft}
                      type="button"
                      className="rounded-full bg-white px-2 py-1 text-[11px] shadow-sm"
                    >
                      {ft}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Drag &amp; drop not implemented in this demo – visually
                  represent the list of fields on the right.
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-muted-foreground">
                Preview
              </p>
              <div className="space-y-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
                {fields.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between rounded-md border border-dashed border-[#C8D0DC] bg-white px-2 py-1.5"
                  >
                    <span className="text-[11px]">
                      {f.label}{" "}
                      <span className="text-[10px] text-muted-foreground">
                        ({f.type})
                      </span>
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      drag
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SlideDrawer>
    </>
  );
}

