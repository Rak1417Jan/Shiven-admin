"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RemediesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Remedies
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage and provide information on various astrological and spiritual remedies.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Gemstone Recommendations</CardTitle>
            <CardDescription>Guidance on suitable gemstones for astrological benefits.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="gemstoneName">Gemstone Name</Label>
              <Input id="gemstoneName" defaultValue="Blue Sapphire (Neelam)" />
            </div>
            <div>
              <Label htmlFor="gemstoneBenefits">Benefits</Label>
              <Textarea id="gemstoneBenefits" rows={4} defaultValue="Known to bring wealth, health, and happiness. Associated with Saturn." />
            </div>
            <Button>Edit Remedy</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pooja & Mantra Remedies</CardTitle>
            <CardDescription>Details on specific poojas and mantras for various issues.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="poojaName">Pooja/Mantra Name</Label>
              <Input id="poojaName" defaultValue="Mahamrityunjaya Mantra Jaap" />
            </div>
            <div>
              <Label htmlFor="poojaPurpose">Purpose</Label>
              <Textarea id="poojaPurpose" rows={4} defaultValue="For health, longevity, and to ward off untimely death." />
            </div>
            <Button>Edit Remedy</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add New Remedy</CardTitle>
            <CardDescription>Document a new astrological or spiritual remedy.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newRemedyType">Remedy Type</Label>
              <Input id="newRemedyType" placeholder="e.g., Gemstone, Mantra, Fasting" />
            </div>
            <div>
              <Label htmlFor="newRemedyName">Remedy Name</Label>
              <Input id="newRemedyName" placeholder="e.g., Rudrabhishek Pooja" />
            </div>
            <div>
              <Label htmlFor="newRemedyDescription">Description/Benefits</Label>
              <Textarea id="newRemedyDescription" rows={4} placeholder="Explain the remedy and its benefits..." />
            </div>
            <Button>Add Remedy</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
