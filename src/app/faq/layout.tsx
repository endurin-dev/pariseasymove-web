import type { Metadata } from "next";
import { createRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = createRouteMetadata("/faq");

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
