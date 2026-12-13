import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ArticlesView } from "@/views/ArticlesView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/articles",
  title: "Indonesian IP Law Articles & Briefings — Patent, Trademark, PCT, Madrid & BPOM",
  description:
    "Authoritative Indonesian Intellectual Property guides covering Trademark registration, Patent Law No. 65 of 2024, PCT 31-month entry, Madrid Protocol refusals, BPOM licensing, and Commercial Court enforcement.",
});

export default function EnArticlesPage() {
  return <ArticlesView locale="en" />;
}
