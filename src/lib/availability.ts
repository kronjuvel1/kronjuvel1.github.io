// When people can book a call with you. Times are Manila time (UTC+8, no daylight saving).
// Edit these lists to match when you're actually free.

export const MEETING_EMAIL = "robertsantos.dom@gmail.com";

export const MEETING_TYPES = [
  { id: "intro", name: "Intro chat", minutes: 20, about: "Get to know each other and talk about the role." },
  { id: "interview", name: "Technical interview", minutes: 45, about: "Go deep on infrastructure, Kubernetes, Lookout for i, or Sentimo." },
  { id: "shopify", name: "Shopify project", minutes: 30, about: "Talk through a store build, a theme change, or a custom section." },
] as const;

// Start times, "HH:MM" in Manila time. 0 = Sunday … 6 = Saturday. Days left out are unavailable.
// Weekdays: at work 9:00–18:00 with an hour of commute either side, so calls start after 19:00
// with time to settle in. A 45-minute call at 20:30 ends by 21:15.
const WEEKDAY_EVENINGS = ["19:30", "20:30"];
export const WEEKLY_SLOTS: Record<number, string[]> = {
  1: WEEKDAY_EVENINGS,
  2: WEEKDAY_EVENINGS,
  3: WEEKDAY_EVENINGS,
  4: WEEKDAY_EVENINGS,
  5: WEEKDAY_EVENINGS,
  6: ["10:00", "11:00", "14:00", "15:00", "16:00"],
};

// How many days ahead people can book, and how much notice you need.
export const DAYS_AHEAD = 14;
export const MIN_NOTICE_HOURS = 18;

// Optional: if you set up a Cal.com or Calendly page, paste its link here and a
// "See my live calendar" button appears next to the scheduler. Leave empty to hide it.
export const BOOKING_PAGE_URL = "";
