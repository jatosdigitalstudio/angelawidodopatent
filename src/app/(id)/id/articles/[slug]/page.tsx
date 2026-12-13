import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, getArticleBySlug } from "@/lib/data/articles";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ArticleDetailView } from "@/views/ArticleDetailView";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const data = article.id;

  return buildPageMetadata({
    locale: "id",
    path: `/articles/${slug}`,
    title: data.title,
    description: data.excerpt,
    keywords: data.targetKeywords,
  });
}

export default async function IdArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getArticleBySlug(slug)) notFound();
  return <ArticleDetailView locale="id" slug={slug} />;
}
