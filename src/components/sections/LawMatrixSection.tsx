import Link from "next/link";
import { ArrowRight, BookOpenCheck, Scale } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { INDONESIAN_IP_LAWS } from "@/lib/data/laws";
import type { SiteDictionary } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface LawMatrixSectionProps {
  dict: SiteDictionary;
  showGuideCta?: boolean;
}

export function LawMatrixSection({
  dict,
  showGuideCta = true,
}: LawMatrixSectionProps) {
  const { locale, lawMatrix } = dict;

  return (
    <section className="border-y border-slate-200 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2CB34A]/30 bg-[#2CB34A]/10 px-3 py-1 text-xs font-bold text-[#16652A]">
              <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lawMatrix.updatedBadge}</span>
            </div>
            <h2 className="mt-2.5 font-serif text-3xl font-semibold text-[#0D1F45] sm:text-4xl">
              {lawMatrix.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {lawMatrix.subtitle}
            </p>
          </div>

          {showGuideCta && (
            <Link
              href={localizedPath(locale, "/ip-guide")}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#0D1F45] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2859A5]"
            >
              <span>{lawMatrix.guideCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <Reveal delay={0.06} className="mt-7">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0D1F45] text-white">
                  <th scope="col" className="px-5 py-3.5 text-xs font-bold tracking-wider uppercase">
                    {lawMatrix.columns.ipRight}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-xs font-bold tracking-wider uppercase">
                    {lawMatrix.columns.statute}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-xs font-bold tracking-wider uppercase">
                    {lawMatrix.columns.term}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-xs font-bold tracking-wider uppercase">
                    {lawMatrix.columns.keyHighlights}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {INDONESIAN_IP_LAWS.map((row) => {
                  const data = row[locale];
                  return (
                    <tr key={row.slug} className="transition-colors hover:bg-[#F8FAFC]">
                      <th scope="row" className="px-5 py-3.5 align-top font-semibold text-[#0D1F45]">
                        <Link
                          href={localizedPath(locale, `/services/${row.slug}`)}
                          className="inline-flex items-center gap-1.5 text-[#2859A5] hover:underline"
                        >
                          <Scale className="h-3.5 w-3.5 shrink-0 text-[#2CB34A]" aria-hidden="true" />
                          <span>{data.ipRight}</span>
                        </Link>
                      </th>
                      <td className="px-5 py-3.5 align-top text-slate-800">
                        <p className="font-semibold">{data.statute}</p>
                        {data.replaces && (
                          <p className="mt-0.5 text-xs font-medium text-[#1B7D33]">
                            {data.replaces}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 align-top font-medium text-slate-700">
                        {data.term}
                      </td>
                      <td className="px-5 py-3.5 align-top text-slate-600">
                        {data.highlights}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
