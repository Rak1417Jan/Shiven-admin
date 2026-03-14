"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        breadcrumb={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Reports & Analytics" },
        ]}
      />

      <section className="grid gap-4 md:grid-cols-[2fr,1fr]">
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-muted-foreground">Date Range</span>
            <Select defaultValue="this-month">
              <SelectTrigger className="h-8 w-40 text-xs">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-muted-foreground">Platform</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-8 w-44 text-xs">
                <SelectValue placeholder="All Platforms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="astrology">Astrology</SelectItem>
                <SelectItem value="vastu">Vastu</SelectItem>
                <SelectItem value="poojari">Poojari</SelectItem>
                <SelectItem value="handyman">Handyman</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button variant="outline" size="sm" className="text-xs">
            PDF
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            CSV
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            Excel
          </Button>
          <Button size="sm" className="text-xs">
            Schedule Report
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pb-3">
            <div className="text-xl font-semibold text-foreground">₹42,50,000</div>
            <div className="text-xs font-medium text-[#28A745]">↑ 15% vs last period</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Total Bookings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pb-3">
            <div className="text-xl font-semibold text-foreground">8,450</div>
            <div className="text-xs font-medium text-[#28A745]">↑ 12% vs last period</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              New Customers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 pb-3">
            <div className="text-xl font-semibold text-foreground">1,850</div>
            <div className="text-xs font-medium text-[#28A745]">↑ 18% vs last period</div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
              [Static Placeholder: Line chart for Total Revenue, Platform Commission, Subscriber Payouts]
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Bookings by Platform</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
              [Static Placeholder: Pie chart - Astrology, Vastu, Poojari, Handyman]
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
              [Static Placeholder: Bar chart - New customers, new subscribers, cumulative growth]
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Service Category Popularity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
              [Static Placeholder: Horizontal bar chart - most booked services]
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Subscriber Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-1 text-xs">
                <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Rank
                    </th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Subscriber</th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Jobs</th>
                    <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Revenue</th>
                    <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                      Rating
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      rank: 1,
                      name: "Rajesh Kumar",
                      platform: "Handyman",
                      jobs: 312,
                      revenue: "₹2,34,000",
                      rating: "4.9",
                    },
                    {
                      rank: 2,
                      name: "Dr. Aashish",
                      platform: "Astrology",
                      jobs: 285,
                      revenue: "₹2,12,000",
                      rating: "4.9",
                    },
                    {
                      rank: 3,
                      name: "Pandit Gopal",
                      platform: "Poojari",
                      jobs: 245,
                      revenue: "₹1,85,000",
                      rating: "4.8",
                    },
                    {
                      rank: 4,
                      name: "Dr. Vastu",
                      platform: "Vastu",
                      jobs: 187,
                      revenue: "₹1,42,000",
                      rating: "4.8",
                    },
                  ].map((row) => (
                    <tr key={row.rank} className="bg-white shadow-sm">
                      <td className="rounded-l-md px-3 py-2 font-semibold text-muted-foreground">
                        {row.rank}
                      </td>
                      <td className="px-3 py-2 font-medium text-foreground">
                        {row.name}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.platform}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.jobs}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.revenue}
                      </td>
                      <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                        {row.rating}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Custom Report Builder</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1 text-xs">
                <div className="font-medium text-muted-foreground">Select Metrics</div>
                <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
                  <div className="space-y-1">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-3 w-3" defaultChecked />
                      <span>Revenue</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-3 w-3" defaultChecked />
                      <span>Bookings</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-3 w-3" />
                      <span>Users</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-3 w-3" />
                      <span>Subscriber performance</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <div className="font-medium text-muted-foreground">Group By</div>
                <Tabs defaultValue="platform" className="mt-1">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="platform">Platform</TabsTrigger>
                    <TabsTrigger value="service">Service</TabsTrigger>
                    <TabsTrigger value="location">Location</TabsTrigger>
                    <TabsTrigger value="time">Time</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className="space-y-1 text-xs">
                <div className="font-medium text-muted-foreground">Schedule</div>
                <Select defaultValue="monthly">
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="never">Never</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-[2fr,1fr] text-xs">
              <div className="space-y-1">
                <div className="font-medium text-muted-foreground">Filters</div>
                <div className="rounded-md border border-dashed border-[#C8D0DC] p-3 text-muted-foreground">
                  [Static Placeholder: Filter pills (Platform, Date, Status, Plan, etc.)]
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-medium text-muted-foreground">Email To</div>
                <Input
                  type="email"
                  defaultValue="admin@platform.com"
                  className="h-8 text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" className="text-xs">
                Save Configuration
              </Button>
              <Button size="sm" className="text-xs">
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

