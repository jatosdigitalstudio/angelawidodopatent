import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { IpGuideView } from "@/views/IpGuideView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/ip-guide",
  title: "Indonesian IP Law Guide (2026) — Patent Law 65/2024, Trademarks & Foreign Filing",
  description:
    "Updated 2026 guide to Indonesian Intellectual Property statutes: Patent Law No. 65 of 2024, Trademark Law No. 20 of 2016 & 5-year non-use rule (MK 144/PUU-XXI/2023), Copyright Law No. 28 of 2014, PCT & Madrid Protocol procedures.",
});

export default function EnIpGuidePage() {
  return <IpGuideView locale="en" />;
}
