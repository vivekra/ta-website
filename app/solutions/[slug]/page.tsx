import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/Detail";
import { SOLUTION_DETAILS } from "@/lib/content";
import { SOLUTIONS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SOLUTION_DETAILS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = SOLUTION_DETAILS.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: `${d.title}: Solutions`, description: d.lead, alternates: { canonical: `/solutions/${slug}` } };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const detail = SOLUTION_DETAILS.find((x) => x.slug === slug);
  const item = SOLUTIONS.find((x) => x.href.endsWith(`/${slug}`));
  if (!detail || !item) notFound();
  return <DetailPage kind="Solution" detail={detail} item={item} siblings={SOLUTIONS} />;
}
