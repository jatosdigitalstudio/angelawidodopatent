import { Award } from "lucide-react";
import type { SiteDictionary } from "@/lib/i18n/types";

interface TrustStripProps {
  dict: SiteDictionary;
}

export function TrustStrip({ dict }: TrustStripProps) {
  return (
    <section
      aria-label={dict.trustStrip.eyebrow}
      className="border-b border-slate-200/90 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-slate-200">
          {dict.trustStrip.items.map((item, idx) => (
            <div
              key={item.code}
              className={`flex items-center gap-2.5 ${idx > 0 ? "lg:pl-5" : ""}`}
            >
              <Award className="h-4 w-4 shrink-0 text-[#2859A5]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-extrabold tracking-wider text-[#0D1F45]">
                  {item.code}
                </p>
                <p className="truncate text-[11px] text-slate-500">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
