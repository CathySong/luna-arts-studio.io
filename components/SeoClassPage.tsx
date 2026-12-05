import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { siteUrl } from "@/lib/site-url";

export type SeoClassPageData = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  image: string;
  imageAlt: string;
  ageRange: string;
  duration: string;
  teaches: string[];
  idealFor: string;
  faqs: { question: string; answer: string }[];
};

export function seoClassMetadata(data: SeoClassPageData): Metadata {
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: data.path },
    openGraph: { title: data.title, description: data.description, url: data.path, images: [data.image] },
  };
}

export function SeoClassPage({ data }: { data: SeoClassPageData }) {
  const baseUrl = siteUrl();
  const url = `${baseUrl}${data.path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: data.heading,
        description: data.intro,
        url,
        image: `${baseUrl}${data.image}`,
        provider: { "@id": `${baseUrl}/#organization` },
        audience: { "@type": "EducationalAudience", audienceType: data.ageRange },
        timeRequired: data.duration,
        teaches: data.teaches,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Art Classes", item: `${baseUrl}/art-classes` },
          { "@type": "ListItem", position: 3, name: data.heading, item: url },
        ],
      },
    ],
  };

  return (
    <article className="bg-white pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-24">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[10px] uppercase tracking-widest text-gray-darker">
            <Link href="/">Home</Link><span className="mx-2">/</span><Link href="/art-classes">Art Classes</Link><span className="mx-2">/</span><span aria-current="page">{data.heading}</span>
          </nav>
          <p className="font-mono text-[10px] uppercase tracking-ultra text-accent-warm-dark">{data.eyebrow}</p>
          <h1 className="mt-5 font-display text-5xl font-light leading-tight text-gray-darkest md:text-7xl">{data.heading}</h1>
          <p className="mt-7 font-body text-lg font-light leading-relaxed text-gray-dark">{data.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-widest text-gray-dark">
            <span className="border border-gray-light px-4 py-2">{data.ageRange}</span><span className="border border-gray-light px-4 py-2">{data.duration}</span><span className="border border-gray-light px-4 py-2">Warren, NJ</span>
          </div>
          <Link href="/contact" className="mt-9 inline-block bg-accent-warm-dark px-8 py-4 font-body text-xs uppercase tracking-widest text-white">Ask about enrollment</Link>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-lightest"><Image src={data.image} alt={data.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 48vw, 100vw" /></div>
      </header>
      <section className="bg-white-warm px-6 py-20 lg:px-12"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <div><h2 className="font-display text-4xl font-light text-gray-darkest">What students learn</h2><ul className="mt-8 space-y-4">{data.teaches.map((item) => <li key={item} className="flex gap-4 font-body font-light text-gray-dark"><span className="text-accent-warm-dark">—</span>{item}</li>)}</ul></div>
        <div><h2 className="font-display text-4xl font-light text-gray-darkest">Who this class is for</h2><p className="mt-7 font-body font-light leading-relaxed text-gray-dark">{data.idealFor}</p><p className="mt-8 font-body font-light leading-relaxed text-gray-dark">Small-group instruction lets the teacher adapt demonstrations and feedback to each student&apos;s experience. Beginners are welcome.</p></div>
      </div></section>
      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-12"><h2 className="font-display text-4xl font-light text-gray-darkest">Frequently asked questions</h2><div className="mt-9 divide-y divide-gray-lightest border-y border-gray-lightest">{data.faqs.map((faq) => <section key={faq.question} className="py-7"><h3 className="font-display text-2xl font-light text-gray-darkest">{faq.question}</h3><p className="mt-3 font-body font-light leading-relaxed text-gray-dark">{faq.answer}</p></section>)}</div><div className="mt-12 flex gap-6"><Link href="/art-classes" className="font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">Explore all art classes →</Link><Link href="/contact" className="font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">Contact Luna →</Link></div></section>
    </article>
  );
}
