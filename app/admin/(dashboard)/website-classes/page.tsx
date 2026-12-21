import WebsiteClassesManager from "@/components/crm/WebsiteClassesManager";
import { listWebsiteClasses } from "@/lib/crm/website-classes";
import { courseKey, listCoursePricing } from "@/lib/crm/course-pricing";

export const dynamic = "force-dynamic";

export default async function WebsiteClassesPage() {
  const [classes, pricing] = await Promise.all([listWebsiteClasses(true), listCoursePricing(true)]);
  const knownKeys = new Set(pricing.map((item) => courseKey(item.title)));
  const missingPricing = classes.filter((item, index, rows) => rows.findIndex((row) => courseKey(row.title) === courseKey(item.title)) === index && !knownKeys.has(courseKey(item.title))).map((item) => ({ id: `fallback-${courseKey(item.title)}`, courseKey: courseKey(item.title), title: item.title, price: 40, priceUnit: "per class", active: true, sortOrder: item.sortOrder }));
  const allPricing = [...pricing, ...missingPricing];
  return (
    <div className="space-y-8">
      <div>
        <div className="font-display text-3xl text-gray-darkest tracking-wide">Courses & Pricing</div>
        <p className="mt-2 text-sm text-gray-darker">Manage public course prices and the weekly schedule. Saved changes appear on the website immediately.</p>
      </div>
      <WebsiteClassesManager initialClasses={classes} initialPricing={allPricing} />
    </div>
  );
}
