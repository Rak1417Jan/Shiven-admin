"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockMailingLists } from "@/data/mock/mailingList";

function formatDate(s: string) {
  return new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function MailingListPage() {
  const [lists] = useState(mockMailingLists);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight">Mailing List</h2>
          <p className="text-sm text-muted-foreground">Manage email lists and segments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.info("Import (demo)")}>Import</Button>
          <Button onClick={() => toast.info("Add list (demo)")}>Add list</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium">Name</th>
                  <th className="px-4 py-3 text-left font-medium">Contacts</th>
                  <th className="px-4 py-3 text-left font-medium">Updated</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {lists.map((l) => (
                  <tr key={l.id} className="border-b last:border-0">
                    <td className="px-4 py-3 font-medium">{l.name}</td>
                    <td className="px-4 py-3">{l.count}</td>
                    <td className="px-4 py-3">{formatDate(l.updatedAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="outline" onClick={() => toast.info("Add contacts (demo)")}>Add contacts</Button>
                      <Button size="sm" variant="ghost" onClick={() => toast.info("Export (demo)")}>Export</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
