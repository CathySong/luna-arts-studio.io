import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { blogArticles, getBlogArticle, nearbyPrograms } from "@/config/blog-articles";
import { siteUrl } from "@/lib/site-url";

const baseUrl = siteUrl();

export function generateStaticParams() { return blogArticles.map((article) => ({ slug: article.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getBlogArticle(params.slug);
  if (!article) return {};
  return { title: `${article.title} | Luna Art Studio`, description: article.description, alternates: { canonical: `/blog/${article.slug}` }, openGraph: { title: article.title, description: article.description, url: `${baseUrl}/blog/${article.slug}`, images: [article.image], type: "article" } };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getBlogArticle(params.slug);
  if (!article) notFound();
  const url = `${baseUrl}/blog/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", "@id": `${url}#article`, headline: article.title, description: article.description, image: `${baseUrl}${article.image}`, datePublished: "2026-12-05", dateModified: "2026-12-05", author: { "@id": `${baseUrl}/about#founder` }, publisher: { "@id": `${baseUrl}/#organization` }, mainEntityOfPage: url, inLanguage: "en-US" },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: baseUrl }, { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog` }, { "@type": "ListItem", position: 3, name: article.title, item: url }] },
    ],
  };
  return (
    <article className="bg-white pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="mx-auto max-w-5xl px-6 py-16 lg:px-12 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[10px] uppercase tracking-widest text-gray-darker"><Link href="/">Home</Link><span className="mx-2">/</span><Link href="/blog">Blog</Link><span className="mx-2">/</span><span aria-current="page">{article.eyebrow}</span></nav>
        <p className="font-mono text-[10px] uppercase tracking-ultra text-accent-warm-dark">{article.eyebrow} · {article.readTime}</p>
        <h1 className="mt-5 font-display text-5xl font-light leading-tight text-gray-darkest md:text-7xl">{article.title}</h1>
        <p className="mt-7 max-w-3xl font-body text-xl font-light leading-relaxed text-gray-dark">{article.description}</p>
        <div className="relative mt-12 aspect-[16/9] overflow-hidden bg-gray-lightest"><Image src={article.image} alt={article.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 960px, 100vw" /></div>
      </header>

      <div className="mx-auto max-w-4xl px-6 pb-24 lg:px-12">
        <div className="space-y-6 font-body text-[17px] font-light leading-8 text-gray-dark">{article.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        {article.sections.map((section) => <section key={section.heading} className="mt-14"><h2 className="font-display text-4xl font-light text-gray-darkest">{section.heading}</h2><div className="mt-5 space-y-5 font-body text-[17px] font-light leading-8 text-gray-dark">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>{section.bullets ? <ul className="mt-6 grid gap-3 sm:grid-cols-2">{section.bullets.map((bullet) => <li key={bullet} className="border-l-2 border-accent-warm px-4 py-2 font-body text-sm text-gray-dark">{bullet}</li>)}</ul> : null}</section>)}

        <section className="mt-16 grid gap-8 bg-white-warm p-7 md:grid-cols-2 md:p-10"><div><h2 className="font-display text-3xl font-light text-gray-darkest">Professional skills students practice</h2><ul className="mt-5 space-y-3">{article.skills.map((item) => <li key={item} className="font-body text-sm text-gray-dark">— {item}</li>)}</ul></div><div><h2 className="font-display text-3xl font-light text-gray-darkest">Learning benefits</h2><ul className="mt-5 space-y-3">{article.benefits.map((item) => <li key={item} className="font-body text-sm text-gray-dark">— {item}</li>)}</ul></div></section>

        <section className="mt-16"><h2 className="font-display text-4xl font-light text-gray-darkest">Nearby art education options</h2><p className="mt-5 font-body font-light leading-relaxed text-gray-dark">{article.comparisonFocus} Program details change, so confirm current schedules, ages, prices, and availability directly with each provider.</p><div className="mt-8 overflow-x-auto"><table className="w-full min-w-[760px] border-collapse text-left"><thead><tr className="border-y border-gray-light bg-white-warm font-mono text-[10px] uppercase tracking-widest text-gray-dark"><th className="p-4">Program</th><th className="p-4">Location</th><th className="p-4">Publicly listed focus</th><th className="p-4">Consider when</th></tr></thead><tbody>{nearbyPrograms.map((program) => <tr key={program.name} className="border-b border-gray-lightest align-top"><td className="p-4 font-body text-sm"><a href={program.url} target="_blank" rel="noopener noreferrer" className="text-accent-warm-dark underline decoration-accent-warm/30 underline-offset-4">{program.name}</a></td><td className="p-4 font-body text-sm text-gray-dark">{program.location}</td><td className="p-4 font-body text-sm font-light leading-relaxed text-gray-dark">{program.focus}</td><td className="p-4 font-body text-sm font-light leading-relaxed text-gray-dark">{program.bestFor}</td></tr>)}</tbody></table></div><p className="mt-4 font-body text-xs font-light text-gray-darker">Comparison based on publicly available program information reviewed December 5, 2026. It is informational, not a ranking or endorsement.</p></section>

        <section className="mt-16 border border-gray-lightest p-8 text-center"><h2 className="font-display text-3xl font-light text-gray-darkest">Put these ideas into studio practice</h2><p className="mx-auto mt-4 max-w-xl font-body font-light leading-relaxed text-gray-dark">Luna Art Studio offers small-group instruction in Warren, NJ, with placement based on age, interests, and current experience.</p><div className="mt-7 flex flex-wrap justify-center gap-4"><Link href={article.relatedHref} className="bg-accent-warm-dark px-7 py-3 font-body text-xs uppercase tracking-widest text-white">{article.relatedLabel}</Link><Link href="/contact" className="border border-gray-light px-7 py-3 font-body text-xs uppercase tracking-widest text-gray-darkest">Ask about placement</Link></div></section>
      </div>
    </article>
  );
}
