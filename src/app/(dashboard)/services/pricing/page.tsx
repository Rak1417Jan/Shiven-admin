"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PricingRulesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Pricing Rules
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure global and category-specific pricing rules.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Global Pricing</CardTitle>
            <CardDescription>Set default pricing parameters.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="defaultSessionPrice">Default Session Price (INR)</Label>
              <Input id="defaultSessionPrice" type="number" placeholder="500" />
            </div>
            <div>
              <Label htmlFor="defaultHourlyRate">Default Hourly Rate (INR)</Label>
              <Input id="defaultHourlyRate" type="number" placeholder="1000" />
            </div>
            <Button>Save Global Rules</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category-Specific Pricing</CardTitle>
            <CardDescription>Override pricing for specific service categories.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Placeholder for a more complex category pricing table/form */}
            <div className="flex h-[150px] items-center justify-center rounded-md border border-dashed text-muted-foreground">
              Category pricing configurations will go here.
            </div>
            <Button variant="outline">Add Category Rule</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
