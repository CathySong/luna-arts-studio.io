import type { Metadata } from "next";
import Link from "next/link";

import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Kids Art Class FAQ | Luna Art Studio Warren, NJ",
  description: "Answers about kids art classes, ages, beginner lessons, drawing, painting, sewing, digital art, private lessons, parties, and registration in Warren, NJ.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "What are the best art classes for kids in Warren, NJ?",
    answer: "Luna Art Studio offers creative art classes for children in Warren, New Jersey. Programs include drawing, painting, creative art, sewing, and mixed media. Students explore different techniques while developing creativity, confidence, and foundational art skills in a welcoming studio environment.",
    links: [{ href: "/kids-art-classes", label: "Explore kids art classes" }],
  },
  {
    question: "What age can children start taking art classes at Luna Art Studio?",
    answer: "Young artists can start at age 4 through age-appropriate creative programs. Classes serve preschoolers, elementary school students, and older children. Luna helps parents choose a suitable class based on each child's age and interests.",
    links: [{ href: "/kids-art-classes", label: "See programs for young artists" }],
  },
  {
    question: "Does my child need previous art experience to join an art class?",
    answer: "No previous art experience is required. Luna's beginner art classes for kids start with drawing, painting, and hands-on creative projects. Each student can develop skills at an individual pace while enjoying the learning process.",
    links: [{ href: "/art-classes", label: "Compare beginner-friendly classes" }],
  },
  {
    question: "What will my child learn in drawing and painting classes?",
    answer: "Drawing lessons and painting classes for children introduce line, shape, color, composition, observation, and creative expression. Students work with different materials and techniques while gradually developing an individual artistic style.",
    links: [{ href: "/drawing-classes", label: "Drawing classes" }, { href: "/painting-classes", label: "Painting classes" }],
  },
  {
    question: "Does Luna Art Studio offer sewing and mixed media classes for kids?",
    answer: "Yes. In addition to drawing and painting, Luna offers kids sewing classes and mixed media activities. These hands-on experiences introduce textiles, materials, design, and creative problem-solving. Sewing classes are available for children ages 6 and up.",
    links: [{ href: "/sewing-classes", label: "Explore sewing classes" }],
  },
  {
    question: "Does Luna Art Studio offer digital art classes for kids?",
    answer: "Yes. Luna offers a beginner-friendly introductory digital art program for students ages 9 and up. The four-session program uses guided digital drawing projects to introduce a new way of making art.",
    links: [{ href: "/digital-art-classes", label: "Explore digital art classes" }],
  },
  {
    question: "Are private art lessons available at Luna Art Studio?",
    answer: "Yes. Private and one-on-one art lessons are available by appointment for students who prefer individualized instruction. Private lessons are $80 per session. Contact the studio to discuss goals, experience level, and scheduling preferences.",
    links: [{ href: "/contact", label: "Ask about a private lesson" }],
  },
  {
    question: "Does Luna Art Studio offer art birthday parties in Warren, NJ?",
    answer: "Yes. Luna offers creative birthday parties for children ages 5–16 with five project themes and art materials included. Parties can be hosted at the studio or at an on-site location. Studio packages start at $320 for up to six children.",
    links: [{ href: "/art-birthday-parties", label: "View art birthday parties" }],
  },
  {
    question: "How do I register for art classes at Luna Art Studio?",
    answer: "Browse the available classes, choose an appropriate age group and schedule, and complete the online registration form. If you need help selecting a program, contact Luna by phone or email. Registration confirmations are generally provided within 24 hours.",
    links: [{ href: "/art-classes", label: "Browse art classes" }, { href: "/contact", label: "Get registration help" }],
  },
  {
    question: "Where is Luna Art Studio located and what areas do you serve?",
    answer: "Luna Art Studio is located at 258 King George Road, 2nd Floor, Warren, NJ 07059. The studio serves families in Warren and surrounding communities in Somerset and Morris Counties, including Watchung and Basking Ridge. Contact Luna to learn more about available classes and schedules.",
    links: [{ href: "/contact", label: "Contact and location details" }],
  },
];

export default function Page() {
  const baseUrl = siteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/faq#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "FAQ", item: `${baseUrl}/faq` },
        ],
      },
    ],
  };

  return (
    <main className="bg-white pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[10px] uppercase tracking-widest text-gray-darker"><Link href="/">Home</Link><span className="mx-2">/</span><span aria-current="page">FAQ</span></nav>
        <h1 className="font-display text-5xl font-light text-gray-darkest md:text-7xl">Kids Art Class FAQ</h1>
        <p className="mt-5 font-body text-lg font-light leading-relaxed text-gray-dark">Answers for families choosing art classes, private lessons, digital programs, sewing classes, or creative birthday parties at Luna Art Studio in Warren, New Jersey.</p>
        <div className="mt-12 divide-y divide-gray-lightest border-y border-gray-lightest">
          {faqs.map((faq) => (
            <article key={faq.question} className="py-7">
              <h2 className="font-display text-2xl font-light text-gray-darkest">{faq.question}</h2>
              <p className="mt-3 font-body font-light leading-relaxed text-gray-dark">{faq.answer}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">{faq.links.map((link) => <Link key={link.href + link.label} href={link.href} className="font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">{link.label} →</Link>)}</div>
            </article>
          ))}
        </div>
        <Link href="/contact" className="mt-10 inline-block bg-accent-warm-dark px-8 py-4 font-body text-xs uppercase tracking-widest text-white">Ask another question</Link>
      </section>
    </main>
  );
}
