"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content";
import { mailTo, whatsappHref } from "@/lib/links";

const row = "flex items-baseline gap-4 border-b border-line px-6 py-3.5";

/**
 * A half-written message. Sending opens WhatsApp or your email app with the
 * text filled in. Nothing is stored or sent by this site.
 */
export function Composer() {
  const [sent, setSent] = useState<{ note: string; url: string } | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const idea = String(data.get("message")).trim();
    const text = `Hi Tejas, I’m ${name}. I heard you listen first. So here it is:\n\n${idea}`;

    if (button?.value === "email") {
      const url = mailTo("A slightly crazy idea", text);
      window.location.href = url;
      setSent({ note: "Opening your email app. Press send there.", url });
    } else {
      const url = whatsappHref(text);
      window.open(url, "_blank", "noopener,noreferrer");
      setSent({ note: "Opening WhatsApp. Press send there.", url });
    }
  }

  return (
    <form onSubmit={onSubmit} className="listening-area overflow-hidden rounded-[1.75rem] border border-line bg-white text-left shadow-soft">
      <div className="relative flex items-center gap-2 bg-[#FFC531] px-6 py-3.5">
        {["#FF5FA8", "#fff", "#17C964"].map((dot) => (
          <span key={dot} aria-hidden className="size-3.5 rounded-full border-2 border-ink" style={{ background: dot }} />
        ))}
        <h2 className="absolute inset-x-0 text-center text-base font-medium">New message</h2>
      </div>
      <p className={row}>
        <span className="w-16 text-muted">To</span>
        <span className="min-w-0 break-words">{site.email}</span>
      </p>
      <p className={row}>
        <span className="w-16 text-muted">Subject</span>A slightly crazy idea
      </p>
      <label className={`${row} focus-within:bg-[#fafafb]`}>
        <span className="w-16 shrink-0 text-muted">From</span>
        <input
          name="name"
          required
          pattern=".*\S.*"
          autoComplete="name"
          placeholder="Your name"
          className="min-w-0 grow bg-transparent placeholder:text-muted focus:outline-none"
        />
      </label>
      <label className="block px-6 pt-5">
        <span className="text-xl">Hi Tejas, I heard you listen first. So here it is:</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Half an idea is fine."
          className="mt-3 w-full resize-y bg-transparent text-xl placeholder:text-muted focus:outline-none"
        />
      </label>
      <div className="flex flex-wrap items-center gap-2.5 px-5 pt-2 pb-5">
        <button
          type="submit"
          value="whatsapp"
          data-ask
          className="min-h-13 rounded-full bg-ink px-7 text-white transition-[scale,background-color] duration-300 ease-soft hover:scale-[1.03] hover:bg-[#2a2933] active:scale-95"
        >
          Send on WhatsApp
        </button>
        <button
          type="submit"
          value="email"
          data-ask
          className="min-h-13 rounded-full border border-ink px-7 transition-[scale,background-color] duration-300 ease-soft hover:scale-[1.03] hover:bg-[#ececef] active:scale-95"
        >
          Send by email
        </button>
        <p role="status" className="w-full px-2 pt-1 text-base text-muted">
          {sent ? (
            <>
              {sent.note}{" "}
              <a href={sent.url} target="_blank" rel="noopener noreferrer" className="underline">
                Nothing opened? Tap here.
              </a>
            </>
          ) : (
            "Opens your own app with the message ready. Don’t overthink it, I’ve sent worse."
          )}
        </p>
      </div>
    </form>
  );
}
