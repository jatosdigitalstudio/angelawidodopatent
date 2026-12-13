import { getDictionary, type Locale } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { FAQS } from "@/lib/data/faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface FaqViewProps {
  locale: Locale;
}

export function FaqView({ locale }: FaqViewProps) {
  const dict = getDictionary(locale);
  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(locale, breadcrumbs),
          buildFaqSchema(locale, FAQS),
        ]}
      />
      <PageHeader
        locale={locale}
        eyebrow={dict.pages.faq.eyebrow}
        title={dict.pages.faq.title}
        subtitle={dict.pages.faq.subtitle}
        breadcrumbs={breadcrumbs}
      />
      <FaqAccordion dict={dict} items={FAQS} showFilters />
      <CtaBanner dict={dict} />
    </>
  );
}
