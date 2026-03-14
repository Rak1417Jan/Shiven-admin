"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function EmailServiceIntegrationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Email Service Integration
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure settings for email sending services like SendGrid or Resend.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>SendGrid Settings</CardTitle>
          <CardDescription>Configure your SendGrid API key and sender information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="sendgridApiKey">API Key</Label>
            <Input id="sendgridApiKey" type="password" defaultValue="SG.XXXXXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="sendgridSenderEmail">Sender Email</Label>
            <Input id="sendgridSenderEmail" defaultValue="no-reply@yourplatform.com" />
          </div>
          <Button onClick={() => toast.success("SendGrid settings saved (demo)")}>Save SendGrid Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resend Settings</CardTitle>
          <CardDescription>Configure your Resend API key and sender information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="resendApiKey">API Key</Label>
            <Input id="resendApiKey" type="password" defaultValue="re_XXXXXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="resendSenderEmail">Sender Email</Label>
            <Input id="resendSenderEmail" defaultValue="support@yourplatform.com" />
          </div>
          <Button onClick={() => toast.success("Resend settings saved (demo)")}>Save Resend Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Default Email Service</CardTitle>
          <CardDescription>Select the primary email sending service for the platform.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="defaultEmailService">Default Service</Label>
            <Select defaultValue="sendgrid">
              <SelectTrigger id="defaultEmailService" className="w-[180px]">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sendgrid">SendGrid</SelectItem>
                <SelectItem value="resend">Resend</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => toast.success("Default email service saved (demo)")}>Save Default Service</Button>
        </CardContent>
      </Card>
    </div>
  );
}
