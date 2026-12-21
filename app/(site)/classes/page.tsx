import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { classTypes } from "@/config/classes";
import { siteUrl } from "@/lib/site-url";
import { courseKey, formatCoursePrice, listCoursePricing } from "@/lib/crm/course-pricing";
import { classesToWeeklySchedule, listWebsiteClasses } from "@/lib/crm/website-classes";

const baseUrl = siteUrl();

export const metadata: Metadata = {
  title: "Kids Art Classes in Warren, NJ | Luna Art Studio",
  description:
    "Explore small-group creative art, drawing, oil painting, and handcraft classes for children and teens at Luna Art Studio in Warren, New Jersey.",
  alternates: { canonical: "/art-classes" },
  openGraph: {
    title: "Art Classes for Kids & Teens in Warren, NJ",
    description:
      "Small-group art classes in drawing, painting, mixed media, and handcraft at Luna Art Studio.",
    url: `${baseUrl}/art-classes`,
  },
};

const faqs = [
  {
    question: "What ages do Luna Art Studio classes serve?",
    answer:
      "Luna offers age-grouped classes for children and teens, with current weekly options beginning at age 4. Each schedule listing shows the recommended age range.",
  },
  {
    question: "Are beginners welcome?",
    answer:
      "Yes. Classes are designed for beginners as well as returning students. Instructors adapt projects and technique guidance to each student's age and experience.",
  },
  {
    question: "Where are classes held?",
    answer:
      "Classes are held at Luna Art Studio, 258 King George Road, 2nd Floor, Warren, New Jersey 07059.",
  },
  {
    question: "How do I choose the right class?",
    answer:
      "Start with the student's age and interests, then compare the class descriptions and weekly schedule. Contact Luna if you would like a personal recommendation before enrolling.",
  },
];

export default async function ClassesPage() {
  const [websiteClasses, pricing] = await Promise.all([listWebsiteClasses(), listCoursePricing()]);
  const weeklySchedule = classesToWeeklySchedule(websiteClasses);
  const privateLesson = pricing.find((item) => item.courseKey === "private-lesson");
  const pricingByTitle = new Map(pricing.map((item) => [courseKey(item.title), item]));
  const scheduledCourses = weeklySchedule.flatMap((day) =>
    day.slots.map((slot) => {
      const coursePricing = pricingByTitle.get(courseKey(slot.title));
      const price = coursePricing?.price ?? 40;
      const unit = coursePricing?.priceUnit ?? "per class";

      return {
        "@type": "Course",
        "@id": `${baseUrl}/art-classes#${courseKey(`${day.day}-${slot.title}-${slot.time}`)}`,
        name: slot.title,
        description: `${slot.title} for ${slot.ages}. ${slot.duration}.`,
        provider: { "@id": `${baseUrl}/#organization` },
        offers: {
          "@type": "Offer",
          price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${baseUrl}/art-classes#weekly-schedule`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price,
            priceCurrency: "USD",
            unitText: unit,
          },
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Onsite",
          location: { "@id": `${baseUrl}/#organization` },
          courseSchedule: {
            "@type": "Schedule",
            repeatFrequency: "P1W",
            byDay: `https://schema.org/${day.day}`,
            description: `${day.day}, ${slot.time}`,
          },
        },
      };
    }),
  );
  const privateLessonCourse = privateLesson
    ? {
        "@type": "Course",
        "@id": `${baseUrl}/art-classes#private-lesson`,
        name: privateLesson.title,
        description: "One-on-one art instruction scheduled directly with Luna Art Studio.",
        provider: { "@id": `${baseUrl}/#organization` },
        offers: {
          "@type": "Offer",
          price: privateLesson.price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${baseUrl}/art-classes#weekly-schedule`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: privateLesson.price,
            priceCurrency: "USD",
            unitText: privateLesson.priceUnit,
          },
        },
      }
    : null;
  const courses = privateLessonCourse ? [...scheduledCourses, privateLessonCourse] : scheduledCourses;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${baseUrl}/art-classes#webpage`,
        url: `${baseUrl}/art-classes`,
        name: "Art Classes for Kids and Teens in Warren, NJ",
        description: metadata.description,
        isPartOf: { "@id": `${baseUrl}/#website` },
        about: { "@id": `${baseUrl}/#organization` },
        mainEntity: { "@id": `${baseUrl}/art-classes#course-list` },
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/art-classes#course-list`,
        name: "Luna Art Studio classes and prices",
        numberOfItems: courses.length,
        itemListElement: courses.map((course, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: course,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Art Classes", item: `${baseUrl}/art-classes` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
  return (
    <div className="bg-white pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-gray-lightest bg-white-warm px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[10px] uppercase tracking-widest text-gray-darker">
            <Link href="/" className="hover:text-accent-warm">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">Classes</span>
          </nav>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-ultra text-accent-warm-dark">
            Art education in Warren, New Jersey
          </p>
          <h1 className="max-w-4xl font-display text-5xl font-light leading-tight text-gray-darkest md:text-7xl">
            Art Classes for <span className="italic text-accent-warm">Kids & Teens</span>
          </h1>
          <p className="mt-7 max-w-3xl font-body text-lg font-light leading-relaxed text-gray-dark">
            Luna Art Studio offers small-group drawing, painting, mixed media, and handcraft classes
            that help young artists build technique, confidence, and an individual creative voice.
            Beginners are welcome, and every project is adapted to the student&apos;s age and experience.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#course-catalog" className="bg-gray-darkest px-7 py-3 font-body text-xs uppercase tracking-widest text-white hover:bg-accent-warm">
              Explore classes
            </a>
            <a href="#weekly-schedule" className="border border-gray-light px-7 py-3 font-body text-xs uppercase tracking-widest text-gray-darkest hover:border-accent-warm">
              View schedule
            </a>
          </div>
        </div>
      </section>

      <section id="course-catalog" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <h2 className="font-display text-4xl font-light text-gray-darkest md:text-5xl">Choose a class</h2>
          <p className="mt-4 font-body font-light leading-relaxed text-gray-dark">
            Each course develops a different part of an artist&apos;s toolkit. Open a class page for learning goals, format, and answers to common questions.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {classTypes.map((course) => (
            <article key={course.id} className="group border border-gray-lightest bg-white">
              <Link href={`/${course.id === "creative" ? "kids-art-classes" : course.id === "drawing" ? "drawing-classes" : course.id === "oil-painting" ? "painting-classes" : "sewing-classes"}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-lightest">
                  <Image src={course.image} alt={course.imageAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 768px) 45vw, 100vw" />
                </div>
                <div className="p-7 md:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">{course.subtitle}</p>
                    <span className="font-mono text-[10px] text-gray-darker">{course.durationLabel}</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-light text-gray-darkest">{course.title}</h2>
                  <p className="mt-1 font-body text-sm text-gray-darker">{course.titleZh}</p>
                  <p className="mt-5 font-body font-light leading-relaxed text-gray-dark">{course.description}</p>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-accent-warm-dark">View class details →</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="weekly-schedule" className="scroll-mt-24 bg-gray-darkest px-6 py-24 text-white lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent-warm">Current weekly schedule</p>
            <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">Find a time that fits</h2>
            <p className="mt-4 font-body font-light leading-relaxed text-white/70">Schedules may change by session. Contact the studio to confirm availability before registering.</p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            <div className="hidden grid-cols-[10rem_1fr_9rem_9rem] gap-4 py-4 font-mono text-[10px] uppercase tracking-widest text-white/50 md:grid">
              <span>Day</span><span>Class</span><span>Time</span><span className="text-right">Price</span>
            </div>
            {weeklySchedule.map((day) => (
              <div key={day.day} className="grid gap-4 py-6 md:grid-cols-[10rem_1fr]">
                <h3 className="font-display text-2xl font-light text-accent-warm">{day.day}</h3>
                <div className="space-y-5">
                  {day.slots.map((slot) => (
                    <div key={`${day.day}-${slot.time}`} className="grid gap-2 sm:grid-cols-[1fr_9rem_9rem] sm:items-baseline">
                      <div><p className="font-body text-white">{slot.title}</p><p className="mt-1 text-sm text-white/60">{slot.ages} · {slot.duration}</p></div>
                      <p className="font-mono text-xs uppercase tracking-wide text-white/75"><span className="mr-2 text-white/40 sm:hidden">Time</span>{slot.time}</p>
                      <p className="text-sm text-accent-warm sm:text-right"><span className="mr-2 text-white/40 sm:hidden">Price</span>{pricingByTitle.get(courseKey(slot.title)) ? formatCoursePrice(pricingByTitle.get(courseKey(slot.title))) : "$40 per class"}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {privateLesson ? (
              <div className="grid gap-4 py-6 md:grid-cols-[10rem_1fr]">
                <h3 className="font-display text-2xl font-light text-accent-warm">By appointment</h3>
                <div className="grid gap-3 sm:grid-cols-[1fr_9rem_9rem] sm:items-center">
                  <div>
                    <p className="font-body text-white">{privateLesson.title}</p>
                    <p className="mt-1 text-sm text-white/60">One-on-one instruction · Contact us to schedule</p>
                  </div>
                  <Link href="/#contact" className="font-mono text-xs uppercase tracking-wide text-white/75 underline decoration-white/30 underline-offset-4 hover:text-accent-warm">
                    Schedule
                  </Link>
                  <p className="text-sm text-accent-warm sm:text-right"><span className="mr-2 text-white/40 sm:hidden">Price</span>{formatCoursePrice(privateLesson)}</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-12">
        <h2 className="font-display text-4xl font-light text-gray-darkest">Frequently asked questions</h2>
        <div className="mt-10 divide-y divide-gray-lightest border-y border-gray-lightest">
          {faqs.map((faq) => (
            <article key={faq.question} className="py-7">
              <h3 className="font-display text-2xl font-light text-gray-darkest">{faq.question}</h3>
              <p className="mt-3 font-body font-light leading-relaxed text-gray-dark">{faq.answer}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 bg-white-warm p-8 text-center">
          <h2 className="font-display text-3xl font-light text-gray-darkest">Not sure which class is the best fit?</h2>
          <p className="mx-auto mt-3 max-w-xl font-body text-sm font-light leading-relaxed text-gray-dark">Tell us the student&apos;s age, interests, and experience. We&apos;ll recommend a suitable starting point.</p>
          <Link href="/#contact" className="mt-7 inline-block bg-accent-warm-dark px-8 py-3 font-body text-xs uppercase tracking-widest text-white">Ask Luna</Link>
        </div>
      </section>
    </div>
  );
}
