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
const IMELDA_ID = `${SITE_CONFIG.domain}/team#imelda-angela`;
const YOGI_ID = `${SITE_CONFIG.domain}/team#yogi-widodo`;

export function buildOrganizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "ProfessionalService", "Organization"],
    "@id": ORG_ID,
    name: SITE_CONFIG.brandName,
    legalName: "Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant)",
    alternateName: [
      "Angela Widodo",
      "Angela & Widodo",
      "Angela & Widodo Intellectual Property Consultant",
      "Angela Widodo IP",
      "AWP",
    ],
    url: SITE_CONFIG.domain,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_CONFIG.domain}/#logo`,
      url: `${SITE_CONFIG.domain}/brand/awp-emblem.png`,
      contentUrl: `${SITE_CONFIG.domain}/brand/awp-emblem.png`,
      width: 513,
      height: 513,
      caption: "Angela & Widodo Intellectual Property Consultant Emblem",
    },
    image: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.domain}/brand/opengraph-image.jpg`,
      width: 1200,
      height: 630,
    },
    description:
      locale === "id"
        ? "Angela Widodo (Angela Widodo Patent / Angela & Widodo) adalah firma Konsultan Kekayaan Intelektual terdaftar di Jakarta Pusat yang didirikan oleh Imelda Angela (Konsultan HKI No. 110/2006) dan Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. Berpengalaman 20+ tahun dengan komitmen respons 24 jam untuk Paten, Merek, Desain Industri, Hak Cipta, litigasi HKI, serta perizinan BKPM & BPOM."
        : "Angela Widodo (officially Angela Widodo Patent / Angela & Widodo Intellectual Property Consultant) is a registered Indonesian intellectual property consulting firm in Central Jakarta co-founded by Imelda Angela (IPR Consultant No. 110/2006) and Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. With 20+ years of experience and a 24-hour response commitment, the firm handles Patent, Trademark, Industrial Design, Copyright, IP litigation, and BKPM/BPOM licensing locally and worldwide.",
    slogan:
      locale === "id"
        ? "Perlindungan Proaktif Kekayaan Intelektual di Indonesia & Pasar Global"
        : "Proactive Intellectual Property Protection in Indonesia & Global Markets",
    founder: [
      {
        "@type": "Person",
        "@id": IMELDA_ID,
        name: "Imelda Angela",
      },
      {
        "@type": "Person",
        "@id": YOGI_ID,
        name: "Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
      },
    ],
    foundingLocation: {
      "@type": "Place",
      name: "Jakarta, Indonesia",
    },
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
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Registered Intellectual Property Consultant",
      identifier: "IPR Consultant No. 110/2006",
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "Directorate General of Intellectual Property (DGIP / DJKI), Ministry of Law, Republic of Indonesia",
      },
    },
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
    alternateName: ["Angela Widodo", "Angela & Widodo", "angelawidodo.com"],
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    publisher: { "@id": ORG_ID },
  };
}

export function buildWebPageSchema({
  locale,
  path,
  name,
  description,
  type = "WebPage",
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";
}) {
  const url = `${SITE_CONFIG.domain}${localizedPath(locale, path)}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable='true']"],
    },
  };
}

export function buildPartnersPersonSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": IMELDA_ID,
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
        "@id": YOGI_ID,
        name: "Ir. W. Yogi Widodo, S.H., M.Ak., LL.M.",
        alternateName: ["Wiharto Yogi Widodo", "Yogi Widodo"],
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
        width: 513,
        height: 513,
      },
    },
    image: `${SITE_CONFIG.domain}/brand/opengraph-image.jpg`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable='true']"],
    },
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
