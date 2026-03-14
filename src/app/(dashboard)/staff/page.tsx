"use client";

import { useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/DataTable";
import { PageHeader } from "@/components/shared/PageHeader";
import { SlideDrawer } from "@/components/shared/SlideDrawer";
import { ConfirmModal } from "@/components/shared/ConfirmModal";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockStaff, mockTasks } from "@/data/mock";

type StaffStatus = "ACTIVE" | "INACTIVE";

type StaffRow = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: StaffStatus;
};

type TaskRow = {
  id: string;
  title: string;
  assignedTo: string;
  priority: string;
  dueDate: string;
  status: string;
};

const roleOptions = [
  "Super Admin",
  "Content Manager",
  "Support Executive",
  "Event Coordinator",
  "Developer",
  "Accountant",
  "Moderator",
];

const departmentOptions = [
  "Learning",
  "Events & Activities",
  "CRM",
  "Tech",
  "Finance",
  "Panchang",
  "Resources",
];

const priorityOptions = ["Low", "Medium", "High", "Critical"];

const taskStatusOptions = [
  "Pending",
  "In Progress",
  "Completed",
  "On Hold",
  "Cancelled",
];

const staffColumns: ColumnDef<StaffRow>[] = [
  { accessorKey: "id", header: "Staff ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "department", header: "Department" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusBadge status={row.getValue("status")} />
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex gap-2 text-xs">
        <Button size="xs" variant="outline">
          Edit
        </Button>
        <Button size="xs" variant="destructive">
          Deactivate
        </Button>
      </div>
    ),
  },
];

const taskColumns: ColumnDef<TaskRow>[] = [
  { accessorKey: "id", header: "Task ID" },
  { accessorKey: "assignedTo", header: "Assigned To" },
  { accessorKey: "title", header: "Title" },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => <StatusBadge status={row.getValue("priority")} />,
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
    cell: ({ row }) => {
      const raw = row.getValue("dueDate") as string;
      return (
        <span className="text-xs">
          {format(new Date(raw), "dd MMM yyyy")}
        </span>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
];

export default function StaffPage() {
  const [activeTab, setActiveTab] = useState<"staff" | "tasks">("staff");
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [confirmDeactivateOpen, setConfirmDeactivateOpen] = useState(false);

  const staffRows: StaffRow[] = useMemo(
    () =>
      mockStaff.map((s, i) => ({
        id: s.id,
        name: s.name,
        role: s.role ?? "Super Admin",
        department: (["Learning", "Events & Activities", "CRM"] as const)[i % 3] ?? "Learning",
        status: (s.status === "DEACTIVATED" ? "INACTIVE" : "ACTIVE") as StaffStatus,
      })),
    []
  );

  const taskRows: TaskRow[] = useMemo(
    () =>
      mockTasks.map((t) => ({
        id: t.id,
        title: t.title,
        assignedTo: t.assigneeName,
        priority: t.priority,
        dueDate: t.dueDate,
        status: t.status,
      })),
    []
  );

  return (
    <>
      <PageHeader
        title="Staff & Task Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Staff & Task Management" },
        ]}
        primaryActionLabel={
          activeTab === "staff" ? "Add Staff" : "Add Task"
        }
        onPrimaryAction={() =>
          activeTab === "staff"
            ? setShowAddStaff(true)
            : setShowAddTask(true)
        }
      />

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "staff" | "tasks")}
      >
        <TabsList>
          <TabsTrigger value="staff">Staff List</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>
        <TabsContent value="staff" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Staff List</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={staffColumns}
                data={staffRows}
                filterColumnAccessor="name"
                filterPlaceholder="Search staff by name..."
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="tasks" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={taskColumns}
                data={taskRows}
                filterColumnAccessor="title"
                filterPlaceholder="Search tasks..."
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Staff Drawer */}
      <SlideDrawer
        open={showAddStaff}
        onOpenChange={setShowAddStaff}
        title="Add Staff"
        footer={
          <div className="flex w-full gap-2">
            <Button
              variant="outline"
              className="w-1/2"
              type="button"
              onClick={() => setShowAddStaff(false)}
            >
              Cancel
            </Button>
            <Button className="w-1/2" type="button">
              Save Staff
            </Button>
          </div>
        }
      >
        <form className="space-y-4">
          <div className="space-y-2">
            <Label>
              Name<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input placeholder="Full name" />
          </div>
          <div className="space-y-2">
            <Label>
              Email<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input type="email" placeholder="name@example.com" />
          </div>
          <div className="space-y-2">
            <Label>
              Phone<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input placeholder="+91 98765 43210" />
          </div>
          <div className="space-y-2">
            <Label>
              Role<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {roleOptions.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>
              Department<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                {departmentOptions.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select defaultValue="ACTIVE">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </form>
      </SlideDrawer>

      {/* Add Task Modal (simple dialog-style) */}
      <SlideDrawer
        open={showAddTask}
        onOpenChange={setShowAddTask}
        title="Add Task"
        footer={
          <div className="flex w-full gap-2">
            <Button
              variant="outline"
              className="w-1/2"
              type="button"
              onClick={() => setShowAddTask(false)}
            >
              Cancel
            </Button>
            <Button className="w-1/2" type="button">
              Save Task
            </Button>
          </div>
        }
      >
        <form className="space-y-4">
          <div className="space-y-2">
            <Label>
              Title<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input placeholder="Task title" />
          </div>
          <div className="space-y-2">
            <Label>
              Assign To<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select staff" />
              </SelectTrigger>
              <SelectContent>
                {staffRows.map((s) => (
                  <SelectItem key={s.id} value={s.name}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>
              Priority<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Select defaultValue="Medium">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priorityOptions.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>
              Due Date<span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input type="date" />
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Input placeholder="Short description" />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select defaultValue="Pending">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {taskStatusOptions.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>
      </SlideDrawer>

      <ConfirmModal
        open={confirmDeactivateOpen}
        title="Deactivate staff member?"
        message="Are you sure you want to deactivate this staff member? They will immediately lose access to the admin panel."
        confirmLabel="Deactivate"
        onConfirm={() => setConfirmDeactivateOpen(false)}
        onCancel={() => setConfirmDeactivateOpen(false)}
      />
    </>
  );
}

