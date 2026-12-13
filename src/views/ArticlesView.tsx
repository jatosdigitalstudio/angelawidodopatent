import { getDictionary, type Locale } from "@/lib/i18n";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArticlesGrid } from "@/components/sections/ArticlesGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface ArticlesViewProps {
  locale: Locale;
}

export function ArticlesView({ locale }: ArticlesViewProps) {
  const dict = getDictionary(locale);
  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Artikel" : "Articles", path: "/articles" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(locale, breadcrumbs)} />
      <PageHeader
        locale={locale}
        eyebrow={locale === "id" ? "Wawasan & Panduan HKI" : "IP Insights & Legal Briefings"}
        title={
          locale === "id"
            ? "Artikel Paten, Merek & Regulasi HKI Indonesia"
            : "Indonesian Patent, Trademark & IP Law Articles"
        }
        subtitle={
          locale === "id"
            ? "Panduan singkat berbasis regulasi 2024–2026 bagi bisnis lokal, UMKM, dan konsultan internasional."
            : "Concise, statute-verified guides covering DGIP filings, Law No. 65/2024, PCT, Madrid Protocol, BPOM, and enforcement."
        }
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ArticlesGrid locale={locale} />
        </div>
      </section>

      <CtaBanner dict={dict} />
    </>
  );
}
