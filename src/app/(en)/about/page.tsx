import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AboutView } from "@/views/AboutView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: "About Angela Widodo (Angela Widodo Patent) — Indonesian IP Consultants",
  description:
    "Official profile of Angela Widodo (Angela Widodo Patent / Angela & Widodo), a registered Indonesian IP consulting firm in Central Jakarta co-founded by Imelda Angela (IPR Consultant No. 110/2006) and Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
});

export default function EnAboutPage() {
  return <AboutView locale="en" />;
}
