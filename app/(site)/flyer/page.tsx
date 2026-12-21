"use client";
import Link from "next/link";
import { Share2, ArrowLeft } from "lucide-react";
import { fallEnrollmentConfig } from "@/config/fall-enrollment";
import { useWebsiteSchedule } from "@/lib/useWebsiteSchedule";
import { useCoursePricing } from "@/lib/useCoursePricing";
import { courseKey, formatCoursePrice } from "@/lib/crm/course-pricing";

export default function FlyerPage() {
  const { sessions, registrationFormUrl, contact, privateLesson } =
    fallEnrollmentConfig;
  const weeklySchedule = useWebsiteSchedule();
  const pricing = useCoursePricing();
  const privateLessonPricing = pricing.find((item) => item.courseKey === "private-lesson");
  const pricingByTitle = new Map(pricing.map((item) => [courseKey(item.title), item]));

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Luna Art Studio Winter Enrollment 2026",
          text: "Winter art classes are open with clear age groups!",
          url: window.location.href,
        });
      } catch {
        // sharing cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-body font-medium">Back to Home</span>
            </Link>

            <h1 className="font-display text-2xl font-light text-gray-900">
              Winter Enrollment 2026
            </h1>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
              <span className="font-body text-sm font-medium hidden sm:inline">Share</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="p-8 md:p-12">
            <div className="text-center mb-12">
              <span className="inline-block bg-accent-warm/15 text-accent-warm font-mono text-xs tracking-widest uppercase px-6 py-3 rounded-full mb-6">
                ❄️ Winter 2026
              </span>
              <h2 className="font-display text-4xl font-light text-gray-900 mb-4">
                Winter Class Schedule
              </h2>
              <p className="font-body text-gray-600 max-w-2xl mx-auto">
                One clear weekly list. Choose your day, time, and age group — then enroll in Session 1,
                Session 2, or both.
              </p>
            </div>

            <div className="mb-12 border border-gray-200 divide-y divide-gray-200 rounded-xl overflow-hidden">
              {weeklySchedule.map((day) => (
                <div key={day.day} className="grid md:grid-cols-12">
                  <div className="md:col-span-3 px-6 py-4 bg-gray-50 border-b md:border-b-0 md:border-r border-gray-200 flex items-center">
                    <p className="font-display text-xl text-gray-900 font-light">{day.day}</p>
                  </div>
                  <div className="md:col-span-9 divide-y divide-gray-100">
                    {day.slots.map((slot) => (
                      <div
                        key={`${day.day}-${slot.time}-${slot.title}`}
                        className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                      >
                        <div>
                          <p className="font-display text-lg text-gray-900 font-light">{slot.title}</p>
                          {slot.ages ? (
                            <p className="font-body text-sm text-gray-600">{slot.ages}</p>
                          ) : null}
                          <p className="font-body text-sm text-accent-warm">{pricingByTitle.get(courseKey(slot.title)) ? formatCoursePrice(pricingByTitle.get(courseKey(slot.title))) : "$40 per class"}</p>
                        </div>
                        <p className="font-mono text-[11px] tracking-wide uppercase text-gray-600 shrink-0">
                          {slot.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="grid md:grid-cols-12">
                <div className="md:col-span-3 px-6 py-4 bg-gray-50 border-b md:border-b-0 md:border-r border-gray-200 flex items-center">
                  <p className="font-display text-xl text-gray-900 font-light">Private</p>
                </div>
                <div className="md:col-span-9 px-6 py-4">
                  <p className="font-display text-lg text-gray-900 font-light">{privateLessonPricing?.title || privateLesson.title}</p>
                  <p className="font-body text-sm text-gray-600">{formatCoursePrice(privateLessonPricing)}</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {sessions.map((session, index) => (
                <div key={session.id} className={`border p-8 rounded-xl ${index === 0 ? "border-gray-lightest bg-white-soft text-gray" : "border-gray-lighter bg-white"}`}>
                  <p className={`font-mono text-[9px] tracking-widest uppercase mb-2 ${index === 0 ? "text-gray" : "text-accent-warm"}`}>
                    {session.label}
                  </p>
                  <h3 className={`font-display text-3xl font-light mb-4 ${index === 0 ? "text-gray-dark" : "text-gray-darkest"}`}>
                    {session.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className={`font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 border ${index === 0 ? "border-gray-lighter text-gray" : "border-accent-warm/30 text-accent-warm"}`}>
                      {session.classCount} classes
                    </span>
                    <span className="font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 border border-gray-200 text-gray-600">
                      {session.startDisplay} – {session.endDisplay}
                    </span>
                  </div>
                  <p className="font-body text-sm text-gray-600 mb-4">{session.note}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {session.dates.map((date) => (
                      <span
                        key={date}
                        className="font-mono text-[11px] px-2.5 py-1.5 bg-gray-50 text-gray-800 border border-gray-100"
                      >
                        {date}
                      </span>
                    ))}
                  </div>
                  <a
                    href={registrationFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-accent-warm border border-accent-warm/30 px-5 py-3 hover:bg-accent-warm hover:text-white transition-all duration-300"
                  >
                    Enroll in Session {index + 1} →
                  </a>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-gray-200">
              <div>
                <h3 className="font-display text-2xl font-light text-gray-800 mb-4">Key Info</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent-warm rounded-full mt-2" />
                    <span className="font-body text-gray-700">
                      Session 1: Sep 9 – Nov 4 · 9 weekly classes
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent-warm rounded-full mt-2" />
                    <span className="font-body text-gray-700">
                      Session 2: Nov 11 – Feb 3 · 10 classes (holiday break late December)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent-warm rounded-full mt-2" />
                    <span className="font-body text-gray-700">
                      Private lessons available by appointment
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-2xl font-light text-gray-800 mb-4">Contact</h3>
                <div className="space-y-3">
                  <p className="font-body text-gray-700">
                    <span className="font-medium">Email:</span> {contact.email}
                  </p>
                  <p className="font-body text-gray-700">
                    <span className="font-medium">WeChat:</span> {contact.wechat}
                  </p>
                  <p className="font-body text-gray-700">
                    <span className="font-medium">Phone:</span> {contact.phone}
                  </p>
                  <p className="font-body text-gray-700">
                    <span className="font-medium">Address:</span> {contact.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-gray-200 text-center">
              <h3 className="font-display text-2xl font-light text-gray-900 mb-6">
                Ready to Join Winter Classes?
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent-warm hover:bg-accent-warm/90 text-white font-display text-xl font-bold px-10 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Register Online Now
                </a>
                <a
                  href="/#contact"
                  className="bg-white border-2 border-gray-300 text-gray-900 font-display text-xl font-bold px-10 py-5 rounded-full hover:bg-gray-50 transition-all duration-300"
                >
                  Have Questions? Contact Us
                </a>
              </div>
              <p className="font-body text-gray-600 mt-6">
                Limited spots available! Early registration recommended.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
