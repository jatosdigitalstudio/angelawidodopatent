import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, FlaskConical, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  PARTNERS,
  TECHNICAL_SPECIALISTS,
  TRADEMARK_TEAM,
} from "@/lib/data/team";
import type { SiteDictionary } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface TeamSectionProps {
  dict: SiteDictionary;
  detailed?: boolean;
}

export function TeamSection({ dict, detailed = false }: TeamSectionProps) {
  const { locale, teamSection } = dict;

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#1B7D33] uppercase">
              {teamSection.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D1F45] sm:text-4xl">
              {teamSection.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {teamSection.subtitle}
            </p>
          </div>

          {!detailed && (
            <Link
              href={localizedPath(locale, "/team")}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-[#2859A5]/25 bg-white px-4 py-2 text-sm font-semibold text-[#2859A5] transition-colors hover:bg-[#2859A5] hover:text-white"
            >
              <span>{teamSection.viewTeamCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PARTNERS.map((partner, idx) => {
            const info = partner[locale];
            return (
              <Reveal key={partner.slug} delay={idx * 0.08}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div className="relative h-32 w-26 shrink-0 overflow-hidden rounded-xl border-2 border-[#2859A5]/20 bg-slate-100">
                      <Image
                        src={partner.image}
                        alt={`${partner.name} — ${info.role}`}
                        fill
                        sizes="104px"
                        priority={detailed}
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2859A5]/10 px-2.5 py-0.5 text-xs font-bold text-[#2859A5]">
                        <Award className="h-3.5 w-3.5 text-[#2CB34A]" aria-hidden="true" />
                        <span>{info.role}</span>
                      </span>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0D1F45]">
                        {partner.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {info.shortBio}
                      </p>
                    </div>
                  </div>

                  {detailed && (
                    <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                      {info.fullBio.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                    {info.credentials.slice(0, detailed ? 4 : 2).map((cred) => (
                      <span
                        key={cred}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        <ShieldCheck className="h-3 w-3 text-[#2CB34A]" aria-hidden="true" />
                        <span>{cred}</span>
                      </span>
                    ))}
                  </div>

                  {detailed && (
                    <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:grid-cols-2">
                      <div>
                        <p className="font-bold tracking-wider text-slate-500 uppercase">
                          {teamSection.careerLabel}
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {info.milestones.map((m) => (
                            <li key={m}>• {m}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-bold tracking-wider text-slate-500 uppercase">
                          {locale === "id" ? "Pendidikan" : "Education"}
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {info.education.map((e) => (
                            <li key={e}>• {e}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Compact Specialist & Trademark Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#0D1F45]">
              <FlaskConical className="h-4 w-4 text-[#2CB34A]" aria-hidden="true" />
              <span>{teamSection.specialistsHeading}</span>
            </h3>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TECHNICAL_SPECIALISTS.map((spec) => (
                <div
                  key={spec.name}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3"
                >
                  <p className="font-serif text-lg font-semibold text-[#0D1F45]">
                    {spec.name}
                  </p>
                  <p className="text-xs font-semibold text-[#2859A5]">
                    {spec[locale].discipline}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#0D1F45]">
              <Award className="h-4 w-4 text-[#2859A5]" aria-hidden="true" />
              <span>{teamSection.trademarkTeamHeading}</span>
            </h3>
            <div className="mt-3.5 space-y-3">
              {TRADEMARK_TEAM.map((member) => (
                <div
                  key={member.name}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-serif text-lg font-semibold text-[#0D1F45]">
                      {member.name}
                    </p>
                    <span className="rounded-md bg-[#2CB34A]/10 px-2 py-0.5 text-[11px] font-bold text-[#16652A]">
                      {member[locale].role}
                    </span>
                  </div>
                  {detailed && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {member[locale].bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
