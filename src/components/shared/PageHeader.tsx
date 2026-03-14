"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Crumb = {
  label: string;
  href?: string;
};

export function PageHeader({
  title,
  breadcrumb,
  primaryActionLabel,
  onPrimaryAction,
  className,
}: {
  title: string;
  breadcrumb: Crumb[];
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("mb-4 flex items-center justify-between gap-4", className)}>
      <div className="space-y-1">
        <nav className="text-xs text-muted-foreground">
          {breadcrumb.map((crumb, index) => {
            const isLast = index === breadcrumb.length - 1;
            return (
              <span key={crumb.label}>
                {crumb.href && !isLast ? (
                  <Link href={crumb.href} className="hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
                {!isLast && <span className="mx-1">/</span>}
              </span>
            );
          })}
        </nav>
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          {title}
        </h1>
      </div>
      {primaryActionLabel && onPrimaryAction ? (
        <Button onClick={onPrimaryAction}>{primaryActionLabel}</Button>
      ) : null}
    </div>
  );
}

