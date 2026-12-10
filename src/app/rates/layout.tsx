import type { Metadata } from "next";
import { createRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = createRouteMetadata("/rates");

export default function RatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
