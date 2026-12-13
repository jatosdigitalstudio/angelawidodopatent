"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { BrandEmblem } from "@/components/brand/BrandEmblem";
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
      <div className="bg-legal-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-[500px] w-[500px] rounded-full bg-[#2859A5]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[300px] w-[300px] rounded-full bg-[#2CB34A]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:pt-18 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Headline & Concise Pitch */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#2CB34A]/40 bg-[#2CB34A]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#B6F3C4] uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-[#2CB34A]" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[56px]"
            >
              {hero.headline}{" "}
              <span className="text-[#F2EA49]">{hero.headlineAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>

            {/* Compact Trust Pills */}
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-200"
            >
              <li className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#2CB34A]" aria-hidden="true" />
                <span>{hero.responseBadge}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#F2EA49]" aria-hidden="true" />
                <span>{hero.experienceBadge}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-[#2CB34A]" aria-hidden="true" />
                <span>{hero.foreignCounselBadge}</span>
              </li>
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href={contactHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#2CB34A] px-6 py-3 text-sm font-bold text-[#071A0E] shadow-lg shadow-[#2CB34A]/20 transition-colors hover:bg-[#38C456]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#F2EA49]/60 hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-[#F2EA49]" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>

              <Link
                href={servicesHref}
                className="inline-flex min-h-[46px] items-center px-3 py-3 text-sm font-semibold text-slate-200 underline decoration-white/30 underline-offset-4 hover:text-[#F2EA49]"
              >
                {hero.tertiaryCta}
              </Link>
            </motion.div>
          </div>

          {/* Right Authority Dossier Card (Trimmed & Scannable) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <BrandEmblem size={48} decorative />
                  <div>
                    <p className="text-sm font-extrabold tracking-[0.09em] text-white">
                      ANGELA <span className="text-[#F2EA49]">&amp;</span> WIDODO
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold tracking-[0.2em] text-slate-300 uppercase">
                      IP Consultant · Jakarta
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[#2CB34A]/40 bg-[#2CB34A]/20 px-2.5 py-1 text-[11px] font-bold text-[#B6F3C4]">
                  DGIP / DJKI
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {hero.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#08142E]/70 p-4"
                  >
                    <p className="font-serif text-3xl font-bold text-[#F2EA49]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-bold text-white">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-300">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#F2EA49]/25 bg-[#F2EA49]/10 px-3.5 py-2.5 text-xs text-slate-100">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#F2EA49]"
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

      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="w-2/3 bg-[#2CB34A]" />
        <div className="w-1/3 bg-[#D4A72C]" />
      </div>
    </section>
  );
}
