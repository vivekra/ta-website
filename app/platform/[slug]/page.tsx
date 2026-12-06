import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/Detail";
import { SUITE_DETAILS } from "@/lib/content";
import { SUITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SUITE_DETAILS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = SUITE_DETAILS.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: `${d.title}: Platform`, description: d.lead, alternates: { canonical: `/platform/${slug}` } };
}

export default async function PlatformPage({ params }: Props) {
  const { slug } = await params;
  const detail = SUITE_DETAILS.find((x) => x.slug === slug);
  const item = SUITE.find((x) => x.href.endsWith(`/${slug}`));
  if (!detail || !item) notFound();
  return <DetailPage kind="Platform" detail={detail} item={item} siblings={SUITE} />;
}
