"use client";

import { useState } from "react";

export type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; demo?: boolean }
  | { status: "error"; message: string };

/** Small helper: POST JSON to an API route and track the result. */
export function useJsonSubmit(url: string) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function submit(body: unknown): Promise<boolean> {
    setState({ status: "loading" });
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; demo?: boolean };
      if (!res.ok || data.ok === false) {
        setState({ status: "error", message: data.error || "Something went wrong. Please try again or call the temple office." });
        return false;
      }
      setState({ status: "success", demo: data.demo });
      return true;
    } catch {
      setState({ status: "error", message: "Network error. Please check your connection and try again." });
      return false;
    }
  }

  return { state, submit, reset: () => setState({ status: "idle" }) };
}

export function FormMessage({ state, success }: { state: SubmitState; success: string }) {
  if (state.status === "success") {
    return (
      <p role="status" className="rounded-xl border border-tulasi/30 bg-tulasi-soft px-4 py-3 text-sm text-tulasi">
        {success}
        {state.demo && <span className="mt-1 block text-xs text-teak-soft">Demo mode: database is not configured, so nothing was stored.</span>}
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="rounded-xl border border-kumkum/30 bg-red-50 px-4 py-3 text-sm text-kumkum">
        {state.message}
      </p>
    );
  }
  return null;
}

/** Hidden honeypot input — bots fill it, humans never see it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
