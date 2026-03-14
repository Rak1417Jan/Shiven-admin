"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function PracticeGuidesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Practice Guides
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage guides and tutorials for service providers and users on platform usage and best practices.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Onboarding Guide for New Astrologers</CardTitle>
            <CardDescription>A step-by-step guide for new astrologers joining the platform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="guide1Title">Guide Title</Label>
              <Input id="guide1Title" defaultValue="Onboarding Guide for New Astrologers" />
            </div>
            <div>
              <Label htmlFor="guide1Content">Content</Label>
              <Textarea id="guide1Content" rows={5} defaultValue="This guide will walk you through setting up your profile, managing your schedule, and taking your first booking..." />
            </div>
            <Button>Edit Guide</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maximizing Your Earnings as a Service Provider</CardTitle>
            <CardDescription>Tips and strategies for providers to optimize their income.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="guide2Title">Guide Title</Label>
              <Input id="guide2Title" defaultValue="Maximizing Your Earnings as a Service Provider" />
            </div>
            <div>
              <Label htmlFor="guide2Content">Content</Label>
              <Textarea id="guide2Content" rows={5} defaultValue="Learn about pricing strategies, promoting your services, and engaging with clients to increase your bookings and ratings..." />
            </div>
            <Button>Edit Guide</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Create New Practice Guide</CardTitle>
            <CardDescription>Add a new guide or tutorial for the platform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newGuideTitle">Guide Title</Label>
              <Input id="newGuideTitle" placeholder="e.g., How to Use the Booking System" />
            </div>
            <div>
              <Label htmlFor="newGuideAudience">Target Audience</Label>
              <Input id="newGuideAudience" placeholder="e.g., Customers, Providers" />
            </div>
            <div>
              <Label htmlFor="newGuideContent">Content</Label>
              <Textarea id="newGuideContent" rows={4} placeholder="Write the guide content here..." />
            </div>
            <Button>Add Guide</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
