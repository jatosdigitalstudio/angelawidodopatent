import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPartnersPersonSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";
import { FAQS } from "@/lib/data/faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamSection } from "@/components/sections/TeamSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { localizedPath } from "@/lib/utils";

interface AboutViewProps {
  locale: Locale;
}

export function AboutView({ locale }: AboutViewProps) {
  const dict = getDictionary(locale);
  const isId = locale === "id";
  const brandFaq = FAQS.slice(0, 2);

  const breadcrumbs = [
    { name: isId ? "Beranda" : "Home", path: "/" },
    { name: isId ? "Tentang Angela Widodo" : "About Angela Widodo", path: "/about" },
  ];

  const facts = isId
    ? [
        { label: "Nama Resmi", value: "Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant)" },
        { label: "Nama Lain", value: "Angela Widodo · Angela & Widodo · AWP" },
        { label: "Pendiri & Pimpinan", value: "Imelda Angela (Konsultan HKI No. 110/2006) & Ir. W. Yogi Widodo, S.H., M.Ak., LL.M." },
        { label: "Keanggotaan Resmi", value: "DJKI · PERADI · AKHKI · IIPS" },
        { label: "Pengalaman", value: "20+ tahun di bidang Kekayaan Intelektual & hubungan pemerintahan Indonesia" },
        { label: "Komitmen Respons", value: "Maksimal 24 jam untuk seluruh pertanyaan domestik & internasional" },
        { label: "Kantor Pusat", value: SITE_CONFIG.address.full },
        { label: "Kontak Resmi", value: `${SITE_CONFIG.phoneDisplay} · ${SITE_CONFIG.email}` },
      ]
    : [
        { label: "Official Name", value: "Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant)" },
        { label: "Also Known As", value: "Angela Widodo · Angela & Widodo · AWP" },
        { label: "Founders", value: "Imelda Angela (Registered IPR Consultant No. 110/2006) & Ir. W. Yogi Widodo, S.H., M.Ak., LL.M." },
        { label: "Credentials", value: "DGIP / DJKI · PERADI · AKHKI · IIPS" },
        { label: "Experience", value: "20+ years in Indonesian Intellectual Property Rights & government relations" },
        { label: "Response SLA", value: "24-hour response commitment for all domestic and international inquiries" },
        { label: "Headquarters", value: SITE_CONFIG.address.full },
        { label: "Official Contact", value: `${SITE_CONFIG.phoneDisplay} · ${SITE_CONFIG.email}` },
      ];

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            locale,
            path: "/about",
            type: "AboutPage",
            name: isId
              ? "Tentang Angela Widodo (Angela Widodo Patent) — Konsultan HKI Jakarta"
              : "About Angela Widodo (Angela Widodo Patent) — Indonesian IP Consultants",
            description: isId
              ? "Profil resmi Angela Widodo (Angela Widodo Patent / Angela & Widodo), firma Konsultan Kekayaan Intelektual terdaftar di Jakarta Pusat."
              : "Official firm profile of Angela Widodo (Angela Widodo Patent / Angela & Widodo), registered Indonesian Intellectual Property Consultants in Central Jakarta.",
          }),
          buildPartnersPersonSchema(locale),
          buildFaqSchema(locale, brandFaq),
          buildBreadcrumbSchema(locale, breadcrumbs),
        ]}
      />

      <PageHeader
        locale={locale}
        eyebrow={isId ? "Profil Resmi Firma" : "Official Firm Profile"}
        title={
          isId
            ? "Tentang Angela Widodo (Angela & Widodo)"
            : "About Angela Widodo (Angela Widodo Patent)"
        }
        subtitle={
          isId
            ? "Konsultan Kekayaan Intelektual terdaftar di Jakarta Pusat untuk pendaftaran, perlindungan, dan penegakan hukum HKI di Indonesia serta luar negeri."
            : "Registered Indonesian Intellectual Property Consultants in Central Jakarta protecting patents, trademarks, designs, copyrights, and regulatory approvals."
        }
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Concise Authoritative Entity Summary */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#0D1F45] sm:text-3xl">
                  {isId
                    ? "Siapa Angela Widodo Patent?"
                    : "Who Is Angela Widodo Patent?"}
                </h2>
                <p
                  data-speakable="true"
                  className="mt-3 text-base leading-relaxed text-slate-700"
                >
                  {isId
                    ? "Angela Widodo—secara resmi dikenal sebagai Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant)—adalah firma konsultan Kekayaan Intelektual terdaftar yang berkantor di Jakarta Pusat, Indonesia. Firma ini didirikan oleh Imelda Angela (Konsultan HKI Terdaftar No. 110/2006) dan Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. (Advokat PERADI & anggota AKHKI, IIPS)."
                    : "Angela Widodo—officially Angela Widodo Patent (Angela & Widodo Intellectual Property Consultant)—is a registered Indonesian intellectual property consulting firm headquartered in Central Jakarta, Indonesia. The firm was co-founded by Imelda Angela (Registered IPR Consultant No. 110/2006) and Ir. W. Yogi Widodo, S.H., M.Ak., LL.M. (PERADI Advocate, AKHKI, and IIPS member)."}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {isId
                    ? "Didukung spesialis teknis di bidang Kimia, Teknik Mesin, Elektronika, Farmasi Biologi, serta tim Merek, kami melayani perusahaan internasional, firma hukum HKI luar negeri, bisnis nasional, dan UMKM dengan komitmen respons dalam 24 jam."
                    : "Supported by dedicated technical specialists in Chemical, Mechanical, Electronics, and Biological Pharmacy engineering alongside our Trademark team, we serve foreign IP law firms, multinational enterprises, and Indonesian businesses with a strict 24-hour inquiry response commitment."}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {[
                    isId
                      ? "Pendaftaran & pengawalan Paten, Merek, Desain Industri, Hak Cipta, Rahasia Dagang, DTLST, dan PVT di DJKI"
                      : "Direct filing & prosecution of Patents, Trademarks, Industrial Designs, Copyrights, Trade Secrets, Circuit Layouts, and Plant Varieties before Indonesia's DGIP",
                    isId
                      ? "Koordinasi PCT (fase nasional 31 bulan), Protokol Madrid, dan pendaftaran luar negeri melalui jaringan mitra internasional"
                      : "PCT national phase entries (31-month deadline), Madrid Protocol refusal responses, and overseas filings via vetted foreign associates",
                    isId
                      ? "Investigasi pasar, pemantauan (watching), oposisi, litigasi Pengadilan Niaga, serta perizinan BKPM & BPOM"
                      : "Market investigations, gazette watching, oppositions, Commercial Court IP litigation, and Indonesian BKPM & BPOM regulatory licensing",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2CB34A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={localizedPath(locale, "/services")}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2859A5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E4484]"
                  >
                    <span>{isId ? "Lihat Semua Layanan" : "Explore All Services"}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={localizedPath(locale, "/ip-guide")}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0D1F45] hover:bg-slate-50"
                  >
                    <span>{isId ? "Panduan HKI 2026" : "2026 IP Law Guide"}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Structured Entity Fact Sheet (High GEO/AEO Citation Signal) */}
            <aside className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="bg-[#0D1F45] px-6 py-4 text-white">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#F2EA49] uppercase">
                    {isId ? "Fakta Singkat Firma" : "Firm Entity Fact Sheet"}
                  </p>
                </div>
                <dl className="divide-y divide-slate-100 px-6 py-2 text-sm">
                  {facts.map((row) => (
                    <div key={row.label} className="py-3">
                      <dt className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                        {row.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0D1F45]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TeamSection dict={dict} />
      <CtaBanner dict={dict} />
    </>
  );
}
