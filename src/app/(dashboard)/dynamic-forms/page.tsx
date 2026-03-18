"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { createForm, getForm, listFormSubmissions, listForms, updateForm } from "@/lib/api/admin/forms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/shared/PageHeader";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { toast } from "sonner";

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
  const { token } = useAuthStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create" | "edit">("create");
  const [editingFormId, setEditingFormId] = useState<string | null>(null);
  const [formRows, setFormRows] = useState<{ id: string; name: string; platform: string; purpose: string; fields: number; submissions: string; updated: string }[]>([]);
  const [formsLoading, setFormsLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [builderTitle, setBuilderTitle] = useState("");
  const [builderModule, setBuilderModule] = useState("");
  const [builderStatus, setBuilderStatus] = useState(statusOptions[0]);
  const [builderFields, setBuilderFields] = useState<BuilderField[]>([]);

  const loadForms = async () => {
    if (!token) return;
    setFormsLoading(true);
    try {
      const res = await listForms(token, { limit: 100 });
      if (res.success && res.data) {
        const d = res.data as { items?: any[]; forms?: any[] };
        const list = d.items ?? d.forms ?? [];
        setFormRows(
          list.map((f: any) => ({
            id: f.id ?? f.formId ?? "",
            name: f.title ?? f.name ?? "—",
            platform: "All",
            purpose: f.type ?? "—",
            fields: Array.isArray(f.fields) ? f.fields.length : 0,
            submissions: "—",
            updated: f.updatedAt
              ? new Date(f.updatedAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                })
              : "—",
          })),
        );
      } else {
        setFormRows([]);
      }
    } finally {
      setFormsLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    loadForms();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const normalizeStatusForApi = (s: string) => s.trim().toLowerCase();
  const normalizeStatusForUI = (s: string) => {
    const v = s.trim().toLowerCase();
    return statusOptions.find((opt) => opt.toLowerCase() === v) ?? statusOptions[0];
  };

  const handleOpenCreate = () => {
    setDrawerMode("create");
    setEditingFormId(null);
    setBuilderTitle("");
    setBuilderModule("");
    setBuilderStatus(statusOptions[0]);
    setBuilderFields([]);
    setDrawerOpen(true);
  };

  const handleOpenEdit = async (formId: string) => {
    if (!token) return;
    setDrawerMode("edit");
    setEditingFormId(formId);
    setDrawerOpen(true);

    const res = await getForm(token, formId);
    if (!res.success || !res.data) {
      toast.error(!res.success ? res.error.message : "Failed to load form.");
      return;
    }

    const f = res.data as any;
    setBuilderTitle(f.title ?? f.name ?? "");
    setBuilderModule(f.type ?? f.module ?? "");
    setBuilderStatus(f.status ? normalizeStatusForUI(String(f.status)) : statusOptions[0]);
    const apiFields = Array.isArray(f.fields) ? f.fields : [];
    setBuilderFields(
      apiFields.map((fld: any, idx: number) => ({
        id: String(fld.id ?? fld.fieldId ?? `api_${idx}`),
        label: String(fld.label ?? fld.name ?? `Field ${idx + 1}`),
        type: String(fld.type ?? "Text"),
      })),
    );
  };

  const handleDisableForm = async (formId: string) => {
    if (!token) return;
    const res = await updateForm(token, formId, { status: "archived" });
    if (res.success) {
      toast.success("Form disabled.");
      await loadForms();
      setDrawerOpen(false);
    } else {
      toast.error(res.error.message || "Failed to disable form.");
    }
  };

  const handleViewSubmissions = async (formId: string) => {
    if (!token) return;
    const res = await listFormSubmissions(token, formId, { page: 1, limit: 1 });
    const total = (res.success && res.data) ? (res.data as any)?.pagination?.total ?? (res.data as any)?.pagination?.totalPages : undefined;
    if (res.success) {
      toast.success(`Submissions loaded.` + (typeof total === "number" ? ` Total: ${total}` : ""));
    } else {
      toast.error(res.error.message || "Failed to load submissions.");
    }
  };

  const handleAddField = (fieldType: string) => {
    setBuilderFields((prev) => [
      ...prev,
      {
        id: `tmp_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        label: fieldType,
        type: fieldType,
      },
    ]);
  };

  const handleRemoveField = (fieldId: string) => {
    setBuilderFields((prev) => prev.filter((f) => f.id !== fieldId));
  };

  const handleMoveField = (fieldId: string, direction: -1 | 1) => {
    setBuilderFields((prev) => {
      const idx = prev.findIndex((f) => f.id === fieldId);
      const newIdx = idx + direction;
      if (idx < 0 || newIdx < 0 || newIdx >= prev.length) return prev;

      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(newIdx, 0, item);
      return copy;
    });
  };

  const handleSave = async () => {
    if (!token) return;
    const title = builderTitle.trim();
    const module = builderModule.trim();
    if (!title) {
      toast.error("Form Name is required.");
      return;
    }

    if (builderFields.length === 0) {
      toast.error("Add at least one field.");
      return;
    }

    if (drawerMode === "edit" && !editingFormId) {
      toast.error("No form selected for editing.");
      return;
    }

    const payload = {
      title,
      type: module || undefined,
      status: normalizeStatusForApi(builderStatus),
      fields: builderFields.map((f) => ({
        label: f.label.trim(),
        type: f.type,
      })),
    };

    setSaving(true);
    try {
      const res =
        drawerMode === "create"
          ? await createForm(token, payload as any)
          : await updateForm(token, editingFormId!, payload as any);

      if (res.success) {
        toast.success(drawerMode === "create" ? "Form created." : "Form updated.");
        setDrawerOpen(false);
        await loadForms();
      } else {
        toast.error(!res.success ? res.error.message : "Failed to save form.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Dynamic Forms"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Dynamic Forms" },
        ]}
        primaryActionLabel="+ Create Form"
        onPrimaryAction={handleOpenCreate}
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
              {formsLoading && <tr><td colSpan={8} className="px-3 py-4 text-center text-muted-foreground">Loading…</td></tr>}
              {formRows.length === 0 && !formsLoading && <tr><td colSpan={8} className="px-3 py-4 text-center text-muted-foreground">No forms yet.</td></tr>}
              {formRows.map((row) => (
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
                      <Button size="xs" variant="outline" onClick={() => handleOpenEdit(row.id)}>
                        Edit
                      </Button>
                      <Button size="xs" variant="outline" onClick={() => handleViewSubmissions(row.id)}>
                        View Data
                      </Button>
                      <Button size="xs" variant="outline" onClick={() => handleDisableForm(row.id)}>
                        Disable
                      </Button>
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
        title={drawerMode === "create" ? "Create Dynamic Form" : "Edit Dynamic Form"}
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
            <Button
              type="button"
              className="w-1/2"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Form"}
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-xs">
          <div className="space-y-1.5">
            <Label>
              Form Name<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Input
              placeholder="e.g. Enquiry – Subscription Plans"
              value={builderTitle}
              onChange={(e) => setBuilderTitle(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Module</Label>
            <Input
              placeholder="e.g. CRM, Events, Panchang"
              value={builderModule}
              onChange={(e) => setBuilderModule(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select
              value={builderStatus}
              onValueChange={(v) => setBuilderStatus(v)}
            >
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
                      onClick={() => handleAddField(ft)}
                    >
                      {ft}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Click a field type to add it to the form preview.
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-muted-foreground">
                Preview
              </p>
              <div className="space-y-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
                {builderFields.length === 0 ? (
                  <div className="rounded-md border border-dashed border-[#C8D0DC] bg-white px-2 py-2 text-[11px] text-muted-foreground">
                    Add fields from the left panel.
                  </div>
                ) : (
                  builderFields.map((f, idx) => (
                    <div
                      key={f.id}
                      className="flex items-center gap-2 rounded-md border border-dashed border-[#C8D0DC] bg-white px-2 py-1.5"
                    >
                      <div className="flex items-center gap-1">
                        <Button
                          size="xs"
                          type="button"
                          variant="outline"
                          onClick={() => handleMoveField(f.id, -1)}
                          disabled={idx === 0}
                        >
                          Up
                        </Button>
                        <Button
                          size="xs"
                          type="button"
                          variant="outline"
                          onClick={() => handleMoveField(f.id, 1)}
                          disabled={idx === builderFields.length - 1}
                        >
                          Down
                        </Button>
                      </div>
                      <Input
                        value={f.label}
                        onChange={(e) =>
                          setBuilderFields((prev) =>
                            prev.map((x) =>
                              x.id === f.id ? { ...x, label: e.target.value } : x,
                            ),
                          )
                        }
                        className="h-7 flex-1 px-2 text-[11px]"
                      />
                      <span className="whitespace-nowrap text-[10px] text-muted-foreground">
                        ({f.type})
                      </span>
                      <Button
                        size="xs"
                        type="button"
                        variant="outline"
                        onClick={() => handleRemoveField(f.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </SlideDrawer>
    </>
  );
}

