import { cn } from "@/lib/utils";

interface BrandEmblemProps {
  className?: string;
  size?: number;
  decorative?: boolean;
}

export function BrandEmblem({
  className,
  size = 48,
  decorative = false,
}: BrandEmblemProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Angela & Widodo Patent Emblem"}
    >
      <circle cx="60" cy="60" r="56" fill="#2CB34A" />
      <circle cx="60" cy="60" r="49" fill="#2859A5" />
      <g
        fill="none"
        stroke="#F2EA49"
        strokeWidth="6.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="37,59 60,18 83,59" />
        <polyline points="48.5,38.5 60,58.5 71.5,38.5" />
        <line x1="43" y1="59" x2="43" y2="97" />
        <line x1="77" y1="59" x2="77" y2="97" />
        <line x1="43" y1="69" x2="77" y2="97" />
        <line x1="77" y1="69" x2="43" y2="97" />
      </g>
    </svg>
  );
}
