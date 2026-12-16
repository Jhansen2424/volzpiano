/**
 * The optional SMS consent box on /schedule-call: its exact wording, the link
 * destinations it uses, and the pure helpers the booking record is built from.
 *
 * The wording is Mike's, copied word for word (Dec 16, 2026 email). Whatever is
 * shown on the page is saved with each booking, so if it ever changes, add a
 * new entry to SMS_CONSENT_WORDINGS and point SMS_CONSENT_VERSION at it; old
 * records keep pointing at the text their visitor actually saw.
 */

export const PRIVACY_POLICY_URL = "https://www.volzpiano.com/privacy-policy-2";
export const SMS_TERMS_URL = "https://www.volzpiano.com/privacy-policy-2#sms-terms";
export const SCHEDULE_CALL_URL = "https://www.volzpiano.com/schedule-call";
export const SITE_HOME_URL = "https://www.volzpiano.com";

export type SmsConsentWording = {
  checkboxLabel: string;
  /** Plain text of the line under the box, as a visitor reads it. */
  belowCheckbox: string;
  /** Where each link in that line goes. */
  links: { text: string; href: string }[];
};

export const SMS_CONSENT_WORDINGS: Record<string, SmsConsentWording> = {
  "2026-12-16": {
    checkboxLabel:
      "I agree to receive text messages from Volz Method Piano Lessons at the number I provide about consultation confirmations, reminders, rescheduling, customer support, enrollment and account updates. I also agree to receive recurring automated marketing texts about lesson openings, pricing, special offers and enrollment follow-ups.",
    belowCheckbox:
      "Consent is optional. You can book a call or purchase lessons without agreeing to texts. Message frequency may vary. Message and data rates may apply. Text STOP at any time to opt out. For assistance, text HELP or visit www.volzpiano.com. See our Privacy Policy and SMS Terms & Conditions.",
    links: [
      { text: "www.volzpiano.com", href: SITE_HOME_URL },
      { text: "Privacy Policy", href: PRIVACY_POLICY_URL },
      { text: "SMS Terms & Conditions", href: SMS_TERMS_URL },
    ],
  },
};

export const SMS_CONSENT_VERSION = "2026-12-16";
export const SMS_CONSENT_WORDING = SMS_CONSENT_WORDINGS[SMS_CONSENT_VERSION];

/** sessionStorage key for a consent record that has not reached the server yet. */
export const PENDING_CONSENT_KEY = "volz-sms-consent-pending";

/** What the page sends to /api/sms-consent after Calendly reports a booking. */
export type SmsConsentSubmission = {
  eventUri: string;
  inviteeUri: string;
  checked: boolean;
  wordingVersion: string;
  pageUrl: string;
  clientTime: string;
};

const UUID = "[A-Za-z0-9-]{8,64}";
const EVENT_URI = new RegExp(`^https://api\\.calendly\\.com/scheduled_events/(${UUID})$`);
const INVITEE_URI = new RegExp(
  `^https://api\\.calendly\\.com/scheduled_events/(${UUID})/invitees/(${UUID})$`,
);

/**
 * Appointment and invitee ids from the URIs Calendly posts on booking, or null
 * if they aren't Calendly scheduled-event URIs or don't belong together.
 */
export function parseCalendlyUris(
  eventUri: unknown,
  inviteeUri: unknown,
): { appointmentId: string; inviteeId: string } | null {
  if (typeof eventUri !== "string" || typeof inviteeUri !== "string") return null;
  const e = EVENT_URI.exec(eventUri);
  const i = INVITEE_URI.exec(inviteeUri);
  if (!e || !i || e[1] !== i[1]) return null;
  return { appointmentId: e[1], inviteeId: i[2] };
}

/**
 * A US phone number in E.164 ("+1" then the 10 digits), or null when the value isn't a
 * 10-digit US number (optionally with a leading 1 / +1).
 */
export function normalizeUsPhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

type QA = { question?: unknown; answer?: unknown };

/**
 * The number the visitor typed into Calendly's "Phone Number" field (the one
 * the box sits beside). Falls back to Calendly's own text-reminder number,
 * then to an outbound-call location, if the form ever changes.
 */
export function phoneFromInvitee(invitee: {
  questions_and_answers?: QA[] | null;
  text_reminder_number?: unknown;
}, event?: { location?: { type?: unknown; location?: unknown } | null }): { raw: string; source: string } | null {
  const qa = (invitee.questions_and_answers ?? []).find(
    (q) => typeof q.question === "string" && /phone/i.test(q.question) && typeof q.answer === "string" && q.answer.trim(),
  );
  if (qa) return { raw: String(qa.answer).trim(), source: `Calendly question "${String(qa.question)}"` };
  if (typeof invitee.text_reminder_number === "string" && invitee.text_reminder_number.trim()) {
    return { raw: invitee.text_reminder_number.trim(), source: "Calendly text reminder number" };
  }
  const loc = event?.location;
  if (loc && loc.type === "outbound_call" && typeof loc.location === "string" && loc.location.trim()) {
    return { raw: loc.location.trim(), source: "Calendly outbound call number" };
  }
  return null;
}

/**
 * Mike's rule: a new opt-in is recorded only for a completed booking with the
 * box checked and a phone number from that booking.
 */
export function decideOptIn(input: {
  checked: boolean;
  bookingVerified: boolean;
  bookingActive: boolean;
  phone: string | null;
}): { optIn: boolean; reason: string } {
  if (!input.checked) return { optIn: false, reason: "box left unchecked" };
  if (!input.bookingVerified) return { optIn: false, reason: "booking not yet confirmed with Calendly" };
  if (!input.bookingActive) return { optIn: false, reason: "booking is not active in Calendly" };
  if (!input.phone) return { optIn: false, reason: "no valid phone number on the booking" };
  return { optIn: true, reason: "box checked on a completed booking with a matching phone number" };
}

/** Date and time in Utah, for people reading the record. */
export function mountainDateTime(d: Date): { date: string; time: string } {
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Denver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(d);
  return { date, time };
}
