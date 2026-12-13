import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/contact",
  title: "Contact & IP Consultation — 24-Hour Response Guarantee",
  description:
    "Contact Angela Widodo Patent in Central Jakarta (Jl. A.M. Sangaji No. 2C, Gedung Wira Griya). 24-hour response commitment via consultation form, email, or WhatsApp +62 812 1032 0656.",
});

export default async function EnContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <ContactView locale="en" defaultService={service} />;
}
