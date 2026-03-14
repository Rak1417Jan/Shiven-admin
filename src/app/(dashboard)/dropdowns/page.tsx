"use client";

import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockDropdownTypes } from "@/data/mock";

type DropdownRow = {
  name: string;
  usedIn: string;
  optionsCount: number;
};

const columns: ColumnDef<DropdownRow>[] = [
  { accessorKey: "name", header: "Dropdown Name" },
  { accessorKey: "usedIn", header: "Used In" },
  { accessorKey: "optionsCount", header: "No. of Options" },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex gap-2 text-xs">
        <Button variant="outline" size="xs">
          Edit
        </Button>
        <Button variant="outline" size="xs">
          Add
        </Button>
        <Button variant="outline" size="xs">
          Reorder
        </Button>
      </div>
    ),
  },
];

export default function DropdownsPage() {
  const rows: DropdownRow[] = useMemo(
    () =>
      mockDropdownTypes.map((d) => ({
        name: d.name,
        usedIn: d.slug ?? "—",
        optionsCount: d.options.length,
      })),
    []
  );

  return (
    <>
      <PageHeader
        title="Dropdown Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Dropdown Management" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Dropdowns</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={rows}
            filterColumnAccessor="name"
            filterPlaceholder="Filter dropdowns..."
          />
          <p className="mt-4 text-xs text-muted-foreground">
            Click &quot;Edit&quot; on a dropdown to manage options. Inline
            add/delete/reorder UI can be implemented here when backend is
            connected.
          </p>
        </CardContent>
      </Card>
    </>
  );
}

