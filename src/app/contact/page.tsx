import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { site } from "@/content";
import { emailHref, linkedinHref, whatsappHref } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} by email, WhatsApp or LinkedIn.`,
  alternates: { canonical: "/contact" },
};

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export default function Contact() {
  const channels = [
    { label: "Email", value: site.email, href: emailHref, external: false },
    {
      label: "WhatsApp",
      value: whatsappHref() ? `+${site.whatsapp.replace(/\D/g, "")}` : site.whatsapp,
      href: whatsappHref(),
      external: true,
    },
    {
      label: "LinkedIn",
      value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      href: linkedinHref,
      external: true,
    },
  ];
  const row = "flex flex-col gap-1 rounded-3xl border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between";

  return (
    <section className="mx-auto max-w-xl px-5 pt-32 pb-32 sm:pt-40">
      <header className="text-center">
        <h1 className="display rise">Let’s talk.</h1>
        <p className="rise mx-auto mt-6 max-w-md text-muted" style={delay(0.08)}>
          Pick whatever is easiest for you, or write a message below and send it on WhatsApp.
        </p>
      </header>

      <ul className="rise mt-12 space-y-3" style={delay(0.16)}>
        {channels.map((channel) => (
          <li key={channel.label}>
            {channel.href ? (
              <a
                href={channel.href}
                {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${row} shadow-soft transition-transform duration-300 hover:scale-[1.02]`}
              >
                <span>{channel.label}</span>
                <span className="text-base break-all text-muted">{channel.value}</span>
              </a>
            ) : (
              <div className={row}>
                <span>{channel.label}</span>
                <span className="text-base break-all text-muted">{channel.value}</span>
              </div>
            )}
          </li>
        ))}
      </ul>

      <Reveal className="mt-24">
        <h2 className="title mb-10 text-center">Send a message</h2>
        <WhatsAppForm />
      </Reveal>
    </section>
  );
}
