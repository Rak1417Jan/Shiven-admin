"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { StatusBadge } from "@/components/shared/StatusBadge";

type AdRow = {
  id: string;
  title: string;
  placement: string;
  type: string;
  startDate: string;
  endDate: string;
  status: string;
};

const placementOptions = [
  "Home Banner",
  "Sidebar",
  "Learning Page",
  "Events Page",
  "Panchang Page",
  "Resources Page",
  "After Login",
];

const adTypeOptions = [
  "Image Only",
  "Text Only",
  "Image + Text",
  "Video",
  "Animated GIF",
];

const statusOptions = [
  "Draft",
  "Active",
  "Scheduled",
  "Paused",
  "Expired",
  "Archived",
];

const rows: AdRow[] = [
  {
    id: "AD-101",
    title: "Premium Plan Upgrade Banner",
    placement: "Home Banner",
    type: "Image + Text",
    startDate: "2024-02-01",
    endDate: "2024-03-01",
    status: "Active",
  },
  {
    id: "AD-102",
    title: "Panchang Pro Launch",
    placement: "Panchang Page",
    type: "Image Only",
    startDate: "2024-02-15",
    endDate: "2024-04-15",
    status: "Scheduled",
  },
  {
    id: "AD-103",
    title: "Webinar Series Promo",
    placement: "Events Page",
    type: "Video",
    startDate: "2024-01-10",
    endDate: "2024-01-25",
    status: "Expired",
  },
];

const columns: ColumnDef<AdRow>[] = [
  { accessorKey: "id", header: "Ad ID" },
  { accessorKey: "title", header: "Title" },
  {
    accessorKey: "placement",
    header: "Placement",
    cell: ({ row }) => <StatusBadge status={row.getValue("placement")} />,
  },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "startDate", header: "Start Date" },
  { accessorKey: "endDate", header: "End Date" },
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
          Pause
        </Button>
      </div>
    ),
  },
];

export default function AdvertisingTemplatesPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <PageHeader
        title="Advertising Templates"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management", href: "/templates/advertising" },
          { label: "Advertising" },
        ]}
        primaryActionLabel="Add Ad"
        onPrimaryAction={() => setDrawerOpen(true)}
      />

      <Card>
        <CardHeader>
          <CardTitle>Advertising Slots</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="title"
            filterPlaceholder="Filter ads by title..."
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Add Advertising Slot"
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
              Save Ad
            </Button>
          </div>
        }
      >
        <form className="space-y-3 text-xs">
          <div className="space-y-1.5">
            <Label>
              Title<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Input placeholder="e.g. Premium Upgrade Banner" />
          </div>
          <div className="space-y-1.5">
            <Label>
              Placement<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Select defaultValue="Home Banner">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {placementOptions.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>
              Ad Type<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Select defaultValue="Image + Text">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {adTypeOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label>
                Start Date
                <span className="ml-0.5 text-[10px] text-red-500">*</span>
              </Label>
              <Input type="date" />
            </div>
            <div className="space-y-1.5">
              <Label>End Date</Label>
              <Input type="date" />
            </div>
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
        </form>
      </SlideDrawer>
    </>
  );
}

