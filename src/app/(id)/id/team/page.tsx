import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { TeamView } from "@/views/TeamView";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/team",
  title: "Tim Kami — Konsultan HKI Terdaftar, Advokat & Spesialis Paten",
  description:
    "Kenali Imelda Angela (Konsultan HKI No. 110/2006), Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. (PERADI, AKHKI, IIPS), serta spesialis teknis Kimia, Mesin, Elektronika, Farmasi Biologi, dan tim Merek.",
});

export default function IdTeamPage() {
  return <TeamView locale="id" />;
}
