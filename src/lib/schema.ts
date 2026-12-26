import { site, type Project } from "@/content";
import { siteUrl, socials } from "./links";

/*
 * Facts for search engines (schema.org). Many people share my name, so this says which one I am.
 * Only put things here that visitors can also read on the site.
 */
const me = { "@id": `${siteUrl}/#me` };
const website = { "@id": `${siteUrl}/#website` };
const sandip = { "@type": "CollegeOrUniversity", name: "Sandip University", url: "https://www.sandipuniversity.edu.in" };

const person = {
  "@type": "Person",
  ...me,
  name: site.name,
  givenName: "Tejas",
  familyName: "Jadhav",
  url: siteUrl,
  image: `${siteUrl}${site.photo}`,
  description: site.seo.description,
  jobTitle: ["Full Stack Developer", "Product Designer"],
  worksFor: sandip,
  affiliation: [sandip, { "@type": "Organization", name: "SECT India" }],
  alumniOf: { "@type": "HighSchool", name: site.school.full },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: "Maharashtra", addressCountry: "IN" },
  knowsAbout: ["Full stack development", "Product design", "UI/UX design", "React", "Next.js", "TypeScript", "Node.js", "Figma", "Event management"],
  identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: site.orcid },
  sameAs: socials.map((link) => link.url),
};

const crumbs = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
});

const project = (p: Project) => ({
  "@type": "CreativeWork",
  "@id": `${siteUrl}/works/${p.slug}#project`,
  name: p.name,
  description: p.description,
  url: `${siteUrl}/works/${p.slug}`,
  image: `${siteUrl}${p.image}`,
  dateCreated: p.year,
  genre: p.category,
  creator: me,
  sameAs: [p.link, p.repo].filter(Boolean),
});

export const homeSchema = [
  { "@type": "WebSite", ...website, url: siteUrl, name: site.name, alternateName: "Tejas Jadhav Portfolio", inLanguage: "en-IN", publisher: me },
  person,
];

export const aboutSchema = [
  { "@type": "ProfilePage", url: `${siteUrl}/about`, name: site.seo.about.title, isPartOf: website, mainEntity: me },
  person,
  crumbs(["About", "/about"]),
];

export const worksSchema = [
  { "@type": "CollectionPage", url: `${siteUrl}/works`, name: site.seo.works.title, isPartOf: website, about: me, hasPart: site.projects.map(project) },
  person,
  crumbs(["Works", "/works"]),
];

export const contactSchema = [
  { "@type": "ContactPage", url: `${siteUrl}/contact`, name: site.seo.contact.title, isPartOf: website, about: me },
  person,
  crumbs(["Contact", "/contact"]),
];

export const projectSchema = (p: Project) => [project(p), person, crumbs(["Works", "/works"], [p.name, `/works/${p.slug}`])];
