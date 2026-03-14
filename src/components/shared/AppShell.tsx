"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export type NavItem = {
  href: string;
  label: string;
  icon?: React.ReactNode;
  children?: NavItem[];
};

export function SideNav({
  items,
  className,
}: {
  items: NavItem[];
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex flex-col gap-1", className)}>
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        return item.children ? (
          <Collapsible key={item.label}>
            <CollapsibleTrigger
              className={cn(
                "flex w-full items-center justify-between rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-sidebar-accent",
                pathname.startsWith(item.href) &&
                  "border-l-4 border-l-[#E87722] bg-[#2E5FA3] text-white"
              )}
            >
              <div className="flex items-center gap-2">
                {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
                <span>{item.label}</span>
              </div>
              <ChevronRight className="h-4 w-4 transition-transform data-[state=open]:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent className="ml-4 mt-1 flex flex-col gap-1">
              <SideNav items={item.children} />
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <Button
            key={item.href}
            asChild
            variant={active ? "secondary" : "ghost"}
            className={cn(
              "justify-start gap-2 px-2 py-2",
              active &&
                "border-l-4 border-l-[#E87722] bg-[#2E5FA3] font-medium text-white"
            )}
          >
            <Link href={item.href} aria-current={active ? "page" : undefined}>
              {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
              <span>{item.label}</span>
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}

