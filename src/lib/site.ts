import { profile, socials } from "@/data/seed";

/**
 * Public address of the live site, used for absolute URLs in SEO tags
 * (Open Graph image, canonical link, structured data).
 *
 * Set NEXT_PUBLIC_SITE_URL to your real domain, e.g. https://syedbayzid.dev
 * On Vercel, the production domain is picked up automatically.
 */
export const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteTitle = `${profile.name} | MERN Stack & Frontend Developer`;

export const siteDescription =
  "Syed Bayzid is a MERN Stack and Frontend Developer from Bangladesh building fast, responsive web apps with React, Next.js, TypeScript, Node.js and MongoDB.";

/** Social profile links that point to a real profile (not just a site's home page). */
export const profileLinks: string[] = socials
  .map(([, url]) => url)
  .filter((url) => new URL(url).pathname.replace(/\/$/, "") !== "");

/** schema.org structured data (JSON-LD) so Google understands who the site is about. */
export function buildJsonLd(): Record<string, unknown> {
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    description: profile.tagline,
    url: siteUrl,
    image: `${siteUrl}/profile.png`,
    address: { "@type": "PostalAddress", addressCountry: profile.location },
    knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    sameAs: profileLinks,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteTitle,
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: siteTitle,
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      person,
    ],
  };
}
