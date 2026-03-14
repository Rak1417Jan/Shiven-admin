"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RightWrongPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Right & Wrong
        </h2>
        <p className="text-sm text-muted-foreground">
          Provide guidance on correct and incorrect practices within the platform&apos;s services.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Astrology Ethics</CardTitle>
            <CardDescription>Guidelines for ethical astrological consultations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="ethicsTitle">Section Title</Label>
              <Input id="ethicsTitle" defaultValue="Client Confidentiality" />
            </div>
            <div>
              <Label htmlFor="ethicsContent">Content</Label>
              <Textarea id="ethicsContent" rows={5} defaultValue="Astrologers must maintain strict confidentiality regarding client information and readings. Sharing personal details or predictions without consent is strictly prohibited." />
            </div>
            <Button>Edit Guidelines</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Service Provider Best Practices</CardTitle>
            <CardDescription>Recommendations for high-quality service delivery.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="bestPracticesTitle">Section Title</Label>
              <Input id="bestPracticesTitle" defaultValue="Timeliness and Professionalism" />
            </div>
            <div>
              <Label htmlFor="bestPracticesContent">Content</Label>
              <Textarea id="bestPracticesContent" rows={5} defaultValue="Service providers are expected to adhere to scheduled booking times and maintain a professional demeanor. Punctuality and clear communication are key." />
            </div>
            <Button>Edit Guidelines</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add New Guideline</CardTitle>
            <CardDescription>Define a new right or wrong practice.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newGuidelineTitle">Guideline Title</Label>
              <Input id="newGuidelineTitle" placeholder="e.g., Refund Policy Adherence" />
            </div>
            <div>
              <Label htmlFor="newGuidelineContent">Details</Label>
              <Textarea id="newGuidelineContent" rows={4} placeholder="Describe the right or wrong practice..." />
            </div>
            <Button>Add Guideline</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
