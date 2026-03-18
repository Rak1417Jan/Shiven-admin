"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { ConfirmModal } from "@/components/shared/ConfirmModal";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { useAuthStore } from "@/store/auth";
import { listPlans, createPlan, updatePlan, updatePlanStatus } from "@/lib/api/admin/plans";
import { listCoupons, createCoupon, updateCoupon } from "@/lib/api/admin/coupons";
import type { Platform } from "@/types/backend";

type PlanRow = {
  id: string;
  name: string;
  price: string;
  duration: string;
  maxUsers: string;
  features: string;
  status: string;
  onEdit?: () => void;
  onDeactivate?: () => void;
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

const planFeatureOptions = [
  "Max Services (configurable count)",
  "Profile Visibility (Standard / Enhanced / Featured)",
  "Priority Listing",
  "Homepage Featured",
  "Analytics Dashboard (Basic / Advanced / Custom)",
  "Staff Management (up to N / Unlimited)",
  "Marketing Tools (Basic / Advanced)",
  "API Access",
  "Dedicated Support",
  "Commission Rate (plan-specific %)",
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
    cell: ({ row }) => {
      const plan = row.original;
      return (
        <div className="flex gap-2 text-xs">
          <Button size="xs" variant="outline" onClick={() => plan.onEdit?.()}>
            Edit
          </Button>
          <Button size="xs" variant="destructive" onClick={() => plan.onDeactivate?.()}>
            Deactivate
          </Button>
        </div>
      );
    },
  },
];

type CouponRow = {
  id: string;
  code: string;
  discount: string;
  validFrom: string;
  validTo: string;
  usageLimit: string;
  status: string;
};


export default function PlansPage() {
  const { token } = useAuthStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [couponDrawerOpen, setCouponDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmPlanId, setConfirmPlanId] = useState<string | null>(null);
  const [planQuery, setPlanQuery] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>({});
  const [rows, setRows] = useState<PlanRow[]>([]);
  const [couponRows, setCouponRows] = useState<CouponRow[]>([]);
  const [couponLoading, setCouponLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [couponSaving, setCouponSaving] = useState(false);
  const [couponForm, setCouponForm] = useState({
    code: "",
    discountType: "percentage" as "percentage" | "fixed",
    discountValue: "",
    validFrom: "",
    validTo: "",
    usageLimit: "",
  });
  const [planForm, setPlanForm] = useState({
    name: "",
    price: "",
    billingCycle: "Monthly",
    planType: "Individual",
    maxUsers: "",
    status: "Active",
  });

  useEffect(() => {
    if (!token) return;
    const load = async () => {
      setLoading(true);
      const res = await listPlans(token);
      if (res.success && res.data) {
        const data = res.data as any;
        const rawCandidates = [
          data?.plans,
          data?.items,
          data?.data?.plans,
          data?.data?.items,
        ];
        const raw = rawCandidates.find((x) => Array.isArray(x)) ?? [];
        const mapped: PlanRow[] = (raw as any[]).map((p: any) => {
          const priceAmount = p?.pricing?.amount;
          const price =
            typeof priceAmount === "number"
              ? `₹${priceAmount.toLocaleString("en-IN")}`
              : p?.price ?? "—";

          const interval = p?.pricing?.interval;
          const duration = interval === "yearly" ? "Yearly" : "Monthly";

          const maxListings = p?.limitations?.maxListings ?? p?.maxListings ?? p?.limit;
          const maxUsers =
            maxListings === -1 || maxListings === undefined
              ? maxListings === -1
                ? "Unlimited"
                : "—"
              : String(maxListings);

          const features =
            Array.isArray(p?.features)
              ? p.features.slice(0, 3).join(", ")
              : Array.isArray(p?.featureFlags?.selected)
                ? p.featureFlags.selected.slice(0, 3).join(", ")
                : "—";

          const planId = p?.id ?? p?.planId ?? "";

          return {
            id: planId,
            name: p?.planName ?? p?.name ?? "",
            price,
            duration,
            maxUsers,
            features,
            status: p?.status ?? "ACTIVE",
            onEdit: () =>
              toast.info("Edit plan: UI editing is pending backend support."),
            onDeactivate: () => {
              setConfirmPlanId(planId);
              setConfirmOpen(true);
            },
          };
        });
        setRows(mapped);
      } else if (!res.success) {
        toast.error(res.error?.message ?? "Failed to load plans.");
        setRows([]);
      } else {
        setRows([]);
      }
      setLoading(false);
    };
    load();
  }, [token]);

  const handleSavePlan = async () => {
    if (!token) return;
    const amount = parseFloat(planForm.price);
    if (!planForm.name.trim() || isNaN(amount)) {
      toast.error("Plan name and price are required.");
      return;
    }
    setSaving(true);
    const res = await createPlan(token, {
      platform: "astrology" as Platform,
      planName: planForm.name.trim(),
      description: "",
      pricing: { amount, currency: "INR", interval: planForm.billingCycle.toLowerCase().includes("year") ? "yearly" : "monthly" },
      features: { selected: Object.keys(selectedFeatures).filter((k) => selectedFeatures[k]) },
      limitations: { maxListings: planForm.maxUsers ? parseInt(planForm.maxUsers, 10) : -1 },
      status: planForm.status.toUpperCase(),
      isPopular: false,
      isRecommended: false,
      displayOrder: 0,
    });
    if (res.success) {
      toast.success("Plan created.");
      setDrawerOpen(false);
      setPlanForm({ name: "", price: "", billingCycle: "Monthly", planType: "Individual", maxUsers: "", status: "Active" });
      setSelectedFeatures({});
    } else {
      toast.error((res as any).error?.message ?? "Failed to create plan.");
    }
    setSaving(false);
  };

  const handleDeactivatePlan = async () => {
    if (!token || !confirmPlanId) return;
    const res = await updatePlanStatus(token, confirmPlanId, { status: "inactive" });
    if (res.success) {
      toast.success("Plan deactivated.");
      setRows((prev) => prev.map((r) => (r.id === confirmPlanId ? { ...r, status: "INACTIVE" } : r)));
    } else {
      toast.error((res as any).error?.message ?? "Failed to deactivate.");
    }
    setConfirmOpen(false);
    setConfirmPlanId(null);
  };

  const loadCoupons = async () => {
    if (!token) return;
    setCouponLoading(true);
    const res = await listCoupons(token, { limit: 100 });
    if (res.success && res.data) {
      const d = res.data as { items?: any[]; coupons?: any[] };
      const list = d.items ?? d.coupons ?? [];
      setCouponRows(
        list.map((c: any) => ({
          id: c.id ?? "",
          code: c.code ?? "",
          discount: c.discountType === "percentage" ? `${c.discountValue ?? 0}%` : `₹${(c.discountValue ?? 0).toLocaleString("en-IN")} off`,
          validFrom: c.validFrom ? new Date(c.validFrom).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
          validTo: c.validTo ? new Date(c.validTo).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
          usageLimit: c.usageLimit != null ? String(c.usageLimit) : "Unlimited",
          status: c.status ?? "Active",
        })),
      );
    }
    setCouponLoading(false);
  };

  useEffect(() => {
    if (token) loadCoupons();
  }, [token]);

  const handleSaveCoupon = async () => {
    if (!token) return;
    const val = parseFloat(couponForm.discountValue);
    if (!couponForm.code.trim() || isNaN(val)) {
      toast.error("Coupon code and discount value are required.");
      return;
    }
    setCouponSaving(true);
    const res = await createCoupon(token, {
      code: couponForm.code.trim().toUpperCase(),
      discountType: couponForm.discountType,
      discountValue: val,
      validFrom: couponForm.validFrom || new Date().toISOString().slice(0, 10),
      validTo: couponForm.validTo || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      usageLimit: couponForm.usageLimit ? parseInt(couponForm.usageLimit, 10) : undefined,
    });
    if (res.success) {
      toast.success("Coupon created.");
      setCouponDrawerOpen(false);
      setCouponForm({ code: "", discountType: "percentage", discountValue: "", validFrom: "", validTo: "", usageLimit: "" });
      loadCoupons();
    } else {
      toast.error((res as any).error?.message ?? "Failed to create coupon.");
    }
    setCouponSaving(false);
  };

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
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading plans…</p>}
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter plans by name..."
            filterValue={planQuery}
            onFilterValueChange={setPlanQuery}
            toolbar={
              <ListToolbar
                query={planQuery}
                onQueryChange={setPlanQuery}
                queryPlaceholder="Search plans by name…"
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Coupons & Discounts</CardTitle>
          <Button size="sm" onClick={() => setCouponDrawerOpen(true)}>
            Add Coupon
          </Button>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          {couponLoading && <p className="mb-2 text-muted-foreground">Loading coupons…</p>}
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Code</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Discount</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Valid From</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Valid To</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Usage Limit</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {couponRows.length === 0 && !couponLoading && (
                <tr><td colSpan={7} className="px-3 py-4 text-center text-muted-foreground">No coupons yet. Add one above.</td></tr>
              )}
              {couponRows.map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.code}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.discount}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.validFrom}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.validTo}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.usageLimit}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.status}</td>
                  <td className="rounded-r-md px-3 py-2">
                    <Button size="xs" variant="outline" onClick={() => toast.info("Edit coupon: use update coupon API with id " + row.id)}>Edit</Button>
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
            <Button className="w-1/2" type="button" disabled={saving} onClick={handleSavePlan}>
              {saving ? "Saving…" : "Save Plan"}
            </Button>
          </div>
        }
      >
        <form className="space-y-4 text-sm" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <Label>
              Plan Name<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input
              placeholder="e.g. Premium Astrology Plan"
              value={planForm.name}
              onChange={(e) => setPlanForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>
              Price (₹)
              <span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input
              type="number"
              placeholder="e.g. 1499"
              value={planForm.price}
              onChange={(e) => setPlanForm((f) => ({ ...f, price: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>
              Billing Cycle
              <span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Select value={planForm.billingCycle} onValueChange={(v) => setPlanForm((f) => ({ ...f, billingCycle: v }))}>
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
            <Select value={planForm.planType} onValueChange={(v) => setPlanForm((f) => ({ ...f, planType: v }))}>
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
            <Input
              type="number"
              placeholder="Leave empty for unlimited"
              value={planForm.maxUsers}
              onChange={(e) => setPlanForm((f) => ({ ...f, maxUsers: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Plan Features (check all that apply)</Label>
            <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3 space-y-2 max-h-48 overflow-y-auto">
              {planFeatureOptions.map((feature) => (
                <label key={feature} className="flex items-center gap-2 text-sm cursor-pointer">
                  <Checkbox
                    checked={selectedFeatures[feature] ?? false}
                    onCheckedChange={(checked) =>
                      setSelectedFeatures((prev) => ({ ...prev, [feature]: !!checked }))
                    }
                  />
                  <span>{feature}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Key Features (optional summary)</Label>
            <Input placeholder="Comma separated list of main features" />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={planForm.status} onValueChange={(v) => setPlanForm((f) => ({ ...f, status: v }))}>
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
        onConfirm={handleDeactivatePlan}
        onCancel={() => { setConfirmOpen(false); setConfirmPlanId(null); }}
      />

      <SlideDrawer
        open={couponDrawerOpen}
        onOpenChange={setCouponDrawerOpen}
        title="Add Coupon"
        footer={
          <div className="flex w-full gap-2">
            <Button variant="outline" className="w-1/2" type="button" onClick={() => setCouponDrawerOpen(false)}>
              Cancel
            </Button>
            <Button
              className="w-1/2"
              type="button"
              disabled={couponSaving}
              onClick={handleSaveCoupon}
            >
              {couponSaving ? "Saving…" : "Save Coupon"}
            </Button>
          </div>
        }
      >
        <form className="space-y-4 text-sm" onSubmit={(e) => { e.preventDefault(); handleSaveCoupon(); }}>
          <div className="space-y-2">
            <Label>Coupon Code<span className="ml-0.5 text-xs text-red-500">*</span></Label>
            <Input
              placeholder="e.g. WELCOME20"
              value={couponForm.code}
              onChange={(e) => setCouponForm((f) => ({ ...f, code: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Discount Type</Label>
            <Select
              value={couponForm.discountType}
              onValueChange={(v: "percentage" | "fixed") => setCouponForm((f) => ({ ...f, discountType: v }))}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Percentage (%)</SelectItem>
                <SelectItem value="fixed">Fixed Amount (₹)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Discount Value<span className="ml-0.5 text-xs text-red-500">*</span></Label>
            <Input
              type="number"
              placeholder="e.g. 20 or 500"
              value={couponForm.discountValue}
              onChange={(e) => setCouponForm((f) => ({ ...f, discountValue: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Valid From</Label>
              <Input
                type="date"
                value={couponForm.validFrom}
                onChange={(e) => setCouponForm((f) => ({ ...f, validFrom: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Valid To</Label>
              <Input
                type="date"
                value={couponForm.validTo}
                onChange={(e) => setCouponForm((f) => ({ ...f, validTo: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Usage Limit</Label>
            <Input
              type="number"
              placeholder="Leave empty for unlimited"
              value={couponForm.usageLimit}
              onChange={(e) => setCouponForm((f) => ({ ...f, usageLimit: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Applicable Plans</Label>
            <p className="text-xs text-muted-foreground">Select which plans this coupon applies to (backend integration later).</p>
          </div>
        </form>
      </SlideDrawer>
    </>
  );
}

