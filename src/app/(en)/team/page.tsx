import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { TeamView } from "@/views/TeamView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/team",
  title: "Our Team — Registered Indonesian IP Consultants & Patent Specialists",
  description:
    "Meet Imelda Angela (IPR Consultant No. 110/2006), Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. (PERADI, AKHKI, IIPS), and our Chemical, Mechanical, Electronics, Biological Pharmacy, and Trademark specialists.",
});

export default function EnTeamPage() {
  return <TeamView locale="en" />;
}
