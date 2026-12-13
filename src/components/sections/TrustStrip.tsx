import { Award } from "lucide-react";
import type { SiteDictionary } from "@/lib/i18n/types";

interface TrustStripProps {
  dict: SiteDictionary;
}

export function TrustStrip({ dict }: TrustStripProps) {
  return (
    <section
      aria-label={dict.trustStrip.eyebrow}
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <p className="text-center text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
          {dict.trustStrip.eyebrow}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {dict.trustStrip.items.map((item) => (
            <div
              key={item.code}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2859A5]/10 text-[#2859A5]">
                <Award className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold tracking-wider text-[#0D1F45]">
                  {item.code}
                </p>
                <p className="truncate text-[11px] text-slate-600">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
