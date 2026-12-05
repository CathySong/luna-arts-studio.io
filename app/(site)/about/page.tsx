import type { Metadata } from "next";
import AboutPreview from "@/components/AboutPreview";
import FounderBio from "@/components/FounderBio";
export const metadata: Metadata = { title: "About Luna Art Studio | Art Teacher in Warren, NJ", description: "Meet Luna Art Studio founder Ning Lu and learn about the studio's student-centered approach to art education in Warren, New Jersey.", alternates: { canonical: "/about" } };
export default function Page() { return <main className="pt-20"><h1 className="sr-only">About Luna Art Studio and Our Art Teacher</h1><AboutPreview /><FounderBio /></main>; }
