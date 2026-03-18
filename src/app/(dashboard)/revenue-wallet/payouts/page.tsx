"use client";

import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { toast } from "sonner";
import { listPayouts, approvePayout, rejectPayout } from "@/lib/api/admin/payouts";
import { listTransactions } from "@/lib/api/admin/transactions";

type PayoutQueueRow = {
  id: string;
  subscriber: string;
  platform: string;
  amountDue: string;
  amountDueValue?: number;
  period: string;
  dueDate: string;
  status: string;
};

export default function PayoutsPage() {
  const [queueQuery, setQueueQuery] = useState("");
  const token = useAuthStore((s) => s.token);
  const [loading, setLoading] = useState(false);
  const [payoutQueue, setPayoutQueue] = useState<PayoutQueueRow[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [refunds, setRefunds] = useState<any[]>([]);

  const formatINR = (value: any) => {
    if (typeof value !== "number") return typeof value === "string" ? value : "—";
    return `₹${value.toLocaleString("en-IN")}`;
  };

  let payoutQueueColumns: ColumnDef<PayoutQueueRow>[] = [];

  const handleApprove = async (payoutId: string) => {
    if (!token) return;
    const res = await approvePayout(token, payoutId, {
      approved: true,
      notes: "Processed",
    });
    if (res.success) {
      toast.success("Payout approved.");
      await refresh();
    } else {
      toast.error(res.error?.message ?? "Failed to approve payout");
    }
  };

  const handleReject = async (payoutId: string) => {
    if (!token) return;
    const res = await rejectPayout(token, payoutId, { reason: "Held by admin" });
    if (res.success) {
      toast.success("Payout rejected.");
      await refresh();
    } else {
      toast.error(res.error?.message ?? "Failed to reject payout");
    }
  };

  const refresh = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [payoutsRes, txRes, refundRes] = await Promise.all([
        listPayouts(token, { status: "pending", page: 1, limit: 50 }),
        listTransactions(token, { limit: 50 }),
        listTransactions(token, { type: "refund", limit: 50 }),
      ]);

      if (payoutsRes.success && payoutsRes.data) {
        const d = payoutsRes.data as any;
        const raw = d.items ?? d.payouts ?? d.data ?? [];
        setPayoutQueue(
          (Array.isArray(raw) ? raw : []).map((p: any) => {
            const id = p.id ?? p.payoutId ?? "";
            const amountDueValue =
              typeof p.amountDue === "number"
                ? p.amountDue
                : typeof p.amount === "number"
                  ? p.amount
                  : undefined;
            const amount =
              typeof p.amount === "number"
                ? formatINR(p.amount)
                : typeof p.amountDue === "number"
                  ? formatINR(p.amountDue)
                  : p.amountDue ?? p.amount ?? "—";
            const due =
              p.dueDate ?? p.createdAt ?? p.updatedAt ?? p.date ?? null;
            return {
              id,
              subscriber: p.subscriberName ?? p.userName ?? p.userId ?? "—",
              platform: p.platform ?? "—",
              amountDue: String(amount),
              amountDueValue,
              period: p.period ?? p.billingPeriod ?? "—",
              dueDate: due ? new Date(due).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              status: p.status ?? "—",
            };
          }),
        );
      } else {
        setPayoutQueue([]);
      }

      if (txRes.success && txRes.data) {
        const d = txRes.data as any;
        const list = d.transactions ?? d.items ?? [];
        setTransactions(Array.isArray(list) ? list : []);
      } else {
        setTransactions([]);
      }

      if (refundRes.success && refundRes.data) {
        const d = refundRes.data as any;
        const list = d.transactions ?? d.items ?? [];
        setRefunds(Array.isArray(list) ? list : []);
      } else {
        setRefunds([]);
      }
    } finally {
      setLoading(false);
    }
  };

  payoutQueueColumns = [
    { accessorKey: "subscriber", header: "Subscriber" },
    { accessorKey: "platform", header: "Platform" },
    { accessorKey: "amountDue", header: "Amount Due" },
    { accessorKey: "period", header: "Period" },
    { accessorKey: "dueDate", header: "Due Date" },
    { accessorKey: "status", header: "Status" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => handleApprove(item.id)}>
              Process
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleReject(item.id)}
            >
              Hold
            </Button>
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    if (!token) return;
    refresh();
  }, [token]);

  const pendingPayoutCount = payoutQueue.length;
  const pendingPayoutAmount = payoutQueue.reduce(
    (sum, p) => sum + (typeof p.amountDueValue === "number" ? p.amountDueValue : 0),
    0,
  );

  const normalizeStatus = (status: any) => String(status ?? "").toLowerCase();
  const txSuccessCount = transactions.filter((t) => {
    const s = normalizeStatus(t.status);
    return s.includes("success") || s === "completed" || s.includes("approved");
  }).length;

  const txFailedCount = transactions.filter((t) => {
    const s = normalizeStatus(t.status);
    return s.includes("failed") || s === "rejected" || s.includes("error") || s === "pending-failed";
  }).length;

  const refundedAmount = refunds.reduce(
    (sum, r) => sum + (typeof r.amount === "number" ? Math.abs(r.amount) : 0),
    0,
  );

  const revenueMTD = transactions.reduce((sum, t) => {
    const type = normalizeStatus(t.type);
    const amt = typeof t.amount === "number" ? t.amount : 0;
    // Revenue is typically represented as "credit" or positive amounts.
    if (type === "credit" || amt > 0) return sum + amt;
    return sum;
  }, 0);

  const platformCommission = transactions.reduce((sum, t) => {
    const fee = typeof t.platformFee === "number" ? t.platformFee : typeof t.fee === "number" ? t.fee : 0;
    return sum + fee;
  }, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriber Payment Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Subscriber Payment Management" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-3 text-xs">
        {[
          {
            label: "Total Revenue (MTD)",
            value: revenueMTD ? formatINR(revenueMTD) : "—",
          },
          {
            label: "Platform Commission",
            value: platformCommission ? formatINR(platformCommission) : "—",
          },
          {
            label: "Subscriber Payouts Pending",
            value: pendingPayoutCount
              ? pendingPayoutAmount
                ? formatINR(pendingPayoutAmount)
                : String(pendingPayoutCount)
              : "—",
          },
          { label: "Successful Transactions", value: String(txSuccessCount) },
          { label: "Failed Transactions", value: String(txFailedCount) },
          { label: "Refunded Amount", value: refundedAmount ? formatINR(refundedAmount) : "—" },
        ].map((m) => (
          <Card key={m.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-[11px] font-medium text-muted-foreground">
                {m.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground">
                {m.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Payouts Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={payoutQueueColumns}
              data={payoutQueue}
              filterColumnAccessor="subscriber"
              filterPlaceholder="Filter by subscriber..."
              filterValue={queueQuery}
              onFilterValueChange={setQueueQuery}
              toolbar={
                <ListToolbar
                  query={queueQuery}
                  onQueryChange={setQueueQuery}
                  queryPlaceholder="Search subscriber…"
                />
              }
            />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr,1.4fr] text-xs">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Transaction History
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Transaction ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Date
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Subscriber
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Customer
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Amount
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform Fee
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 && !loading && (
                  <tr>
                    <td colSpan={7} className="px-3 py-4 text-center text-muted-foreground">
                      No transactions found.
                    </td>
                  </tr>
                )}
                {transactions.map((row: any, idx: number) => {
                  const txnId = row.transactionId ?? row.id ?? `TXN_${idx + 1}`;
                  const dateRaw = row.completedAt ?? row.createdAt ?? row.initiatedAt ?? row.updatedAt ?? row.date;
                  const dateText = dateRaw
                    ? new Date(dateRaw).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                    : "—";
                  const amountText =
                    typeof row.amount === "number"
                      ? formatINR(row.amount)
                      : row.amount ?? "—";
                  const subscriberText = row.subscriberName ?? row.userId ?? row.subscriber ?? "—";
                  const customerText = row.customerName ?? row.customerId ?? row.customer ?? "—";
                  const feeText =
                    typeof row.platformFee === "number"
                      ? formatINR(row.platformFee)
                      : row.fee ?? row.platformFee ?? "—";

                  return (
                    <tr key={txnId} className="bg-white shadow-sm">
                      <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                        {txnId}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {dateText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {subscriberText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {customerText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {amountText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {feeText}
                      </td>
                      <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                        {row.status ?? "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Refund Management
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Refund ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Transaction
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Customer
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Amount
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Reason
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Requested
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {refunds.length === 0 && !loading && (
                  <tr>
                    <td colSpan={7} className="px-3 py-4 text-center text-muted-foreground">
                      No refunds found.
                    </td>
                  </tr>
                )}
                {refunds.map((row: any, idx: number) => {
                  const refundId = row.refundId ?? row.id ?? row.transactionId ?? `REF_${idx + 1}`;
                  const txnId = row.transactionId ?? row.txn ?? row.relatedTransactionId ?? "—";
                  const customerText = row.customerName ?? row.customerId ?? row.customer ?? row.userId ?? "—";
                  const amountText =
                    typeof row.amount === "number" ? formatINR(row.amount) : row.amount ?? "—";
                  const reasonText = row.reason ?? row.metadata?.reason ?? "—";
                  const requestedRaw = row.requestedAt ?? row.createdAt ?? row.initiatedAt ?? row.updatedAt ?? row.requested ?? null;
                  const requestedText = requestedRaw
                    ? new Date(requestedRaw).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                    : "—";

                  return (
                    <tr key={refundId} className="bg-white shadow-sm">
                      <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                        {refundId}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {txnId}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {customerText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {amountText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {reasonText}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {requestedText}
                      </td>
                      <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                        {row.status ?? "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

