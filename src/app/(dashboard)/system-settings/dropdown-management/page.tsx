"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/auth";
import {
  listDropdowns,
  getDropdownItems,
  addDropdownItem,
  updateDropdownItem,
  createDropdownCategory,
} from "@/lib/api/admin/dropdowns";
import type { DropdownCategory, DropdownItem } from "@/lib/api/admin/dropdowns";
import { SlideDrawer } from "@/components/shared/SlideDrawer";

type CategoryRow = { id: string; categoryId: string; name: string; platform: string; count: number; updated: string };

export default function DropdownManagementPage() {
  const { token } = useAuthStore();
  const [rows, setRows] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [itemsDrawerOpen, setItemsDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<{ id: string; categoryId: string; name: string } | null>(null);
  const [items, setItems] = useState<DropdownItem[]>([]);
  const [itemsLoading, setItemsLoading] = useState(false);
  const [newItemLabel, setNewItemLabel] = useState("");
  const [newItemValue, setNewItemValue] = useState("");
  const [addItemSaving, setAddItemSaving] = useState(false);
  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const [newCategoryId, setNewCategoryId] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [createCategorySaving, setCreateCategorySaving] = useState(false);

  const loadCategories = async () => {
    if (!token) return;
    setLoading(true);
    const res = await listDropdowns(token);
    if (res.success && res.data) {
      const d = res.data as { items?: DropdownCategory[]; categories?: DropdownCategory[] };
      const list = d.items ?? d.categories ?? [];
      setRows(
        list.map((c: DropdownCategory) => ({
          id: c.id ?? c.categoryId ?? "",
          categoryId: c.categoryId ?? c.id ?? "",
          name: c.name ?? "",
          platform: c.platform ?? "All",
          count: c.itemCount ?? 0,
          updated: c.updatedAt ? new Date(c.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—",
        })),
      );
    } else {
      setRows([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (token) loadCategories();
  }, [token]);

  const openItemsDrawer = async (row: CategoryRow) => {
    setSelectedCategory({ id: row.id, categoryId: row.categoryId, name: row.name });
    setItemsDrawerOpen(true);
    if (!token) return;
    setItemsLoading(true);
    const res = await getDropdownItems(token, row.categoryId);
    if (res.success && res.data) {
      const list = (res.data as { items?: DropdownItem[] }).items ?? [];
      setItems(list);
    } else {
      setItems([]);
    }
    setItemsLoading(false);
  };

  const handleAddItem = async () => {
    if (!token || !selectedCategory || (!newItemLabel.trim() && !newItemValue.trim())) {
      toast.error("Label and value are required.");
      return;
    }
    setAddItemSaving(true);
    const res = await addDropdownItem(token, selectedCategory.categoryId, {
      label: newItemLabel.trim() || newItemValue.trim(),
      value: newItemValue.trim() || newItemLabel.trim(),
    });
    if (res.success) {
      toast.success("Item added.");
      setNewItemLabel("");
      setNewItemValue("");
      const refetch = await getDropdownItems(token, selectedCategory.categoryId);
      if (refetch.success && refetch.data) {
        setItems((refetch.data as { items?: DropdownItem[] }).items ?? []);
      }
      loadCategories();
    } else {
      toast.error((res as any).error?.message ?? "Failed to add item.");
    }
    setAddItemSaving(false);
  };

  const handleCreateCategory = async () => {
    if (!token || !newCategoryId.trim() || !newCategoryName.trim()) {
      toast.error("Category ID and name are required.");
      return;
    }
    setCreateCategorySaving(true);
    const res = await createDropdownCategory(token, {
      categoryId: newCategoryId.trim(),
      name: newCategoryName.trim(),
    });
    if (res.success) {
      toast.success("Category created.");
      setAddCategoryOpen(false);
      setNewCategoryId("");
      setNewCategoryName("");
      loadCategories();
    } else {
      toast.error((res as any).error?.message ?? "Failed to create category.");
    }
    setCreateCategorySaving(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dropdown Management"
        breadcrumb={[
          { label: "Home", href: "/dashboard" },
          { label: "Dropdown Management" },
        ]}
        primaryActionLabel="Add Category"
        onPrimaryAction={() => setAddCategoryOpen(true)}
      />

      <p className="text-sm text-muted-foreground">Manage all dropdown options across platforms.</p>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Dropdown Categories</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto text-xs">
          {loading && <p className="mb-2 text-muted-foreground">Loading…</p>}
          <table className="min-w-full border-separate border-spacing-y-1">
            <thead className="text-[11px] uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="rounded-l-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Dropdown Name</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Platform</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Items Count</th>
                <th className="bg-[#F2F4F8] px-3 py-2 text-left font-medium">Last Updated</th>
                <th className="rounded-r-md bg-[#F2F4F8] px-3 py-2 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && !loading && (
                <tr><td colSpan={5} className="px-3 py-4 text-center text-muted-foreground">No categories. Add one above.</td></tr>
              )}
              {rows.map((row) => (
                <tr key={row.id} className="bg-white shadow-sm">
                  <td className="rounded-l-md px-3 py-2 font-medium text-foreground">{row.name}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.platform}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.count}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.updated}</td>
                  <td className="rounded-r-md px-3 py-2">
                    <div className="flex gap-1">
                      <Button size="xs" variant="outline" onClick={() => openItemsDrawer(row)}>Edit Items</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <SlideDrawer
        open={itemsDrawerOpen}
        onOpenChange={setItemsDrawerOpen}
        title={selectedCategory ? `Items: ${selectedCategory.name}` : "Items"}
        footer={
          <div className="flex w-full gap-2">
            <Button variant="outline" className="w-1/2" type="button" onClick={() => setItemsDrawerOpen(false)}>Close</Button>
            <Button className="w-1/2" type="button" disabled={addItemSaving} onClick={handleAddItem}>
              {addItemSaving ? "Adding…" : "Add Item"}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">Label</Label>
              <Input
                placeholder="Label"
                value={newItemLabel}
                onChange={(e) => setNewItemLabel(e.target.value)}
                className="text-sm"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Value</Label>
              <Input
                placeholder="Value"
                value={newItemValue}
                onChange={(e) => setNewItemValue(e.target.value)}
                className="text-sm"
              />
            </div>
          </div>
          {itemsLoading && <p className="text-xs text-muted-foreground">Loading items…</p>}
          <ul className="max-h-64 overflow-y-auto space-y-1 text-xs">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded border px-2 py-1">
                <span>{item.label ?? item.value}</span>
                <Button
                  size="xs"
                  variant="ghost"
                  onClick={() => toast.info("Edit item: use updateDropdownItem with id " + item.id)}
                >
                  Edit
                </Button>
              </li>
            ))}
            {items.length === 0 && !itemsLoading && <li className="text-muted-foreground">No items yet.</li>}
          </ul>
        </div>
      </SlideDrawer>

      <SlideDrawer
        open={addCategoryOpen}
        onOpenChange={setAddCategoryOpen}
        title="Add Category"
        footer={
          <div className="flex w-full gap-2">
            <Button variant="outline" className="w-1/2" onClick={() => setAddCategoryOpen(false)}>Cancel</Button>
            <Button className="w-1/2" disabled={createCategorySaving} onClick={handleCreateCategory}>
              {createCategorySaving ? "Creating…" : "Create"}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Category ID (e.g. service_categories)</Label>
            <Input value={newCategoryId} onChange={(e) => setNewCategoryId(e.target.value)} placeholder="service_categories" />
          </div>
          <div className="space-y-2">
            <Label>Display Name</Label>
            <Input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Service Categories" />
          </div>
        </div>
      </SlideDrawer>
    </div>
  );
}
