"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContributionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Contributions"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Contributions" },
        ]}
      />
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Contributions Overview</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Track user contributions across platforms. Static UI — connect to data when ready.
        </CardContent>
      </Card>
    </div>
  );
}
