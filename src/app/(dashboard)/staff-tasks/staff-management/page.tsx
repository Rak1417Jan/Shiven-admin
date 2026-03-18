"use client";

import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/store/auth";
import { listStaff, createStaff, type AdminStaffListItem } from "@/lib/api/admin/staff";

type StaffRow = AdminStaffListItem & { tasksAssigned?: number };

const columns: ColumnDef<StaffRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "role", header: "Role" },
  {
    accessorKey: "platforms",
    header: "Platform Access",
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {((row.getValue("platforms") as string[]) ?? []).join(", ") || "—"}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={String(row.getValue("status") ?? "active")} />,
  },
  {
    accessorKey: "lastLogin",
    header: "Last Active",
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {row.getValue("lastLogin")
          ? new Date(row.getValue("lastLogin") as string).toLocaleDateString()
          : "—"}
      </span>
    ),
  },
  {
    accessorKey: "tasksAssigned",
    header: "Tasks Assigned",
    cell: ({ row }) => (
      <span className="text-xs font-medium text-foreground">
        {row.getValue("tasksAssigned") ?? 0}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <Button variant="ghost" size="icon" className="h-7 w-7">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    ),
  },
];

const ROLES = [
  { label: "Super Admin", value: "superAdmin" },
  { label: "Admin", value: "admin" },
];
const PLATFORMS = ["all", "web", "ios", "android"];

export default function StaffManagementPage() {
  const { token } = useAuthStore();
  const [rows, setRows] = useState<StaffRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "admin",
    platforms: [] as string[],
    temporaryPassword: "",
    phone: "",
  });

  useEffect(() => {
    if (!token) return;
    const load = async () => {
      setLoading(true);
      const res = await listStaff(token, { page: 1, limit: 50 });
      if (res.success && res.data?.staff) {
        setRows(
          res.data.staff.map((s) => ({
            ...s,
            tasksAssigned: 0,
          })),
        );
        setError(null);
      } else {
        setError(
          !res.success
            ? (res as any).error?.message ?? "Failed to load staff"
            : "Backend staff API not implemented yet. See missing_apis_2.md.",
        );
        setRows([]);
      }
      setLoading(false);
    };
    load();
  }, [token]);

  const handleAddStaff = async () => {
    if (!token) return;
    if (!form.email?.trim() || !form.name?.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    setSaving(true);
    const res = await createStaff(token, {
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      platforms: form.platforms.length ? (form.platforms as any) : undefined,
      temporaryPassword: form.temporaryPassword || undefined,
      phone: form.phone.trim() || undefined,
    });
    if (res.success) {
      toast.success(res.data?.message || "Staff created. Refreshing list…");
      setDrawerOpen(false);
      setForm({ name: "", email: "", role: "admin", platforms: [], temporaryPassword: "", phone: "" });
      if (res.data?.userId) {
        setRows((prev) => [
          ...prev,
          {
            id: res.data.userId,
            name: form.name.trim(),
            email: form.email.trim(),
            role: form.role,
            status: "active",
            tasksAssigned: 0,
          },
        ]);
      }
    } else {
      toast.error(
        (res as any).error?.message ?? "Backend staff API not implemented. See missing_apis_2.md.",
      );
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff & Task Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Staff & Task Management" },
        ]}
        primaryActionLabel="+ Add New Staff"
        onPrimaryAction={() => setDrawerOpen(true)}
      />

      {error && (
        <p className="text-sm text-amber-600">
          {error}
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Staff List</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Search staff by name, email or role..."
          />
          {loading && <p className="mt-2 text-xs text-muted-foreground">Loading…</p>}
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Add New Staff"
        footer={
          <div className="flex w-full gap-2">
            <Button variant="outline" className="w-1/2" type="button" onClick={() => setDrawerOpen(false)}>
              Cancel
            </Button>
            <Button className="w-1/2" type="button" disabled={saving} onClick={handleAddStaff}>
              {saving ? "Saving…" : "Save"}
            </Button>
          </div>
        }
      >
        <div className="space-y-4 text-sm">
          <div className="space-y-2">
            <Label>Name *</Label>
            <Input
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Email *</Label>
            <Input
              type="email"
              placeholder="email@platform.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Phone (optional)</Label>
            <Input
              type="tel"
              placeholder="+919876543210"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <Select value={form.role} onValueChange={(v) => setForm((f) => ({ ...f, role: v }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Platform access (optional)</Label>
            <p className="text-xs text-muted-foreground">Leave empty for all platforms. Backend may require specific format.</p>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <label key={p} className="flex items-center gap-1 text-xs">
                  <input
                    type="checkbox"
                    checked={form.platforms.includes(p)}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        platforms: e.target.checked
                          ? [...f.platforms, p]
                          : f.platforms.filter((x) => x !== p),
                      }))
                    }
                  />
                  {p}
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Temporary password (optional)</Label>
            <Input
              type="password"
              placeholder="Leave empty to send invite email"
              value={form.temporaryPassword}
              onChange={(e) => setForm((f) => ({ ...f, temporaryPassword: e.target.value }))}
              autoComplete="new-password"
              maxLength={70}
            />
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
