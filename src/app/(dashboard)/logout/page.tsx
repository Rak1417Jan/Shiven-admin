"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("astro-admin-auth");
    }
    router.replace("/login");
  }, [router]);

  return (
    <div className="flex min-h-[200px] items-center justify-center text-sm text-muted-foreground">
      Logging out...
    </div>
  );
}
