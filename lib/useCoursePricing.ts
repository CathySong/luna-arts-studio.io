"use client";

import { useEffect, useState } from "react";
import { fallEnrollmentConfig } from "@/config/fall-enrollment";
import type { CoursePricing } from "@/lib/crm/course-pricing";

const fallback: CoursePricing[] = [{ id: "fallback-private-lesson", courseKey: "private-lesson", title: fallEnrollmentConfig.privateLesson.title, price: 80, priceUnit: "per lesson", publicNote: "Please contact us to schedule", active: true, sortOrder: 100 }];

export function useCoursePricing() {
  const [pricing, setPricing] = useState(fallback);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/classes", { cache: "no-store", signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: { pricing?: CoursePricing[] }) => { if (data.pricing?.length) setPricing(data.pricing); })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);
  return pricing;
}
