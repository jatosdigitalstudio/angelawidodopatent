import { BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { FAQS } from "@/lib/data/faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { LawMatrixSection } from "@/components/sections/LawMatrixSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CtaBanner } from "@/components/sections/CtaBanner";

interface IpGuideViewProps {
  locale: Locale;
}

export function IpGuideView({ locale }: IpGuideViewProps) {
  const dict = getDictionary(locale);
  const guide = dict.pages.ipGuide;

  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Panduan HKI" : "IP Guide", path: "/ip-guide" },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(locale, breadcrumbs),
          buildFaqSchema(locale, FAQS.slice(0, 5)),
        ]}
      />

      <PageHeader
        locale={locale}
        eyebrow={guide.eyebrow}
        title={guide.title}
        subtitle={guide.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#2859A5]/25 bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#1B7D33] uppercase">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{guide.quickSummaryTitle}</span>
            </div>
            <p className="mt-2.5 text-base leading-relaxed text-slate-700">
              {guide.quickSummaryBody}
            </p>
          </div>

          <div className="mt-10">
            <h2 className="flex items-center gap-2 font-serif text-3xl font-semibold text-[#0D1F45]">
              <Sparkles className="h-5 w-5 text-[#C89B2B]" aria-hidden="true" />
              <span>{guide.recentReformsTitle}</span>
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {guide.recentReforms.map((reform) => (
                <article
                  key={reform.statute}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <span className="inline-block rounded-full bg-[#2CB34A]/15 px-2.5 py-0.5 text-xs font-bold text-[#16652A]">
                    {reform.year}
                  </span>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#0D1F45]">
                    {reform.statute}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {reform.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-3xl font-semibold text-[#0D1F45]">
              {guide.foreignFilingTitle}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {guide.foreignFilingPoints.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2859A5]" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#0D1F45]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{point.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LawMatrixSection dict={dict} showGuideCta={false} />
      <ProcessTimeline dict={dict} />
      <CtaBanner dict={dict} />
    </>
  );
}
