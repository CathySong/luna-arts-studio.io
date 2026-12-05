import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
export const metadata: Metadata = { title: "Contact Luna Art Studio | Warren, NJ", description: "Contact Luna Art Studio at 258 King George Road in Warren, NJ about art classes, enrollment, sewing, or birthday parties.", alternates: { canonical: "/contact" } };
export default function Page() { return <main className="pt-20"><div className="mx-auto max-w-7xl px-6 pt-16 lg:px-12"><h1 className="font-display text-5xl font-light text-gray-darkest md:text-7xl">Contact Luna Art Studio</h1><p className="mt-5 max-w-3xl font-body text-lg font-light text-gray-dark">Tell us the student&apos;s age, interests, and experience, or ask about schedules and availability.</p></div><ContactSection /></main>; }
