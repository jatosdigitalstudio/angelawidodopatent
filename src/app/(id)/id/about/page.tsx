import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/about",
  title: "Tentang Angela Widodo (Angela Widodo Patent) — Konsultan HKI Jakarta",
  description:
    "Profil resmi Angela Widodo (Angela Widodo Patent / Angela & Widodo), firma Konsultan Kekayaan Intelektual terdaftar di Jakarta Pusat yang didirikan oleh Imelda Angela (Konsultan HKI No. 110/2006) dan Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
});

export default function IdAboutPage() {
  return <AboutView locale="id" />;
}
