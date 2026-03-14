"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { PageHeader } from "@/components/shared/PageHeader";

type TaskRow = {
  id: string;
  name: string;
  assignee: string;
  platform: string;
  priority: string;
  dueDate: string;
  status: string;
};

const mockTasks: TaskRow[] = [
  {
    id: "TSK001",
    name: "Verify 10 new subscribers",
    assignee: "Rajesh Kumar",
    platform: "All",
    priority: "High",
    dueDate: "18 Mar",
    status: "In Progress",
  },
  {
    id: "TSK002",
    name: "Update Panchang data",
    assignee: "Priya Mehta",
    platform: "Astrology",
    priority: "Medium",
    dueDate: "19 Mar",
    status: "Pending",
  },
  {
    id: "TSK003",
    name: "Review flagged content",
    assignee: "Priya Mehta",
    platform: "All",
    priority: "Low",
    dueDate: "20 Mar",
    status: "Pending",
  },
  {
    id: "TSK004",
    name: "Process refund requests",
    assignee: "Sunita Patel",
    platform: "All",
    priority: "High",
    dueDate: "18 Mar",
    status: "Completed",
  },
];

const columns: ColumnDef<TaskRow>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "Task ID",
  },
  {
    accessorKey: "name",
    header: "Task Name",
  },
  {
    accessorKey: "assignee",
    header: "Assignee",
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => <StatusBadge status={row.getValue("priority")} />,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const task = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(task.id)}
            >
              Copy Task ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Edit Task</DropdownMenuItem>
            <DropdownMenuItem>Assign Staff</DropdownMenuItem>
            <DropdownMenuItem>Change Status</DropdownMenuItem>
            <DropdownMenuItem>Track Progress</DropdownMenuItem>
            <DropdownMenuItem>Delete Task</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function TaskManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Task Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Staff & Task Management", href: "/staff-tasks/staff-management" },
          { label: "Task Management" },
        ]}
        primaryActionLabel="+ Create New Task"
        onPrimaryAction={() => undefined}
      />

      <Card>
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={mockTasks}
            filterColumnAccessor="name"
            filterPlaceholder="Filter tasks by name..."
          />
        </CardContent>
      </Card>
    </div>
  );
}

