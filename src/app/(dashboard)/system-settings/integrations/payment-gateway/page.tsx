"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function PaymentGatewayIntegrationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Payment Gateway Integration
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure settings for payment processing providers like Razorpay or Stripe.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Razorpay Settings</CardTitle>
          <CardDescription>Configure your Razorpay API keys and webhook.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="razorpayKeyId">Key ID</Label>
            <Input id="razorpayKeyId" type="password" defaultValue="rzp_test_XXXXXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="razorpayKeySecret">Key Secret</Label>
            <Input id="razorpayKeySecret" type="password" defaultValue="XXXXXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="razorpayWebhookSecret">Webhook Secret</Label>
            <Input id="razorpayWebhookSecret" type="password" defaultValue="wh_XXXXXXXXXXXX" />
          </div>
          <Button onClick={() => toast.success("Razorpay settings saved (demo)")}>Save Razorpay Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stripe Settings</CardTitle>
          <CardDescription>Configure your Stripe API keys and webhook.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="stripePublicKey">Publishable Key</Label>
            <Input id="stripePublicKey" type="password" defaultValue="pk_test_XXXXXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="stripeSecretKey">Secret Key</Label>
            <Input id="stripeSecretKey" type="password" defaultValue="sk_test_XXXXXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="stripeWebhookSecret">Webhook Secret</Label>
            <Input id="stripeWebhookSecret" type="password" defaultValue="wh_XXXXXXXXXXXX" />
          </div>
          <Button onClick={() => toast.success("Stripe settings saved (demo)")}>Save Stripe Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Default Payment Gateway</CardTitle>
          <CardDescription>Select the primary payment gateway for the platform.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="defaultGateway">Default Gateway</Label>
            <Select defaultValue="razorpay">
              <SelectTrigger id="defaultGateway" className="w-[180px]">
                <SelectValue placeholder="Select a gateway" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="razorpay">Razorpay</SelectItem>
                <SelectItem value="stripe">Stripe</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => toast.success("Default payment gateway saved (demo)")}>Save Default Gateway</Button>
        </CardContent>
      </Card>
    </div>
  );
}
