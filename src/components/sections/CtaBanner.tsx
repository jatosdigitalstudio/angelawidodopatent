import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { getWhatsAppUrl } from "@/lib/site";
import type { SiteDictionary } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface CtaBannerProps {
  dict: SiteDictionary;
}

export function CtaBanner({ dict }: CtaBannerProps) {
  const { locale, ctaBanner } = dict;
  const contactHref = localizedPath(locale, "/contact");
  const whatsappUrl = getWhatsAppUrl(ctaBanner.whatsappPrefill);

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0D1F45] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12">
            <div className="bg-legal-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-bold tracking-[0.22em] text-[#F2EA49] uppercase">
                  {ctaBanner.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold text-white sm:text-4xl">
                  {ctaBanner.title}
                </h2>
                <p className="mt-2 text-sm text-slate-200 sm:text-base">
                  {ctaBanner.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={contactHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2CB34A] px-6 py-2.5 text-sm font-bold text-[#071A0E] transition-colors hover:bg-[#38C456]"
                >
                  <span>{ctaBanner.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F2EA49]/60 hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#F2EA49]" aria-hidden="true" />
                  <span>{ctaBanner.whatsappCta}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
