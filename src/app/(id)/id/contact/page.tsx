import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ContactView } from "@/views/ContactView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/contact",
  title: "Kontak & Konsultasi HKI — Komitmen Respons 24 Jam",
  description:
    "Hubungi Angela Widodo Patent di Jakarta Pusat (Jl. A.M. Sangaji No. 2C, Gedung Wira Griya). Respons 24 jam melalui formulir konsultasi, email, atau WhatsApp +62 812 1032 0656.",
});

export default async function IdContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <ContactView locale="id" defaultService={service} />;
}
