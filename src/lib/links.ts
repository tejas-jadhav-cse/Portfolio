import { isPlaceholder, site } from "@/content";

/** Each of these is undefined while the detail in content.ts is still a placeholder. */
export const emailHref = isPlaceholder(site.email) ? undefined : `mailto:${site.email}`;

export const whatsappHref = (message?: string) => {
  const number = site.whatsapp.replace(/\D/g, "");
  if (isPlaceholder(site.whatsapp) || !number) return undefined;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
};

export const linkedinHref = isPlaceholder(site.linkedin) ? undefined : site.linkedin;

/** Your own domain if set, otherwise the address Vercel provides at build time. */
export const siteUrl =
  site.url ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
