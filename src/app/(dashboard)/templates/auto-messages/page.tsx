"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { StatusBadge } from "@/components/shared/StatusBadge";

type AutoMessageRow = {
  id: string;
  trigger: string;
  channel: string;
  preview: string;
  status: "ACTIVE" | "INACTIVE";
};

const channelOptions = [
  "Email",
  "SMS",
  "WhatsApp",
  "Push Notification",
  "In-App",
];

const triggerOptions = [
  "Registration",
  "Login",
  "Plan Purchase",
  "Plan Renewal",
  "Plan Expiry",
  "OTP",
  "Password Reset",
  "Event Booking",
  "Webinar Reminder",
];

const rows: AutoMessageRow[] = [
  {
    id: "1",
    trigger: "Registration",
    channel: "Email",
    preview: "Welcome {name}, your account has been created...",
    status: "ACTIVE",
  },
  {
    id: "2",
    trigger: "Plan Purchase",
    channel: "Email",
    preview: "Thank you for purchasing {plan}. Your validity is...",
    status: "ACTIVE",
  },
  {
    id: "3",
    trigger: "Plan Expiry",
    channel: "SMS",
    preview: "{name}, your {plan} is expiring on {expiry_date}...",
    status: "INACTIVE",
  },
  {
    id: "4",
    trigger: "Webinar Reminder",
    channel: "WhatsApp",
    preview: "Reminder: {event_name} starts at {event_time}...",
    status: "ACTIVE",
  },
];

const columns: ColumnDef<AutoMessageRow>[] = [
  { accessorKey: "trigger", header: "Trigger" },
  {
    accessorKey: "channel",
    header: "Channel",
    cell: ({ row }) => <StatusBadge status={row.getValue("channel")} />,
  },
  {
    accessorKey: "preview",
    header: "Template Preview",
    cell: ({ row }) => {
      const text = row.getValue("preview") as string;
      return <span className="line-clamp-2 text-xs">{text}</span>;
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
          Toggle
        </Button>
      </div>
    ),
  },
];

export default function AutoMessagesTemplatesPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <PageHeader
        title="Auto Messages Templates"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management", href: "/templates/auto-messages" },
          { label: "Auto Messages" },
        ]}
        primaryActionLabel="New Template"
        onPrimaryAction={() => setDrawerOpen(true)}
      />

      <Card>
        <CardHeader>
          <CardTitle>Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="trigger"
            filterPlaceholder="Filter by trigger..."
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Edit Auto Message Template"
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
              Save Template
            </Button>
          </div>
        }
      >
        <form className="space-y-3 text-xs">
          <div className="space-y-1.5">
            <Label>
              Trigger<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Select defaultValue="Registration">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {triggerOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>
              Channel<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Select defaultValue="Email">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {channelOptions.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Template Name</Label>
            <Input placeholder="Welcome - Registration" />
          </div>
          <div className="space-y-1.5">
            <Label>
              Template Content
              <span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Textarea
              rows={6}
              placeholder="Hi {name}, welcome to {platform}. Your plan {plan} is now active until {expiry_date}."
            />
            <p className="text-[11px] text-muted-foreground">
              You can use variables like{" "}
              <code className="rounded bg-[#F2F4F8] px-1 py-0.5">
                {"{name}"}
              </code>
              ,{" "}
              <code className="rounded bg-[#F2F4F8] px-1 py-0.5">
                {"{plan}"}
              </code>
              ,{" "}
              <code className="rounded bg-[#F2F4F8] px-1 py-0.5">
                {"{expiry_date}"}
              </code>
              ,{" "}
              <code className="rounded bg-[#F2F4F8] px-1 py-0.5">
                {"{event_time}"}
              </code>
              .
            </p>
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select defaultValue="ACTIVE">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </form>
      </SlideDrawer>
    </>
  );
}

