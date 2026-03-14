"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function TagsLabelsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Tags & Labels
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage tags and labels for services, content, and providers.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Service Tags</CardTitle>
            <CardDescription>Manage tags for service listings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge>Astrology</Badge>
              <Badge>Vastu</Badge>
              <Badge>Pooja</Badge>
              <Badge>Home Repair</Badge>
            </div>
            <div>
              <Label htmlFor="newServiceTag">Add New Service Tag</Label>
              <div className="flex gap-2">
                <Input id="newServiceTag" placeholder="e.g., career, marriage" />
                <Button>Add</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content Labels</CardTitle>
            <CardDescription>Manage labels for learning content and blogs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge>Beginner</Badge>
              <Badge>Advanced</Badge>
              <Badge>Mythology</Badge>
            </div>
            <div>
              <Label htmlFor="newContentLabel">Add New Content Label</Label>
              <div className="flex gap-2">
                <Input id="newContentLabel" placeholder="e.g., video, article" />
                <Button>Add</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
