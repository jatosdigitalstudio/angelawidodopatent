import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { HomeView } from "@/views/HomeView";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: dict.meta.siteTitle,
  description: dict.meta.defaultDescription,
  absoluteTitle: true,
});

export default function EnHomePage() {
  return <HomeView locale="en" />;
}
