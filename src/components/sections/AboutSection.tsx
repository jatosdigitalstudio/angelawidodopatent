import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { SiteDictionary } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface AboutSectionProps {
  dict: SiteDictionary;
}

export function AboutSection({ dict }: AboutSectionProps) {
  const { about } = dict;

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#1B7D33] uppercase">
              {about.eyebrow}
            </p>
            <h2 className="mt-2.5 font-serif text-3xl leading-tight font-semibold text-[#0D1F45] sm:text-4xl">
              {about.title}
            </h2>
            <p data-speakable="true" className="mt-4 text-base leading-relaxed text-slate-600">
              {about.introductionBody1} {about.introductionBody2}
            </p>

            <Link
              href={localizedPath(dict.locale, "/about")}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2859A5] hover:text-[#1B7D33]"
            >
              <span>
                {dict.locale === "id"
                  ? "Profil Lengkap Angela Widodo"
                  : "Full Firm Profile & Credentials"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <blockquote className="mt-6 rounded-xl border-l-4 border-[#2CB34A] bg-white p-5 shadow-xs ring-1 ring-slate-200/70">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#2859A5] uppercase">
                <Compass className="h-4 w-4 text-[#2CB34A]" aria-hidden="true" />
                <span>{about.philosophyTitle}</span>
              </div>
              <p className="mt-2 font-serif text-lg leading-snug text-[#0D1F45]">
                &ldquo;{about.philosophyBody}&rdquo;
              </p>
            </blockquote>
          </Reveal>

          <div className="space-y-3.5 lg:col-span-6">
            {about.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#2859A5]/35 hover:shadow-md">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D1F45] text-[#F2EA49]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#0D1F45]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
