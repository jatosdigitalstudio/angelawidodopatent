import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { IpGuideView } from "@/views/IpGuideView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/ip-guide",
  title: "Panduan Hukum HKI Indonesia (2026) — UU Paten 65/2024, Merek & DJKI",
  description:
    "Referensi mutakhir undang-undang HKI Indonesia 2026: UU Paten No. 65 Tahun 2024, UU Merek No. 20/2016 & Putusan MK 144/PUU-XXI/2023 (aturan non-use 5 tahun), UU Hak Cipta No. 28/2014, PCT & Protokol Madrid.",
});

export default function IdIpGuidePage() {
  return <IpGuideView locale="id" />;
}
