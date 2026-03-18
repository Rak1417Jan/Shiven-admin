"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/lib/api/auth";
import { useAuthStore } from "@/store/auth";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const res = await login({ username: email, password });

      if (res.success) {
        const data: any = (res as any).data;
        // If it returns successfully but the user is not an admin, we shouldn't let them in!
        if (data.user.role !== "admin" && data.user.role !== "superAdmin") {
          setErrorMsg("Access denied. Admin privileges required.");
          setLoading(false);
          return;
        }

        setAuth(data.token, data.refreshToken, data.user);
        toast.success("Welcome back, Admin!");
        router.push("/dashboard");
      } else {
        const err = res as any;
        setErrorMsg(err.error?.message || "Invalid credentials");
      }
    } catch (err: any) {
      setErrorMsg("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#F2F4F8] px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
            <span className="text-xs font-bold">AP</span>
          </div>
          <h1 className="font-heading text-xl font-bold tracking-tight">
            Admin Panel
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage the platform.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="rounded-md bg-red-50 p-2 text-center text-xs font-medium text-red-600">
              {errorMsg}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email
              <span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@example.com"
              required
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">
              Password
              <span className="ml-0.5 text-xs text-red-500">*</span>
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <Checkbox name="remember" />
              <span>Remember Me</span>
            </label>
            <button
              type="button"
              onClick={() => router.push("/forgot-password")}
              className="text-xs font-medium text-primary hover:underline"
            >
              Forgot Password?
            </button>
          </div>
          <Button type="submit" className="mt-2 w-full" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}
