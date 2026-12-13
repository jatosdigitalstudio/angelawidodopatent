import {
  ArrowUpRight,
  Clock,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

interface ContactViewProps {
  locale: Locale;
  defaultService?: string;
}

export function ContactView({ locale, defaultService }: ContactViewProps) {
  const dict = getDictionary(locale);
  const cp = dict.contactPage;
  const whatsappUrl = getWhatsAppUrl(dict.ctaBanner.whatsappPrefill);

  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Kontak" : "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(locale, breadcrumbs)} />
      <PageHeader
        locale={locale}
        eyebrow={cp.eyebrow}
        title={cp.title}
        subtitle={cp.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ConsultationForm dict={dict} defaultService={defaultService} />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h2 className="font-serif text-2xl font-semibold text-[#0D1F45]">
                  {cp.officeHeading}
                </h2>
                <address className="mt-4 space-y-3.5 text-sm not-italic text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2CB34A]" aria-hidden="true" />
                    <p>{SITE_CONFIG.address.full}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2859A5]" aria-hidden="true" />
                    <div>
                      <p>{SITE_CONFIG.hours[locale]}</p>
                      <p className="text-xs font-semibold text-[#1B7D33]">
                        {dict.hero.responseBadge}
                      </p>
                    </div>
                  </div>
                </address>

                <div className="mt-5 space-y-2.5 text-sm">
                  <a
                    href={`tel:${SITE_CONFIG.phoneE164}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 font-semibold text-[#0D1F45] hover:border-[#2859A5]/40"
                  >
                    <Phone className="h-4 w-4 text-[#2859A5]" aria-hidden="true" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#1B7D33]/25 bg-[#2CB34A]/10 px-4 py-2.5 font-semibold text-[#16652A] hover:bg-[#2CB34A]/20"
                  >
                    <span className="inline-flex items-center gap-3">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp · {SITE_CONFIG.phoneDisplay}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 font-semibold text-[#0D1F45] hover:border-[#2859A5]/40"
                  >
                    <Mail className="h-4 w-4 text-[#2859A5]" aria-hidden="true" />
                    <span className="break-all">{SITE_CONFIG.email}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0D1F45] p-6 text-white shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F2EA49] uppercase">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  <span>{cp.foreignCounselNoteTitle}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {cp.foreignCounselNoteBody}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
