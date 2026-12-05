import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { classTypes, getClassType, type ClassTypeId } from "@/config/classes";
import { siteUrl } from "@/lib/site-url";

const baseUrl = siteUrl();

const details: Record<ClassTypeId, { intro: string; outcomes: string[]; materials: string[]; idealFor: string; faqs: { question: string; answer: string }[] }> = {
  creative: {
    intro: "Creative Art combines drawing, painting, collage, and mixed media in open-ended projects. Students experiment with visual storytelling while learning how color, shape, texture, and composition work together.",
    outcomes: ["Turn ideas into original artwork", "Use color, shape, and texture intentionally", "Explore multiple materials and art processes", "Discuss creative choices with confidence"],
    materials: ["Drawing and painting media", "Paper, collage, and found materials", "Age-appropriate studio tools"],
    idealFor: "Young artists who enjoy imagination, variety, storytelling, and learning through hands-on exploration.",
    faqs: [
      { question: "Does my child need art experience?", answer: "No. Creative Art is beginner-friendly, and projects can be extended for students with more experience." },
      { question: "Is every student expected to make the same artwork?", answer: "No. The instructor demonstrates techniques and a project framework, while students make their own choices about subject, color, and details." },
    ],
  },
  drawing: {
    intro: "Drawing Class teaches students to observe carefully and translate what they see into line, shape, value, proportion, and space. Guided exercises build strong fundamentals before students apply them to finished artwork.",
    outcomes: ["Draw with more accurate proportion", "Create form using light and shadow", "Understand basic perspective and composition", "Develop patient observation and confident line work"],
    materials: ["Graphite and drawing pencils", "Charcoal and blending tools", "Quality drawing paper and reference subjects"],
    idealFor: "Students who want a stronger technical foundation for drawing, illustration, painting, or portfolio work.",
    faqs: [
      { question: "Is this class only for advanced students?", answer: "No. Beginners learn the foundations step by step, while returning students receive more advanced challenges and individualized feedback." },
      { question: "What subjects will students draw?", answer: "Projects may include still life, nature, animals, people, objects, and imaginative subjects, depending on the age group and session." },
    ],
  },
  "oil-painting": {
    intro: "Oil Painting introduces color mixing, brush control, layering, value, and composition. Students work through a painting process from planning and underpainting to refinement, learning both classical methods and personal expression.",
    outcomes: ["Mix color with greater accuracy", "Control edges, brushwork, and paint layers", "Plan a painting from sketch to finish", "Use light, color, and composition expressively"],
    materials: ["Studio-safe oil painting supplies", "Brushes, palette, and painting surfaces", "Reference images and demonstration materials"],
    idealFor: "Students ready to slow down, practice technique, and develop a finished painting over multiple stages.",
    faqs: [
      { question: "Can a beginner take Oil Painting?", answer: "Yes. The class introduces materials and methods carefully. Placement may depend on the student's age and readiness, so contact the studio if you are unsure." },
      { question: "How long does one painting take?", answer: "Some exercises can be completed quickly, while more developed paintings may continue over several classes so students can practice layering and refinement." },
    ],
  },
  handcraft: {
    intro: "Handcraft Class develops creativity through tactile making. Projects may combine fiber, fabric, sewing, paper construction, and mixed media so students learn practical techniques while designing objects they can use, display, or share.",
    outcomes: ["Use tools and materials safely", "Plan and complete a multi-step project", "Build fine-motor coordination and patience", "Combine function with personal design"],
    materials: ["Fiber, fabric, paper, and mixed media", "Age-appropriate sewing and craft tools", "Project-specific studio materials"],
    idealFor: "Makers who enjoy sewing, building, texture, practical projects, and learning by working with their hands.",
    faqs: [
      { question: "Are tools and materials provided?", answer: "Yes. Luna provides the core tools and beginner materials needed for scheduled class projects unless families are told otherwise in advance." },
      { question: "Is Handcraft the same as the sewing class?", answer: "Handcraft can include sewing and fiber work, but it also covers a broader range of tactile art and mixed-media projects. The weekly schedule identifies dedicated sewing classes separately." },
    ],
  },
};

export function generateStaticParams() {
  return classTypes.map((course) => ({ slug: course.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const course = classTypes.find((item) => item.id === params.slug);
  if (!course) return {};
  return {
    title: `${course.title} for Kids in Warren, NJ | Luna Art Studio`,
    description: `${course.description} Small-group instruction for children and teens at Luna Art Studio in Warren, New Jersey.`,
    alternates: { canonical: `/classes/${course.id}` },
    openGraph: { title: `${course.title} | Luna Art Studio`, description: course.description, url: `${baseUrl}/classes/${course.id}`, images: [course.image] },
  };
}

export default function ClassDetailPage({ params }: { params: { slug: string } }) {
  if (!classTypes.some((item) => item.id === params.slug)) notFound();
  const course = getClassType(params.slug as ClassTypeId);
  const detail = details[course.id];
  const url = `${baseUrl}/classes/${course.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: course.title,
        alternateName: course.titleZh,
        description: detail.intro,
        url,
        image: `${baseUrl}${course.image}`,
        provider: { "@id": `${baseUrl}/#organization` },
        educationalLevel: course.level,
        timeRequired: `PT${course.durationMinutes}M`,
        inLanguage: "en",
        availableLanguage: ["en", "zh"],
        teaches: detail.outcomes,
        audience: { "@type": "EducationalAudience", educationalRole: "student" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Classes", item: `${baseUrl}/classes` },
          { "@type": "ListItem", position: 3, name: course.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: detail.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
    ],
  };

  return (
    <article className="bg-white pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-24">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[10px] uppercase tracking-widest text-gray-darker">
            <Link href="/" className="hover:text-accent-warm">Home</Link><span className="mx-2">/</span>
            <Link href="/classes" className="hover:text-accent-warm">Classes</Link><span className="mx-2">/</span>
            <span aria-current="page">{course.title}</span>
          </nav>
          <p className="font-mono text-[10px] uppercase tracking-ultra text-accent-warm-dark">{course.subtitle}</p>
          <h1 className="mt-5 font-display text-5xl font-light leading-tight text-gray-darkest md:text-7xl">{course.title}</h1>
          <p className="mt-2 font-body text-lg text-gray-darker">{course.titleZh}</p>
          <p className="mt-7 font-body text-lg font-light leading-relaxed text-gray-dark">{detail.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-widest text-gray-dark">
            <span className="border border-gray-light px-4 py-2">{course.durationLabel}</span>
            <span className="border border-gray-light px-4 py-2">{course.level}</span>
            <span className="border border-gray-light px-4 py-2">Warren, NJ</span>
          </div>
          <Link href="/#fall-enrollment" className="mt-9 inline-block bg-accent-warm-dark px-8 py-4 font-body text-xs uppercase tracking-widest text-white hover:bg-gray-darkest">View enrollment options</Link>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-lightest"><Image src={course.image} alt={course.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 48vw, 100vw" /></div>
      </header>

      <section className="bg-white-warm px-6 py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div><h2 className="font-display text-4xl font-light text-gray-darkest">What students learn</h2><ul className="mt-8 space-y-4">{detail.outcomes.map((item) => <li key={item} className="flex gap-4 font-body font-light text-gray-dark"><span className="text-accent-warm-dark">—</span>{item}</li>)}</ul></div>
          <div><h2 className="font-display text-4xl font-light text-gray-darkest">Class experience</h2><p className="mt-7 font-body font-light leading-relaxed text-gray-dark"><strong className="font-medium text-gray-darkest">Best for:</strong> {detail.idealFor}</p><h3 className="mt-8 font-display text-2xl font-light text-gray-darkest">Materials used</h3><ul className="mt-4 space-y-2 font-body font-light text-gray-dark">{detail.materials.map((item) => <li key={item}>• {item}</li>)}</ul></div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-12">
        <h2 className="font-display text-4xl font-light text-gray-darkest">Questions about {course.title}</h2>
        <div className="mt-9 divide-y divide-gray-lightest border-y border-gray-lightest">{detail.faqs.map((faq) => <section key={faq.question} className="py-7"><h3 className="font-display text-2xl font-light text-gray-darkest">{faq.question}</h3><p className="mt-3 font-body font-light leading-relaxed text-gray-dark">{faq.answer}</p></section>)}</div>
        <div className="mt-12 flex flex-col justify-between gap-5 border border-gray-lightest p-7 sm:flex-row sm:items-center"><div><p className="font-display text-2xl font-light text-gray-darkest">Explore all Luna classes</p><p className="mt-1 font-body text-sm text-gray-darker">Compare class goals, formats, and current times.</p></div><Link href="/classes" className="font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">View course catalog →</Link></div>
      </section>
    </article>
  );
}
