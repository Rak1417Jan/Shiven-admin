"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PayoutsPage() {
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
          { label: "Total Revenue (MTD)", value: "₹42,50,000" },
          { label: "Platform Commission", value: "₹8,50,000" },
          { label: "Subscriber Payouts Pending", value: "₹12,50,000" },
          { label: "Successful Transactions", value: "8,450" },
          { label: "Failed Transactions", value: "25" },
          { label: "Refunded Amount", value: "₹35,000" },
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
          <CardContent className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Subscriber
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Amount Due
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Period
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Due Date
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "Dr. Aashish Sharma",
                    platform: "Astrology",
                    amount: "₹18,500",
                    period: "1-15 Mar",
                    due: "18 Mar",
                    status: "Pending",
                  },
                  {
                    name: "Rajesh Kumar",
                    platform: "Handyman",
                    amount: "₹24,500",
                    period: "1-15 Mar",
                    due: "18 Mar",
                    status: "Pending",
                  },
                  {
                    name: "Pandit Gopal",
                    platform: "Poojari",
                    amount: "₹15,200",
                    period: "1-15 Mar",
                    due: "18 Mar",
                    status: "Processing",
                  },
                  {
                    name: "Dr. Vastu Sharma",
                    platform: "Vastu",
                    amount: "₹8,500",
                    period: "1-15 Mar",
                    due: "18 Mar",
                    status: "Pending",
                  },
                ].map((row) => (
                  <tr key={row.name} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.platform}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.amount}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.period}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.due}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.status}
                    </td>
                    <td className="rounded-r-md px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        <button className="rounded-md bg-[#2E5FA3] px-2 py-1 text-[10px] font-medium text-white">
                          Process
                        </button>
                        <button className="rounded-md border border-[#C8D0DC] px-2 py-1 text-[10px] font-medium text-muted-foreground">
                          Hold
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                {[
                  {
                    id: "TXN001",
                    date: "15 Mar",
                    subscriber: "Dr. Aashish",
                    customer: "Rajesh K.",
                    amount: "₹2,500",
                    fee: "₹375",
                    status: "Success",
                  },
                  {
                    id: "TXN002",
                    date: "15 Mar",
                    subscriber: "Rajesh Kumar",
                    customer: "Priya S.",
                    amount: "₹800",
                    fee: "₹120",
                    status: "Success",
                  },
                  {
                    id: "TXN003",
                    date: "14 Mar",
                    subscriber: "Pandit Gopal",
                    customer: "Amit M.",
                    amount: "₹1,600",
                    fee: "₹240",
                    status: "Success",
                  },
                  {
                    id: "TXN004",
                    date: "14 Mar",
                    subscriber: "Dr. Vastu",
                    customer: "Sunita R.",
                    amount: "₹3,500",
                    fee: "₹525",
                    status: "Pending",
                  },
                  {
                    id: "TXN005",
                    date: "13 Mar",
                    subscriber: "Astro Aditya",
                    customer: "Vikram",
                    amount: "₹1,200",
                    fee: "₹180",
                    status: "Failed",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.date}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.subscriber}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.customer}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.amount}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.fee}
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
                {[
                  {
                    id: "REF001",
                    txn: "TXN005",
                    customer: "Vikram",
                    amount: "₹1,200",
                    reason: "Service not completed",
                    requested: "16 Mar",
                    status: "Pending",
                  },
                  {
                    id: "REF002",
                    txn: "TXN003",
                    customer: "Amit M.",
                    amount: "₹500",
                    reason: "Partial refund (material not used)",
                    requested: "15 Mar",
                    status: "Approved",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.txn}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.customer}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.amount}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.reason}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.requested}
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
      </section>
    </div>
  );
}

