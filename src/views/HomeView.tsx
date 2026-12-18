import { getDictionary, type Locale } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPartnersPersonSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";
import { FAQS } from "@/lib/data/faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { LawMatrixSection } from "@/components/sections/LawMatrixSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ArticlesPreviewSection } from "@/components/sections/ArticlesPreviewSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const dict = getDictionary(locale);
  const homeFaqs = FAQS.slice(0, 5);

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            locale,
            path: "/",
            name: dict.meta.siteTitle,
            description: dict.meta.defaultDescription,
          }),
          buildPartnersPersonSchema(locale),
          buildFaqSchema(locale, homeFaqs),
          buildBreadcrumbSchema(locale, [
            { name: locale === "id" ? "Beranda" : "Home", path: "/" },
          ]),
        ]}
      />
      <HeroSection dict={dict} />
      <TrustStrip dict={dict} />
      <AboutSection dict={dict} />
      <ServicesOverview dict={dict} />
      <ProcessTimeline dict={dict} />
      <LawMatrixSection dict={dict} />
      <TeamSection dict={dict} />
      <ArticlesPreviewSection locale={locale} />
      <FaqAccordion
        dict={dict}
        items={homeFaqs}
        showFilters={false}
        showViewAll
      />
      <CtaBanner dict={dict} />
    </>
  );
}
