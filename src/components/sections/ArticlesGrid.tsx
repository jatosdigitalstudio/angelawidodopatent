"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  getLocalizedArticle,
  type ArticleCategory,
} from "@/lib/data/articles";
import type { Locale } from "@/lib/i18n/types";
import { cn, localizedPath } from "@/lib/utils";

interface ArticlesGridProps {
  locale: Locale;
}

export function ArticlesGrid({ locale }: ArticlesGridProps) {
  const [selected, setSelected] = useState<ArticleCategory | "all">("all");

  const filtered =
    selected === "all"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selected);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected("all")}
          className={cn(
            "min-h-[38px] rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer",
            selected === "all"
              ? "bg-[#0D1F45] text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:border-[#2859A5]/40"
          )}
        >
          {locale === "id" ? "Semua Topik" : "All Topics"} ({ARTICLES.length})
        </button>
        {ARTICLE_CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setSelected(cat.key)}
            className={cn(
              "min-h-[38px] rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer",
              selected === cat.key
                ? "bg-[#0D1F45] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-[#2859A5]/40"
            )}
          >
            {cat[locale]}
          </button>
        ))}
      </div>

      {/* Article Cards */}
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((raw) => {
          const article = getLocalizedArticle(raw, locale);
          return (
            <article
              key={article.slug}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2859A5]/40 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-md bg-[#2CB34A]/10 px-2.5 py-1 text-[11px] font-bold text-[#16652A]">
                  {article.statuteBadge}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {article.readTimeMinutes} {locale === "id" ? "mnt" : "min"}
                  </span>
                </span>
              </div>

              <h2 className="mt-4 font-serif text-xl leading-snug font-semibold text-[#0D1F45] group-hover:text-[#2859A5]">
                <Link href={localizedPath(locale, `/articles/${article.slug}`)}>
                  {article.title}
                </Link>
              </h2>

              <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">
                {article.excerpt}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                <span className="font-medium text-slate-500">
                  {article.author.name}
                </span>
                <Link
                  href={localizedPath(locale, `/articles/${article.slug}`)}
                  className="inline-flex items-center gap-1 font-semibold text-[#2859A5] group-hover:text-[#1B7D33]"
                >
                  <span>{locale === "id" ? "Baca" : "Read"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
