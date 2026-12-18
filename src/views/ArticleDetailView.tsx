import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  ARTICLES,
  getArticleBySlug,
  getLocalizedArticle,
} from "@/lib/data/articles";
import { getServiceBySlug } from "@/lib/data/services";
import {
  buildArticleFaqSchema,
  buildArticleSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo/schema";
import { getWhatsAppUrl } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { localizedPath } from "@/lib/utils";

interface ArticleDetailViewProps {
  locale: Locale;
  slug: string;
}

export function ArticleDetailView({ locale, slug }: ArticleDetailViewProps) {
  const rawArticle = getArticleBySlug(slug);
  if (!rawArticle) notFound();

  const dict = getDictionary(locale);
  const article = getLocalizedArticle(rawArticle, locale);
  const relatedService = getServiceBySlug(rawArticle.relatedServiceSlug);
  const otherArticles = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  const breadcrumbs = [
    { name: locale === "id" ? "Beranda" : "Home", path: "/" },
    { name: locale === "id" ? "Artikel" : "Articles", path: "/articles" },
    { name: article.statuteBadge, path: `/articles/${slug}` },
  ];

  const whatsappUrl = getWhatsAppUrl(
    locale === "id"
      ? `Halo Angela Widodo Patent, saya baru membaca artikel "${article.title}" dan ingin berkonsultasi.`
      : `Hello Angela Widodo Patent, I read "${article.title}" and would like to consult with your IP team.`
  );

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(locale, breadcrumbs),
          buildArticleSchema(locale, rawArticle),
          buildArticleFaqSchema(locale, rawArticle),
        ]}
      />

      <PageHeader
        locale={locale}
        eyebrow={article.statuteBadge}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={breadcrumbs}
      />

      <article className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={localizedPath(locale, "/articles")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2859A5] hover:text-[#0D1F45]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{locale === "id" ? "Semua Artikel" : "All Articles"}</span>
            </Link>

            <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#2859A5]" aria-hidden="true" />
                <span>
                  {locale === "id" ? "Diperbarui" : "Updated"}: {article.updatedAt}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#2CB34A]" aria-hidden="true" />
                <span>
                  {article.readTimeMinutes}{" "}
                  {locale === "id" ? "menit baca" : "min read"}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Article Body */}
            <div className="space-y-6 lg:col-span-8">
              {/* AEO Quick Answer Box */}
              <div className="rounded-2xl border-l-4 border-[#2CB34A] bg-white p-6 shadow-xs ring-1 ring-slate-200">
                <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#1B7D33] uppercase">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === "id" ? "Ringkasan Cepat (Key Answer)" : "Quick Legal Answer"}
                  </span>
                </p>
                <p data-speakable="true" className="mt-2.5 text-base leading-relaxed font-medium text-[#0D1F45]">
                  {article.quickAnswer}
                </p>
              </div>

              {/* Structured Sections */}
              {article.sections.map((section) => (
                <section
                  key={section.heading}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
                >
                  <h2 className="font-serif text-2xl font-semibold text-[#0D1F45]">
                    {section.heading}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {section.body}
                  </p>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2CB34A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Article Inline FAQs (AEO Booster) */}
              {article.faqs.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
                  <h2 className="font-serif text-2xl font-semibold text-[#0D1F45]">
                    {locale === "id" ? "Pertanyaan Terkait" : "Key Questions"}
                  </h2>
                  <dl className="mt-4 divide-y divide-slate-100">
                    {article.faqs.map((faq) => (
                      <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                        <dt className="font-serif text-lg font-semibold text-[#0D1F45]">
                          {faq.question}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {/* Topic Tags */}
              <div className="flex flex-wrap gap-2">
                {article.targetKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Sidebar: E-E-A-T Author + Related Service + Other Articles */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Author E-E-A-T Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  {locale === "id" ? "Ditinjau Oleh" : "Authored & Reviewed By"}
                </p>
                <div className="mt-3.5 flex items-center gap-3.5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#2859A5]/25">
                    <Image
                      src={article.author.image}
                      alt={article.author.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#0D1F45]">
                      {article.author.name}
                    </p>
                    <p className="text-xs text-slate-600">
                      {locale === "id" ? article.author.idRole : article.author.enRole}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  <Link
                    href={localizedPath(
                      locale,
                      `/contact?service=${rawArticle.relatedServiceSlug}`
                    )}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2859A5] px-4 py-2 text-sm font-bold text-white hover:bg-[#1E4484]"
                  >
                    <span>
                      {locale === "id" ? "Konsultasi Topik Ini" : "Consult on This Matter"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2CB34A] px-4 py-2 text-sm font-bold text-[#071A0E] hover:bg-[#38C456]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp · 24h</span>
                  </a>
                </div>
              </div>

              {relatedService && (
                <div className="rounded-2xl border border-[#2859A5]/25 bg-[#0D1F45] p-6 text-white shadow-xs">
                  <p className="text-[11px] font-bold tracking-wider text-[#F2EA49] uppercase">
                    {locale === "id" ? "Layanan Terkait" : "Related Practice Area"}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                    {relatedService[locale].name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {relatedService[locale].summary}
                  </p>
                  <Link
                    href={localizedPath(locale, `/services/${relatedService.slug}`)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2EA49] hover:underline"
                  >
                    <span>{locale === "id" ? "Lihat Detail Layanan" : "View Service Details"}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h3 className="font-serif text-xl font-semibold text-[#0D1F45]">
                  {locale === "id" ? "Artikel Lainnya" : "More IP Briefings"}
                </h3>
                <ul className="mt-3 divide-y divide-slate-100">
                  {otherArticles.map((other) => (
                    <li key={other.slug} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={localizedPath(locale, `/articles/${other.slug}`)}
                        className="block text-sm font-semibold text-slate-700 hover:text-[#2859A5]"
                      >
                        {other[locale].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <CtaBanner dict={dict} />
    </>
  );
}
