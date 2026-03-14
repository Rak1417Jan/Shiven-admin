"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">Content</h2>
        <p className="text-sm text-muted-foreground">Banners, FAQs, Panchang overrides</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Banners</CardTitle>
          <p className="text-sm text-muted-foreground">Upload and schedule promotional banners</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <div className="flex h-24 w-40 items-center justify-center rounded border border-dashed bg-muted/50 text-sm text-muted-foreground">
              Banner 1
            </div>
            <Button variant="outline" size="sm" onClick={() => toast.info("Upload (demo)")}>
              + Add banner
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>FAQ</CardTitle>
          <p className="text-sm text-muted-foreground">Manage FAQ items</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="rounded border p-3">Q: How do I book? A: Select astrologer and time slot.</li>
            <li className="rounded border p-3">Q: Payment methods? A: UPI, cards, wallet.</li>
          </ul>
          <Button className="mt-3" variant="outline" size="sm" onClick={() => toast.info("Add FAQ (demo)")}>
            + Add FAQ
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Panchang overrides</CardTitle>
          <p className="text-sm text-muted-foreground">Static overrides for Panchang data</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label>Custom message</Label>
            <Textarea placeholder="Optional override text" rows={2} />
          </div>
          <Button onClick={() => toast.success("Saved (demo)")}>Save</Button>
        </CardContent>
      </Card>
    </div>
  );
}
