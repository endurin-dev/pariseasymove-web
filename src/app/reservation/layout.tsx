import type { Metadata } from "next";
import { createRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = createRouteMetadata("/reservation");

export default function ReservationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
