import { getDictionary, type Locale } from "@/lib/i18n";
import {
  buildBreadcrumbSchema,
  buildPartnersPersonSchema,
} from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamSection } from "@/components/sections/TeamSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface TeamViewProps {
  locale: Locale;
}

export function TeamView({ locale }: TeamViewProps) {
  const dict = getDictionary(locale);
  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Tim" : "Team", path: "/team" },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(locale, breadcrumbs),
          buildPartnersPersonSchema(locale),
        ]}
      />
      <PageHeader
        locale={locale}
        eyebrow={dict.pages.team.eyebrow}
        title={dict.pages.team.title}
        subtitle={dict.pages.team.subtitle}
        breadcrumbs={breadcrumbs}
      />
      <TeamSection dict={dict} detailed />
      <CtaBanner dict={dict} />
    </>
  );
}
