"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdvertisingBannersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">
          Advertising Banners
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage advertising banners displayed across the platform.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Homepage Banner 1</CardTitle>
            <CardDescription>Main banner on the platform homepage.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="banner1Image">Image URL</Label>
              <Input id="banner1Image" defaultValue="/images/banner1.jpg" />
            </div>
            <div>
              <Label htmlFor="banner1Link">Target URL</Label>
              <Input id="banner1Link" defaultValue="/promotions/summer-sale" />
            </div>
            <Button>Update Banner</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Page Banner</CardTitle>
            <CardDescription>Banner displayed on service category pages.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="banner2Image">Image URL</Label>
              <Input id="banner2Image" defaultValue="/images/banner-category.jpg" />
            </div>
            <div>
              <Label htmlFor="banner2Link">Target URL</Label>
              <Input id="banner2Link" defaultValue="/services/astrology" />
            </div>
            <Button>Update Banner</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upload New Banner</CardTitle>
            <CardDescription>Add a new advertising banner.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newBannerImage">Image File</Label>
              <Input id="newBannerImage" type="file" />
            </div>
            <div>
              <Label htmlFor="newBannerLink">Target URL</Label>
              <Input id="newBannerLink" placeholder="e.g., /new-campaign" />
            </div>
            <Button>Upload Banner</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
