"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { StatusBadge } from "@/components/shared/StatusBadge";

type FormRow = {
  id: string;
  name: string;
  fieldsCount: number;
  submissions: number;
  status: string;
};

const rows: FormRow[] = [
  {
    id: "F-101",
    name: "Subscriber Onboarding",
    fieldsCount: 12,
    submissions: 284,
    status: "Active",
  },
  {
    id: "F-102",
    name: "Feedback - Learning Module",
    fieldsCount: 8,
    submissions: 143,
    status: "Draft",
  },
  {
    id: "F-103",
    name: "Event Registration",
    fieldsCount: 10,
    submissions: 392,
    status: "Active",
  },
];

const fieldTypeOptions = [
  "Text",
  "Email",
  "Phone",
  "Date",
  "Dropdown",
  "Radio",
  "Checkbox",
  "Textarea",
  "File Upload",
  "Rating",
];

const columns: ColumnDef<FormRow>[] = [
  { accessorKey: "name", header: "Form Name" },
  { accessorKey: "fieldsCount", header: "Fields Count" },
  { accessorKey: "submissions", header: "Submissions" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex gap-2 text-xs">
        <Button size="xs" variant="outline">
          Edit
        </Button>
        <Button size="xs" variant="outline">
          View Submissions
        </Button>
      </div>
    ),
  },
];

type BuilderField = {
  id: string;
  label: string;
  type: string;
};

export default function TemplatesFormsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fields] = useState<BuilderField[]>([
    { id: "1", label: "Full Name", type: "Text" },
    { id: "2", label: "Email Address", type: "Email" },
  ]);

  return (
    <>
      <PageHeader
        title="Templates – Forms"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Templates Management", href: "/templates/forms" },
          { label: "Forms" },
        ]}
        primaryActionLabel="Create Form"
        onPrimaryAction={() => setDrawerOpen(true)}
      />

      <Card>
        <CardHeader>
          <CardTitle>Form Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter forms..."
          />
        </CardContent>
      </Card>

      <SlideDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Form Builder (static UI)"
        footer={
          <div className="flex w-full gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-1/2"
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button type="button" className="w-1/2">
              Save Form
            </Button>
          </div>
        }
      >
        <div className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <Label>
              Form Name<span className="ml-0.5 text-[10px] text-red-500">*</span>
            </Label>
            <Input placeholder="e.g. Subscriber Feedback Form" />
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr,2fr]">
            <div className="space-y-2">
              <div className="rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-2">
                <p className="mb-2 text-[11px] font-medium">
                  Field Types
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {fieldTypeOptions.map((ft) => (
                    <button
                      key={ft}
                      type="button"
                      className="rounded-full bg-white px-2 py-1 text-[11px] shadow-sm"
                    >
                      {ft}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Click a field type to append it to the preview list (static in
                  this demo).
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-medium text-muted-foreground">
                Preview
              </p>
              <div className="space-y-2 rounded-md border border-[#C8D0DC] bg-[#F9FAFC] p-3">
                {fields.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between rounded-md border border-dashed border-[#C8D0DC] bg-white px-2 py-1.5"
                  >
                    <span className="text-[11px]">
                      {f.label}{" "}
                      <span className="text-[10px] text-muted-foreground">
                        ({f.type})
                      </span>
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      drag
                    </span>
                  </div>
                ))}
                {fields.length === 0 && (
                  <p className="text-[11px] text-muted-foreground">
                    No fields yet. Choose a field type to add one.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </SlideDrawer>
    </>
  );
}

