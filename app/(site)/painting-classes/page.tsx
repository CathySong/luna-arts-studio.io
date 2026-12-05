import { SeoClassPage, seoClassMetadata } from "@/components/SeoClassPage";
import { seoClassPages } from "@/config/seo-class-pages";
const data = seoClassPages.painting;
export const metadata = seoClassMetadata(data);
export default function Page() { return <SeoClassPage data={data} />; }
