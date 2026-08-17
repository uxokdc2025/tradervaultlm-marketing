"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");

    try {
      if (supabase) {
        const { error } = await supabase.auth.signUp({
          email,
          password: `wl_${Date.now()}_${Math.random().toString(36).slice(2)}`,
          options: { data: { source: "waitlist" } },
        });
        if (error) throw error;
      } else {
        // No Supabase configured — simulate success for now (placeholder)
        await new Promise((r) => setTimeout(r, 600));
      }
      setStatus("success");
      setMessage("You're on the list — we'll be in touch soon.");
      setEmail("");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Try again.";
      // If already registered, treat as success
      if (
        msg.toLowerCase().includes("already registered") ||
        msg.toLowerCase().includes("already exists")
      ) {
        setStatus("success");
        setMessage("You're already on the list — we'll be in touch.");
      } else {
        setStatus("error");
        setMessage(msg);
      }
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        <CheckCircle2 className="h-5 w-5 shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row"
      noValidate
      aria-label="Join waitlist"
    >
      <label htmlFor="waitlist-email" className="sr-only">
        Email address
      </label>
      <Input
        id="waitlist-email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-11 flex-1 bg-white"
        aria-describedby={status === "error" ? "waitlist-error" : undefined}
        required
      />
      <Button
        type="submit"
        disabled={status === "loading"}
        className="h-11 bg-brand-purple px-6 font-semibold hover:bg-brand-purple/90"
      >
        {status === "loading" ? "Joining…" : "Join waitlist"}
        {status !== "loading" && <ArrowRight className="h-4 w-4" />}
      </Button>
      {status === "error" && (
        <p
          id="waitlist-error"
          role="alert"
          className="text-sm text-destructive sm:absolute sm:top-full sm:mt-2"
        >
          {message}
        </p>
      )}
    </form>
  );
}
