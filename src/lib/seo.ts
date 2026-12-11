import { EMAIL, PHONE_DISPLAY } from "@/lib/ameena";

type MetaEntry =
  { title: string } | { name: string; content: string } | { property: string; content: string };

type LinkEntry = { rel: string; href: string };

type ScriptEntry = { type: string; children: string };

function getConfiguredBaseUrl(): string | undefined {
  const raw = import.meta.env["VITE_SITE_URL"] as string | undefined;
  if (!raw || !raw.trim()) return undefined;
  return raw.trim().replace(/\/+$/, "");
}

/**
 * Shared route metadata builder.
 * Canonical and og:url tags are emitted only when VITE_SITE_URL is explicitly configured
 * for a verified production domain; never includes public pricing, fake ratings, or availability.
 */
export function buildSeoHead(options: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: "website" | "article";
  jsonLd?: Record<string, unknown>;
}) {
  const baseUrl = getConfiguredBaseUrl();
  const normalizedPath = options.path.startsWith("/") ? options.path : `/${options.path}`;
  const canonicalUrl = baseUrl
    ? normalizedPath === "/"
      ? `${baseUrl}/`
      : `${baseUrl}${normalizedPath}`
    : undefined;

  const meta: MetaEntry[] = [
    { title: options.title },
    { name: "description", content: options.description },
    { property: "og:site_name", content: "Ameena Travels" },
    { property: "og:title", content: options.title },
    { property: "og:description", content: options.description },
    { property: "og:type", content: options.ogType ?? "website" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: options.title },
    { name: "twitter:description", content: options.description },
  ];

  if (canonicalUrl) {
    meta.push({ property: "og:url", content: canonicalUrl });
  }

  if (options.noindex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
  }

  const links: LinkEntry[] = canonicalUrl ? [{ rel: "canonical", href: canonicalUrl }] : [];
  const scripts: ScriptEntry[] = options.jsonLd
    ? [{ type: "application/ld+json", children: JSON.stringify(options.jsonLd) }]
    : [];

  return {
    meta,
    ...(links.length > 0 ? { links } : {}),
    ...(scripts.length > 0 ? { scripts } : {}),
  };
}

/** Verified local business structured data (strictly owner-confirmed facts; zero prices/ratings). */
export function buildAutoRentalJsonLd(): Record<string, unknown> {
  const baseUrl = getConfiguredBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: "Ameena Travels",
    description:
      "Vehicle rental enquiries in Hyderabad across self-drive cars, wedding and event vehicles, airport transfers, corporate travel, buses and coaches, and motorcycles.",
    telephone: PHONE_DISPLAY,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "#16-2-492, Palton, New Malakpet",
      addressLocality: "Hyderabad",
      addressRegion: "TS",
      postalCode: "500036",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
    ...(baseUrl ? { url: `${baseUrl}/` } : {}),
  };
}
