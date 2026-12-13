import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ARTICLES, getLocalizedArticle } from "@/lib/data/articles";
import type { Locale } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface ArticlesPreviewSectionProps {
  locale: Locale;
}

export function ArticlesPreviewSection({ locale }: ArticlesPreviewSectionProps) {
  const featured = ARTICLES.slice(0, 3);

  return (
    <section className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#1B7D33] uppercase">
              {locale === "id" ? "Artikel & Wawasan HKI" : "IP Insights & Briefings"}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D1F45] sm:text-4xl">
              {locale === "id"
                ? "Panduan Praktis Hukum HKI Indonesia"
                : "Latest Indonesian IP Guides & Updates"}
            </h2>
          </div>

          <Link
            href={localizedPath(locale, "/articles")}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-[#2859A5]/25 bg-white px-4 py-2 text-sm font-semibold text-[#2859A5] transition-colors hover:bg-[#2859A5] hover:text-white"
          >
            <span>{locale === "id" ? "Semua Artikel" : "All Articles"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featured.map((raw, idx) => {
            const article = getLocalizedArticle(raw, locale);
            return (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2859A5]/40 hover:shadow-md">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-[#2859A5]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#2859A5]">
                      {article.statuteBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {article.readTimeMinutes} {locale === "id" ? "mnt" : "min"}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-serif text-xl leading-snug font-semibold text-[#0D1F45] group-hover:text-[#2859A5]">
                    <Link href={localizedPath(locale, `/articles/${article.slug}`)}>
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">
                    {article.excerpt}
                  </p>

                  <Link
                    href={localizedPath(locale, `/articles/${article.slug}`)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2859A5] group-hover:text-[#1B7D33]"
                  >
                    <span>{locale === "id" ? "Baca Panduan" : "Read Guide"}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
