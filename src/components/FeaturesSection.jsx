/* Floor 03 — Plain-language Features guide for Check-InID.
   Explains the whole guest journey in simple words: what happens, what it means
   for guests, and what it means for the hotel. Each chapter is readable on scroll. */
import { memo, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    id: "scan",
    num: "01",
    label: "Start check-in",
    title: "Guests check in from their own phone.",
    desc: "A guest scans a QR code at your hotel and a check-in page opens in their browser. There is no app to download and no form at the desk.",
    guest: "Scan the code, enter a phone number, and begin check-in right away.",
    staff: "Every new arrival appears on your front-desk screen as they start.",
  },
  {
    id: "memory",
    num: "02",
    label: "Returning guests",
    title: "Returning guests don’t start from zero.",
    desc: "Check-InID saves a guest’s details and family members after their first stay. When they come back, they confirm with one code instead of filling everything in again.",
    guest: "A returning guest confirms one code and is ready to go to the room.",
    staff: "Saved names, IDs, and family details are already waiting for your check.",
  },
  {
    id: "brand",
    num: "03",
    label: "Your hotel, your brand",
    title: "Your hotel stays your hotel.",
    desc: "Guests see your hotel’s name, logo, and colours at every step. Payments go directly to your hotel’s account — not to a third party.",
    guest: "A check-in page that looks and feels like your hotel.",
    staff: "No other company’s name on guest screens and no payment detours.",
  },
  {
    id: "approve",
    num: "04",
    label: "Front desk approval",
    title: "Your team approves every arrival in one click.",
    desc: "Before reaching the desk, the guest adds an ID (Aadhaar, passport, or driving licence) and takes a quick selfie. Your staff check the match and give a room from one screen.",
    guest: "Less waiting at reception — the room is ready when they arrive.",
    staff: "See the ID, the selfie match, and assign a room with one click.",
  },
  {
    id: "checkout",
    num: "05",
    label: "Stay and checkout",
    title: "Room info, payment, and checkout — all on the phone.",
    desc: "After check-in, the guest sees their room number and Wi-Fi details on the same page. Their bill and online payment options are there too, and they can check out without standing in a queue.",
    guest: "Wi-Fi, bill, payment, and checkout in one simple place.",
    staff: "Fewer desk queues and a Google review request sent after checkout.",
  },
];

const BRANDS = [
  {
    id: "yours",
    name: "Your Hotel",
    initials: "YH",
    tagline: "Signature Hospitality",
    accent: "#059669",
    soft: "#e6f7f2",
  },
  {
    id: "joys",
    name: "JOYS Stay",
    initials: "JS",
    tagline: "Comfort Stay Always",
    accent: "#0d9488",
    soft: "#e3f7f4",
  },
  {
    id: "coastal",
    name: "Coastal Stay",
    initials: "CS",
    tagline: "Boutique Beachfront",
    accent: "#0f4c5c",
    soft: "#e9f3f6",
  },
];

const FIRST_STEPS = [
  ["1", "Enter phone number", "We send a one-time code"],
  ["2", "Add ID and a quick selfie", "Saved safely for next time"],
  ["3", "Room 304 is ready", "Room and Wi-Fi shown on phone"],
];

const RETURN_STEPS = [
  ["✓", "We recognise the guest", "Name and family details are saved"],
  ["1", "Confirm with one code", "No forms to fill again"],
  ["2", "Room 304 is ready", "Go straight to the room"],
];

function StartCheckInVisual() {
  return (
    <div className="w-full rounded-2xl sm:rounded-[28px] border border-cid-navy/8 bg-white p-3.5 sm:p-6 shadow-[0_22px_54px_-32px_rgba(4,28,44,.22)]">
      <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-cid-muted">
        On the guest’s phone
      </span>

      <div className="mt-2.5 sm:mt-4 rounded-xl sm:rounded-2xl bg-cid-bg border border-cid-navy/8 p-3 sm:p-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-cid-navy text-[#6ee7b7] grid place-items-center text-[11px] sm:text-[13px] font-bold shrink-0">
            QR
          </span>
          <div className="min-w-0">
            <b className="block text-[13px] sm:text-[15px] text-cid-navy leading-snug">Hotel check-in</b>
            <span className="block text-[11px] sm:text-[12.5px] text-cid-muted mt-0.5">
              Opens in the browser · No app
            </span>
          </div>
        </div>

        <ol className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2.5 p-0 list-none">
          {[
            ["1", "Scan the QR code", "At the reception desk or in your room"],
            ["2", "Enter phone number", "A one-time code confirms it is you"],
            ["3", "Your room is ready", "Room number and Wi-Fi appear here"],
          ].map(([n, title, sub]) => (
            <li
              key={n}
              className="flex items-start gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl bg-white border border-cid-navy/8 px-2.5 py-2 sm:px-4 sm:py-3.5"
            >
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-cid-mint text-cid-emerald-dark grid place-items-center text-[10px] sm:text-[11px] font-bold shrink-0 mt-0.5">
                {n}
              </span>
              <div className="min-w-0">
                <b className="block text-[12px] sm:text-[14px] text-cid-navy leading-snug">
                  {title}
                </b>
                <span className="block mt-0.5 text-[10.5px] sm:text-[12px] leading-snug text-cid-muted">{sub}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-3.5 text-[12px] leading-relaxed text-cid-muted hidden sm:block">
        Works on any smartphone browser. Nothing to install.
      </p>
    </div>
  );
}

function GuestMemoryVisual() {
  const [mode, setMode] = useState("return");
  const steps = mode === "return" ? RETURN_STEPS : FIRST_STEPS;

  return (
    <div className="w-full rounded-2xl sm:rounded-[28px] border border-cid-navy/8 bg-white p-3.5 sm:p-6 shadow-[0_22px_54px_-32px_rgba(4,28,44,.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-cid-muted">
          Guest profile
        </span>
        <div
          className="inline-flex p-0.5 sm:p-1 rounded-full bg-[#edf5f2] border border-cid-navy/6"
          role="group"
          aria-label="Type of stay"
        >
          <button
            type="button"
            aria-pressed={mode === "first"}
            onClick={() => setMode("first")}
            className={`h-7 px-2.5 sm:h-8 sm:px-3.5 rounded-full text-[11px] sm:text-[12px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
              mode === "first"
                ? "bg-white text-cid-navy shadow-[0_2px_8px_-2px_rgba(4,28,44,.18)]"
                : "text-cid-muted hover:text-cid-navy"
            }`}
          >
            First stay
          </button>
          <button
            type="button"
            aria-pressed={mode === "return"}
            onClick={() => setMode("return")}
            className={`h-7 px-2.5 sm:h-8 sm:px-3.5 rounded-full text-[11px] sm:text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              mode === "return"
                ? "bg-cid-emerald text-white shadow-[0_2px_8px_-2px_rgba(4,28,44,.22)]"
                : "text-cid-muted hover:text-cid-navy"
            }`}
          >
            Coming back
          </button>
        </div>
      </div>

      <div className="mt-3 sm:mt-4 flex items-center gap-2.5 sm:gap-3.5">
        <div className="flex -space-x-1.5 shrink-0" aria-hidden="true">
          {[
            ["AM", "#059669"],
            ["SM", "#0d9488"],
            ["KM", "#041c2c"],
          ].map(([initials, bg]) => (
            <span
              key={initials}
              className="w-7 h-7 sm:w-9 sm:h-9 rounded-full grid place-items-center text-[9px] sm:text-[10.5px] font-bold text-white ring-2 sm:ring-[2.5px] ring-white"
              style={{ background: bg }}
            >
              {initials}
            </span>
          ))}
        </div>
        <div className="min-w-0">
          <b className="block text-[14px] sm:text-[18px] leading-tight text-cid-navy">
            Mehta Family
          </b>
          <span className="block mt-0.5 text-[11px] sm:text-[12.5px] text-cid-muted">
            3 guests · Last stay Room 304
          </span>
        </div>
      </div>

      <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
        {["Phone saved", "3 family members", "Last room 304"].map((chip) => (
          <span
            key={chip}
            className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-cid-mint border border-cid-emerald/15 text-[10px] sm:text-[11px] font-medium text-cid-emerald-dark whitespace-nowrap"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="mt-2.5 sm:mt-4 space-y-1.5 sm:space-y-2">
        {steps.map(([mark, title, meta]) => {
          const isReturn = mode === "return";
          return (
            <div
              key={title}
              className={`flex items-center justify-between gap-2.5 sm:gap-3 px-2.5 py-2 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl border ${
                isReturn
                  ? "bg-[#f2fbf8] border-cid-emerald/25"
                  : "bg-cid-bg border-cid-navy/8"
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full grid place-items-center text-[10px] sm:text-[11px] font-bold shrink-0 ${
                    isReturn
                      ? "bg-cid-emerald text-white"
                      : "bg-cid-mint text-cid-emerald-dark"
                  }`}
                  aria-hidden="true"
                >
                  {mark}
                </span>
                <span className="text-[12px] sm:text-[14px] font-semibold text-cid-navy leading-snug">
                  {title}
                </span>
              </div>
              <span className="hidden sm:block text-[11.5px] text-cid-muted text-right shrink-0">
                {meta}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-3.5 text-[12px] leading-relaxed text-cid-muted hidden sm:block">
        {mode === "return"
          ? "Returning guests confirm one code instead of filling the whole form again."
          : "The first stay sets everything up. Future stays become quick and simple."}
      </p>
    </div>
  );
}

function BrandVisual() {
  const [brandIdx, setBrandIdx] = useState(1);
  const brand = BRANDS[brandIdx];

  return (
    <div className="w-full rounded-2xl sm:rounded-[28px] border border-cid-navy/8 bg-white p-3.5 sm:p-6 shadow-[0_22px_54px_-32px_rgba(4,28,44,.22)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-cid-muted">
          What the guest sees
        </span>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Try a hotel name">
          {BRANDS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={i === brandIdx}
              onClick={() => setBrandIdx(i)}
              className={`h-7 px-2.5 sm:h-8 sm:px-3 rounded-full text-[10.5px] sm:text-[11.5px] font-medium border cursor-pointer transition-colors whitespace-nowrap ${
                i === brandIdx
                  ? "bg-cid-navy border-cid-navy text-white"
                  : "bg-cid-bg border-cid-navy/12 text-cid-muted hover:border-cid-emerald/40 hover:text-cid-navy"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className="mt-3 sm:mt-4 rounded-xl sm:rounded-2xl p-3 sm:p-5 border transition-colors duration-300"
        style={{ background: brand.soft, borderColor: `${brand.accent}26` }}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl grid place-items-center text-white text-[11px] sm:text-[13px] font-bold shrink-0 transition-colors duration-300"
            style={{ background: brand.accent }}
          >
            {brand.initials}
          </span>
          <div className="min-w-0">
            <b className="block text-[14px] sm:text-[18px] leading-tight text-cid-navy truncate">
              {brand.name}
            </b>
            <small className="block text-[11px] sm:text-[12px] text-cid-muted mt-0.5 truncate">
              {brand.tagline}
            </small>
          </div>
        </div>

        <div className="mt-2.5 sm:mt-3.5 rounded-xl sm:rounded-2xl bg-white/90 border border-cid-navy/6 p-3 sm:p-3.5">
          <span className="block font-mono text-[9px] sm:text-[10px] tracking-[0.12em] uppercase text-cid-muted">
            Online check-in
          </span>
          <b className="block mt-1 text-[13px] sm:text-[14.5px] text-cid-navy">
            Welcome to {brand.name}
          </b>
          <div
            className="mt-2.5 sm:mt-3.5 inline-flex items-center justify-center h-8 px-3.5 sm:h-9 sm:px-4 rounded-full text-white text-[11.5px] sm:text-[12.5px] font-semibold transition-colors duration-300"
            style={{ background: brand.accent }}
          >
            Start check-in →
          </div>
        </div>

        <div className="mt-2.5 sm:mt-3 grid grid-cols-2 gap-2 sm:gap-2.5">
          <div className="rounded-xl sm:rounded-2xl bg-white/75 border border-cid-navy/6 px-2.5 py-2 sm:px-3 sm:py-2.5">
            <span className="block font-mono text-[8.5px] sm:text-[10px] tracking-[0.12em] uppercase text-cid-muted">
              Pay online
            </span>
            <b className="block mt-0.5 text-[11px] sm:text-[13px] leading-snug text-cid-navy">
              Money goes directly to {brand.name}
            </b>
          </div>
          <div className="rounded-xl sm:rounded-2xl bg-white/75 border border-cid-navy/6 px-2.5 py-2 sm:px-3 sm:py-2.5">
            <span className="block font-mono text-[8.5px] sm:text-[10px] tracking-[0.12em] uppercase text-cid-muted">
              Payments
            </span>
            <b className="block mt-0.5 text-[11px] sm:text-[13px] leading-snug text-cid-navy">
              Google Pay · PhonePe · Paytm
            </b>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-cid-muted hidden sm:block">
          No other company name appears on the guest’s screen.
        </p>
      </div>
    </div>
  );
}

function ApprovalVisual() {
  return (
    <div className="w-full rounded-2xl sm:rounded-[28px] border border-cid-navy/8 bg-white p-3.5 sm:p-6 shadow-[0_22px_54px_-32px_rgba(4,28,44,.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-4 border-b border-cid-navy/8">
        <span className="text-[13px] sm:text-[15px] font-bold text-cid-navy">
          Today’s arrivals
        </span>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-cid-mint text-cid-emerald-dark text-[10px] sm:text-[11px] font-semibold whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-cid-emerald-bright" aria-hidden="true" />
          Staff screen
        </span>
      </div>

      <div className="mt-3 sm:mt-4 rounded-xl sm:rounded-2xl border border-cid-emerald/30 bg-[#f2fbf8] p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <b className="block text-[13px] sm:text-[15px] text-cid-navy">
              Mehta Family · 3 guests
            </b>
            <small className="block mt-0.5 text-[11px] sm:text-[12px] text-cid-muted">
              Waiting for approval
            </small>
          </div>
          <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white border border-cid-emerald/25 text-[10px] sm:text-[11px] font-semibold text-cid-emerald-dark shrink-0 whitespace-nowrap">
            Ready to check
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5">
          {[
            "Aadhaar ID received",
            "Selfie matches the ID photo",
            "Guest is within 500 m of the hotel",
          ].map((line) => (
            <div key={line} className="flex items-center gap-2 text-[11.5px] sm:text-[12px] text-cid-navy">
              <span className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-cid-emerald text-white grid place-items-center text-[8.5px] sm:text-[9px] font-bold shrink-0">
                ✓
              </span>
              <span>{line}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-2.5 sm:mt-3 inline-flex items-center justify-center gap-1.5 h-8 px-3.5 sm:h-9 sm:px-4 rounded-full bg-cid-emerald text-white text-[11.5px] sm:text-[12px] font-semibold cursor-pointer transition-colors hover:bg-cid-emerald-dark touch-manipulation"
        >
          Approve &amp; give Room 304
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="mt-2 space-y-2 hidden sm:block">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-cid-navy/8 px-3.5 py-2.5">
          <div className="min-w-0">
            <b className="block text-[13px] sm:text-[13.5px] text-cid-navy truncate">
              Rohan Nair
            </b>
            <small className="block text-[11.5px] text-cid-muted">
              Passport · Room 208
            </small>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-cid-mint text-cid-emerald-dark text-[11px] font-semibold shrink-0">
            Approved
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-cid-navy/8 px-3.5 py-2.5">
          <div className="min-w-0">
            <b className="block text-[13px] sm:text-[13.5px] text-cid-navy truncate">
              Priya Kapoor
            </b>
            <small className="block text-[11.5px] text-cid-muted">
              Driving licence · Filling details
            </small>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#eef4f7] text-cid-ink text-[11px] font-semibold shrink-0">
            In progress
          </span>
        </div>
      </div>

      <p className="mt-3 text-[11.5px] leading-relaxed text-cid-muted hidden sm:block">
        One screen shows who has arrived, what they submitted, and which room is free.
      </p>
    </div>
  );
}

function CheckoutVisual() {
  return (
    <div className="w-full rounded-2xl sm:rounded-[28px] border border-cid-navy/8 bg-white p-3.5 sm:p-6 shadow-[0_22px_54px_-32px_rgba(4,28,44,.22)]">
      <div className="rounded-xl sm:rounded-2xl p-3 sm:p-5 bg-gradient-to-br from-cid-navy to-[#083344] text-white flex items-center justify-between gap-2.5">
        <div>
          <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-[#6ee7b7]">
            Guest page
          </span>
          <b className="block text-[20px] sm:text-[28px] font-bold leading-tight mt-0.5">
            Room 304
          </b>
          <span className="block mt-0.5 text-[11px] sm:text-[12px] text-white/65">
            Mehta Family · 3 guests
          </span>
        </div>
        <span className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-cid-emerald-bright/20 border border-cid-emerald-bright/35 text-[#a7f3d0] text-[10.5px] sm:text-[11.5px] font-semibold whitespace-nowrap shrink-0">
          Wi-Fi ready
        </span>
      </div>

      <div className="mt-2.5 sm:mt-3.5 space-y-1.5 sm:space-y-2.5">
        <div className="flex items-center justify-between gap-2.5 px-3 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl bg-cid-bg border border-cid-navy/8">
          <div className="min-w-0">
            <span className="block text-[9px] sm:text-[10.5px] uppercase tracking-wider text-cid-muted font-semibold">
              Wi-Fi
            </span>
            <b className="block text-[12px] sm:text-[13.5px] text-cid-navy mt-0.5 leading-snug">
              Network and password shown here
            </b>
          </div>
          <span className="text-[11px] sm:text-[11.5px] font-semibold text-cid-emerald-dark shrink-0">
            Ready
          </span>
        </div>

        <div className="flex items-center justify-between gap-2.5 px-3 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl bg-cid-bg border border-cid-navy/8">
          <div className="min-w-0">
            <span className="block text-[9px] sm:text-[10.5px] uppercase tracking-wider text-cid-muted font-semibold">
              Your bill
            </span>
            <b className="block text-[12px] sm:text-[13.5px] text-cid-navy mt-0.5 leading-snug">
              Digital invoice ready to view
            </b>
          </div>
          <span className="text-[11px] sm:text-[11.5px] font-semibold text-cid-emerald-dark shrink-0">
            View
          </span>
        </div>
      </div>

      <div className="mt-2 sm:mt-3 px-3 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl bg-cid-bg border border-cid-navy/8">
        <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          <span className="text-[11.5px] sm:text-[13px] font-semibold text-cid-navy">
            Pay the hotel directly
          </span>
          <div className="flex flex-wrap gap-1 sm:gap-1.5">
            {["Google Pay", "PhonePe", "Paytm"].map((app) => (
              <span
                key={app}
                className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white border border-cid-navy/10 text-[10px] sm:text-[11px] font-medium text-cid-ink whitespace-nowrap"
              >
                {app}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 sm:mt-3 px-3 py-2.5 sm:px-4 sm:py-3.5 rounded-xl sm:rounded-2xl bg-cid-navy text-white flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <b className="block text-[12px] sm:text-[14.5px] leading-snug">
            Check out from the phone
          </b>
          <span className="block mt-0.5 text-[10px] sm:text-[11.5px] text-white/65 truncate">
            Quick room video · Google review request
          </span>
        </div>
        <span
          className="shrink-0 inline-flex items-center justify-center h-8 px-3 sm:h-9 sm:px-4 rounded-full bg-cid-emerald-bright text-cid-navy text-[11px] sm:text-[12px] font-bold whitespace-nowrap"
          aria-hidden="true"
        >
          Check out →
        </span>
      </div>
    </div>
  );
}

function FeatureVisual({ id }) {
  if (id === "scan") return <StartCheckInVisual />;
  if (id === "memory") return <GuestMemoryVisual />;
  if (id === "brand") return <BrandVisual />;
  if (id === "approve") return <ApprovalVisual />;
  return <CheckoutVisual />;
}

export const FeaturesSection = memo(function FeaturesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const header = root.querySelector(".feat-header");
      if (header) {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: header, start: "top 78%", once: true },
        });

        tl.fromTo(
          ".feat-rule",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.45,
            transformOrigin: "center center",
            clearProps: "transform",
          },
          0
        );
        tl.fromTo(
          ".feat-eyebrow-txt",
          { opacity: 0, y: 5 },
          { opacity: 1, y: 0, duration: 0.38, clearProps: "opacity,transform" },
          0.04
        );
        tl.fromTo(
          ".feat-word",
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.05,
            clearProps: "transform,opacity",
          },
          0.06
        );
        tl.fromTo(
          ".feat-sub",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" },
          0.2
        );
      }

      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const shift = isDesktop ? 56 : 30;

      root.querySelectorAll(".feat-chapter").forEach((chapter) => {
        const items = chapter.querySelectorAll(".feat-rise");

        items.forEach((item, i) => {
          const fromLeft = item.dataset.side === "left";
          gsap.fromTo(
            item,
            { x: fromLeft ? -shift : shift, y: 14, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay: isDesktop ? i * 0.14 : 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: item,
                start: isDesktop ? "top 72%" : "top 78%",
                once: true,
              },
            }
          );
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative w-full bg-cid-bg text-cid-navy font-sans px-4 sm:px-8 md:pr-24 lg:pr-28 py-12 sm:py-20 lg:py-24 border-t border-cid-navy/6 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 55% 30% at 12% 8%, rgba(167,243,208,.22), transparent 70%), radial-gradient(ellipse 50% 32% at 90% 92%, rgba(94,234,212,.15), transparent 70%), #f8fffe",
      }}
      aria-label="Check-InID Features"
    >
      <div className="max-w-[1140px] w-full mx-auto">
        <header className="feat-header text-center max-w-[700px] mx-auto px-8 sm:px-0">
          <div className="inline-flex items-center justify-center gap-2 sm:gap-3 text-[9.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-cid-navy">
            <span className="feat-rule w-5 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
            <span className="feat-eyebrow-txt">03 · Features</span>
            <span className="feat-rule w-5 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
          </div>
          <h2 className="mt-2 sm:mt-3 font-serif text-[23px] sm:text-[clamp(30px,min(4.2vw,5.4vh),46px)] leading-[1.1] sm:leading-[1.04] tracking-[-0.028em] sm:tracking-[-0.03em] font-semibold text-cid-navy">
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <span className="feat-word inline-block">Everything</span>{" "}
              <span className="feat-word inline-block">your</span>{" "}
              <span className="feat-word inline-block">guest</span>
            </span>{" "}
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <em className="italic text-cid-emerald">
                <span className="feat-word inline-block">needs</span>{" "}
                <span className="feat-word inline-block">to</span>{" "}
                <span className="feat-word inline-block">know.</span>
              </em>
            </span>
          </h2>
          <p className="feat-sub mt-2.5 sm:mt-3.5 text-[12.5px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.6] text-cid-muted max-w-[560px] mx-auto">
            Check-InID lets guests check in from their own phone — no app, no paperwork — while your front desk stays in control. Here is how it works, in plain words.
          </p>
        </header>

        <div className="mt-8 sm:mt-16 lg:mt-20 flex flex-col gap-9 sm:gap-16 lg:gap-20">
          {STEPS.map((step, idx) => {
            const flip = idx % 2 === 1;
            return (
              <article
                key={step.id}
                className={`feat-chapter grid grid-cols-1 lg:grid-cols-2 items-center gap-4 sm:gap-10 lg:gap-14 xl:gap-16 ${
                  idx > 0 ? "pt-9 sm:pt-16 lg:pt-20 border-t border-cid-navy/6" : ""
                }`}
              >
                <div
                  data-side={flip ? "right" : "left"}
                  className={`feat-rise text-left max-w-[480px] ${
                    flip ? "lg:order-2 lg:justify-self-end" : "lg:order-1"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 pr-10 sm:pr-0">
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-cid-emerald">
                      {step.num}
                    </span>
                    <span className="w-5 sm:w-6 h-px bg-cid-emerald/35" aria-hidden="true" />
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.13em] uppercase text-cid-muted">
                      {step.label}
                    </span>
                  </div>

                  <h3 className="mt-1.5 sm:mt-2.5 pr-8 sm:pr-0 font-serif text-[20px] sm:text-[clamp(26px,3vw,36px)] lg:text-[clamp(26px,min(3.2vw,4.2vh),38px)] leading-[1.12] sm:leading-[1.08] tracking-[-0.025em] sm:tracking-[-0.028em] font-semibold text-cid-navy">
                    {step.title}
                  </h3>

                  <p className="mt-2 sm:mt-3 text-[12.5px] sm:text-[15px] lg:text-[15.5px] leading-[1.52] sm:leading-[1.6] text-cid-muted">
                    {step.desc}
                  </p>

                  <div className="mt-3 sm:mt-5 rounded-xl sm:rounded-2xl bg-white/85 border border-cid-navy/8 divide-y divide-cid-navy/8 shadow-[0_10px_26px_-22px_rgba(4,28,44,.16)]">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:gap-3 px-3 py-2 sm:px-4 sm:py-3.5">
                      <span className="inline-flex items-center gap-1.5 sm:pt-[2px] sm:w-[106px] shrink-0 whitespace-nowrap text-[9px] sm:text-[10px] font-bold tracking-[0.09em] uppercase text-cid-emerald-dark">
                        <span className="w-1.5 h-1.5 rounded-full bg-cid-emerald-bright shrink-0" aria-hidden="true" />
                        For guests
                      </span>
                      <p className="text-[12px] sm:text-[14px] leading-[1.42] sm:leading-[1.5] text-cid-navy">
                        {step.guest}
                      </p>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:gap-3 px-3 py-2 sm:px-4 sm:py-3.5">
                      <span className="inline-flex items-center gap-1.5 sm:pt-[2px] sm:w-[106px] shrink-0 whitespace-nowrap text-[9px] sm:text-[10px] font-bold tracking-[0.09em] uppercase text-cid-ink">
                        <span className="w-1.5 h-1.5 rounded-full bg-cid-navy/50 shrink-0" aria-hidden="true" />
                        For front desk
                      </span>
                      <p className="text-[12px] sm:text-[14px] leading-[1.42] sm:leading-[1.5] text-cid-navy">
                        {step.staff}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  data-side={flip ? "left" : "right"}
                  className={`feat-rise w-full ${
                    flip ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <FeatureVisual id={step.id} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default FeaturesSection;
