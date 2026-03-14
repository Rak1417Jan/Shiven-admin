"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function WebsiteContentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Website Content
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage static content, landing pages, and legal documents.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Homepage Hero Section</CardTitle>
            <CardDescription>Edit the main banner and call to action.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="heroTitle">Title</Label>
              <Input id="heroTitle" defaultValue="Discover Your Destiny" />
            </div>
            <div>
              <Label htmlFor="heroSubtitle">Subtitle</Label>
              <Textarea id="heroSubtitle" defaultValue="Connect with expert astrologers, poojaris, and vastu consultants." />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>About Us Page</CardTitle>
            <CardDescription>Update information about the platform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="aboutContent">Content</Label>
              <Textarea id="aboutContent" rows={8} defaultValue="Our mission is to provide authentic spiritual guidance and practical home solutions..." />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Legal Documents</CardTitle>
          <CardDescription>Manage Terms of Service, Privacy Policy, etc.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li className="flex items-center justify-between rounded-md border p-3 text-sm">
              <span>Terms of Service</span>
              <Button variant="outline" size="sm">Edit</Button>
            </li>
            <li className="flex items-center justify-between rounded-md border p-3 text-sm">
              <span>Privacy Policy</span>
              <Button variant="outline" size="sm">Edit</Button>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
