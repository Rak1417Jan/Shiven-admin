"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function MythsFactsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Myths & Facts
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage articles and content distinguishing common myths from established facts in various services.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Myth: All Gemstones Work Instantly</CardTitle>
            <CardDescription>Fact: Gemstone effects are gradual and vary by individual.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="myth1Title">Myth Title</Label>
              <Input id="myth1Title" defaultValue="Myth: All Gemstones Work Instantly" />
            </div>
            <div>
              <Label htmlFor="myth1Fact">Fact Details</Label>
              <Textarea id="myth1Fact" rows={4} defaultValue="The efficacy of gemstones is a complex interplay of astrological alignment and individual resonance. Effects manifest over time and require consistent wearing..." />
            </div>
            <Button>Edit Entry</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fact: Vastu Enhances Well-being</CardTitle>
            <CardDescription>Vastu principles optimize energy flow for positive living.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="fact1Title">Fact Title</Label>
              <Input id="fact1Title" defaultValue="Fact: Vastu Enhances Well-being" />
            </div>
            <div>
              <Label htmlFor="fact1Details">Details</Label>
              <Textarea id="fact1Details" rows={4} defaultValue="Proper Vastu alignment in homes and offices can significantly improve harmony, health, and prosperity by balancing the five elements and directional energies..." />
            </div>
            <Button>Edit Entry</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add New Myth or Fact</CardTitle>
            <CardDescription>Contribute to the knowledge base.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newEntryType">Entry Type</Label>
              <Input id="newEntryType" placeholder="Myth or Fact" />
            </div>
            <div>
              <Label htmlFor="newEntryTitle">Title</Label>
              <Input id="newEntryTitle" placeholder="e.g., Myth: Black Cats are Bad Luck" />
            </div>
            <div>
              <Label htmlFor="newEntryContent">Content</Label>
              <Textarea id="newEntryContent" rows={4} placeholder="Elaborate on the myth or fact..." />
            </div>
            <Button>Add Entry</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
