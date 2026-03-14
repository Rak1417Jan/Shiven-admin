"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const [commission, setCommission] = useState("20");
  const [platformFee, setPlatformFee] = useState("25");
  const [gst, setGst] = useState("18");
  const [minPayout, setMinPayout] = useState("500");
  const [payoutCycle, setPayoutCycle] = useState("weekly");
  const [aiEnabled, setAiEnabled] = useState(true);
  const [googleOAuth, setGoogleOAuth] = useState(true);
  const [registrationsOpen, setRegistrationsOpen] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSave = () => {
    toast.success("Settings saved (demo)");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-sm text-muted-foreground">Platform commission, fees, and feature flags</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Commission & fees</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Platform commission %</Label>
              <Input
                type="number"
                value={commission}
                onChange={(e) => setCommission(e.target.value)}
              />
            </div>
            <div>
              <Label>Platform fee (flat ₹)</Label>
              <Input
                type="number"
                value={platformFee}
                onChange={(e) => setPlatformFee(e.target.value)}
              />
            </div>
            <div>
              <Label>GST rate %</Label>
              <Input type="number" value={gst} onChange={(e) => setGst(e.target.value)} />
            </div>
            <div>
              <Label>Minimum payout amount (₹)</Label>
              <Input
                type="number"
                value={minPayout}
                onChange={(e) => setMinPayout(e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label>Payout cycle</Label>
            <Select value={payoutCycle} onValueChange={setPayoutCycle}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="on_demand">On demand</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Feature flags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>AI features enabled</Label>
            <Switch checked={aiEnabled} onCheckedChange={setAiEnabled} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Google OAuth enabled</Label>
            <Switch checked={googleOAuth} onCheckedChange={setGoogleOAuth} />
          </div>
          <div className="flex items-center justify-between">
            <Label>New registrations open</Label>
            <Switch checked={registrationsOpen} onCheckedChange={setRegistrationsOpen} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Maintenance mode</Label>
            <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification templates</CardTitle>
          <p className="text-sm text-muted-foreground">Read-only preview</p>
        </CardHeader>
        <CardContent>
          <pre className="overflow-auto rounded bg-muted p-3 text-xs">
            {JSON.stringify({ email: "booking_confirmation", sms: "otp_verify" }, null, 2)}
          </pre>
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save settings</Button>
    </div>
  );
}
