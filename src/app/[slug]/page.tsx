import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { legalPages } from "@/data/legal";

interface LegalRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: LegalRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = legalPages.find((item) => item.slug === slug);
  if (!page) return {};
  return { title: page.title };
}

export default async function LegalRoute({ params }: LegalRouteProps) {
  const { slug } = await params;
  const page = legalPages.find((item) => item.slug === slug);
  if (!page) notFound();

  return (
    <main className="min-h-screen bg-charcoal px-6 py-24 text-stone md:px-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-[10px] tracking-luxury text-bronze uppercase">
          ← YOO Villas
        </Link>
        <div className="mt-10 text-[10px] tracking-luxury text-bronze uppercase">
          {page.eyebrow}
        </div>
        <h1 className="mt-4 font-serif text-5xl font-light md:text-6xl">{page.title}</h1>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-body">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </main>
  );
}
