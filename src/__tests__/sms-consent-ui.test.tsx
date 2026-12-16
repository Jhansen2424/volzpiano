/**
 * The SMS consent pieces Mike asked for on Dec 16, 2026: the optional box on
 * /schedule-call (exact wording, unchecked, tied to the Calendly booking), the
 * privacy-policy text, the #sms-terms anchor and the footer link.
 */
import { act, fireEvent, render, screen } from "@testing-library/react";
import SmsConsentBox from "@/app/schedule-call/SmsConsentBox";
import PrivacyPolicyPage from "@/app/privacy-policy-2/page";
import { SMS_CONSENT_WORDING, PENDING_CONSENT_KEY } from "@/lib/sms-consent";

jest.mock("next/navigation", () => ({ usePathname: () => "/" }));

function visibleText(el: Element) {
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll(".sr-only").forEach((n) => n.remove());
  return clone.textContent?.replace(/\s+/g, " ").trim();
}

function booked() {
  window.dispatchEvent(
    new MessageEvent("message", {
      origin: "https://calendly.com",
      data: {
        event: "calendly.event_scheduled",
        payload: {
          event: { uri: "https://api.calendly.com/scheduled_events/EVT-0001-abcd" },
          invitee: { uri: "https://api.calendly.com/scheduled_events/EVT-0001-abcd/invitees/INV-0002-abcd" },
        },
      },
    }),
  );
}

describe("SMS consent box", () => {
  let fetchMock: jest.Mock;
  beforeEach(() => {
    sessionStorage.clear();
    fetchMock = jest.fn(async () => ({ ok: true, status: 200 }));
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  it("shows Mike's exact label and disclosure, unchecked", () => {
    const { container } = render(<SmsConsentBox />);
    const box = screen.getByRole("checkbox");
    expect(box).not.toBeChecked();
    expect(screen.getByLabelText(SMS_CONSENT_WORDING.checkboxLabel)).toBe(box);
    expect(visibleText(container.querySelector("#sms-consent-terms")!)).toBe(SMS_CONSENT_WORDING.belowCheckbox);
  });

  it("links to the exact destinations", () => {
    render(<SmsConsentBox />);
    expect(screen.getByRole("link", { name: /www\.volzpiano\.com/ })).toHaveAttribute("href", "https://www.volzpiano.com");
    expect(screen.getByRole("link", { name: /^Privacy Policy/ })).toHaveAttribute("href", "https://www.volzpiano.com/privacy-policy-2");
    expect(screen.getByRole("link", { name: /^SMS Terms & Conditions/ })).toHaveAttribute(
      "href",
      "https://www.volzpiano.com/privacy-policy-2#sms-terms",
    );
  });

  it("sends the box's final state when Calendly reports the booking", async () => {
    render(<SmsConsentBox />);
    fireEvent.click(screen.getByRole("checkbox"));
    await act(async () => booked());
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/sms-consent");
    expect(init.keepalive).toBe(true);
    expect(JSON.parse(init.body)).toMatchObject({
      eventUri: "https://api.calendly.com/scheduled_events/EVT-0001-abcd",
      inviteeUri: "https://api.calendly.com/scheduled_events/EVT-0001-abcd/invitees/INV-0002-abcd",
      checked: true,
      wordingVersion: "2026-12-16",
    });
    // Confirmed by the server, so nothing is left for /thank-you to resend.
    expect(sessionStorage.getItem(PENDING_CONSENT_KEY)).toBeNull();
  });

  it("sends an unchecked box too (booking is allowed either way), once per booking", async () => {
    render(<SmsConsentBox />);
    await act(async () => {
      booked();
      booked();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).checked).toBe(false);
  });

  it("ignores messages that don't come from Calendly", async () => {
    render(<SmsConsentBox />);
    await act(async () => {
      window.dispatchEvent(new MessageEvent("message", { origin: "https://evil.example", data: { event: "calendly.event_scheduled" } }));
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps the record for /thank-you when the send fails", async () => {
    fetchMock.mockRejectedValue(new Error("offline"));
    render(<SmsConsentBox />);
    await act(async () => booked());
    expect(JSON.parse(sessionStorage.getItem(PENDING_CONSENT_KEY)!).inviteeUri).toMatch(/INV-0002-abcd$/);
  });
});

describe("privacy policy SMS text", () => {
  const SHARING =
    "Volz Method Piano Lessons does not sell or share SMS opt-in information or consent with third parties or affiliates. We do not sell phone numbers collected for SMS or share them with third parties or affiliates for their own messaging or marketing.";

  it("uses Mike's sharing paragraph in both places", () => {
    render(<PrivacyPolicyPage />);
    expect(screen.getAllByText(SHARING)).toHaveLength(2);
  });

  it("has the #sms-terms anchor on the SMS Terms & Conditions heading", () => {
    const { container } = render(<PrivacyPolicyPage />);
    expect(container.querySelector("#sms-terms")).toHaveTextContent("SMS Terms & Conditions (TCR Compliant)");
  });

  it("has the new opt-in, message type and disclosure text", () => {
    render(<PrivacyPolicyPage />);
    expect(screen.getByText(/^To opt in online, go to/)).toHaveTextContent(
      "To opt in online, go to Schedule a Call, enter your phone number, check the optional SMS consent box and complete your booking. Entering your number or booking a call without checking the box does not sign you up for texts. Consent is not required to book a call or purchase lessons.",
    );
    expect(screen.getByRole("link", { name: "Schedule a Call" })).toHaveAttribute("href", "https://www.volzpiano.com/schedule-call");
    expect(
      screen.getByText(
        "You may also give permission for nonmarketing texts verbally or in writing on a paper form. Marketing texts require your express written consent. Verbal permission alone does not authorize marketing texts.",
      ),
    ).toBeInTheDocument();
    for (const item of [
      "Consultation confirmations, reminders, rescheduling and customer support",
      "Lesson reminders, scheduling changes, enrollment and account updates, and billing notifications",
      "Recurring automated marketing texts about lesson openings, pricing, special offers and enrollment follow-ups, only with your express written consent",
    ]) {
      expect(screen.getByText(item).tagName).toBe("LI");
    }
    expect(screen.getByText(/^Message frequency may vary\./)).toHaveTextContent(
      "Message frequency may vary. Message and data rates may apply. Text STOP at any time to opt out. For assistance, text HELP or visit www.volzpiano.com. See our Privacy Policy and SMS Terms & Conditions.",
    );
    // The old opt-in list is gone.
    expect(screen.queryByText("By checking an SMS consent box on a form")).toBeNull();
  });
});
