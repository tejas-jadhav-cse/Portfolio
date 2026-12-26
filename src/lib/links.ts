import { site } from "@/content";

export const emailHref = `mailto:${site.email}`;

export const mailTo = (subject: string, body = "") =>
  `${emailHref}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const whatsappHref = (message?: string) =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, "")}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const socials = [{ label: "LinkedIn", url: site.linkedin }, ...site.otherLinks];

/** Your own domain if set, otherwise the address Vercel provides at build time. */
export const siteUrl =
  site.url ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** The address as people read it, without https:// */
export const siteHost = new URL(siteUrl).host;
