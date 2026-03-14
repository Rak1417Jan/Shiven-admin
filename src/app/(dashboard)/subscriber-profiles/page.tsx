"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function SubscriberProfilesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriber Profile Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Subscriber Profile Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Subscribers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
            <select className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2">
              <option>All Platforms</option>
              <option>Astrology</option>
              <option>Vastu</option>
              <option>Poojari</option>
              <option>Handyman</option>
            </select>
            <input
              className="h-8 flex-1 min-w-[180px] rounded-md border border-[#C8D0DC] px-2 text-xs"
              placeholder="Search by name, ID, phone, email..."
            />
            <select className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2">
              <option>Status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Suspended</option>
            </select>
            <select className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2">
              <option>Verification</option>
              <option>Verified</option>
              <option>Pending</option>
            </select>
            <select className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2">
              <option>Subscription Plan</option>
              <option>Basic</option>
              <option>Pro</option>
              <option>Premium</option>
            </select>
            <select className="h-8 rounded-md border border-[#C8D0DC] bg-white px-2">
              <option>Date Joined</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-1 text-xs">
              <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    ID
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Photo
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Name
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Platform
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Specialization
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Status
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Verification
                  </th>
                  <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Plan
                  </th>
                  <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "SUB001",
                    name: "Dr. Aashish Sharma",
                    platform: "Astrology",
                    specialization: "Vedic Astrology",
                    status: "Active",
                    verification: "Verified",
                    plan: "Premium",
                    joined: "15 Jan 24",
                  },
                  {
                    id: "SUB002",
                    name: "Pandit Gopal",
                    platform: "Poojari",
                    specialization: "Vedic Rituals",
                    status: "Active",
                    verification: "Verified",
                    plan: "Pro",
                    joined: "20 Jan 24",
                  },
                  {
                    id: "SUB003",
                    name: "Dr. Vastu Sharma",
                    platform: "Vastu",
                    specialization: "Residential Vastu",
                    status: "Active",
                    verification: "Pending",
                    plan: "Basic",
                    joined: "10 Mar 24",
                  },
                  {
                    id: "SUB004",
                    name: "Rajesh Kumar",
                    platform: "Handyman",
                    specialization: "Plumbing",
                    status: "Active",
                    verification: "Verified",
                    plan: "Premium",
                    joined: "05 Feb 24",
                  },
                  {
                    id: "SUB005",
                    name: "Astro Aditya",
                    platform: "Astrology",
                    specialization: "Numerology",
                    status: "Suspended",
                    verification: "Verified",
                    plan: "Basic",
                    joined: "01 Jan 24",
                  },
                ].map((row) => (
                  <tr key={row.id} className="cursor-pointer bg-white shadow-sm">
                    <td className="rounded-l-md px-3 py-2 text-muted-foreground">
                      {row.id}
                    </td>
                    <td className="px-3 py-2">
                      <div className="h-7 w-7 rounded-full bg-[#E2E8F0]" />
                    </td>
                    <td className="px-3 py-2 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.platform}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.specialization}
                    </td>
                    <td className="px-3 py-2">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-3 py-2">
                      <StatusBadge status={row.verification} />
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.plan}
                    </td>
                    <td className="rounded-r-md px-3 py-2 text-muted-foreground">
                      {row.joined}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Subscriber Detail</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-[#E2E8F0]" />
            <div>
              <div className="text-sm font-semibold text-foreground">
                Dr. Aashish Sharma
              </div>
              <div className="text-[11px] text-muted-foreground">
                Vedic Astrology · Astrology Platform
              </div>
              <div className="mt-1 text-[11px] text-muted-foreground">
                ID: SUB001 · Premium Plan
              </div>
            </div>
          </div>

          <Tabs defaultValue="profile" className="mt-2">
            <TabsList className="mb-3 grid w-full grid-cols-6 text-[11px]">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="subscription">Subscription</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="activity">Activity Log</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Personal Details
                </div>
                <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                  <div>Name: Dr. Aashish Sharma</div>
                  <div>Email: aashish@example.com</div>
                  <div>Phone: +91 98765 43210</div>
                  <div>DOB: 12 Jan 1985</div>
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Business Details
                </div>
                <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                  <div>Business Name: Astro Insights</div>
                  <div>GST: 27ABCDE1234F1Z5</div>
                  <div>License: REG-ASTRO-2024-001</div>
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Address
                </div>
                <div className="mt-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                  <div>Mumbai, Maharashtra, India</div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Verification Documents
                </div>
                <div className="mt-1 space-y-1 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                  <div className="flex items-center justify-between">
                    <span>ID Proof</span>
                    <button className="text-[11px] font-medium text-primary">
                      View
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Certificate</span>
                    <button className="text-[11px] font-medium text-primary">
                      View
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Address Proof</span>
                    <button className="text-[11px] font-medium text-primary">
                      View
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Performance Snapshot
                </div>
                <div className="mt-1 grid grid-cols-2 gap-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Total Jobs
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      245
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Avg. Rating
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      4.9
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Completion Rate
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      98%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Response Time
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      15 min
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Monthly Earnings
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      ₹24,500
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


