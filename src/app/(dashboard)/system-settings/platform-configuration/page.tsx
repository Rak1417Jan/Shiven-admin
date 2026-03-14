"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export default function PlatformConfigurationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Platform Configuration
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage platform-wide settings and general configurations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>Basic platform information and global toggles.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="platformName">Platform Name</Label>
            <Input id="platformName" defaultValue="Astro Platform" />
          </div>
          <div>
            <Label htmlFor="contactEmail">Contact Email</Label>
            <Input id="contactEmail" defaultValue="support@astroplatform.com" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
            <Switch id="maintenanceMode" />
          </div>
          <Button onClick={() => toast.success("General settings saved (demo)")}>Save General Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Management Settings</CardTitle>
          <CardDescription>Settings related to user registration and access.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="allowNewRegistrations">Allow New User Registrations</Label>
            <Switch id="allowNewRegistrations" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="emailVerification">Require Email Verification</Label>
            <Switch id="emailVerification" defaultChecked />
          </div>
          <Button onClick={() => toast.success("User management settings saved (demo)")}>Save User Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}
