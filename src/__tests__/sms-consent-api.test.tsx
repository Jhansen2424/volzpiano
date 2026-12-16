/**
 * @jest-environment node
 *
 * /api/sms-consent: the booking-side record for the optional SMS box on
 * /schedule-call. Calendly and Vercel Blob are mocked; no network.
 */

const mockPut = jest.fn();
const mockHead = jest.fn();
jest.mock("@vercel/blob", () => ({
  put: (...a: unknown[]) => mockPut(...a),
  head: (...a: unknown[]) => mockHead(...a),
}));

import { POST } from "../app/api/sms-consent/route";
import { resetRateLimits } from "@/lib/rate-limit";
import { NextRequest } from "next/server";

const EVENT = "https://api.calendly.com/scheduled_events/EVT-0001-abcd";
const INVITEE = `${EVENT}/invitees/INV-0002-abcd`;

function request(body: unknown, origin = "https://www.volzpiano.com") {
  return new NextRequest("https://www.volzpiano.com/api/sms-consent", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "x-forwarded-for": "203.0.113.9" },
    body: JSON.stringify(body),
  });
}

const submission = (checked: boolean) => ({
  eventUri: EVENT,
  inviteeUri: INVITEE,
  checked,
  wordingVersion: "2026-12-16",
  pageUrl: "https://www.volzpiano.com/schedule-call",
  clientTime: "2026-12-16T17:00:00.000Z",
});

function calendly(opts: { eventStatus?: number; phone?: string; inviteeEvent?: string; inviteeStatus?: string } = {}) {
  return jest.fn(async (url: string) => {
    if (url === EVENT) {
      if (opts.eventStatus && opts.eventStatus !== 200) return new Response("{}", { status: opts.eventStatus });
      return Response.json({
        resource: { uri: EVENT, status: "active", start_time: "2026-12-21T14:15:00.000000Z", location: { type: "custom" } },
      });
    }
    if (url === INVITEE) {
      return Response.json({
        resource: {
          uri: INVITEE,
          event: opts.inviteeEvent ?? EVENT,
          status: opts.inviteeStatus ?? "active",
          text_reminder_number: null,
          questions_and_answers: [
            { question: "Phone Number", answer: opts.phone ?? "(801) 555-0134", position: 0 },
            { question: "City", answer: "Herriman", position: 1 },
          ],
        },
      });
    }
    return new Response("{}", { status: 404 });
  });
}

function savedRecord() {
  expect(mockPut).toHaveBeenCalledTimes(1);
  const [pathname, json, options] = mockPut.mock.calls[0];
  return { pathname, record: JSON.parse(json as string), options };
}

const realFetch = global.fetch;

beforeEach(() => {
  resetRateLimits();
  mockPut.mockReset().mockResolvedValue({ pathname: "x" });
  mockHead.mockReset().mockRejectedValue(new Error("not found"));
  process.env.BLOB_STORE_ID = "store_test";
  process.env.CALENDLY_API_TOKEN = "test-token";
});

afterEach(() => {
  global.fetch = realFetch;
  delete process.env.BLOB_STORE_ID;
  delete process.env.CALENDLY_API_TOKEN;
});

describe("/api/sms-consent", () => {
  it("records an opt-in for a checked box on a confirmed booking, with the booking's phone", async () => {
    global.fetch = calendly() as unknown as typeof fetch;
    const res = await POST(request(submission(true)));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, saved: true, optIn: true });

    const { pathname, record, options } = savedRecord();
    expect(pathname).toMatch(/^sms-consent\/\d{4}-\d{2}\/EVT-0001-abcd--INV-0002-abcd\.json$/);
    expect(options).toMatchObject({ access: "private", allowOverwrite: false, addRandomSuffix: false });
    expect(record).toMatchObject({
      appointmentId: "EVT-0001-abcd",
      smsBox: "checked",
      optIn: true,
      phoneNumber: "+18015550134",
      pageUrl: "https://www.volzpiano.com/schedule-call",
      appointmentStart: "2026-12-21T14:15:00.000000Z",
      verification: "confirmed with Calendly",
    });
    expect(record.consentDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(record.consentTime).toMatch(/M[SD]T$/);
    expect(record.wordingShown.checkboxLabel).toMatch(/^I agree to receive text messages from Volz Method Piano Lessons/);
    expect(record.wordingShown.belowCheckbox).toMatch(/^Consent is optional\./);
  });

  it("saves an unchecked box as unchecked, with no opt-in", async () => {
    global.fetch = calendly() as unknown as typeof fetch;
    const res = await POST(request(submission(false)));
    expect(await res.json()).toEqual({ ok: true, saved: true, optIn: false });
    const { record } = savedRecord();
    expect(record).toMatchObject({ smsBox: "unchecked", optIn: false, optInReason: "box left unchecked" });
  });

  it("records no opt-in when the booking has no usable phone number", async () => {
    global.fetch = calendly({ phone: "call me" }) as unknown as typeof fetch;
    await POST(request(submission(true)));
    expect(savedRecord().record).toMatchObject({ optIn: false, optInReason: "no valid phone number on the booking" });
  });

  it("records no opt-in for a canceled booking", async () => {
    global.fetch = calendly({ inviteeStatus: "canceled" }) as unknown as typeof fetch;
    await POST(request(submission(true)));
    expect(savedRecord().record).toMatchObject({ optIn: false, optInReason: "booking is not active in Calendly" });
  });

  it("saves nothing for a booking Calendly doesn't have", async () => {
    global.fetch = calendly({ eventStatus: 404 }) as unknown as typeof fetch;
    const res = await POST(request(submission(true)));
    expect(res.status).toBe(404);
    expect(mockPut).not.toHaveBeenCalled();
  });

  it("keeps the box state but records no opt-in until Calendly can confirm the booking", async () => {
    delete process.env.CALENDLY_API_TOKEN;
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;
    await POST(request(submission(true)));
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(savedRecord().record).toMatchObject({
      smsBox: "checked",
      optIn: false,
      appointmentId: "EVT-0001-abcd",
      verification: "not checked: CALENDLY_API_TOKEN is not set",
    });
  });

  it("writes one record per booking", async () => {
    global.fetch = calendly() as unknown as typeof fetch;
    mockHead.mockResolvedValue({ pathname: "exists" });
    const res = await POST(request(submission(true)));
    expect(res.status).toBe(200);
    expect(mockPut).not.toHaveBeenCalled();
  });

  it("rejects other sites, non-Calendly URIs and unknown wording", async () => {
    global.fetch = calendly() as unknown as typeof fetch;
    expect((await POST(request(submission(true), "https://evil.example"))).status).toBe(403);
    expect((await POST(request({ ...submission(true), eventUri: "https://evil.example/x" }))).status).toBe(400);
    expect(
      (await POST(request({ ...submission(true), inviteeUri: "https://api.calendly.com/scheduled_events/OTHER-1234/invitees/INV-0002-abcd" }))).status,
    ).toBe(400);
    expect((await POST(request({ ...submission(true), wordingVersion: "nope" }))).status).toBe(400);
    expect(mockPut).not.toHaveBeenCalled();
  });
});
