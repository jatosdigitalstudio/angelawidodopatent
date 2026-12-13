import { cn } from "@/lib/utils";
import { BrandEmblem } from "./BrandEmblem";

interface BrandLockupProps {
  variant?: "dark" | "light";
  compact?: boolean;
  showRule?: boolean;
  className?: string;
}

export function BrandLockup({
  variant = "dark",
  compact = false,
  showRule = false,
  className,
}: BrandLockupProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <BrandEmblem
        size={compact ? 38 : 46}
        className="drop-shadow-xs transition-transform duration-300 group-hover:scale-[1.03]"
        decorative
      />
      <div className="inline-flex flex-col leading-none">
        <div
          className={cn(
            "flex items-baseline gap-1 font-extrabold tracking-[0.04em]",
            compact ? "text-[17px] sm:text-[19px]" : "text-[20px] sm:text-[22px]"
          )}
        >
          <span className={isLight ? "text-white" : "text-[#2E57A6]"}>ANGELA</span>
          <span
            className={cn(
              "font-black",
              isLight ? "text-[#F2EA49]" : "text-[#C89B2B]"
            )}
            aria-hidden="true"
          >
            &amp;
          </span>
          <span className={isLight ? "text-white" : "text-[#2E57A6]"}>WIDODO</span>
        </div>
        <span
          className={cn(
            "mt-1 font-bold uppercase whitespace-nowrap",
            compact
              ? "text-[6.8px] sm:text-[7.5px] tracking-[0.115em]"
              : "text-[8px] sm:text-[8.6px] tracking-[0.135em]",
            isLight ? "text-slate-300" : "text-[#1E232B]"
          )}
        >
          Intellectual Property Consultant
        </span>
        {showRule && (
          <span
            className="mt-1.5 block h-[2.5px] w-full rounded-full bg-[#2CB34A]"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
