"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";

type WebsiteTemplate = {
  id: string;
  page: string;
  lastUpdated: string;
  status: "PUBLISHED" | "DRAFT" | "SCHEDULED" | "ARCHIVED";
};

const websiteTemplates: WebsiteTemplate[] = [
  { id: "home", page: "Home", lastUpdated: "2024-03-01 10:24", status: "PUBLISHED" },
  { id: "about", page: "About", lastUpdated: "2024-02-14 16:10", status: "DRAFT" },
  { id: "contact", page: "Contact", lastUpdated: "2024-01-28 11:05", status: "PUBLISHED" },
  { id: "faq", page: "FAQ", lastUpdated: "2024-02-02 09:30", status: "SCHEDULED" },
];

export default function WebsiteTemplatesPage() {
  const [selected, setSelected] = useState<WebsiteTemplate | null>(
    websiteTemplates[0]
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Website Templates"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management", href: "/templates/website" },
          { label: "Website" },
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-[2fr,3fr]">
        <Card>
          <CardHeader>
            <CardTitle>Pages</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs">
            {websiteTemplates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelected(tpl)}
                className="flex w-full items-center justify-between rounded-md border border-[#C8D0DC] bg-[#F9FAFC] px-3 py-2 text-left text-xs hover:bg-white"
              >
                <div>
                  <div className="font-medium text-foreground">{tpl.page}</div>
                  <div className="text-[11px] text-muted-foreground">
                    Last updated {tpl.lastUpdated}
                  </div>
                </div>
                <StatusBadge status={tpl.status} />
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {selected ? `${selected.page} Page` : "Select a page"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label>
                  Status<span className="ml-0.5 text-[10px] text-red-500">*</span>
                </Label>
                <Select defaultValue={selected?.status ?? "DRAFT"}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PUBLISHED">Published</SelectItem>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                    <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                    <SelectItem value="ARCHIVED">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Last Updated</Label>
                <Input
                  disabled
                  value={selected?.lastUpdated ?? "-"}
                  className="text-[11px]"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>
                Headline<span className="ml-0.5 text-[10px] text-red-500">*</span>
              </Label>
              <Input placeholder="Main headline for the page" />
            </div>
            <div className="space-y-1.5">
              <Label>
                Subheadline / Supporting Copy
              </Label>
              <Textarea rows={3} placeholder="Short supporting message" />
            </div>
            <div className="space-y-1.5">
              <Label>Body Content</Label>
              <Textarea
                rows={6}
                placeholder="Full body text, sections, bullet points, etc."
              />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Primary CTA Label</Label>
                <Input placeholder="e.g. Get Started" />
              </div>
              <div className="space-y-1.5">
                <Label>Primary CTA URL</Label>
                <Input placeholder="/signup" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>SEO Meta Title</Label>
              <Input placeholder="Meta title for search engines" />
            </div>
            <div className="space-y-1.5">
              <Label>SEO Meta Description</Label>
              <Textarea rows={2} placeholder="Short SEO description" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm">
                Preview
              </Button>
              <Button size="sm">Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

