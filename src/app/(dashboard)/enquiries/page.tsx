"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/store/auth";
import { getEnquiry, listEnquiries, updateEnquiry } from "@/lib/api/admin/enquiries";

type EnquiryRow = {
  id: string;
  from: string;
  platform: string;
  subject: string;
  date: string;
  priority: string;
  status: string;
  onRespond?: () => void;
};

const columns: ColumnDef<EnquiryRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "from", header: "From" },
  { accessorKey: "platform", header: "Platform" },
  { accessorKey: "subject", header: "Subject" },
  { accessorKey: "date", header: "Date" },
  { accessorKey: "priority", header: "Priority" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex gap-1">
        <Button size="sm" variant="outline" onClick={() => row.original.onRespond?.()}>
          Respond
        </Button>
      </div>
    ),
  }
];

export default function EnquiryManagementPage() {
  const { token, user } = useAuthStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<EnquiryRow[]>([]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSaving, setDrawerSaving] = useState(false);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<{
    subject?: string;
    message?: string;
    replies: Array<{ text: string; adminId: string; createdAt: string }>;
    attachments: string[];
  } | null>(null);
  const [replyText, setReplyText] = useState("");
  const [nextStatus, setNextStatus] = useState<"open" | "answered" | "closed">("answered");

  const adminId = user?.userId;

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const params =
        statusFilter === "all" ? { limit: 100 } : { limit: 100, status: statusFilter };
      const res = await listEnquiries(token, params as any);
      if (res.success && res.data) {
        const d = res.data as any;
        const list = d.enquiries ?? d.items ?? [];
        setRows(
          list.map((e: any) => ({
            id: String(e.queryId ?? e.id ?? e.enquiryId ?? ""),
            from: String(e.userId ?? "—"),
            platform: String(e.type ?? "—"),
            subject: String(e.subject ?? "—"),
            date: e.createdAt
              ? new Date(e.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
              : "—",
            priority: "—",
            status: String(e.status ?? "—"),
            onRespond: () => handleOpenRespond(String(e.queryId ?? e.id ?? e.enquiryId ?? "")),
          })),
        );
      } else {
        setRows([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOpenRespond = async (enquiryId: string) => {
    if (!token) return;
    setSelectedEnquiryId(enquiryId);
    setDrawerOpen(true);
    setReplyText("");
    setNextStatus("answered");
    const res = await getEnquiry(token, enquiryId);
    if (!res.success || !res.data) {
      toast.error((res as any).error?.message ?? "Failed to load enquiry.");
      setSelectedDetails(null);
      return;
    }

    const d = res.data as any;
    setSelectedDetails({
      subject: d.subject,
      message: d.message,
      replies: Array.isArray(d.replies) ? d.replies : [],
      attachments: Array.isArray(d.attachments) ? d.attachments : [],
    });
  };

  const handleSaveReply = async () => {
    if (!token) return;
    if (!selectedEnquiryId) return;
    if (!adminId) {
      toast.error("Admin user id not available. Please ensure you are logged in.");
      return;
    }
    if (nextStatus !== "open" && !replyText.trim()) {
      toast.error("Reply text is required for this status.");
      return;
    }

    setDrawerSaving(true);
    try {
      const payload =
        nextStatus === "answered" || nextStatus === "closed"
          ? { status: nextStatus, reply: { text: replyText.trim(), adminId } }
          : { status: nextStatus };

      const res = await updateEnquiry(token, selectedEnquiryId, payload as any);
      if (res.success) {
        toast.success("Enquiry updated.");
        setDrawerOpen(false);
        setSelectedEnquiryId(null);
        setSelectedDetails(null);
        await load();
      } else {
        toast.error((res as any).error?.message ?? "Failed to update enquiry.");
      }
    } finally {
      setDrawerSaving(false);
    }
  };

  const statusOptions = useMemo(() => ["all", "open", "answered", "closed"], []);

  useEffect(() => {
    if (!token) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enquiry Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Enquiry Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Enquiries</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="from"
            filterPlaceholder="Filter by sender name..."
            filterValue={query}
            onFilterValueChange={setQuery}
            toolbar={
              <ListToolbar
                query={query}
                onQueryChange={setQuery}
                queryPlaceholder="Search enquiries by sender name…"
                actions={
                  <div className="flex flex-wrap items-center gap-2">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="h-8 w-[170px]">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s === "all" ? "All statuses" : s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button size="sm" variant="outline" onClick={load}>
                      Refresh
                    </Button>
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Respond to Enquiry"
        footer={
          <div className="flex w-full gap-2">
            <Button type="button" variant="outline" className="w-1/2" onClick={() => setDrawerOpen(false)} disabled={drawerSaving}>
              Cancel
            </Button>
            <Button type="button" className="w-1/2" onClick={handleSaveReply} disabled={drawerSaving}>
              {drawerSaving ? "Saving..." : "Send Reply"}
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-xs">
          <div className="rounded-md border bg-muted/30 p-3">
            <div className="space-y-1">
              <div className="font-medium text-foreground">
                Subject: {selectedDetails?.subject ?? "—"}
              </div>
              <div className="text-muted-foreground">
                Original message: {selectedDetails?.message ?? "—"}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Status after reply</Label>
            <Select value={nextStatus} onValueChange={(v) => setNextStatus(v as any)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">open</SelectItem>
                <SelectItem value="answered">answered</SelectItem>
                <SelectItem value="closed">closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Reply</Label>
            <Textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply for the user…"
              className="min-h-[140px]"
            />
          </div>

          <div>
            <p className="text-[11px] font-medium text-muted-foreground">Previous replies</p>
            <div className="mt-2 space-y-2">
              {(selectedDetails?.replies ?? []).length === 0 ? (
                <p className="text-muted-foreground">No replies yet.</p>
              ) : (
                (selectedDetails?.replies ?? []).map((r, idx) => (
                  <div key={`${r.adminId}_${idx}`} className="rounded-md border bg-white p-2">
                    <div className="text-[11px] text-muted-foreground">
                      {r.createdAt ? new Date(r.createdAt).toLocaleString() : "—"}
                    </div>
                    <div className="text-[12px]">{r.text}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
