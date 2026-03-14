"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProviderPlansPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriber Plans Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Subscriber Plans Management" },
        ]}
        primaryActionLabel="+ Create New Plan"
        onPrimaryAction={() => undefined}
      />

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Basic Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-xs">
            <div>Price: ₹499/month | ₹4,999/year</div>
            <div>Subscribers: 400</div>
            <div>Revenue: ₹2,00,000/month</div>
            <div>Status: ✅ Active</div>
            <div className="mt-2 flex gap-2">
              <Button size="xs" variant="outline">
                Edit
              </Button>
              <Button size="xs" variant="outline">
                Disable
              </Button>
              <Button size="xs" variant="outline">
                View Subscribers
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Professional Plan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-xs">
            <div>Price: ₹999/month | ₹9,999/year</div>
            <div>Subscribers: 500</div>
            <div>Revenue: ₹5,00,000/month</div>
            <div>Status: ✅ Active</div>
            <div className="mt-2 flex gap-2">
              <Button size="xs" variant="outline">
                Edit
              </Button>
              <Button size="xs" variant="outline">
                Disable
              </Button>
              <Button size="xs" variant="outline">
                View Subscribers
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Premium Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-xs">
            <div>Price: ₹1,999/month | ₹19,999/year</div>
            <div>Subscribers: 350</div>
            <div>Revenue: ₹7,00,000/month</div>
            <div>Status: ✅ Active</div>
            <div className="mt-2 flex gap-2">
              <Button size="xs" variant="outline">
                Edit
              </Button>
              <Button size="xs" variant="outline">
                Disable
              </Button>
              <Button size="xs" variant="outline">
                View Subscribers
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Plan Features Matrix</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Feature
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Basic
                </th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Professional
                </th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                  Premium
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Max Services", "10", "30", "Unlimited"],
                ["Profile Visibility", "Standard", "Enhanced", "Featured"],
                ["Priority Listing", "✗", "✓", "✓"],
                ["Homepage Featured", "✗", "✗", "✓"],
                ["Analytics Dashboard", "Basic", "Advanced", "Custom"],
                ["Staff Management", "✗", "Up to 3", "Unlimited"],
                ["Marketing Tools", "✗", "Basic", "Advanced"],
                ["API Access", "✗", "✓", "✓"],
                ["Dedicated Support", "✗", "✗", "✓"],
                ["Commission Rate", "15%", "12%", "10%"],
              ].map((row) => (
                <tr key={row[0]} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                    {row[0]}
                  </td>
                  <td className="px-3 py-2 text-foreground">{row[1]}</td>
                  <td className="px-3 py-2 text-foreground">{row[2]}</td>
                  <td className="rounded-r-md px-3 py-2 text-foreground">
                    {row[3]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Create / Edit Plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Plan Name
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Discount for Annual
              </div>
              <input
                className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs"
                placeholder="%"
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-muted-foreground">
              Description
            </div>
            <textarea className="min-h-[70px] w-full rounded-md border border-[#C8D0DC] px-2 py-1 text-xs" />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Price (Monthly)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Price (Yearly)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Platform Commission (%)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Payment Gateway Fee (%)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Minimum Payout (₹)
              </div>
              <input className="h-8 w-full rounded-md border border-[#C8D0DC] px-2 text-xs" />
            </div>
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                Visibility
              </div>
              <div className="space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <label className="flex items-center gap-1">
                  <input type="checkbox" className="h-3 w-3" defaultChecked />
                  <span>Visible to subscribers</span>
                </label>
                <label className="flex items-center gap-1">
                  <input type="checkbox" className="h-3 w-3" />
                  <span>Hidden (special offers)</span>
                </label>
                <label className="flex items-center gap-1">
                  <input type="checkbox" className="h-3 w-3" />
                  <span>Legacy plan only</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              Cancel
            </Button>
            <Button size="sm" className="text-xs">
              Save Plan
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

