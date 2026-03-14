"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.info("If this account exists, you will receive a reset link.");
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-xl font-bold tracking-tight">
          Forgot Password
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your email or mobile to receive a reset link (static demo).
        </p>
      </div>

      {submitted ? (
        <div className="rounded-lg border bg-muted/50 p-4 text-center text-sm">
          <p>If this account exists, you will receive a reset link.</p>
          <Button asChild variant="link" className="mt-2">
            <Link href="/login">Back to Login</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email or Mobile</Label>
            <Input
              id="email"
              name="email"
              type="text"
              placeholder="admin@example.com or +91 XXXXX XXXXX"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Sending..." : "Submit"}
          </Button>
        </form>
      )}

      <p className="text-center text-sm">
        <Link href="/login" className="text-primary hover:underline">
          Back to Login
        </Link>
      </p>
    </div>
  );
}
