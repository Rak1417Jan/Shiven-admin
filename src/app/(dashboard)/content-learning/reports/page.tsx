"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Reports
        </h2>
        <p className="text-sm text-muted-foreground">
          Generate and view various platform reports.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Daily Sales Report</CardTitle>
            <CardDescription>Generate a report of daily sales and revenue.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button>Generate Report</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Provider Performance Report</CardTitle>
            <CardDescription>View performance metrics for service providers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button>Generate Report</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Activity Report</CardTitle>
            <CardDescription>Track customer engagement and booking behavior.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button>Generate Report</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
