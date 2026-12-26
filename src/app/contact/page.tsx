import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Composer } from "@/components/Composer";
import { Arrow, Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Face } from "@/components/Stickers";
import { RisingWords } from "@/components/RisingWords";
import { site } from "@/content";
import { contactSchema } from "@/lib/schema";
import { emailHref, whatsappHref } from "@/lib/links";

export const metadata: Metadata = {
  title: { absolute: site.seo.contact.title },
  description: site.seo.contact.description,
  alternates: { canonical: "/contact" },
};

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const channels: { icon: IconName; label: string; value: string; href: string; tint: string }[] = [
  { icon: "mail", label: "Email", value: site.email, href: emailHref, tint: "#FFF1C2" },
  { icon: "chat", label: "WhatsApp", value: site.phone, href: whatsappHref(), tint: "#DDF7E5" },
  { icon: "calendar", label: "Talk on a call", value: "Pick a time", href: site.calendar, tint: "#FFE1DA" },
  { icon: "smile", label: "LinkedIn", value: site.linkedin.replace(/^.*\.com\//, ""), href: site.linkedin, tint: "#DDEBFF" },
  { icon: "headphones", label: "X", value: "@TejasCse", href: "https://x.com/TejasCse", tint: "#EFEBFF" },
  { icon: "rocket", label: "ORCID", value: site.orcid, href: `https://orcid.org/${site.orcid}`, tint: "#FFE1EC" },
];

export default function Contact() {
  return (
    <div className="listening-area mx-auto max-w-[73.75rem] px-5 pt-32 pb-28 sm:px-7 sm:pt-36">
      <JsonLd graph={contactSchema} />
      <header className="text-center">
        <div className="rise mx-auto w-fit">
          <Face />
        </div>
        <h1 className="display mt-7">
          {site.contactTitle.map((row, i) => (
            <span key={row} className="block">
              <RisingWords text={row} start={0.08 + i * 0.14} />
            </span>
          ))}
        </h1>
        <p className="rise mx-auto mt-5 max-w-md text-xl" style={delay(0.35)}>
          {site.contactText}
        </p>
      </header>

      <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
        {channels.map((channel, i) => (
          <li key={channel.label} className="rise min-w-0" style={delay(0.3 + i * 0.07)}>
            <a
              href={channel.href}
              data-ask
              {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full items-center gap-3 rounded-[1.75rem] p-4.5 sm:gap-5 sm:p-5 transition-[scale] duration-500 ease-soft hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: channel.tint }}
            >
              <Icon name={channel.icon} className="size-10 transition-transform duration-500 ease-soft sm:size-12 group-hover:scale-115 group-hover:-rotate-12" />
              <span className="min-w-0 grow">
                <span className="block text-2xl leading-tight tracking-[-0.05em]">{channel.label}</span>
                <span className="block text-base wrap-anywhere text-[#33333a] sm:text-lg">{channel.value}</span>
              </span>
              <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1.5" />
            </a>
          </li>
        ))}
      </ul>

      <Reveal className="mx-auto mt-16 max-w-3xl">
        <Composer />
      </Reveal>
    </div>
  );
}
