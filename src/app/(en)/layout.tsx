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
  applicationName: SITE_CONFIG.brandName,
  title: {
    default: dict.meta.siteTitle,
    template: dict.meta.siteTitleTemplate,
  },
  description: dict.meta.defaultDescription,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function EnRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
