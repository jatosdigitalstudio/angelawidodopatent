import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ArticlesView } from "@/views/ArticlesView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/articles",
  title: "Artikel Hukum HKI Indonesia — Merek, Paten 65/2024, PCT, Madrid & BPOM",
  description:
    "Panduan praktis Kekayaan Intelektual Indonesia: pendaftaran merek DJKI, UU Paten No. 65/2024, fase nasional PCT 31 bulan, Protokol Madrid, izin edar BPOM, dan litigasi Pengadilan Niaga.",
});

export default function IdArticlesPage() {
  return <ArticlesView locale="id" />;
}
