import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Art Class FAQ | Luna Art Studio Warren, NJ", description: "Answers about ages, experience, materials, schedules, enrollment, and choosing art classes at Luna Art Studio in Warren, NJ.", alternates: { canonical: "/faq" } };
const faqs = [
  ["What ages do Luna Art Studio classes serve?", "Current weekly programs include age-grouped options for children and teens, beginning at age 4. Each class listing identifies its recommended age range."],
  ["Are beginners welcome?", "Yes. Instructors adapt demonstrations, projects, and feedback to each student's age and experience."],
  ["Are art materials included?", "Core materials for scheduled projects are provided unless a class or special workshop states otherwise."],
  ["How do I choose the right class?", "Start with the student's age, interests, and current experience. Compare the class pages or contact Luna for a personal recommendation."],
  ["Where is the studio?", "Luna Art Studio is at 258 King George Road, 2nd Floor, Warren, New Jersey 07059."],
  ["How do I confirm availability?", "Schedules and openings can change by session. Contact the studio before registering to confirm the best current option."],
];
export default function Page() { return <main className="bg-white pt-20"><section className="mx-auto max-w-4xl px-6 py-20"><h1 className="font-display text-5xl font-light text-gray-darkest md:text-7xl">Art Class FAQ</h1><p className="mt-5 font-body text-lg font-light text-gray-dark">Straightforward answers for families choosing a class at Luna Art Studio.</p><div className="mt-12 divide-y divide-gray-lightest border-y border-gray-lightest">{faqs.map(([q,a]) => <article key={q} className="py-7"><h2 className="font-display text-2xl font-light text-gray-darkest">{q}</h2><p className="mt-3 font-body font-light leading-relaxed text-gray-dark">{a}</p></article>)}</div><Link href="/contact" className="mt-10 inline-block bg-accent-warm-dark px-8 py-4 font-body text-xs uppercase tracking-widest text-white">Ask another question</Link></section></main>; }
