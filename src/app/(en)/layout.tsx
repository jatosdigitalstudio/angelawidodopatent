import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site";

const dict = getDictionary("en");

export const viewport: Viewport = {
  themeColor: "#0D1F45",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: dict.meta.siteTitle,
    template: dict.meta.siteTitleTemplate,
  },
  description: dict.meta.defaultDescription,
};

export default function EnRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
