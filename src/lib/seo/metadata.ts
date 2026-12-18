import type { Metadata } from "next";
import { SITE_CONFIG } from "../site";
import type { Locale } from "../i18n/types";
import { localizedPath } from "../utils";

interface BuildMetadataInput {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  locale,
  path = "/",
  title,
  description,
  keywords = [],
  absoluteTitle = false,
}: BuildMetadataInput): Metadata {
  const enUrl = `${SITE_CONFIG.domain}${localizedPath("en", path)}`;
  const idUrl = `${SITE_CONFIG.domain}${localizedPath("id", path)}`;
  const canonicalUrl = locale === "id" ? idUrl : enUrl;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_CONFIG.brandName}`;
  const ogImageUrl = `${SITE_CONFIG.domain}/brand/opengraph-image.jpg`;
  const emblemImageUrl = `${SITE_CONFIG.domain}/brand/awp-emblem.png`;

  const baseKeywords =
    locale === "en"
      ? [
          "Angela Widodo",
          "Angela & Widodo",
          "Angela Widodo Patent",
          "Indonesia patent attorney",
          "Indonesia trademark registration",
          "Indonesian IP consultant",
          "DGIP filing Indonesia",
          "PCT national phase Indonesia",
          "Madrid Protocol Indonesia",
          "Indonesian IP law firm Jakarta",
          "Law No. 65 of 2024 Patent Indonesia",
          "BPOM licensing Indonesia",
        ]
      : [
          "Angela Widodo",
          "Angela & Widodo",
          "Angela Widodo Patent",
          "Konsultan HKI Indonesia",
          "Jasa pendaftaran merek Jakarta",
          "Jasa pendaftaran paten Indonesia",
          "Konsultan kekayaan intelektual terdaftar",
          "Pendaftaran hak cipta DJKI",
          "Desain industri Indonesia",
          "Litigasi HKI Pengadilan Niaga",
          "Jasa izin edar BPOM",
          "UU Paten No. 65 Tahun 2024",
        ];

  return {
    metadataBase: new URL(SITE_CONFIG.domain),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...baseKeywords, ...keywords],
    authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.domain }],
    creator: SITE_CONFIG.brandName,
    publisher: SITE_CONFIG.brandName,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        id: idUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          type: "image/jpeg",
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandLockup} — ${SITE_CONFIG.brandSubtitle}`,
        },
        {
          url: emblemImageUrl,
          secureUrl: emblemImageUrl,
          type: "image/png",
          width: 513,
          height: 513,
          alt: `${SITE_CONFIG.brandName} Emblem`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
