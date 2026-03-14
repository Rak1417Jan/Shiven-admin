"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function NotificationSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Notification Settings
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure notification preferences for various platform events.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Global Notification Preferences</CardTitle>
          <CardDescription>Control which types of notifications are sent.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications">Email Notifications</Label>
            <Switch id="email-notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="sms-notifications">SMS Notifications</Label>
            <Switch id="sms-notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="inapp-notifications">In-App Notifications</Label>
            <Switch id="inapp-notifications" defaultChecked />
          </div>
          <Button onClick={() => toast.success("Global notification settings saved (demo)")}>Save Global Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Event-Specific Notifications</CardTitle>
          <CardDescription>Customize notifications for specific events.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="notificationEvent">Select Event</Label>
            <Select defaultValue="new_booking">
              <SelectTrigger id="notificationEvent" className="w-full">
                <SelectValue placeholder="Select an event" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new_booking">New Booking</SelectItem>
                <SelectItem value="payout_request">Payout Request</SelectItem>
                <SelectItem value="new_enquiry">New Enquiry</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="event-email">Send Email</Label>
            <Switch id="event-email" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="event-sms">Send SMS</Label>
            <Switch id="event-sms" />
          </div>
          <Button onClick={() => toast.success("Event notification settings saved (demo)")}>Save Event Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}
