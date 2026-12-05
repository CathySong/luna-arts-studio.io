import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { blogArticles } from "@/config/blog-articles";

export const metadata: Metadata = {
  title: "Art Education Guides for Parents & Teens | Luna Art Studio",
  description: "Professional guides to kids art classes, drawing, painting, sewing, digital art, child development, creative parties, and teen art portfolios.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main className="bg-white pt-20">
      <header className="border-b border-gray-lightest bg-white-warm px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[10px] uppercase tracking-ultra text-accent-warm-dark">Art education library</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-light leading-tight text-gray-darkest md:text-7xl">Practical Guides for Young Artists &amp; Their Families</h1>
          <p className="mt-7 max-w-3xl font-body text-lg font-light leading-relaxed text-gray-dark">Professional guidance on artistic development, studio skills, aesthetics, portfolio preparation, and choosing the right learning experience in the Warren, New Jersey area.</p>
        </div>
      </header>
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-2 lg:px-12">
        {blogArticles.map((article) => (
          <article key={article.slug} className="group border border-gray-lightest bg-white">
            <Link href={`/blog/${article.slug}`} className="block">
              <div className="relative aspect-[16/9] overflow-hidden bg-gray-lightest"><Image src={article.image} alt={article.imageAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 45vw, 100vw" /></div>
              <div className="p-7 md:p-9"><div className="flex justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark"><span>{article.eyebrow}</span><span className="text-gray-darker">{article.readTime}</span></div><h2 className="mt-4 font-display text-3xl font-light leading-tight text-gray-darkest">{article.title}</h2><p className="mt-4 font-body font-light leading-relaxed text-gray-dark">{article.description}</p><p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">Read guide →</p></div>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
