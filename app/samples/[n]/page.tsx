import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SAMPLES, SampleBar } from "@/components/samples/shared";
import { Sample1 } from "@/components/samples/Sample1";
import { Sample2 } from "@/components/samples/Sample2";
import { Sample3 } from "@/components/samples/Sample3";
import { Sample4 } from "@/components/samples/Sample4";
import { Sample5 } from "@/components/samples/Sample5";
import { Sample6 } from "@/components/samples/Sample6";
import { Sample7 } from "@/components/samples/Sample7";

/** Homepage samples for review. Not indexed and not in the sitemap. Remove before launch. */
const VIEWS: Record<string, () => React.JSX.Element> = { "1": Sample1, "2": Sample2, "3": Sample3, "4": Sample4, "5": Sample5, "6": Sample6, "7": Sample7 };

export function generateStaticParams() {
  return SAMPLES.map((s) => ({ n: String(s.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const s = SAMPLES.find((x) => String(x.n) === n);
  return { title: s ? `Homepage sample ${n}: ${s.name}` : "Homepage sample", robots: { index: false, follow: false } };
}

export default async function SamplePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const View = VIEWS[n];
  if (!View) notFound();
  return (
    <>
      <SampleBar n={Number(n)} />
      <View />
    </>
  );
}
