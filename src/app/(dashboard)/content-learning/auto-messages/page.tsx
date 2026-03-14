"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export default function AutoMessagesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Auto Messages
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure automated email and SMS messages for various platform events.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Welcome Message</CardTitle>
            <CardDescription>Sent to new users upon registration.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="welcomeSubject">Subject</Label>
              <Input id="welcomeSubject" defaultValue="Welcome to Astro Platform!" />
            </div>
            <div>
              <Label htmlFor="welcomeBody">Message Content</Label>
              <Textarea id="welcomeBody" rows={5} defaultValue="Dear [User Name], welcome to our platform..." />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="welcome-enable" defaultChecked />
              <Label htmlFor="welcome-enable">Enable Auto Message</Label>
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booking Confirmation</CardTitle>
            <CardDescription>Sent after a booking is successfully made.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="bookingSubject">Subject</Label>
              <Input id="bookingSubject" defaultValue="Your Booking is Confirmed!" />
            </div>
            <div>
              <Label htmlFor="bookingBody">Message Content</Label>
              <Textarea id="bookingBody" rows={5} defaultValue="Hi [Customer Name], your booking with [Provider Name] is confirmed..." />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="booking-enable" defaultChecked />
              <Label htmlFor="booking-enable">Enable Auto Message</Label>
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
