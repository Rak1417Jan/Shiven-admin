import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function Navbar({
  className,
  showSearch = true,
}: {
  className?: string;
  showSearch?: boolean;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70",
        className,
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <Link
          href="/"
          className="font-heading text-base font-bold tracking-tight text-foreground"
        >
          Shiven
        </Link>

        <div className="flex-1" />

        {showSearch ? (
          <div className="hidden w-full max-w-sm md:block">
            <Input placeholder="Search astrologers, services…" />
          </div>
        ) : null}

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link href="/system-settings/notification-settings">Notifications</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

