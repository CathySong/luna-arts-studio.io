import type { Metadata } from "next";
import GalleryPreview from "@/components/GalleryPreview";
export const metadata: Metadata = { title: "Student Art Gallery | Luna Art Studio Warren, NJ", description: "Explore student drawings, paintings, mixed-media art, and handcraft projects from Luna Art Studio in Warren, NJ.", alternates: { canonical: "/gallery" } };
export default function Page() { return <main className="pt-20"><div className="mx-auto max-w-7xl px-6 pt-16 lg:px-12"><h1 className="font-display text-5xl font-light text-gray-darkest md:text-7xl">Student Art Gallery</h1><p className="mt-5 max-w-3xl font-body text-lg font-light text-gray-dark">Drawings, paintings, mixed media, and hand-built work created through guided studio practice.</p></div><GalleryPreview /></main>; }
