import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { getServicesByCategory } from "@/lib/data/services";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { localizedPath } from "@/lib/utils";

interface ServicesViewProps {
  locale: Locale;
}

export function ServicesView({ locale }: ServicesViewProps) {
  const dict = getDictionary(locale);
  const coreServices = getServicesByCategory("core");
  const specializedServices = getServicesByCategory("specialized");

  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Layanan" : "Services", path: "/services" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(locale, breadcrumbs)} />
      <PageHeader
        locale={locale}
        eyebrow={dict.pages.services.eyebrow}
        title={dict.pages.services.title}
        subtitle={dict.pages.services.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-semibold text-[#0D1F45]">
            {dict.pages.services.coreHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service) => {
              const content = service[locale];
              return (
                <Link
                  key={service.slug}
                  href={localizedPath(locale, `/services/${service.slug}`)}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2859A5]/40 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2859A5] text-white">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2859A5]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#0D1F45] group-hover:text-[#2859A5]">
                    {content.shortName}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
                    {content.summary}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-semibold text-[#0D1F45]">
            {dict.pages.services.specializedHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specializedServices.map((service) => {
              const content = service[locale];
              return (
                <Link
                  key={service.slug}
                  href={localizedPath(locale, `/services/${service.slug}`)}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:-translate-y-0.5 hover:border-[#2859A5]/40 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D1F45] text-[#F2EA49]">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2859A5]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#0D1F45] group-hover:text-[#2859A5]">
                    {content.shortName}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
                    {content.summary}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner dict={dict} />
    </>
  );
}
