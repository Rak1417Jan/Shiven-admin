"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/store/auth";
import { toast } from "sonner";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { createTemplate, getTemplate, listTemplates, updateTemplate } from "@/lib/api/admin/templates";

const TAB_TYPES: Record<string, string> = {
  message: "message",
  email: "email",
  whatsapp: "whatsapp",
  invoice: "invoice",
  report: "report",
};

export default function TemplatesManagementPage() {
  const { token } = useAuthStore();
  const [tab, setTab] = useState("message");
  const [rows, setRows] = useState<{ id: string; name: string; purpose: string; platform: string; updated: string; status: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create" | "edit">("create");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [form, setForm] = useState({
    type: "message",
    name: "",
    purpose: "",
    platform: "all",
    body: "",
    variables: "",
  });
  const typeForTab = TAB_TYPES[tab] ?? tab;

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    listTemplates(token, { type: typeForTab, limit: 100 })
      .then((res) => {
        if (res.success && res.data) {
          const d = res.data as { items?: any[]; templates?: any[] };
          const list = d.items ?? d.templates ?? [];
          setRows(
            list.map((t: any) => ({
              id: t.id ?? t.templateId ?? "",
              name: t.name ?? "",
              purpose: t.purpose ?? "—",
              platform: t.platform ?? "All",
              updated: t.updatedAt ? new Date(t.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              status: t.status ?? "Active",
            })),
          );
        } else {
          setRows([]);
        }
      })
      .finally(() => setLoading(false));
  }, [token, tab, typeForTab]);

  const reload = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await listTemplates(token, { type: typeForTab, limit: 100 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; templates?: any[] };
        const list = d.items ?? d.templates ?? [];
        setRows(
          list.map((t: any) => ({
            id: t.id ?? t.templateId ?? "",
            name: t.name ?? "",
            purpose: t.purpose ?? "—",
            platform: t.platform ?? "All",
            updated: t.updatedAt
              ? new Date(t.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
              : "—",
            status: t.status ?? "Active",
          })),
        );
      } else {
        setRows([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setDrawerMode("create");
    setSelectedTemplateId(null);
    setForm({
      type: typeForTab,
      name: "",
      purpose: "",
      platform: "all",
      body: "",
      variables: "",
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = async (templateId: string) => {
    if (!token) return;
    setDrawerMode("edit");
    setSelectedTemplateId(templateId);
    const res = await getTemplate(token, templateId);
    if (!res.success || !res.data) {
      toast.error(res.error?.message ?? "Failed to load template");
      return;
    }

    const t = res.data as any;
    setForm({
      type: t.type ?? typeForTab,
      name: t.name ?? "",
      purpose: t.purpose ?? "",
      platform: t.platform ?? "all",
      body: t.body ?? "",
      variables: Array.isArray(t.variables) ? t.variables.join(", ") : "",
    });
    setDrawerOpen(true);
  };

  const handleSave = async () => {
    if (!token) return;
    const variablesParsed = form.variables
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);

    if (!form.name.trim()) {
      toast.error("Template name is required.");
      return;
    }

    if (drawerMode === "create") {
      const res = await createTemplate(token, {
        type: form.type,
        name: form.name.trim(),
        purpose: form.purpose.trim() || undefined,
        platform: form.platform.trim() || undefined,
        body: form.body || undefined,
        variables: variablesParsed.length ? variablesParsed : undefined,
      });
      if (!res.success) {
        toast.error(res.error?.message ?? "Failed to create template");
        return;
      }
      toast.success("Template created.");
    } else {
      if (!selectedTemplateId) return;
      const res = await updateTemplate(token, selectedTemplateId, {
        name: form.name.trim(),
        purpose: form.purpose.trim() || undefined,
        body: form.body || undefined,
        variables: variablesParsed.length ? variablesParsed : undefined,
      });
      if (!res.success) {
        toast.error(res.error?.message ?? "Failed to update template");
        return;
      }
      toast.success("Template updated.");
    }

    setDrawerOpen(false);
    await reload();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Templates Management"
        primaryActionLabel="+ Create Template"
        onPrimaryAction={handleOpenCreate}
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management" },
        ]}
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="mb-4 grid w-full grid-cols-5 text-[11px]">
          <TabsTrigger value="message">Message Templates</TabsTrigger>
          <TabsTrigger value="email">Email Templates</TabsTrigger>
          <TabsTrigger value="whatsapp">WhatsApp Templates</TabsTrigger>
          <TabsTrigger value="invoice">Invoice Templates</TabsTrigger>
          <TabsTrigger value="report">Report Templates</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            {tab === "message" && "Message Templates"}
            {tab === "email" && "Email Templates"}
            {tab === "whatsapp" && "WhatsApp Templates"}
            {tab === "invoice" && "Invoice Templates"}
            {tab === "report" && "Report Templates"}
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          {loading && <p className="mb-2 text-muted-foreground">Loading…</p>}
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Template ID</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Purpose</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Updated</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Status</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && !loading && (
                <tr>
                  <td colSpan={7} className="px-3 py-4 text-center text-muted-foreground">
                    No templates for this type.
                  </td>
                </tr>
              )}
              {rows.map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">{row.id}</td>
                  <td className="px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.purpose}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.updated}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.status}</td>
                  <td className="rounded-r-md px-3 py-2">
                    <Button size="xs" variant="outline" onClick={() => handleOpenEdit(row.id)}>
                      Edit
                    </Button>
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
        title={drawerMode === "create" ? "Create Template" : "Edit Template"}
        footer={
          <div className="flex w-full gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-1/2"
              onClick={() => setDrawerOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="button" className="w-1/2" onClick={handleSave}>
              Save
            </Button>
          </div>
        }
      >
        <div className="space-y-4 text-xs">
          <div className="space-y-2">
            <Label>Template Type</Label>
            <Input
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Template Name *</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Purpose</Label>
            <Input
              value={form.purpose}
              onChange={(e) => setForm((f) => ({ ...f, purpose: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Platform</Label>
            <Input
              value={form.platform}
              onChange={(e) => setForm((f) => ({ ...f, platform: e.target.value }))}
              placeholder="all | astrology | vastu | poojari | handyman"
            />
          </div>
          <div className="space-y-2">
            <Label>Body</Label>
            <Textarea
              value={form.body}
              onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              rows={6}
            />
          </div>
          <div className="space-y-2">
            <Label>Variables (comma-separated)</Label>
            <Input
              value={form.variables}
              onChange={(e) =>
                setForm((f) => ({ ...f, variables: e.target.value }))
              }
              placeholder="name, otp, planName"
            />
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
