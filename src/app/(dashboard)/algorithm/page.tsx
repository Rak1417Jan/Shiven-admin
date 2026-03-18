"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/store/auth";
import { getAlgorithmConfig, updateAlgorithmConfig } from "@/lib/api/admin/algorithm";

export default function AlgorithmPage() {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [config, setConfig] = useState<Record<string, unknown> | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draftJson, setDraftJson] = useState("");

  const prettyConfig = useMemo(() => {
    if (!config) return "{}";
    try {
      return JSON.stringify(config, null, 2);
    } catch {
      return "{}";
    }
  }, [config]);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await getAlgorithmConfig(token);
      if (res.success) {
        const next = (res.data as any)?.config ?? (res.data as any) ?? {};
        setConfig(next);
      } else {
        toast.error((res as any).error?.message ?? "Failed to load config.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleOpenEdit = () => {
    setDraftJson(prettyConfig);
    setDrawerOpen(true);
  };

  const handleSave = async () => {
    if (!token) return;
    let parsed: any;
    try {
      parsed = JSON.parse(draftJson || "{}");
    } catch {
      toast.error("Invalid JSON.");
      return;
    }

    setSaving(true);
    try {
      const res = await updateAlgorithmConfig(token, parsed);
      if (res.success) {
        toast.success("Config updated.");
        setDrawerOpen(false);
        setConfig(parsed);
      } else {
        toast.error((res as any).error?.message ?? "Failed to save.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Algorithm Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Algorithm" },
        ]}
      />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="text-sm font-semibold">Algorithm Config</CardTitle>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="text-xs" onClick={load} disabled={loading}>
                {loading ? "Refreshing..." : "Refresh"}
              </Button>
              <Button size="sm" variant="outline" className="text-xs" onClick={handleOpenEdit} disabled={!config}>
                Edit JSON
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="text-xs">
          {!config ? (
            <p className="text-muted-foreground">No config loaded.</p>
          ) : (
            <pre className="max-h-[420px] overflow-auto rounded-md border bg-muted/30 p-3 text-[11px] leading-relaxed">
              {prettyConfig}
            </pre>
          )}
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Edit Algorithm Config (JSON)"
        footer={
          <div className="flex w-full gap-2">
            <Button type="button" variant="outline" className="w-1/2" onClick={() => setDrawerOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="w-1/2" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        }
      >
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            Paste valid JSON. This will replace the entire algorithm config.
          </p>
          <Textarea value={draftJson} onChange={(e) => setDraftJson(e.target.value)} className="min-h-[420px] font-mono text-[11px]" />
        </div>
      </SlideDrawer>
    </div>
  );
}
