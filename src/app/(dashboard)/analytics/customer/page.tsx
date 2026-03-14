"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CustomerAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Customer Analytics
        </h2>
        <p className="text-sm text-muted-foreground">
          Insights into customer growth, behavior, and retention.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>New User Growth</CardTitle>
            <CardDescription>Monthly new customer registrations.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center rounded-md border border-dashed text-muted-foreground">
              [Placeholder: Line chart for new users]
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booking Behavior</CardTitle>
            <CardDescription>Analysis of customer booking patterns.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center rounded-md border border-dashed text-muted-foreground">
              [Placeholder: Bar chart for popular services]
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Retention</CardTitle>
            <CardDescription>Cohort analysis and retention rates.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-32 items-center justify-center rounded-md border border-dashed text-muted-foreground">
              [Placeholder: Retention curve chart]
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Demographics</CardTitle>
          <CardDescription>Demographic breakdown of your customer base.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-md border border-dashed text-muted-foreground">
            [Placeholder: Pie chart for age, location, etc.]
          </div>
        </CardContent>
      </Card>

      <div className="text-right">
        <Button variant="outline">Export Customer Data</Button>
      </div>
    </div>
  );
}
