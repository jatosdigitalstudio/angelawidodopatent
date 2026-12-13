import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Globe2,
  MessageCircle,
  Scale,
} from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/seo/schema";
import { getWhatsAppUrl } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { localizedPath } from "@/lib/utils";

interface ServiceDetailViewProps {
  locale: Locale;
  slug: string;
}

export function ServiceDetailView({ locale, slug }: ServiceDetailViewProps) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const dict = getDictionary(locale);
  const content = service[locale];
  const labels = dict.pages.serviceDetail;
  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 4);

  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Layanan" : "Services", path: "/services" },
    { name: content.shortName, path: `/services/${slug}` },
  ];

  const whatsappMessage =
    locale === "id"
      ? `Halo Angela Widodo Patent, saya ingin menanyakan layanan ${content.name}.`
      : `Hello Angela Widodo Patent, I would like to inquire about ${content.name} in Indonesia.`;

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(locale, breadcrumbs),
          buildServiceSchema(locale, service),
        ]}
      />

      <PageHeader
        locale={locale}
        eyebrow={content.shortName}
        title={content.name}
        subtitle={content.summary}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href={localizedPath(locale, "/services")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2859A5] hover:text-[#0D1F45]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{labels.backToServices}</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
                <p className="text-base leading-relaxed text-slate-700">
                  {content.definition}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2859A5] uppercase">
                      <Scale className="h-4 w-4 text-[#2CB34A]" aria-hidden="true" />
                      <span>{labels.legalBasisHeading}</span>
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-slate-800">
                      {content.statute}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2859A5] uppercase">
                      <Clock className="h-4 w-4 text-[#C89B2B]" aria-hidden="true" />
                      <span>{labels.termHeading}</span>
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-slate-800">
                      {content.term}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
                <h2 className="font-serif text-2xl font-semibold text-[#0D1F45]">
                  {labels.scopeHeading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {content.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2CB34A]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border-l-4 border-[#2859A5] bg-white p-6 shadow-xs ring-1 ring-slate-200">
                <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#0D1F45]">
                  <Globe2 className="h-5 w-5 text-[#2859A5]" aria-hidden="true" />
                  <span>{labels.foreignCounselHeading}</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {content.foreignCounselNote}
                </p>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#0D1F45]">
                  <FileText className="h-5 w-5 text-[#2CB34A]" aria-hidden="true" />
                  <span>{labels.keyDeliverablesHeading}</span>
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {content.deliverables.map((item) => (
                    <li key={item} className="rounded-lg bg-[#F8FAFC] px-3.5 py-2.5">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 space-y-2.5">
                  <Link
                    href={localizedPath(locale, `/contact?service=${slug}`)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2859A5] px-4 py-2 text-sm font-bold text-white hover:bg-[#1E4484]"
                  >
                    <span>{labels.inquireCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2CB34A] px-4 py-2 text-sm font-bold text-[#071A0E] hover:bg-[#38C456]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{labels.whatsappCta}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h2 className="font-serif text-xl font-semibold text-[#0D1F45]">
                  {labels.relatedServicesHeading}
                </h2>
                <ul className="mt-3 divide-y divide-slate-100">
                  {related.map((item) => (
                    <li key={item.slug} className="py-2.5">
                      <Link
                        href={localizedPath(locale, `/services/${item.slug}`)}
                        className="flex items-center justify-between text-sm font-semibold text-slate-700 hover:text-[#2859A5]"
                      >
                        <span>{item[locale].shortName}</span>
                        <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner dict={dict} />
    </>
  );
}
