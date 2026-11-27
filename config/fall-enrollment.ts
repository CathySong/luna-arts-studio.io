// Winter Enrollment Configuration
// Update the Google Form URL here when you have the actual Winter form link

export type WeeklyClassSlot = {
  time: string;
  title: string;
  ages?: string;
  duration: string;
};

export type WeeklyDaySchedule = {
  day: string;
  dayShort: string;
  slots: WeeklyClassSlot[];
};

export const fallEnrollmentConfig = {
  // Winter registration Google Form
  registrationFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScMgvFa4_RkTECBlZOzSnDbBS_rXyr0bKrQsR1IedM2PZnyuQ/viewform?usp=header",

  seasonLabel: "Winter 2026 Enrollment",
  headline: "Winter Classes Now Open",
  subheadline: "Clear age groups · Private lessons by appointment · Limited spots",

  // Session date anchors follow the Thursday calendar pattern.
  // Other weekdays (Fri, Sat) use the same week windows (Session 1 / Session 2).
  sessions: [
    {
      id: "session-1",
      name: "Session 1",
      label: "Winter Session 1",
      startDisplay: "Sep 10",
      endDisplay: "Nov 5",
      classCount: 9,
      // Thursday reference dates (other days run the same weeks)
      dates: [
        "Sep 10",
        "Sep 17",
        "Sep 24",
        "Oct 1",
        "Oct 8",
        "Oct 15",
        "Oct 22",
        "Oct 29",
        "Nov 5",
      ],
      note: "9 weekly classes · same session window across all class days",
    },
    {
      id: "session-2",
      name: "Session 2",
      label: "Winter Session 2",
      startDisplay: "Nov 12",
      endDisplay: "Feb 4",
      classCount: 10,
      // One date per teaching week, anchored on Thursday. A student's actual
      // class date is derived from their weekday, so skipped weeks apply to
      // every student in the session automatically.
      anchorWeekDates: [
        "2026-11-12",
        "2026-11-19",
        "2026-12-03",
        "2026-12-10",
        "2026-12-17",
        "2027-01-07",
        "2027-01-14",
        "2027-01-21",
        "2027-01-28",
        "2027-02-04",
      ],
      dates: [
        "Nov 12",
        "Nov 19",
        "Dec 3",
        "Dec 10",
        "Dec 17",
        "Jan 7",
        "Jan 14",
        "Jan 21",
        "Jan 28",
        "Feb 4",
      ],
      note: "10 weekly classes · holiday break late December · same session window across all class days",
    },
  ],

  // Canonical weekly timetable — one clear list so students pick the right slot.
  weeklySchedule: [
    {
      day: "Wednesday",
      dayShort: "Wed",
      slots: [
        {
          time: "4:00–5:30 PM",
          title: "Drawing & Creative",
          ages: "Ages 8–10",
          duration: "90 min",
        },
        {
          time: "5:30–7:00 PM",
          title: "Creative Art",
          ages: "Ages 5–9",
          duration: "90 min",
        },
      ],
    },
    {
      day: "Thursday",
      dayShort: "Thu",
      slots: [
        {
          time: "4:30–6:00 PM",
          title: "Sewing",
          ages: "Ages 6+",
          duration: "90 min",
        },
        {
          time: "6:00–7:30 PM",
          title: "Drawing Fundamentals & Painting",
          ages: "Ages 9+",
          duration: "90 min",
        },
      ],
    },
    {
      day: "Friday",
      dayShort: "Fri",
      slots: [
        {
          time: "3:30–5:00 PM",
          title: "Creative Art",
          ages: "Ages 4–6",
          duration: "90 min",
        },
        {
          time: "5:00–6:30 PM",
          title: "Creative Art",
          ages: "Ages 6–9",
          duration: "90 min",
        },
      ],
    },
    {
      day: "Saturday",
      dayShort: "Sat",
      slots: [
        {
          time: "2:30–4:00 PM",
          title: "Mixed Media",
          ages: "Ages 8+",
          duration: "90 min",
        },
      ],
    },
  ] as WeeklyDaySchedule[],

  privateLesson: {
    title: "Private Lesson",
    note: "$80 per lesson · Please contact us to schedule",
  },

  contact: {
    email: "Ninglu1088@gmail.com",
    wechat: "happyevan999",
    phone: "+1 732-718-0639",
    address: "258 King George Rd, Warren, NJ 07059",
  },
};

export function getFallRegistrationUrl(source: string = "website") {
  const baseUrl = fallEnrollmentConfig.registrationFormUrl;
  return `${baseUrl}?entry.1234567890=${source}`;
}
