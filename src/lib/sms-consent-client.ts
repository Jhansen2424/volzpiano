import { PENDING_CONSENT_KEY, type SmsConsentSubmission } from "@/lib/sms-consent";

/** Sends one booking's consent record; resolves true once there's no point retrying. */
export async function sendSmsConsent(submission: SmsConsentSubmission): Promise<boolean> {
  try {
    const res = await fetch("/api/sms-consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
      // Calendly sends the visitor on to /thank-you right after booking, so
      // the request has to outlive the booking page.
      keepalive: true,
    });
    // A 4xx (other than rate limiting) will never succeed; stop retrying.
    return res.ok || (res.status >= 400 && res.status < 500 && res.status !== 429);
  } catch {
    return false;
  }
}

/** Saves a record until the server confirms it, so /thank-you can resend it. */
export function rememberPendingConsent(submission: SmsConsentSubmission) {
  try {
    sessionStorage.setItem(PENDING_CONSENT_KEY, JSON.stringify(submission));
  } catch {
    /* storage blocked: the keepalive request still goes */
  }
}

export function clearPendingConsent() {
  try {
    sessionStorage.removeItem(PENDING_CONSENT_KEY);
  } catch {
    /* ignore */
  }
}

/** On /thank-you: resend a record the booking page didn't get confirmed. */
export async function flushPendingConsent() {
  let pending: SmsConsentSubmission | null = null;
  try {
    const raw = sessionStorage.getItem(PENDING_CONSENT_KEY);
    pending = raw ? (JSON.parse(raw) as SmsConsentSubmission) : null;
  } catch {
    pending = null;
  }
  if (!pending) return;
  if (await sendSmsConsent(pending)) clearPendingConsent();
}
