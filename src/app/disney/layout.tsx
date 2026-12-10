import type { Metadata } from "next";
import { createRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = createRouteMetadata("/disney");

export default function DisneyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
