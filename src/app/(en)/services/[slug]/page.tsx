import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ServiceDetailView } from "@/views/ServiceDetailView";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const data = service.en;

  return buildPageMetadata({
    locale: "en",
    path: `/services/${slug}`,
    title: `${data.name} in Indonesia`,
    description: `${data.summary} Governed by ${data.statute}`,
    keywords: [data.name, `${data.shortName} Indonesia`, "DGIP filing"],
  });
}

export default async function EnServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getServiceBySlug(slug)) notFound();
  return <ServiceDetailView locale="en" slug={slug} />;
}
