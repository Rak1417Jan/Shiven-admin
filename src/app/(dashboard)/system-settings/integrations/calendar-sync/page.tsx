"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export default function CalendarSyncIntegrationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Calendar Sync Integration
        </h2>
        <p className="text-sm text-muted-foreground">
          Integrate with external calendar services for booking management.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Google Calendar Integration</CardTitle>
          <CardDescription>Connect with Google Calendar for provider and customer scheduling.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="googleClientId">Client ID</Label>
            <Input id="googleClientId" type="password" defaultValue="YOUR_GOOGLE_CLIENT_ID" />
          </div>
          <div>
            <Label htmlFor="googleClientSecret">Client Secret</Label>
            <Input id="googleClientSecret" type="password" defaultValue="YOUR_GOOGLE_CLIENT_SECRET" />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="google-sync-enable" defaultChecked />
            <Label htmlFor="google-sync-enable">Enable Google Calendar Sync</Label>
          </div>
          <Button onClick={() => toast.success("Google Calendar settings saved (demo)")}>Save Google Calendar Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Outlook Calendar Integration</CardTitle>
          <CardDescription>Connect with Outlook Calendar for provider and customer scheduling.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="outlookClientId">Client ID</Label>
            <Input id="outlookClientId" type="password" defaultValue="YOUR_OUTLOOK_CLIENT_ID" />
          </div>
          <div>
            <Label htmlFor="outlookClientSecret">Client Secret</Label>
            <Input id="outlookClientSecret" type="password" defaultValue="YOUR_OUTLOOK_CLIENT_SECRET" />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="outlook-sync-enable" />
            <Label htmlFor="outlook-sync-enable">Enable Outlook Calendar Sync</Label>
          </div>
          <Button onClick={() => toast.success("Outlook Calendar settings saved (demo)")}>Save Outlook Calendar Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}
