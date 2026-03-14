"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RetailSalesPage() {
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
          { label: "Total Sales (MTD)", value: "₹8,50,000" },
          { label: "Orders", value: "1,250" },
          { label: "Avg. Order Value", value: "₹680" },
          { label: "Top Product", value: "Rudraksha (450 units)" },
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
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Product ID
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Product
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Platform
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Price
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Stock
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Sold (MTD)
                </th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: "PRD001",
                  name: "Rudraksha Mala",
                  platform: "Astrology",
                  price: "₹1,200",
                  stock: "45",
                  sold: "120",
                  status: "In Stock",
                },
                {
                  id: "PRD002",
                  name: "Copper Yantra",
                  platform: "Vastu",
                  price: "₹800",
                  stock: "28",
                  sold: "85",
                  status: "Low Stock",
                },
                {
                  id: "PRD003",
                  name: "Pooja Samagri Kit",
                  platform: "Poojari",
                  price: "₹500",
                  stock: "120",
                  sold: "210",
                  status: "In Stock",
                },
                {
                  id: "PRD004",
                  name: "Plumbing Tool Kit",
                  platform: "Handyman",
                  price: "₹2,500",
                  stock: "15",
                  sold: "32",
                  status: "Low Stock",
                },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                    {row.id}
                  </td>
                  <td className="px-3 py-2 font-medium text-foreground">
                    {row.name}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.platform}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.price}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.stock}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.sold}
                  </td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Orders Management
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Order ID
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Customer
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Products
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Total
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Date
                </th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: "ORD001",
                  customer: "Rajesh K.",
                  products: "Rudraksha (1)",
                  total: "₹1,200",
                  date: "15 Mar",
                  status: "Delivered",
                },
                {
                  id: "ORD002",
                  customer: "Priya S.",
                  products: "Yantra (2)",
                  total: "₹1,600",
                  date: "15 Mar",
                  status: "Shipped",
                },
                {
                  id: "ORD003",
                  customer: "Amit M.",
                  products: "Pooja Kit (1)",
                  total: "₹500",
                  date: "14 Mar",
                  status: "Processing",
                },
                {
                  id: "ORD004",
                  customer: "Sunita R.",
                  products: "Tool Kit (1)",
                  total: "₹2,500",
                  date: "14 Mar",
                  status: "Pending",
                },
              ].map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                    {row.id}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.customer}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.products}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.total}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {row.date}
                  </td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

