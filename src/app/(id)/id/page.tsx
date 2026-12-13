import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { HomeView } from "@/views/HomeView";

const dict = getDictionary("id");

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/",
  title: dict.meta.siteTitle,
  description: dict.meta.defaultDescription,
  absoluteTitle: true,
});

export default function IdHomePage() {
  return <HomeView locale="id" />;
}
