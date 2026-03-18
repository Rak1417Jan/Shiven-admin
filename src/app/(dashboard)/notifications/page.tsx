"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { useAuthStore } from "@/store/auth";
import { listNotifications, sendBroadcastNotification } from "@/lib/api/admin/notifications";
import { toast } from "sonner";

type NotificationRow = {
  id: string;
  title: string;
  audience: string;
  channel: string;
  sent: string;
  opens: string;
};

const columns: ColumnDef<NotificationRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "title", header: "Title" },
  { accessorKey: "audience", header: "Audience" },
  { accessorKey: "channel", header: "Channel" },
  { accessorKey: "sent", header: "Sent" },
  { accessorKey: "opens", header: "Opens" },
];

export default function NotificationsPage() {
  const { token } = useAuthStore();

  const [historyQuery, setHistoryQuery] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState<string>("all-users");
  const [channels, setChannels] = useState<string[]>(["push"]);
  const [scheduleNow, setScheduleNow] = useState(true);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [history, setHistory] = useState<NotificationRow[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [sending, setSending] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    const fetchHistory = async () => {
      setLoadingHistory(true);
      const res = await listNotifications(token, { page: 1, limit: 50 });
      if (res.success && res.data) {
        const items = (res.data.items || []).map((n: any) => ({
          id: n.notificationId,
          title: n.title || n.type,
          audience: "N/A",
          channel: (n.channels || []).map((c: any) => c.type).join(", "),
          sent: new Date(n.createdAt).toLocaleString(),
          opens: n.readAt ? "Read" : "Unread",
        }));
        setHistory(items);
        setHistoryError(null);
      } else if (!res.success) {
        setHistory([]);
        setHistoryError(res.error?.message || "Failed to load notifications");
      } else {
        setHistory([]);
        setHistoryError("Failed to load notifications");
      }
      setLoadingHistory(false);
    };

    fetchHistory();
  }, [token]);

  const filteredHistory = useMemo(
    () =>
      history.filter((h) =>
        h.title.toLowerCase().includes(historyQuery.toLowerCase()),
      ),
    [history, historyQuery],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notification Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Notification Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Send Notification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Title
              </div>
              <input
                className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Message
              </div>
              <textarea
                className="min-h-[80px] w-full rounded-md border border-[#C8D0DC] px-2 py-1 text-xs"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Target Audience
              </div>
              <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                {[
                  { id: "all-users", label: "All Users" },
                  { id: "customers", label: "All Customers" },
                  { id: "subscribers", label: "All Subscribers" },
                ].map((item) => (
                  <label key={item.id} className="flex items-center gap-2">
                    <input
                      type="radio"
                      className="h-3 w-3"
                      name="audience"
                      checked={audience === item.id}
                      onChange={() => setAudience(item.id)}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Channel
              </div>
              <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                {[
                  { id: "push", label: "Push Notification" },
                  { id: "email", label: "Email" },
                  { id: "sms", label: "SMS" },
                ].map((item) => (
                  <label key={item.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="h-3 w-3"
                      checked={channels.includes(item.id)}
                      onChange={(e) =>
                        setChannels((prev) =>
                          e.target.checked
                            ? [...prev, item.id]
                            : prev.filter((c) => c !== item.id),
                        )
                      }
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Schedule
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="schedule"
                    checked={scheduleNow}
                    onChange={() => setScheduleNow(true)}
                  />
                  <span>Send Now</span>
                </label>
                <label className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="schedule"
                    checked={!scheduleNow}
                    onChange={() => setScheduleNow(false)}
                  />
                  <span>Schedule for later</span>
                </label>
                <input
                  type="date"
                  className="h-8 rounded-md border border-[#C8D0DC] px-2 text-xs"
                  disabled={scheduleNow}
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                />
                <input
                  type="time"
                  className="h-8 rounded-md border border-[#C8D0DC] px-2 text-xs"
                  disabled={scheduleNow}
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" className="text-xs">
                Save as Draft
              </Button>
              <Button
                size="sm"
                className="text-xs"
                disabled={sending || !token}
                onClick={async () => {
                  if (!token) return;
                  if (!title || !message || channels.length === 0) {
                    toast.error(
                      "Please fill title, message and select at least one channel",
                    );
                    return;
                  }
                  setSending(true);
                  const scheduledFor =
                    !scheduleNow && scheduleDate && scheduleTime
                      ? new Date(
                          `${scheduleDate}T${scheduleTime}`,
                        ).toISOString()
                      : undefined;
                  const res = await sendBroadcastNotification(token, {
                    audience: (audience === "customers" || audience === "subscribers") ? (audience as any) : "all",
                    channels: channels as any,
                    title,
                    body: message,
                    data: scheduledFor ? { scheduledFor } : undefined,
                  });
                  if (res.success) {
                    toast.success(res.message || "Notification sent");
                  } else {
                    toast.error(
                      res.error?.message || "Failed to send notification",
                    );
                  }
                  setSending(false);
                }}
              >
                {sending ? "Sending..." : "Send Notification"}
              </Button>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Notification History</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={filteredHistory}
            filterColumnAccessor="title"
            filterPlaceholder="Filter notifications by title..."
            filterValue={historyQuery}
            onFilterValueChange={setHistoryQuery}
            toolbar={
              <ListToolbar
                query={historyQuery}
                onQueryChange={setHistoryQuery}
                queryPlaceholder="Search notifications…"
                actions={
                  <div className="flex items-center gap-2">
                    {loadingHistory && (
                      <span className="text-[11px] text-muted-foreground">
                        Loading…
                      </span>
                    )}
                    {historyError && (
                      <span className="text-[11px] text-red-500">
                        {historyError}
                      </span>
                    )}
                  </div>
                }
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

