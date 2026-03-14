"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DigitalWalletPage() {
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
          { label: "Total Wallet Balance (All Users)", value: "₹45,50,000" },
          { label: "Customer Wallets Total", value: "₹28,50,000" },
          { label: "Subscriber Wallets Total", value: "₹17,00,000" },
          { label: "Transactions Today", value: "450" },
          { label: "Transaction Volume Today", value: "₹3,50,000" },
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
          <CardContent className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Transaction ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    User
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Type
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Amount
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Method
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
                    id: "TXN001",
                    user: "Rajesh K. (Customer)",
                    type: "Add Money",
                    amount: "+₹1,000",
                    method: "UPI",
                    date: "15 Mar",
                    status: "Success",
                  },
                  {
                    id: "TXN002",
                    user: "Dr. Aashish (Subscriber)",
                    type: "Withdrawal",
                    amount: "-₹5,000",
                    method: "Bank Transfer",
                    date: "15 Mar",
                    status: "Processing",
                  },
                  {
                    id: "TXN003",
                    user: "Priya S. (Customer)",
                    type: "Payment",
                    amount: "-₹800",
                    method: "Wallet",
                    date: "15 Mar",
                    status: "Success",
                  },
                  {
                    id: "TXN004",
                    user: "Rajesh Kumar (Subscriber)",
                    type: "Payout",
                    amount: "-₹2,500",
                    method: "Bank",
                    date: "14 Mar",
                    status: "Completed",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.user}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.type}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.amount}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.method}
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
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Pending Approvals
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-1">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Request ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    User
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Amount
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Requested
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Payment Method
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "WDR001",
                    user: "Dr. Aashish",
                    amount: "₹5,000",
                    requested: "15 Mar",
                    method: "Bank: HDFC ****1234",
                  },
                  {
                    id: "WDR002",
                    user: "Rajesh Kumar",
                    amount: "₹3,500",
                    requested: "15 Mar",
                    method: "Bank: SBI ****5678",
                  },
                  {
                    id: "WDR003",
                    user: "Pandit Gopal",
                    amount: "₹2,800",
                    requested: "14 Mar",
                    method: "UPI ID",
                  },
                ].map((row) => (
                  <tr key={row.id} className="bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.user}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.amount}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.requested}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.method}
                    </td>
                    <td className="rounded-r-md px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        <button className="rounded-md bg-[#2E5FA3] px-2 py-1 text-[10px] font-medium text-white">
                          Approve
                        </button>
                        <button className="rounded-md border border-[#C8D0DC] px-2 py-1 text-[10px] font-medium text-muted-foreground">
                          Hold
                        </button>
                        <button className="rounded-md border border-[#C8D0DC] px-2 py-1 text-[10px] font-medium text-muted-foreground">
                          Reject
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

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Wallet Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Minimum Withdrawal (₹)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" defaultValue="500" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Maximum Withdrawal per day (₹)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" defaultValue="50000" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Withdrawal Fee
              </div>
              <input
                className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs"
                defaultValue="₹10 or 1% (whichever is lower)"
              />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Settlement Time
              </div>
              <input
                className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs"
                defaultValue="T+2 days"
              />
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

