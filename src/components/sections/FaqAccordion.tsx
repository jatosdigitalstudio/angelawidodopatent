"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  FAQ_CATEGORIES,
  FAQS,
  type FaqCategory,
  type FaqItem,
} from "@/lib/data/faqs";
import type { SiteDictionary } from "@/lib/i18n/types";
import { cn, localizedPath } from "@/lib/utils";

interface FaqAccordionProps {
  dict: SiteDictionary;
  items?: FaqItem[];
  showFilters?: boolean;
  showViewAll?: boolean;
}

export function FaqAccordion({
  dict,
  items = FAQS,
  showFilters = true,
  showViewAll = false,
}: FaqAccordionProps) {
  const { locale, faqSection } = dict;
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | "all">(
    "all"
  );
  const [openSlug, setOpenSlug] = useState<string | null>(items[0]?.slug ?? null);

  const filtered =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <section className="border-t border-slate-200 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#1B7D33] uppercase">
              {faqSection.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D1F45] sm:text-4xl">
              {faqSection.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {faqSection.subtitle}
            </p>
          </div>

          {showViewAll && (
            <Link
              href={localizedPath(locale, "/faq")}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-[#2859A5]/25 bg-[#2859A5]/5 px-4 py-2 text-sm font-semibold text-[#2859A5] transition-colors hover:bg-[#2859A5] hover:text-white"
            >
              <span>{faqSection.viewAllCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {showFilters && (
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "min-h-[38px] rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                selectedCategory === "all"
                  ? "bg-[#0D1F45] text-white"
                  : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#2859A5]/40"
              )}
            >
              {faqSection.allCategory}
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={cn(
                  "min-h-[38px] rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                  selectedCategory === cat.key
                    ? "bg-[#0D1F45] text-white"
                    : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#2859A5]/40"
                )}
              >
                {cat[locale]}
              </button>
            ))}
          </div>
        )}

        <div className="mt-7 space-y-2.5">
          {filtered.map((faq) => {
            const isOpen = openSlug === faq.slug;
            const content = faq[locale];
            return (
              <div
                key={faq.slug}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-colors",
                  isOpen
                    ? "border-[#2859A5]/40 bg-[#F8FAFC]"
                    : "border-slate-200 bg-white hover:border-slate-300"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.slug}`}
                    onClick={() => setOpenSlug(isOpen ? null : faq.slug)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-lg font-semibold text-[#0D1F45]">
                      {content.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#2859A5] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.slug}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-200/70 px-5 pt-3.5 pb-4 text-sm leading-relaxed text-slate-700">
                        {content.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
