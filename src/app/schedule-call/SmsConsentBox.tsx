"use client";

import { useEffect, useRef, useState } from "react";
import {
  PRIVACY_POLICY_URL,
  SITE_HOME_URL,
  SMS_CONSENT_VERSION,
  SMS_CONSENT_WORDING,
  SMS_TERMS_URL,
  type SmsConsentSubmission,
} from "@/lib/sms-consent";
import { clearPendingConsent, rememberPendingConsent, sendSmsConsent } from "@/lib/sms-consent-client";

const linkClass = "font-semibold text-brand-ink underline underline-offset-2 hover:no-underline";

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

/**
 * The optional SMS box beside the scheduler on /schedule-call. Unchecked by
 * default and never blocks booking. When Calendly reports a booking, the box's
 * final state goes to /api/sms-consent with the appointment, the page URL and
 * the exact wording shown; the server attaches the booking's phone number.
 */
export default function SmsConsentBox({ className = "" }: { className?: string }) {
  const [checked, setChecked] = useState(false);
  const checkedRef = useRef(false);
  const sentFor = useRef<string | null>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== "https://calendly.com") return;
      const data = e.data as {
        event?: string;
        payload?: { event?: { uri?: string }; invitee?: { uri?: string } };
      };
      if (data?.event !== "calendly.event_scheduled") return;
      const eventUri = data.payload?.event?.uri;
      const inviteeUri = data.payload?.invitee?.uri;
      if (!eventUri || !inviteeUri || sentFor.current === inviteeUri) return;
      sentFor.current = inviteeUri;

      const submission: SmsConsentSubmission = {
        eventUri,
        inviteeUri,
        checked: checkedRef.current,
        wordingVersion: SMS_CONSENT_VERSION,
        pageUrl: window.location.href,
        clientTime: new Date().toISOString(),
      };
      rememberPendingConsent(submission);
      void sendSmsConsent(submission).then((done) => {
        if (done) clearPendingConsent();
      });
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={`rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm ${className}`}>
      <div className="flex items-start gap-3">
        <input
          id="sms-consent"
          type="checkbox"
          checked={checked}
          onChange={(e) => {
            checkedRef.current = e.target.checked;
            setChecked(e.target.checked);
          }}
          aria-describedby="sms-consent-terms"
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-accent"
        />
        <label htmlFor="sms-consent" className="cursor-pointer text-sm leading-relaxed text-zinc-800">
          {SMS_CONSENT_WORDING.checkboxLabel}
        </label>
      </div>
      <p id="sms-consent-terms" className="mt-3 text-sm leading-relaxed text-zinc-600">
        Consent is optional. You can book a call or purchase lessons without agreeing to texts. Message
        frequency may vary. Message and data rates may apply. Text STOP at any time to opt out. For
        assistance, text HELP or visit{" "}
        <a href={SITE_HOME_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          www.volzpiano.com
          <NewTab />
        </a>
        . See our{" "}
        <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Privacy Policy
          <NewTab />
        </a>{" "}
        and{" "}
        <a href={SMS_TERMS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          SMS Terms &amp; Conditions
          <NewTab />
        </a>
        .
      </p>
    </div>
  );
}
