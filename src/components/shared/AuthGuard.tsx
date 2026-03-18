"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";

const PUBLIC_PATHS = ["/login", "/forgot-password", "/verify-otp"];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const isPublic = PUBLIC_PATHS.some((p) => pathname === p);
    if (!isPublic && !isAuthenticated) {
      router.replace("/login");
    }
  }, [pathname, isAuthenticated, mounted, router]);

  if (!mounted) return null; // prevent hydration mismatch

  return <>{children}</>;
}

