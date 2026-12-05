import { SeoClassPage, seoClassMetadata } from "@/components/SeoClassPage";
import { seoClassPages } from "@/config/seo-class-pages";
const data = seoClassPages.sewing;
export const metadata = seoClassMetadata(data);
export default function Page() { return <SeoClassPage data={data} />; }
