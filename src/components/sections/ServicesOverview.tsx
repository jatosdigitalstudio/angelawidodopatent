"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  getServicesByCategory,
  type ServiceCategory,
} from "@/lib/data/services";
import type { SiteDictionary } from "@/lib/i18n/types";
import { cn, localizedPath } from "@/lib/utils";

interface ServicesOverviewProps {
  dict: SiteDictionary;
}

export function ServicesOverview({ dict }: ServicesOverviewProps) {
  const [activeTab, setActiveTab] = useState<ServiceCategory>("core");
  const locale = dict.locale;
  const services = getServicesByCategory(activeTab);

  return (
    <section className="border-y border-slate-200 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#1B7D33] uppercase">
              {dict.servicesSection.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D1F45] sm:text-4xl">
              {dict.servicesSection.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {dict.servicesSection.subtitle}
            </p>
          </div>

          <Link
            href={localizedPath(locale, "/services")}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg border border-[#2859A5]/25 bg-[#2859A5]/5 px-4 py-2 text-sm font-semibold text-[#2859A5] transition-colors hover:bg-[#2859A5] hover:text-white"
          >
            <span>{dict.servicesSection.viewAllCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label={dict.servicesSection.title}
          className="mt-6 inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1"
        >
          {(["core", "specialized"] as ServiceCategory[]).map((tab) => {
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
                  selected
                    ? "bg-[#0D1F45] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0D1F45]"
                )}
              >
                {tab === "core"
                  ? dict.servicesSection.tabCore
                  : dict.servicesSection.tabSpecialized}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const content = service[locale];
              return (
                <Link
                  key={service.slug}
                  href={localizedPath(locale, `/services/${service.slug}`)}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2859A5]/40 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2859A5] text-white transition-colors group-hover:bg-[#0D1F45]">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2859A5]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#0D1F45] group-hover:text-[#2859A5]">
                    {content.shortName}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {content.summary}
                  </p>
                </Link>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
