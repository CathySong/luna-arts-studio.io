import WebsiteClassesManager from "@/components/crm/WebsiteClassesManager";
import { listWebsiteClasses } from "@/lib/crm/website-classes";
import { listCoursePricing } from "@/lib/crm/course-pricing";

export const dynamic = "force-dynamic";

export default async function WebsiteClassesPage() {
  const [classes, pricing] = await Promise.all([listWebsiteClasses(true), listCoursePricing(true)]);
  return (
    <div className="space-y-8">
      <div>
        <div className="font-display text-3xl text-gray-darkest tracking-wide">Courses & Pricing</div>
        <p className="mt-2 text-sm text-gray-darker">Manage public course prices and the weekly schedule. Saved changes appear on the website immediately.</p>
      </div>
      <WebsiteClassesManager initialClasses={classes} initialPricing={pricing} />
    </div>
  );
}
