"use client";

import { useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth";
import { toast } from "sonner";
import { getWalletBalance, listWalletTransactions } from "@/lib/api/admin/wallet";
import { listPayouts, approvePayout, rejectPayout } from "@/lib/api/admin/payouts";
import { getSystemConfig } from "@/lib/api/admin/system";

type TxnRow = {
  id: string;
  user: string;
  type: string;
  amount: string;
  method: string;
  date: string;
  status: string;
};

type PendingRow = {
  id: string;
  user: string;
  amount: string;
  requested: string;
  method: string;
};

type ConfigRow = {
  id: string;
  key: string;
  value: string;
  platform: string;
  updated: string;
};

const txnColumns: ColumnDef<TxnRow>[] = [
  { accessorKey: "id", header: "Transaction ID" },
  { accessorKey: "user", header: "User" },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "amount", header: "Amount" },
  { accessorKey: "method", header: "Method" },
  { accessorKey: "date", header: "Date" },
  { accessorKey: "status", header: "Status" },
];

export default function DigitalWalletPage() {
  const { token } = useAuthStore();
  const [txnQuery, setTxnQuery] = useState("");
  const [pendingQuery, setPendingQuery] = useState("");
  const [configQuery, setConfigQuery] = useState("");
  const [balance, setBalance] = useState<number | null>(null);
  const [txnData, setTxnData] = useState<TxnRow[]>([]);
  const [pendingRows, setPendingRows] = useState<PendingRow[]>([]);
  const [systemConfigItems, setSystemConfigItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const formatINR = (value: any) => {
    if (typeof value !== "number") return typeof value === "string" ? value : "—";
    return `₹${value.toLocaleString("en-IN")}`;
  };

  const refreshPending = async () => {
    if (!token) return;
    const res = await listPayouts(token, { status: "pending", page: 1, limit: 50 });
    if (!res.success || !res.data) {
      setPendingRows([]);
      return;
    }
    const d = res.data as any;
    const raw = d.items ?? d.payouts ?? d.data ?? [];
    setPendingRows(
      (Array.isArray(raw) ? raw : []).map((p: any) => ({
        id: p.id ?? p.payoutId ?? "",
        user: p.subscriberName ?? p.userName ?? p.userId ?? "—",
        amount: typeof p.amountDue === "number" ? formatINR(p.amountDue) : p.amountDue ?? p.amount ?? "—",
        requested: p.createdAt ?? p.updatedAt ?? p.dueDate ?? p.date ?? "—",
        method: p.paymentMethod ?? p.method ?? "—",
      })),
    );
  };

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    Promise.all([
      getWalletBalance(token),
      listWalletTransactions(token, { limit: 50 }),
      listPayouts(token, { status: "pending", page: 1, limit: 50 }),
      getSystemConfig(token),
    ]).then(([balanceRes, txnRes, pendingRes, configRes]) => {
        if (balanceRes.success && balanceRes.data) {
          const b = balanceRes.data as { balance?: number };
          setBalance(b.balance ?? null);
        }
        if (txnRes.success && txnRes.data) {
          const d = txnRes.data as { items?: any[]; transactions?: any[] };
          const list = d.items ?? d.transactions ?? [];
          setTxnData(
            list.map((t: any) => ({
              id: t.id ?? "",
              user: t.userId ?? "—",
              type: t.type ?? "—",
              amount: typeof t.amount === "number" ? (t.amount >= 0 ? `+₹${t.amount.toLocaleString("en-IN")}` : `-₹${Math.abs(t.amount).toLocaleString("en-IN")}`) : "—",
              method: "—",
              date: t.createdAt ? new Date(t.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              status: "—",
            })),
          );
        } else {
          setTxnData([]);
        }
        if (pendingRes.success && pendingRes.data) {
          const d = pendingRes.data as any;
          const raw = d.items ?? d.payouts ?? d.data ?? [];
          setPendingRows(
            (Array.isArray(raw) ? raw : []).map((p: any) => ({
              id: p.id ?? p.payoutId ?? "",
              user: p.subscriberName ?? p.userName ?? p.userId ?? "—",
              amount:
                typeof p.amountDue === "number"
                  ? formatINR(p.amountDue)
                  : p.amountDue ?? p.amount ?? "—",
              requested: p.createdAt
                ? new Date(p.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                : p.dueDate
                  ? new Date(p.dueDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
                  : "—",
              method: p.paymentMethod ?? p.method ?? "—",
            })),
          );
        } else {
          setPendingRows([]);
        }

        if (configRes.success && configRes.data) {
          const d = configRes.data as any;
          const items = d.configurations ?? d.items ?? d.config ?? d.data ?? [];
          setSystemConfigItems(Array.isArray(items) ? items : []);
        } else {
          setSystemConfigItems([]);
        }
      }).finally(() => setLoading(false));
  }, [token]);

  const handleApprove = async (payoutId: string) => {
    if (!token) return;
    const res = await approvePayout(token, payoutId, { approved: true, notes: "Processed" });
    if (res.success) {
      toast.success("Withdrawal approved.");
      await refreshPending();
    } else {
      toast.error(res.error?.message ?? "Failed to approve");
    }
  };

  const handleReject = async (payoutId: string) => {
    if (!token) return;
    const res = await rejectPayout(token, payoutId, { reason: "Rejected by admin" });
    if (res.success) {
      toast.success("Withdrawal rejected.");
      await refreshPending();
    } else {
      toast.error(res.error?.message ?? "Failed to reject");
    }
  };

  const pendingColumns: ColumnDef<PendingRow>[] = [
    { accessorKey: "id", header: "Request ID" },
    { accessorKey: "user", header: "User" },
    { accessorKey: "amount", header: "Amount" },
    { accessorKey: "requested", header: "Requested" },
    { accessorKey: "method", header: "Payment Method" },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex flex-wrap gap-1">
            <Button size="sm" onClick={() => handleApprove(item.id)}>
              Approve
            </Button>
            <Button size="sm" variant="outline" disabled>
              Hold
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleReject(item.id)}>
              Reject
            </Button>
          </div>
        );
      },
    },
  ];

  const configRows: ConfigRow[] = useMemo(() => {
    return (Array.isArray(systemConfigItems) ? systemConfigItems : []).map((c: any) => {
      const key = String(c.configKey ?? c.key ?? "—");
      const rawValue = c.configValue ?? c.value ?? "—";
      const value = typeof rawValue === "object" ? JSON.stringify(rawValue) : String(rawValue);
      const platform = String(c.platform ?? "—");
      const updated = c.updatedAt
        ? new Date(c.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
        : "—";
      return { id: `${key}_${platform}`, key, value, platform, updated };
    });
  }, [systemConfigItems]);

  const configColumns: ColumnDef<ConfigRow>[] = [
    { accessorKey: "key", header: "Key" },
    { accessorKey: "value", header: "Value" },
    { accessorKey: "platform", header: "Platform" },
    { accessorKey: "updated", header: "Updated" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Digital Wallet Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Digital Wallet Management" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-3 text-xs">
        {[
          { label: "Total Wallet Balance (All Users)", value: balance != null ? `₹${balance.toLocaleString("en-IN")}` : (loading ? "…" : "—") },
          { label: "Customer Wallets Total", value: "—" },
          { label: "Subscriber Wallets Total", value: "—" },
          { label: "Transactions (recent)", value: txnData.length.toString() },
          { label: "Transaction Volume Today", value: "—" },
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
            <CardTitle className="text-sm font-semibold">
              Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
            <DataTable
              columns={txnColumns}
              data={txnData}
              filterColumnAccessor="user"
              filterPlaceholder="Filter by user or ID..."
              filterValue={txnQuery}
              onFilterValueChange={setTxnQuery}
              toolbar={
                <ListToolbar
                  query={txnQuery}
                  onQueryChange={setTxnQuery}
                  queryPlaceholder="Search by user, type, ID…"
                  actions={
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const csv = "id,user,type,amount,method,date,status\n" +
                          txnData.map((r) => `${r.id},${r.user},${r.type},${r.amount},${r.method},${r.date},${r.status}`).join("\n");
                        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = "wallet-transactions.csv";
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                    >
                      Export CSV
                    </Button>
                  }
                />
              }
            />
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Pending Approvals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={pendingColumns}
              data={pendingRows}
              filterColumnAccessor="user"
              filterPlaceholder="Filter by user..."
              filterValue={pendingQuery}
              onFilterValueChange={setPendingQuery}
              toolbar={
                <ListToolbar
                  query={pendingQuery}
                  onQueryChange={setPendingQuery}
                  queryPlaceholder="Search by user…"
                />
              }
            />
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              System Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={configColumns}
              data={configRows}
              filterColumnAccessor="key"
              filterPlaceholder="Filter by key..."
              filterValue={configQuery}
              onFilterValueChange={setConfigQuery}
              toolbar={
                <ListToolbar
                  query={configQuery}
                  onQueryChange={setConfigQuery}
                  queryPlaceholder="Search config keys…"
                />
              }
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
