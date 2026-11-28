"use client";

import { useState, type FormEvent } from "react";
import { submitContactForm } from "@/lib/contact";
import { GlassButton } from "@/components/ui/GlassButton";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string } | { kind: "sent" };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: false },
] as const;

// :user-invalid only flags a field after the user has interacted with it.
const inputClass =
  "peer w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-lg text-white outline-none transition-colors duration-200 placeholder:text-white/30 focus:border-wa-yellow focus-visible:outline-none user-invalid:border-wa-amber";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      await submitContactForm({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        message: String(data.get("message") ?? ""),
      });
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8" aria-describedby="contact-status">
      <div className="grid gap-8 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.name === "phone" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`contact-${f.name}`} className="type-label text-white/55">
              {f.label}
              {f.required ? " *" : " (optional)"}
            </label>
            <input
              id={`contact-${f.name}`}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              required={f.required}
              className={inputClass}
            />
            <p className="type-label mt-2 hidden normal-case text-wa-amber peer-user-invalid:block">
              {f.type === "email" ? "Enter a valid email address." : `${f.label} is required.`}
            </p>
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="contact-message" className="type-label text-white/55">
          Message *
        </label>
        <textarea id="contact-message" name="message" rows={4} required minLength={10} className={cn(inputClass, "resize-y")} />
        <p className="type-label mt-2 hidden normal-case text-wa-amber peer-user-invalid:block">
          Tell us a little about the project (10+ characters).
        </p>
      </div>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <GlassButton type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </GlassButton>
        <p id="contact-status" role="status" aria-live="polite" className="type-label normal-case text-white/60">
          {status.kind === "error" && <span className="text-wa-amber">{status.message}</span>}
          {status.kind === "sent" && "Thanks — we’ll be in touch."}
        </p>
      </div>
    </form>
  );
}
