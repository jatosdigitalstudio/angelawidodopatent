import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { FaqView } from "@/views/FaqView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/faq",
  title: "Indonesia Patent & Trademark FAQ — Filing Steps, Timelines & Foreign Counsel",
  description:
    "Answers to key questions on Indonesian trademark registration, Patent Law No. 65 of 2024, 5-year non-use rules, PCT 31-month entry, Madrid Protocol, simply signed POAs, and BPOM licensing.",
});

export default function EnFaqPage() {
  return <FaqView locale="en" />;
}
