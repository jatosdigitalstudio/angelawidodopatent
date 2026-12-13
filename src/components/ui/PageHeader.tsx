import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/lib/seo/schema";
import type { Locale } from "@/lib/i18n/types";
import { localizedPath } from "@/lib/utils";

interface PageHeaderProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({
  locale,
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0D1F45] text-white">
      <div className="bg-legal-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#2859A5]/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-6 lg:py-14">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  )}
                  {isLast ? (
                    <span className="font-semibold text-[#F2EA49]" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={localizedPath(locale, crumb.path)}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-xs font-bold tracking-[0.22em] text-[#B6F3C4] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2.5 max-w-4xl font-serif text-3xl leading-tight font-semibold text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
          {subtitle}
        </p>
      </div>

      <div className="flex h-1 w-full" aria-hidden="true">
        <div className="w-2/3 bg-[#2CB34A]" />
        <div className="w-1/3 bg-[#D4A72C]" />
      </div>
    </section>
  );
}
