import type { Metadata } from "next";
import { createRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = createRouteMetadata("/terms");

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
