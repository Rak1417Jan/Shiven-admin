"use client";

import { ReactNode } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  icon,
  label,
  value,
  trend,
  className,
}: {
  icon?: ReactNode;
  label: string;
  value: string;
  trend?: { direction: "up" | "down"; label: string };
  className?: string;
}) {
  return (
    <Card className={cn("border border-[#C8D0DC] shadow-sm", className)}>
      <CardContent className="flex items-center justify-between gap-3 py-3">
        <div className="space-y-1">
          <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </div>
          <div className="text-xl font-semibold text-foreground">{value}</div>
          {trend ? (
            <div
              className={cn(
                "text-xs font-medium",
                trend.direction === "up" ? "text-[#28A745]" : "text-[#DC3545]"
              )}
            >
              {trend.label}
            </div>
          ) : null}
        </div>
        {icon ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            {icon}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

