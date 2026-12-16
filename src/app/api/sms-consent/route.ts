import { NextRequest, NextResponse } from "next/server";
import { head, put } from "@vercel/blob";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";
import {
  SMS_CONSENT_WORDINGS,
  decideOptIn,
  mountainDateTime,
  normalizeUsPhone,
  parseCalendlyUris,
  phoneFromInvitee,
} from "@/lib/sms-consent";

/**
 * Saves the SMS box's final state for one booking on /schedule-call.
 *
 * The page posts here when Calendly reports a completed booking (its
 * `calendly.event_scheduled` message carries the appointment and invitee
 * URIs). With CALENDLY_API_TOKEN set, the booking is confirmed against
 * Calendly and the phone number is read from it, so the saved number always
 * matches the booking. Records are written once each to a private Vercel Blob
 * store (BLOB_STORE_ID or BLOB_READ_WRITE_TOKEN), under
 * sms-consent/<YYYY-MM>/<appointment>--<invitee>.json.
 *
 * Booking is never blocked: the box is optional and this runs after the fact.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The URIs fetched below are checked by parseCalendlyUris to be
// https://api.calendly.com/scheduled_events/... before any request is made.
const ALLOWED_HOSTS = [/^(www\.)?volzpiano\.com$/, /\.vercel\.app$/, /^localhost(:\d+)?$/, /^127\.0\.0\.1(:\d+)?$/];

function allowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    return ALLOWED_HOSTS.some((re) => re.test(host));
  } catch {
    return false;
  }
}

function storageConfigured(): boolean {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
}

async function calendlyGet(uri: string, token: string): Promise<{ ok: true; resource: Record<string, unknown> } | { ok: false; status: number }> {
  const res = await fetch(uri, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return { ok: false, status: res.status };
  const body = (await res.json()) as { resource?: Record<string, unknown> };
  return body.resource ? { ok: true, resource: body.resource } : { ok: false, status: 502 };
}

export async function POST(req: NextRequest) {
  if (!allowedOrigin(req)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  const ip = clientIp(req.headers);
  const limit = checkRateLimit(`sms-consent:${ip}`, 20, 60 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 4000) throw new Error("too large");
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const ids = parseCalendlyUris(body.eventUri, body.inviteeUri);
  const wordingVersion = typeof body.wordingVersion === "string" ? body.wordingVersion : "";
  const wording = SMS_CONSENT_WORDINGS[wordingVersion];
  if (!ids || typeof body.checked !== "boolean" || !wording) {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  const eventUri = body.eventUri as string;
  const inviteeUri = body.inviteeUri as string;
  const checked = body.checked;
  const pageUrl = typeof body.pageUrl === "string" ? body.pageUrl.slice(0, 500) : null;
  const clientTime = typeof body.clientTime === "string" ? body.clientTime.slice(0, 40) : null;

  // Confirm the booking with Calendly and read the phone number from it.
  const token = process.env.CALENDLY_API_TOKEN?.trim();
  let verification: string;
  let bookingVerified = false;
  let bookingActive = false;
  let appointmentStart: string | null = null;
  let appointmentStatus: string | null = null;
  let phoneRaw: string | null = null;
  let phoneSource: string | null = null;
  if (token) {
    try {
      const [ev, inv] = await Promise.all([calendlyGet(eventUri, token), calendlyGet(inviteeUri, token)]);
      if (ev.ok && inv.ok) {
        bookingVerified = inv.resource.event === eventUri;
        appointmentStatus = typeof ev.resource.status === "string" ? ev.resource.status : null;
        bookingActive =
          bookingVerified && appointmentStatus === "active" && inv.resource.status === "active";
        appointmentStart = typeof ev.resource.start_time === "string" ? ev.resource.start_time : null;
        const phone = phoneFromInvitee(
          inv.resource as Parameters<typeof phoneFromInvitee>[0],
          ev.resource as Parameters<typeof phoneFromInvitee>[1],
        );
        phoneRaw = phone?.raw ?? null;
        phoneSource = phone?.source ?? null;
        verification = bookingVerified ? "confirmed with Calendly" : "invitee does not belong to this appointment";
      } else {
        const status = !ev.ok ? ev.status : !inv.ok ? inv.status : 0;
        if (status === 404) {
          // Not a real booking: nothing to save.
          return NextResponse.json({ ok: false, error: "booking_not_found" }, { status: 404 });
        }
        verification = `Calendly lookup failed (HTTP ${status})`;
      }
    } catch (err) {
      verification = `Calendly lookup failed (${err instanceof Error ? err.name : "error"})`;
    }
  } else {
    verification = "not checked: CALENDLY_API_TOKEN is not set";
  }

  const phone = normalizeUsPhone(phoneRaw);
  const decision = decideOptIn({ checked, bookingVerified, bookingActive, phone });
  const now = new Date();
  const { date, time } = mountainDateTime(now);

  const record = {
    recordVersion: 1,
    appointmentId: ids.appointmentId,
    inviteeId: ids.inviteeId,
    smsBox: checked ? "checked" : "unchecked",
    optIn: decision.optIn,
    optInReason: decision.reason,
    phoneNumber: phone ?? phoneRaw,
    phoneSource,
    consentDate: date,
    consentTime: time,
    recordedAt: now.toISOString(),
    pageUrl,
    wordingVersion,
    wordingShown: wording,
    appointmentStart,
    appointmentStatus,
    calendlyEventUri: eventUri,
    calendlyInviteeUri: inviteeUri,
    verification,
    visitor: {
      ip,
      userAgent: req.headers.get("user-agent")?.slice(0, 400) ?? null,
      clientTime,
    },
  };

  if (!storageConfigured()) {
    console.warn("[sms-consent] storage not configured; record not saved", JSON.stringify(record));
    return NextResponse.json({ ok: true, saved: false, optIn: decision.optIn });
  }

  const pathname = `sms-consent/${date.slice(0, 7)}/${ids.appointmentId}--${ids.inviteeId}.json`;
  try {
    // One record per booking: a repeat send (the thank-you page retries a
    // send the booking page may not have finished) keeps the first.
    const existing = await head(pathname).catch(() => null);
    if (!existing) {
      await put(pathname, JSON.stringify(record, null, 2), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: "application/json",
      });
    }
  } catch (err) {
    console.error("[sms-consent] save failed", err instanceof Error ? err.message : err, JSON.stringify(record));
    return NextResponse.json({ ok: false, error: "save_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, saved: true, optIn: decision.optIn });
}
