import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ServicesView } from "@/views/ServicesView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/services",
  title: "Layanan HKI Indonesia — Paten, Merek, Desain Industri, Hak Cipta & BPOM",
  description:
    "Layanan Kekayaan Intelektual lengkap di Jakarta: Paten, Merek, Desain Industri, Hak Cipta, Rahasia Dagang, Sirkuit Terpadu, PVT, Nama Domain, Watching, Oposisi, Investigasi, Litigasi, serta Izin BKPM & BPOM.",
});

export default function IdServicesPage() {
  return <ServicesView locale="id" />;
}
