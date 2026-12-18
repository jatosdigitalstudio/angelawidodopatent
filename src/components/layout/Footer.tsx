import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import { SERVICES } from "@/lib/data/services";
import type { SiteDictionary } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface FooterProps {
  dict: SiteDictionary;
}

export function Footer({ dict }: FooterProps) {
  const locale = dict.locale;
  const featuredServices = SERVICES.slice(0, 6);
  const whatsappUrl = getWhatsAppUrl(dict.ctaBanner.whatsappPrefill);

  return (
    <footer className="border-t-4 border-[#2CB34A] bg-[#0D1F45] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href={localizedPath(locale, "/")}
              className="group inline-flex"
              aria-label={SITE_CONFIG.brandName}
            >
              <BrandLockup variant="light" showRule />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              {dict.footer.tagline}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["IPR No. 110/2006", "PERADI", "AKHKI", "IIPS"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#2CB34A] hover:bg-white/10"
              >
                <span>{SITE_CONFIG.social.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F2EA49]" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#2CB34A] hover:bg-white/10"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F2EA49]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-white">
              {dict.footer.practiceHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {featuredServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={localizedPath(locale, `/services/${service.slug}`)}
                    className="text-slate-300 transition-colors hover:text-[#F2EA49]"
                  >
                    {service[locale].shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localizedPath(locale, "/services/licensing")}
                  className="text-slate-300 transition-colors hover:text-[#F2EA49]"
                >
                  {locale === "id" ? "Lisensi & BPOM" : "Licensing & BPOM"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold text-white">
              {dict.footer.firmHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href={localizedPath(locale, "/about")}
                  className="text-slate-300 transition-colors hover:text-[#F2EA49]"
                >
                  {locale === "id" ? "Tentang Kami" : "About Firm"}
                </Link>
              </li>
              {dict.nav.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localizedPath(locale, item.href)}
                    className="text-slate-300 transition-colors hover:text-[#F2EA49]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/llms.txt"
                  className="text-slate-400 transition-colors hover:text-[#2CB34A]"
                >
                  {dict.footer.llmsLinkLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-white">
              {dict.footer.contactHeading}
            </h2>
            <address className="mt-4 space-y-3 text-sm not-italic text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2CB34A]" aria-hidden="true" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F2EA49]" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.phoneE164}`} className="hover:text-white">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F2EA49]" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="break-all hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2CB34A]" aria-hidden="true" />
                <span>{SITE_CONFIG.hours[locale]}</span>
              </div>
            </address>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#2CB34A] px-4 py-2 text-sm font-bold text-[#071A0E] transition-colors hover:bg-[#38C456]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{dict.ctaBanner.whatsappCta}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {dict.footer.rightsReserved}</p>
          <p>{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
