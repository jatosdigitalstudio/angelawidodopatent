"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site";
import type { SiteDictionary } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface HeroSectionProps {
  dict: SiteDictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  const { locale, hero, ctaBanner } = dict;
  const contactHref = localizedPath(locale, "/contact");
  const servicesHref = localizedPath(locale, "/services");
  const whatsappUrl = getWhatsAppUrl(ctaBanner.whatsappPrefill);

  return (
    <section className="relative overflow-hidden bg-[#0D1F45] text-white">
      <div className="bg-legal-grid pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 right-[-8%] h-[480px] w-[480px] rounded-full bg-[#2859A5]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[280px] w-[280px] rounded-full bg-[#2CB34A]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Clean Headline, Concise Value Prop & CTAs */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl lg:text-[62px]"
            >
              {hero.headline}{" "}
              <span className="text-[#F2EA49]">{hero.headlineAccent}</span>
            </motion.h1>

            <motion.p
              data-speakable="true"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href={contactHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#2CB34A] px-6 py-3 text-sm font-bold text-[#071A0E] shadow-lg shadow-[#2CB34A]/20 transition-all hover:bg-[#38C456]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#F2EA49]/60 hover:bg-white/[0.12]"
              >
                <MessageCircle className="h-4 w-4 text-[#F2EA49]" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>

              <Link
                href={servicesHref}
                className="inline-flex min-h-[48px] items-center px-3 py-3 text-sm font-semibold text-slate-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#F2EA49] hover:decoration-[#F2EA49]"
              >
                {hero.tertiaryCta}
              </Link>
            </motion.div>
          </div>

          {/* Right: Streamlined 2x2 Metrics Card Only (Zero Redundant Logo/Badge) */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
              <div className="grid grid-cols-2 gap-3.5">
                {hero.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#08142E]/75 p-4 transition-colors hover:border-white/20"
                  >
                    <p className="font-serif text-3xl font-bold text-[#F2EA49] sm:text-4xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs font-bold tracking-wide text-white">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-300">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-slate-200">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#2CB34A]"
                  aria-hidden="true"
                />
                <span>
                  {locale === "id"
                    ? "Selaras UU Paten 65/2024 & Putusan MK 144/2023 (non-use 5 thn)."
                    : "Aligned with Patent Law 65/2024 & MK 144/2023 (5-yr non-use)."}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex h-1 w-full" aria-hidden="true">
        <div className="w-2/3 bg-[#2CB34A]" />
        <div className="w-1/3 bg-[#D4A72C]" />
      </div>
    </section>
  );
}
