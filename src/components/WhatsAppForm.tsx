"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content";
import { whatsappHref } from "@/lib/links";

const field =
  "mt-2 w-full rounded-2xl border border-line bg-white px-5 py-3.5 text-base placeholder:text-muted focus:border-ink";

/** Opens WhatsApp with the message filled in. Nothing is stored or sent by this site. */
export function WhatsAppForm() {
  const [status, setStatus] = useState<{ message: string; url?: string } | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    const text = `Hi ${site.name}, I'm ${name}.\n\n${message}`;
    const url = whatsappHref(text);

    if (!url) {
      setStatus({ message: "[Placeholder] No WhatsApp number added yet, so nothing was opened." });
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ message: "Opening WhatsApp. Press send there to deliver your message.", url });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 text-left">
      <label className="block text-base">
        Your name
        <input name="name" required pattern=".*\S.*" autoComplete="name" className={field} />
      </label>
      <label className="block text-base">
        Message
        <textarea name="message" required rows={5} className={`${field} resize-y`} />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-ink py-4 text-base text-white transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
      >
        Send on WhatsApp
      </button>
      <p role="status" className="text-center text-sm text-muted">
        {status?.message}{" "}
        {status?.url && (
          <a href={status.url} target="_blank" rel="noopener noreferrer" className="underline">
            Nothing opened? Tap here.
          </a>
        )}
      </p>
    </form>
  );
}
