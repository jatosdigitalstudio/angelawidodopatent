import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { FaqView } from "@/views/FaqView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/faq",
  title: "FAQ Merek & Paten Indonesia — Prosedur, Biaya, Waktu & Pendaftaran Luar Negeri",
  description:
    "Jawaban lengkap pertanyaan seputar pendaftaran merek & paten Indonesia, UU Paten No. 65/2024, aturan 5 tahun merek tidak digunakan, PCT, Protokol Madrid, dan perizinan BPOM.",
});

export default function IdFaqPage() {
  return <FaqView locale="id" />;
}
