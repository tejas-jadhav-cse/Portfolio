"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { site } from "@/content";
import { emailHref, whatsappHref } from "@/lib/links";
import { useTool } from "./tool-store";

type Note = { id: number; path: string; x: number; y: number; text: string };

/**
 * Visitors pin a note anywhere, then send it on WhatsApp or by email.
 * Notes stay in the visitor's browser until they choose to send one.
 */
export function Notes() {
  const tool = useTool();
  const pathname = usePathname();
  const [notes, setNotes] = useState<Note[]>([]);
  const [open, setOpen] = useState<Note | null>(null);

  useEffect(() => setOpen(null), [pathname, tool]);

  function place(event: MouseEvent) {
    const room = document.documentElement.clientWidth;
    setOpen({ id: Date.now(), path: pathname, x: Math.min(event.pageX, room - 40), y: event.pageY, text: "" });
  }

  const keep = (note: Note) => {
    if (note.text.trim()) setNotes((all) => [...all.filter((n) => n.id !== note.id), note]);
  };

  const message = open ? `Hi ${site.name}, a note on your ${open.path} page:\n\n${open.text.trim()}` : "";
  const whatsapp = whatsappHref(message);
  const email = emailHref && `${emailHref}?subject=${encodeURIComponent("A note on your site")}&body=${encodeURIComponent(message)}`;
  const action = "flex-1 rounded-full px-3 py-2 text-center text-sm";
  const off = "cursor-not-allowed opacity-40";

  return (
    <div data-tool-ui>
      {tool === "note" && <div aria-hidden data-note-surface className="fixed inset-0 z-[35] cursor-crosshair" onClick={place} />}

      {notes
        .filter((n) => n.path === pathname)
        .map((note, i) => (
          <button
            key={note.id}
            type="button"
            aria-label={`Open note: ${note.text}`}
            onClick={() => setOpen(note)}
            className="pop absolute z-[36] grid size-8 -translate-y-full place-items-center rounded-full rounded-bl-none bg-accent text-sm text-white shadow-soft"
            style={{ left: note.x, top: note.y }}
          >
            {i + 1}
          </button>
        ))}

      {open && (
        <div
          role="dialog"
          aria-label="Note"
          data-lenis-prevent
          className="pop absolute z-[46] w-64 rounded-3xl border border-line bg-white p-3 shadow-soft"
          style={{
            left: `clamp(8px, ${open.x}px, calc(100% - 16.5rem))`,
            top: open.y + 8,
          }}
        >
          <textarea
            autoFocus
            aria-label="Your note"
            rows={3}
            value={open.text}
            onChange={(e) => setOpen({ ...open, text: e.target.value })}
            placeholder="Leave a note…"
            className="w-full resize-none rounded-2xl border border-line p-3 text-sm focus:border-ink"
          />
          <div className="mt-2 flex gap-2">
            <a
              href={open.text.trim() ? whatsapp : undefined}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => keep(open)}
              className={`${action} bg-ink text-white ${whatsapp && open.text.trim() ? "" : off}`}
            >
              WhatsApp
            </a>
            <a
              href={open.text.trim() ? email : undefined}
              onClick={() => keep(open)}
              className={`${action} border border-line ${email && open.text.trim() ? "" : off}`}
            >
              Email
            </a>
          </div>
          <div className="mt-2 flex justify-between px-2 text-sm">
            <button
              type="button"
              onClick={() => {
                setNotes((all) => all.filter((n) => n.id !== open.id));
                setOpen(null);
              }}
              className="text-muted"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => {
                keep(open);
                setOpen(null);
              }}
            >
              Pin it
            </button>
          </div>
          {(!whatsapp || !email) && (
            <p className="mt-2 text-center text-xs text-muted">[Placeholder] Sending needs your contact details.</p>
          )}
        </div>
      )}
    </div>
  );
}
