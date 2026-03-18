"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { getHeaderCategories } from "@/config/navigation";

export function HeaderCategories({ className }: { className?: string }) {
  const pathname = usePathname();
  const links = getHeaderCategories();

  return (
    <div className={cn("border-b bg-white", className)}>
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="flex gap-2 overflow-x-auto py-2">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                  active
                    ? "border-[#2E5FA3] bg-[#2E5FA3] text-white"
                    : "border-[#C8D0DC] bg-[#F9FAFC] text-muted-foreground hover:bg-[#F2F4F8]"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

