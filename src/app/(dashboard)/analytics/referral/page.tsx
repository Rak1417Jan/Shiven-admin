"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ReferralAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Referral Analytics
        </h2>
        <p className="text-sm text-muted-foreground">
          Track referral traffic, conversions, and revenue.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Referral Traffic</CardTitle>
            <CardDescription>Sources and volume of referred users.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center rounded-md border border-dashed text-muted-foreground">
              [Placeholder: Bar chart for referral sources]
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Referral Conversions</CardTitle>
            <CardDescription>Conversion rates from different referral channels.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center rounded-md border border-dashed text-muted-foreground">
              [Placeholder: Funnel chart for conversion rates]
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Referral Revenue</CardTitle>
            <CardDescription>Revenue generated through referral programs.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center rounded-md border border-dashed text-muted-foreground">
              [Placeholder: Revenue graph by referral source]
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Referrers</CardTitle>
          <CardDescription>Identify and reward high-performing referrers.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-md border border-dashed text-muted-foreground">
            [Placeholder: Table for top referrers and their metrics]
          </div>
        </CardContent>
      </Card>

      <div className="text-right">
        <Button variant="outline">Export Referral Data</Button>
      </div>
    </div>
  );
}
