// Meeting scheduler. No backend: the visitor picks a slot, then sends the invite from their own
// calendar or email, with everything prefilled. Availability lives in src/lib/availability.ts.
import { MEETING_TYPES, WEEKLY_SLOTS, DAYS_AHEAD, MIN_NOTICE_HOURS, MEETING_EMAIL } from "../lib/availability";
import { openDraft } from "./mail";

const MANILA = "Asia/Manila";
const HOUR = 3600e3;

type Slot = { start: Date; key: string };

/** Every bookable start time, as real instants. Manila is UTC+8 all year. */
function allSlots(now = Date.now()): Slot[] {
  const m = new Date(now + 8 * HOUR); // Manila wall clock read through UTC getters
  const out: Slot[] = [];
  for (let i = 0; i < DAYS_AHEAD + 1; i++) {
    const dayUtc = Date.UTC(m.getUTCFullYear(), m.getUTCMonth(), m.getUTCDate() + i);
    const weekday = new Date(dayUtc).getUTCDay();
    for (const hm of WEEKLY_SLOTS[weekday] ?? []) {
      const [h, min] = hm.split(":").map(Number);
      const start = new Date(dayUtc + (h - 8) * HOUR + min * 60e3);
      if (start.getTime() - now >= MIN_NOTICE_HOURS * HOUR) out.push({ start, key: start.toISOString() });
    }
  }
  return out;
}

const pad = (n: number) => String(n).padStart(2, "0");
const icsDate = (d: Date) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

// What to say when there is nothing to pick: a sentence and an email link, so nobody is stuck.
const mailLink = () => {
  const subject = encodeURIComponent("Meeting request");
  return `<a class="link link-inline" href="mailto:${MEETING_EMAIL}?subject=${subject}">Email me</a>`;
};

/**
 * Builds the scheduler. If anything goes wrong while building it (an old browser without the date
 * APIs, say), it shows an error with a "Try again" button and the email fallback instead of
 * leaving "Loading open days…" on screen. Scheduler.astro also shows the fallback if this script
 * never runs at all.
 */
export function initScheduler(): void {
  const root = document.querySelector<HTMLElement>("[data-scheduler]");
  if (!root) return;
  try {
    buildScheduler(root);
    root.dataset.ready = "true";
  } catch (err) {
    console.warn("Scheduler could not load", err);
    const days = root.querySelector<HTMLElement>("[data-days]");
    if (!days) return;
    days.innerHTML = `<p class="text-[0.9375rem]">The open times couldn't load. <button type="button" class="link link-inline" data-retry>Try again</button> or ${mailLink()} with a few times that work for you.</p>`;
    days.querySelector("[data-retry]")?.addEventListener("click", () => {
      days.innerHTML = `<p class="text-muted">Loading open days…</p>`;
      setTimeout(initScheduler, 50);
    });
  }
}

function buildScheduler(root: HTMLElement): void {

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const inManila = tz === MANILA;
  const fmt = (o: Intl.DateTimeFormatOptions, zone = tz) => new Intl.DateTimeFormat(undefined, { ...o, timeZone: zone });
  const dayKey = fmt({ year: "numeric", month: "2-digit", day: "2-digit" });
  const wdFmt = fmt({ weekday: "short" });
  const dnFmt = fmt({ day: "numeric" });
  const monFmt = fmt({ month: "short" });
  const longDate = fmt({ weekday: "long", month: "long", day: "numeric" });
  const timeFmt = fmt({ hour: "numeric", minute: "2-digit" });
  const mnlTime = fmt({ weekday: "short", hour: "numeric", minute: "2-digit" }, MANILA);

  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const daysEl = $("[data-days]");
  const timesEl = $("[data-times]");
  const tzEl = $("[data-tz]");
  const summary = $("[data-summary]");
  const status = $("[data-status]");
  const form = $<HTMLFormElement>("[data-form]");
  const nameIn = $<HTMLInputElement>("[name=name]");
  const emailIn = $<HTMLInputElement>("[name=email]");
  const companyIn = $<HTMLInputElement>("[name=company]");
  const noteIn = $<HTMLTextAreaElement>("[name=note]");

  tzEl.textContent = inManila ? "Times are in Manila time." : `Times are in your time zone (${tz.replace(/_/g, " ")}). Manila time is shown under each one.`;

  // Group slots by the visitor's local date.
  const groups = new Map<string, Slot[]>();
  for (const s of allSlots()) {
    const k = dayKey.format(s.start);
    groups.set(k, [...(groups.get(k) ?? []), s]);
  }

  let typeId: string = MEETING_TYPES[0].id;
  let day = groups.keys().next().value as string | undefined;
  let slot: Slot | undefined;

  const type = () => MEETING_TYPES.find((t) => t.id === typeId)!;

  function renderDays() {
    daysEl.replaceChildren();
    for (const [k, slots] of groups) {
      const d = slots[0].start;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "day";
      b.setAttribute("aria-pressed", String(k === day));
      // The accessible name starts with the visible text (WCAG 2.5.3), then adds how many times are open.
      b.title = longDate.format(d);
      b.innerHTML = `<span class="wd">${wdFmt.format(d)}</span><span class="dn">${dnFmt.format(d)}</span><span class="mo">${monFmt.format(d)}</span><span class="sr-only">, ${slots.length} time${slots.length > 1 ? "s" : ""} open</span>`;
      // Update the pressed state in place: rebuilding the buttons would delete the one that has
      // focus and send keyboard users back to the top of the page.
      b.addEventListener("click", () => {
        day = k;
        slot = undefined;
        daysEl.querySelectorAll(".day").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderTimes();
        renderSummary();
      });
      daysEl.append(b);
    }
    if (!groups.size) daysEl.innerHTML = `<p class="text-[0.9375rem]">No open times in the next two weeks. ${mailLink()} and we'll find one.</p>`;
  }

  function renderTimes() {
    timesEl.replaceChildren();
    for (const s of (day && groups.get(day)) || []) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "time";
      b.setAttribute("aria-pressed", String(slot?.key === s.key));
      b.innerHTML = `<span class="t">${timeFmt.format(s.start)}</span>${inManila ? "" : `<span class="m">${mnlTime.format(s.start)} Manila</span>`}`;
      b.addEventListener("click", () => {
        slot = s;
        timesEl.querySelectorAll(".time").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderSummary();
        status.textContent = "";
      });
      timesEl.append(b);
    }
  }

  function renderSummary() {
    const t = type();
    if (!slot) {
      summary.innerHTML = `<span class="text-muted">Pick a day and a time.</span>`;
      return;
    }
    const end = new Date(slot.start.getTime() + t.minutes * 60e3);
    summary.innerHTML = `<strong>${t.name}</strong>, ${t.minutes} min<br>${longDate.format(slot.start)}, ${timeFmt.format(slot.start)} to ${timeFmt.format(end)}${inManila ? "" : `<br><span class="text-muted">${mnlTime.format(slot.start)} in Manila</span>`}`;
  }

  root.querySelectorAll<HTMLInputElement>("input[name=type]").forEach((r) =>
    r.addEventListener("change", () => { typeId = r.value; renderSummary(); }),
  );

  /** Checks the request is complete. Returns the details, or shows what's missing. */
  function ready() {
    const t = type();
    if (!slot) {
      status.textContent = "Pick a day and a time first.";
      daysEl.querySelector<HTMLElement>("[aria-pressed=true]")?.focus();
      return null;
    }
    // Mark the field that needs fixing, so screen readers and the red outline both say which one.
    const nameBad = !nameIn.value.trim();
    const emailBad = !!emailIn.value && !emailIn.checkValidity();
    nameIn.setAttribute("aria-invalid", String(nameBad));
    emailIn.setAttribute("aria-invalid", String(emailBad));
    if (nameBad) {
      status.textContent = "Add your name so I know who the invite is from.";
      nameIn.focus();
      return null;
    }
    if (emailBad) {
      status.textContent = "That email address looks incomplete. Check it or leave it empty.";
      emailIn.focus();
      return null;
    }
    status.textContent = "";
    const start = slot.start;
    const end = new Date(start.getTime() + t.minutes * 60e3);
    const who = [nameIn.value.trim(), companyIn.value.trim() && `(${companyIn.value.trim()})`].filter(Boolean).join(" ");
    const title = `${t.name}: ${nameIn.value.trim()} and Roberto Santos`;
    const when = `${longDate.format(start)}, ${timeFmt.format(start)}${inManila ? " Manila time" : ` (${tz}) / ${mnlTime.format(start)} Manila time`}`;
    const details = [
      `${t.name}, ${t.minutes} minutes.`,
      `From: ${who}${emailIn.value ? `, ${emailIn.value.trim()}` : ""}`,
      noteIn.value.trim() && `\nWhat we'll talk about:\n${noteIn.value.trim()}`,
      "\nBooked from kronjuvel1.github.io. Add a video call link, or I'll reply with one.",
    ].filter(Boolean).join("\n");
    return { t, start, end, title, when, details };
  }

  $("[data-gcal]").addEventListener("click", () => {
    const r = ready();
    if (!r) return;
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: r.title,
      dates: `${icsDate(r.start)}/${icsDate(r.end)}`,
      details: r.details,
      add: MEETING_EMAIL,
      ctz: tz,
    });
    window.open(`https://calendar.google.com/calendar/render?${q}`, "_blank", "noopener");
    status.textContent = "Google Calendar opened in a new tab. Press Save there and send the invite.";
  });

  root.querySelectorAll<HTMLButtonElement>("[data-mail-app]").forEach((b) =>
    b.addEventListener("click", () => {
      const r = ready();
      if (!r) return;
      openDraft(b.dataset.mailApp as "gmail" | "outlook" | "mailto", {
        to: MEETING_EMAIL,
        subject: `Meeting request: ${r.t.name}, ${r.when}`,
        body: `Hi Roberto,\n\nCould we meet on ${r.when}?\n\n${r.details}\n`,
      });
      status.textContent = "Your email draft is ready. Send it and I'll reply to confirm.";
    }),
  );

  $("[data-ics]").addEventListener("click", () => {
    const r = ready();
    if (!r) return;
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//kronjuvel1.github.io//scheduler//EN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${r.start.getTime()}-${Math.random().toString(36).slice(2)}@kronjuvel1.github.io`,
      `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(r.start)}`, `DTEND:${icsDate(r.end)}`,
      `SUMMARY:${icsText(r.title)}`, `DESCRIPTION:${icsText(r.details)}`,
      `ATTENDEE;CN=Roberto Santos;RSVP=TRUE:mailto:${MEETING_EMAIL}`,
      "END:VEVENT", "END:VCALENDAR", "",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "meeting-with-roberto-santos.ics";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    status.textContent = "Invite file downloaded. Open it to add the meeting to your calendar and send it to me.";
  });

  form.addEventListener("submit", (e) => e.preventDefault());

  renderDays();
  renderTimes();
  renderSummary();
}
