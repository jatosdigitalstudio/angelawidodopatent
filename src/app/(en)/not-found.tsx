import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandEmblem } from "@/components/brand/BrandEmblem";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F8FAFC] px-4 py-20 text-center">
      <BrandEmblem size={68} decorative />
      <p className="mt-6 text-xs font-bold tracking-[0.22em] text-[#1B7D33] uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#0D1F45]">
        The requested page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        Halaman yang Anda cari tidak tersedia. Return to our homepage or browse
        our Indonesian Intellectual Property services.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2859A5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4484]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>English Home</span>
        </Link>
        <Link
          href="/id"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0D1F45] hover:bg-slate-50"
        >
          <span>Beranda (ID)</span>
        </Link>
      </div>
    </section>
  );
}
