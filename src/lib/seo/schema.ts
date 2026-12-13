import { SITE_CONFIG } from "../site";
import type { Locale } from "../i18n/types";
import { SERVICES, type ServiceItem } from "../data/services";
import { FAQS, type FaqItem } from "../data/faqs";
import { ARTICLE_AUTHORS, type ArticleItem } from "../data/articles";
import { localizedPath } from "../utils";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const ORG_ID = `${SITE_CONFIG.domain}/#organization`;
const WEBSITE_ID = `${SITE_CONFIG.domain}/#website`;

export function buildOrganizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_CONFIG.brandName,
    alternateName: "Angela & Widodo Intellectual Property Consultant",
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}/brand/awp-emblem.png`,
    image: `${SITE_CONFIG.domain}/brand/opengraph-image.jpg`,
    description:
      locale === "id"
        ? "Konsultan Kekayaan Intelektual terdaftar di Jakarta dengan pengalaman lebih dari 20 tahun dan komitmen respons 24 jam untuk Paten, Merek, Desain Industri, Hak Cipta, litigasi HKI, serta perizinan BKPM & BPOM."
        : "Registered Indonesian Intellectual Property Consultants in Central Jakarta with 20+ years experience and a 24-hour inquiry response commitment for Patent, Trademark, Industrial Design, Copyright, IP litigation, and BKPM/BPOM licensing.",
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: `${SITE_CONFIG.address.district}, ${SITE_CONFIG.address.city}`,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.phoneE164,
        email: SITE_CONFIG.email,
        contactType: "customer service",
        availableLanguage: ["English", "Indonesian"],
        areaServed: ["ID", "Worldwide"],
      },
    ],
    areaServed: [
      { "@type": "Country", name: "Indonesia" },
      { "@type": "Place", name: "Worldwide" },
    ],
    sameAs: [SITE_CONFIG.social.instagramUrl, SITE_CONFIG.social.linkedinUrl],
    knowsAbout: [
      "Indonesian Patent Law (Law No. 13 of 2016 as amended by Law No. 65 of 2024)",
      "Indonesian Trademark Law (Law No. 20 of 2016 & Constitutional Court Decision No. 144/PUU-XXI/2023)",
      "Indonesian Copyright Law (Law No. 28 of 2014)",
      "Indonesian Industrial Design Law (Law No. 31 of 2000)",
      "Indonesian Trade Secrets Law (Law No. 30 of 2000)",
      "Layout Designs of Integrated Circuits (Law No. 32 of 2000)",
      "Plant Variety Protection (Law No. 29 of 2000)",
      "PCT National Phase Entry Indonesia",
      "Madrid Protocol Designations Indonesia",
      "Indonesian IP Commercial Court Litigation",
      "BPOM Food and Drug Licensing Indonesia",
      "BKPM Investment Licensing Indonesia",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name:
        locale === "id"
          ? "Layanan Kekayaan Intelektual & Perizinan Indonesia"
          : "Indonesian Intellectual Property & Regulatory Licensing Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service[locale].name,
          description: service[locale].summary,
          url: `${SITE_CONFIG.domain}${localizedPath(locale, `/services/${service.slug}`)}`,
        },
      })),
    },
  };
}

export function buildWebsiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_CONFIG.domain,
    name: SITE_CONFIG.brandName,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    publisher: { "@id": ORG_ID },
  };
}

export function buildPartnersPersonSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/team#imelda-angela`,
        name: "Imelda Angela",
        jobTitle:
          locale === "id"
            ? "Konsultan Senior & Pendiri"
            : "Senior Consultant & Co-Founder",
        image: `${SITE_CONFIG.domain}/images/team/imelda-angela.jpg`,
        url: `${SITE_CONFIG.domain}${localizedPath(locale, "/team")}`,
        worksFor: { "@id": ORG_ID },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universitas Kristen Indonesia (Indonesian Christian University)",
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Registered Intellectual Property Rights Consultant",
          identifier: "IPR Consultant No. 110/2006",
          recognizedBy: {
            "@type": "GovernmentOrganization",
            name: "Directorate General of Intellectual Property (DGIP / DJKI), Indonesia",
          },
        },
        knowsAbout: [
          "Indonesian Patent Prosecution",
          "Indonesian Trademark Registration",
          "IP Portfolio Management",
          "Indonesian Government Relations",
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/team#yogi-widodo`,
        name: "Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
        alternateName: "Wiharto Yogi Widodo",
        jobTitle:
          locale === "id"
            ? "Managing Partner & Penasihat Senior"
            : "Managing Partner & Senior Advisor",
        image: `${SITE_CONFIG.domain}/images/team/yogi-widodo.jpg`,
        url: `${SITE_CONFIG.domain}${localizedPath(locale, "/team")}`,
        worksFor: { "@id": ORG_ID },
        memberOf: [
          {
            "@type": "Organization",
            name: "PERADI (Indonesian Advocates Association)",
          },
          {
            "@type": "Organization",
            name: "AKHKI (Indonesian IP Consultants Association)",
          },
          {
            "@type": "Organization",
            name: "IIPS (Indonesian IP Society)",
          },
        ],
        knowsAbout: [
          "Indonesian IP Litigation",
          "Patent Law & Mechanical Engineering",
          "Trademark Dispute Resolution",
          "Commercial Court Advocacy",
          "IP Training for Police Investigators",
        ],
      },
    ],
  };
}

export function buildFaqSchema(locale: Locale, items: FaqItem[] = FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq[locale].question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq[locale].answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(locale: Locale, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${localizedPath(locale, item.path)}`,
    })),
  };
}

export function buildServiceSchema(locale: Locale, service: ServiceItem) {
  const data = service[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.name,
    description: data.definition,
    serviceType: data.shortName,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "Indonesia" },
      { "@type": "Place", name: "Worldwide" },
    ],
    url: `${SITE_CONFIG.domain}${localizedPath(locale, `/services/${service.slug}`)}`,
  };
}

export function buildArticleSchema(locale: Locale, article: ArticleItem) {
  const data = article[locale];
  const author = ARTICLE_AUTHORS[article.authorId];
  const url = `${SITE_CONFIG.domain}${localizedPath(locale, `/articles/${article.slug}`)}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.title,
    description: data.excerpt,
    abstract: data.quickAnswer,
    keywords: data.targetKeywords.join(", "),
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      "@id": `${SITE_CONFIG.domain}/team#${article.authorId}`,
      name: author.name,
      jobTitle: locale === "id" ? author.idRole : author.enRole,
      url: `${SITE_CONFIG.domain}${localizedPath(locale, "/team")}`,
    },
    publisher: {
      "@id": ORG_ID,
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/brand/awp-emblem.png`,
      },
    },
    image: `${SITE_CONFIG.domain}/brand/opengraph-image.jpg`,
  };
}

export function buildArticleFaqSchema(locale: Locale, article: ArticleItem) {
  const data = article[locale];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
