"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const PUBLIC_PATHS = ["/login", "/forgot-password", "/verify-otp"];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isPublic = PUBLIC_PATHS.some((p) => pathname === p);
    const auth = localStorage.getItem("astro-admin-auth");
    if (!isPublic && !auth) {
      window.location.href = "/login";
    }
  }, [pathname]);

  return <>{children}</>;
}
