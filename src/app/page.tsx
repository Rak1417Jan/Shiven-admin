"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const auth = typeof window !== "undefined" ? localStorage.getItem("astro-admin-auth") : null;
    if (auth) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <p className="text-muted-foreground">Redirecting...</p>
    </div>
  );
}
