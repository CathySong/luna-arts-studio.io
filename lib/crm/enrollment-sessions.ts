import { fallEnrollmentConfig } from "@/config/fall-enrollment";

const DAY_OFFSET_FROM_THURSDAY: Record<string, number> = {
  "周三": -1,
  Wednesday: -1,
  "周四": 0,
  Thursday: 0,
  "周五": 1,
  Friday: 1,
  "周六": 2,
  Saturday: 2,
};

export type EnrollmentSession = {
  id: string;
  name: string;
  label: string;
  classCount: number;
  anchorWeekDates: string[];
};

export function listEnrollmentSessions(): EnrollmentSession[] {
  return fallEnrollmentConfig.sessions.flatMap((session) => {
    const anchorWeekDates = "anchorWeekDates" in session ? session.anchorWeekDates : undefined;
    return Array.isArray(anchorWeekDates) && anchorWeekDates.length === 10
      ? [{ ...session, anchorWeekDates }]
      : [];
  });
}

export function getEnrollmentSession(id: string) {
  return listEnrollmentSessions().find((session) => session.id === id);
}

export function datesForSessionWeekday(session: EnrollmentSession, weekday: string): string[] {
  const offset = DAY_OFFSET_FROM_THURSDAY[weekday];
  if (offset === undefined) return [];
  return session.anchorWeekDates.map((anchor) => {
    const date = new Date(`${anchor}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  });
}

export function setStudentEnrollmentSession(notes: string | undefined, session: EnrollmentSession) {
  const remaining = (notes ?? "")
    .split(/\r?\n/)
    .filter((line) => !line.startsWith("报名 Session："));
  remaining.push(`报名 Session：${session.label}（${session.classCount}节）`);
  return remaining.join("\n").trim();
}
