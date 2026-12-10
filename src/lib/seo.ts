import type { Metadata } from "next";

export const SITE_URL = "https://www.pariseasymove.com";

export function absoluteSiteUrl(pathname: string) {
  return new URL(pathname, SITE_URL).toString();
}

export const DEFAULT_OPEN_GRAPH = {
  type: "website",
  title: "Paris Airport Transfer | Private Taxi CDG, Orly & Disneyland",
  description:
    "Premium private transfers in Paris. Book CDG, Orly, Disneyland & Versailles transfers. Fixed pricing. No prepayment required.",
  siteName: "Paris Easy Move",
  images: [
    {
      url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80",
      width: 1200,
      height: 630,
      alt: "Paris airport transfer service near Eiffel Tower",
    },
  ],
  locale: "en_US",
} satisfies NonNullable<Metadata["openGraph"]>;

export function createRouteMetadata(pathname: string) {
  const url = absoluteSiteUrl(pathname);

  return {
    alternates: { canonical: url },
    openGraph: { ...DEFAULT_OPEN_GRAPH, url },
  };
}
