"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth";
import { DataTable } from "@/components/shared/DataTable";
import { ListToolbar } from "@/components/shared/ListToolbar";
import { Button } from "@/components/ui/button";
import { updateRetailOrder, listRetailProducts, listRetailOrders } from "@/lib/api/admin/retail";

export default function RetailSalesPage() {
  const { token } = useAuthStore();
  const [prodQuery, setProdQuery] = useState("");
  const [orderQuery, setOrderQuery] = useState("");
  const [products, setProducts] = useState<{ id: string; name: string; platform: string; price: string; stock: string; status: string }[]>([]);
  const [orders, setOrders] = useState<{ id: string; user: string; total: string; date: string; status: string; onSetStatus?: (s: string) => void }[]>([]);
  const [loading, setLoading] = useState(false);

  const productColumns: ColumnDef<(typeof products)[number]>[] = useMemo(
    () => [
      { accessorKey: "id", header: "Product ID" },
      { accessorKey: "name", header: "Product" },
      { accessorKey: "platform", header: "Platform" },
      { accessorKey: "price", header: "Price" },
      { accessorKey: "stock", header: "Stock" },
      { accessorKey: "status", header: "Status" },
    ],
    [],
  );

  const orderColumns: ColumnDef<(typeof orders)[number]>[] = useMemo(
    () => [
      { accessorKey: "id", header: "Order ID" },
      { accessorKey: "user", header: "Customer" },
      { accessorKey: "total", header: "Total" },
      { accessorKey: "date", header: "Date" },
      { accessorKey: "status", header: "Status" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const r = row.original;
          return (
            <div className="flex flex-wrap gap-1">
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("processing")}>
                Processing
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("shipped")}>
                Shipped
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("delivered")}>
                Delivered
              </Button>
              <Button size="sm" variant="outline" onClick={() => r.onSetStatus?.("cancelled")}>
                Cancel
              </Button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const kpis = useMemo(() => {
    const orderCount = orders.length;
    const totalSales = orders.reduce((acc, o) => {
      const v = Number(String(o.total).replace(/[^\d.]/g, ""));
      return acc + (Number.isFinite(v) ? v : 0);
    }, 0);
    const avg = orderCount ? totalSales / orderCount : 0;
    const top = products[0]?.name ?? "—";
    return {
      totalSalesLabel: totalSales ? `₹${Math.round(totalSales).toLocaleString("en-IN")}` : "—",
      ordersLabel: orderCount.toString(),
      avgLabel: avg ? `₹${Math.round(avg).toLocaleString("en-IN")}` : "—",
      topProductLabel: top,
    };
  }, [orders, products]);

  const handleSetOrderStatus = async (orderId: string, status: string) => {
    if (!token) return;
    const res = await updateRetailOrder(token, orderId, { status });
    if (res.success) {
      toast.success("Order updated.");
      load();
    } else {
      toast.error((res as any).error?.message ?? "Failed to update order.");
    }
  };

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [prodRes, ordRes] = await Promise.all([
        listRetailProducts(token, { limit: 100 }),
        listRetailOrders(token, { limit: 100 }),
      ]);
      if (prodRes.success && prodRes.data) {
        const d = prodRes.data as { items?: any[]; products?: any[] };
        const list = d.items ?? d.products ?? [];
        setProducts(
          list.map((p: any) => ({
            id: p.id ?? p.productId ?? "",
            name: p.name ?? "—",
            platform: p.platform ?? "—",
            price: p.price != null ? `₹${Number(p.price).toLocaleString("en-IN")}` : "—",
            stock: p.stock != null ? String(p.stock) : "—",
            status: p.status ?? "—",
          })),
        );
      } else {
        setProducts([]);
      }
      if (ordRes.success && ordRes.data) {
        const d = ordRes.data as { items?: any[]; orders?: any[] };
        const list = d.items ?? d.orders ?? [];
        setOrders(
          list.map((o: any) => {
            const id = o.id ?? o.orderId ?? "";
            return {
              id,
              user: o.userId ?? "—",
              total: o.total != null ? `₹${Number(o.total).toLocaleString("en-IN")}` : "—",
              date: o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "—",
              status: o.status ?? "—",
              onSetStatus: (s) => handleSetOrderStatus(id, s),
            };
          }),
        );
      } else {
        setOrders([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Retail Sales Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Retail Sales Management" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-4 text-xs">
        {[
          { label: "Total Sales", value: kpis.totalSalesLabel },
          { label: "Orders", value: kpis.ordersLabel },
          { label: "Avg. Order Value", value: kpis.avgLabel },
          { label: "Top Product", value: kpis.topProductLabel },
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

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Products Inventory
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={productColumns}
            data={products}
            filterColumnAccessor="name"
            filterPlaceholder="Filter by product..."
            filterValue={prodQuery}
            onFilterValueChange={setProdQuery}
            toolbar={
              <ListToolbar
                query={prodQuery}
                onQueryChange={setProdQuery}
                queryPlaceholder="Search products…"
                actions={
                  <Button size="sm" variant="outline" onClick={load}>
                    Refresh
                  </Button>
                }
              />
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Orders Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading && <p className="mb-2 text-xs text-muted-foreground">Loading…</p>}
          <DataTable
            columns={orderColumns}
            data={orders}
            filterColumnAccessor="id"
            filterPlaceholder="Filter by order ID..."
            filterValue={orderQuery}
            onFilterValueChange={setOrderQuery}
            toolbar={
              <ListToolbar
                query={orderQuery}
                onQueryChange={setOrderQuery}
                queryPlaceholder="Search orders…"
                actions={
                  <Button size="sm" variant="outline" onClick={load}>
                    Refresh
                  </Button>
                }
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

