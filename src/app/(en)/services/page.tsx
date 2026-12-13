import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ServicesView } from "@/views/ServicesView";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/services",
  title: "Indonesian IP Services — Patent, Trademark, Design, Copyright & BPOM",
  description:
    "Full-spectrum Indonesian Intellectual Property services: Patent, Trademark, Industrial Design, Copyright, Trade Secrets, Circuit Layouts, Plant Varieties, Domain Names, Watching, Opposition, Investigation, Litigation, and BKPM/BPOM Licensing.",
});

export default function EnServicesPage() {
  return <ServicesView locale="en" />;
}
