"use client";

import { useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { ConfirmModal } from "@/components/shared/ConfirmModal";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { mockSubscriberPlans } from "@/data/mock";

type PlanRow = {
  id: string;
  name: string;
  price: string;
  duration: string;
  maxUsers: string;
  features: string;
  status: string;
};

const billingCycles = [
  "Monthly",
  "Quarterly",
  "Half-Yearly",
  "Annually",
  "Lifetime",
  "Custom",
];

const planStatusOptions = ["Active", "Inactive", "Draft", "Archived"];

const planTypeOptions = [
  "Individual",
  "Family",
  "Enterprise",
  "Student",
  "NGO/Charity",
];

const columns: ColumnDef<PlanRow>[] = [
  { accessorKey: "name", header: "Plan Name" },
  { accessorKey: "price", header: "Price" },
  { accessorKey: "duration", header: "Duration" },
  { accessorKey: "maxUsers", header: "Max Users" },
  { accessorKey: "features", header: "Features" },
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
        <Button size="xs" variant="destructive">
          Deactivate
        </Button>
      </div>
    ),
  },
];

export default function PlansPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const rows: PlanRow[] = useMemo(
    () =>
      mockSubscriberPlans.map((p) => ({
        id: p.id,
        name: p.name,
        price: `₹${p.price.toLocaleString("en-IN")}`,
        duration: p.interval === "yearly" ? "Yearly" : "Monthly",
        maxUsers: p.maxListings === -1 ? "Unlimited" : `${p.maxListings}`,
        features: p.features?.slice(0, 3).join(", ") ?? "—",
        status: p.status ?? "ACTIVE",
      })),
    []
  );

  return (
    <>
      <PageHeader
        title="Manage Subscriber Plans"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Manage Subscriber Plans" },
        ]}
        primaryActionLabel="Add Plan"
        onPrimaryAction={() => setDrawerOpen(true)}
      />

      <Card>
        <CardHeader>
          <CardTitle>Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter plans by name..."
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Add Plan"
        footer={
          <div className="flex w-full gap-2">
            <Button
              variant="outline"
              className="w-1/2"
              type="button"
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button className="w-1/2" type="button">
              Save Plan
            </Button>
          </div>
        }
      >
        <form className="space-y-4 text-sm">
          <div className="space-y-2">
            <Label>
              Plan Name<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input placeholder="e.g. Premium Astrology Plan" />
          </div>
          <div className="space-y-2">
            <Label>
              Price (₹)
              <span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input type="number" placeholder="e.g. 1499" />
          </div>
          <div className="space-y-2">
            <Label>
              Billing Cycle
              <span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Select defaultValue="Monthly">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {billingCycles.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Plan Type</Label>
            <Select defaultValue="Individual">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {planTypeOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Max Users</Label>
            <Input type="number" placeholder="Leave empty for unlimited" />
          </div>
          <div className="space-y-2">
            <Label>Key Features</Label>
            <Input placeholder="Comma separated list of main features" />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select defaultValue="Active">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {planStatusOptions.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>
      </SlideDrawer>

      <ConfirmModal
        open={confirmOpen}
        title="Deactivate plan?"
        message="Are you sure you want to deactivate this subscriber plan? Existing subscribers will not be affected, but new purchases will be blocked."
        confirmLabel="Deactivate"
        onConfirm={() => setConfirmOpen(false)}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

