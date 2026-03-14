"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ApiIntegrationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          API Integrations
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage API keys and settings for external service integrations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Public API Access</CardTitle>
          <CardDescription>Generate and manage API keys for external applications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="apiKey">API Key</Label>
            <Input id="apiKey" type="password" defaultValue="" placeholder="Your API key will appear here" readOnly />
          </div>
          <Button onClick={() => toast.success("New API key generated (demo)")}>Generate New Key</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Webhook Endpoints</CardTitle>
          <CardDescription>Configure webhook URLs for real-time data notifications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="webhookUrl">Endpoint URL</Label>
            <Input id="webhookUrl" defaultValue="https://your-external-app.com/webhook" />
          </div>
          <div>
            <Label htmlFor="webhookSecret">Signing Secret</Label>
            <Input id="webhookSecret" type="password" defaultValue="Your API key will appear here" />
          </div>
          <Button onClick={() => toast.success("Webhook endpoint saved (demo)")}>Save Webhook</Button>
        </CardContent>
      </Card>
    </div>
  );
}
