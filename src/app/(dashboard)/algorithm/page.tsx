"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AlgorithmPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Algorithm Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Algorithm" },
        ]}
      />

      <p className="text-sm text-muted-foreground">Configure matching, recommendation, and prediction algorithms.</p>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Astrology Matching Algorithm</CardTitle>
            <p className="text-[11px] text-muted-foreground">Current Version: v2.5 · Last Updated: 10 Mar 2024</p>
          </CardHeader>
          <CardContent className="space-y-1 text-xs">
            <div>Parameters: Guna Milan Weight 60%, Manglik Consideration Enabled, Nakshatra Compatibility Enabled</div>
            <Button size="sm" variant="outline" className="mt-2 text-xs">Configure</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Handyman Recommendation Algorithm</CardTitle>
            <p className="text-[11px] text-muted-foreground">Current Version: v1.8 · Last Updated: 05 Mar 2024</p>
          </CardHeader>
          <CardContent className="space-y-1 text-xs">
            <div>Distance 40%, Rating 30%, Price 20%, Availability 10%</div>
            <Button size="sm" variant="outline" className="mt-2 text-xs">Configure</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Vastu Direction Algorithm</CardTitle>
            <p className="text-[11px] text-muted-foreground">Current Version: v2.0</p>
          </CardHeader>
          <CardContent>
            <Button size="sm" variant="outline" className="text-xs">Configure</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Poojari Matching Algorithm</CardTitle>
            <p className="text-[11px] text-muted-foreground">Current Version: v1.5</p>
          </CardHeader>
          <CardContent>
            <Button size="sm" variant="outline" className="text-xs">Configure</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Algorithm Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Algorithm</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Accuracy</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Speed</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">User Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Astrology Matching", accuracy: "94%", speed: "0.8s", satisfaction: "4.8/5" },
                { name: "Handyman Recommendation", accuracy: "89%", speed: "0.5s", satisfaction: "4.6/5" },
                { name: "Vastu Direction", accuracy: "92%", speed: "0.3s", satisfaction: "4.7/5" },
              ].map((row) => (
                <tr key={row.name} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.accuracy}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.speed}</td>
                  <td className="rounded-r-md px-3 py-2 text-muted-foreground">{row.satisfaction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
