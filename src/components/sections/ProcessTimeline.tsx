import { Reveal } from "@/components/motion/Reveal";
import type { SiteDictionary } from "@/lib/i18n/types";

interface ProcessTimelineProps {
  dict: SiteDictionary;
}

export function ProcessTimeline({ dict }: ProcessTimelineProps) {
  const { processSection } = dict;

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#1B7D33] uppercase">
            {processSection.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0D1F45] sm:text-4xl">
            {processSection.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {processSection.subtitle}
          </p>
        </Reveal>

        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSection.steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.06}>
              <li className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-2xl font-bold text-[#2859A5]">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-[#0D1F45]/6 px-2.5 py-0.5 text-[11px] font-bold text-[#0D1F45]">
                    {step.timeline}
                  </span>
                </div>
                <div className="mt-3 h-[2px] w-8 rounded-full bg-[#2CB34A]" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#0D1F45]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
