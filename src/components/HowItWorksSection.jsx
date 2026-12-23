/* Floor 02 — Spacious, interactive "How It Works" showcase for Check-InID.
   Pure Tailwind CSS v4 + GSAP.
   Airy editorial spotlight + floating 9:19 phone with step-specific context chips
   + sleek horizontal connected 6-step timeline rail (100% clickable & auto-playing). */
import { memo, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInView } from "../hooks/useInView";
import { CheckInIdMark } from "./CheckInIdLogo";
import { FeaturesConciergeSVG } from "./ReceptionCharacters";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    short: "Scan",
    title: "Scan or tap a link",
    desc: "Open straight from reception QR, WhatsApp, or SMS — zero app installation.",
    tag: "Guest · Arrival",
    chips: [
      { label: "Zero App", tone: "mint", pos: "right-[calc(100%+14px)] top-12" },
      { label: "QR · SMS", tone: "navy", pos: "left-[calc(100%+14px)] bottom-16" },
    ],
  },
  {
    num: "02",
    short: "OTP",
    title: "Verify via OTP",
    desc: "A quick one-time code secures the login and checks for saved guest profiles.",
    tag: "Secure Login",
    chips: [
      { label: "OTP Verified", tone: "mint", pos: "right-[calc(100%+14px)] top-14" },
      { label: "Return Check", tone: "navy", pos: "left-[calc(100%+14px)] bottom-16" },
    ],
  },
  {
    num: "03",
    short: "ID & Selfie",
    title: "ID proof & live selfie",
    desc: "Upload Aadhaar, passport, or driving licence and take a quick selfie match.",
    tag: "Paperless ID",
    chips: [
      { label: "No Copies", tone: "mint", pos: "right-[calc(100%+14px)] top-12" },
      { label: "Live Match", tone: "navy", pos: "left-[calc(100%+14px)] bottom-16" },
    ],
  },
  {
    num: "04",
    short: "Family",
    title: "Add everyone together",
    desc: "Include accompanying family or group members inside one single flow.",
    tag: "Groups & Families",
    chips: [
      { label: "3 Guests", tone: "mint", pos: "right-[calc(100%+14px)] top-14" },
      { label: "1 Flow", tone: "navy", pos: "left-[calc(100%+14px)] bottom-16" },
    ],
  },
  {
    num: "05",
    short: "Approve",
    title: "1-click desk approval",
    desc: "Front desk reviews the verified profile live and assigns the room instantly.",
    tag: "Front Desk",
    chips: [
      { label: "No Typing", tone: "mint", pos: "right-[calc(100%+14px)] top-14" },
      { label: "Room 304", tone: "navy", pos: "left-[calc(100%+14px)] bottom-16" },
    ],
  },
  {
    num: "06",
    short: "Stay Portal",
    title: "Your Stay Portal is live",
    desc: "Room number, Wi-Fi details, digital invoice, and UPI payments on one screen.",
    tag: "White-Label",
    chips: [
      { label: "Wi-Fi & Bill", tone: "mint", pos: "right-[calc(100%+14px)] top-12" },
      { label: "UPI Ready", tone: "navy", pos: "left-[calc(100%+14px)] bottom-16" },
    ],
  },
];

const HIW_BG = {
  background:
    "radial-gradient(ellipse 56% 50% at 72% 48%, rgba(167,243,208,.22), transparent 68%), radial-gradient(ellipse 46% 42% at 14% 22%, rgba(94,234,212,.14), transparent 68%), #f8fffe",
};

const PHONE_BEZEL_BG = {
  background:
    "linear-gradient(150deg, #264659 0%, #0b2536 28%, #041c2c 70%, #15374a 100%)",
};

function CrispQRCode() {
  return (
    <svg className="w-[54px] h-[54px] md:w-[84px] md:h-[84px]" viewBox="0 0 84 84" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="24" height="24" rx="4" stroke="#041c2c" strokeWidth="4" />
      <rect x="11" y="11" width="10" height="10" rx="2" fill="#059669" />
      <rect x="56" y="4" width="24" height="24" rx="4" stroke="#041c2c" strokeWidth="4" />
      <rect x="63" y="11" width="10" height="10" rx="2" fill="#041c2c" />
      <rect x="4" y="56" width="24" height="24" rx="4" stroke="#041c2c" strokeWidth="4" />
      <rect x="11" y="63" width="10" height="10" rx="2" fill="#041c2c" />
      <rect x="35" y="6" width="6" height="6" rx="1" fill="#041c2c" />
      <rect x="44" y="14" width="6" height="6" rx="1" fill="#10b981" />
      <rect x="35" y="22" width="6" height="6" rx="1" fill="#041c2c" />
      <rect x="6" y="36" width="6" height="6" rx="1" fill="#041c2c" />
      <rect x="16" y="36" width="8" height="6" rx="1" fill="#10b981" />
      <rect x="32" y="34" width="10" height="10" rx="2" fill="#041c2c" />
      <rect x="48" y="36" width="8" height="6" rx="1" fill="#041c2c" />
      <rect x="62" y="36" width="6" height="6" rx="1" fill="#10b981" />
      <rect x="72" y="44" width="8" height="6" rx="1" fill="#041c2c" />
      <rect x="36" y="52" width="6" height="6" rx="1" fill="#059669" />
      <rect x="48" y="50" width="8" height="8" rx="1.5" fill="#041c2c" />
      <rect x="64" y="54" width="8" height="6" rx="1" fill="#041c2c" />
      <rect x="38" y="66" width="8" height="8" rx="1.5" fill="#041c2c" />
      <rect x="54" y="66" width="6" height="6" rx="1" fill="#10b981" />
      <rect x="66" y="66" width="12" height="12" rx="2.5" fill="#041c2c" />
    </svg>
  );
}

function PhonePreview({ step }) {
  const card =
    "rounded-[11px] md:rounded-[14px] bg-white border border-cid-navy/8 p-2 md:p-2.5 shadow-[0_10px_26px_-18px_rgba(4,28,44,.22)]";
  const badge =
    "inline-flex items-center gap-1 px-[5px] py-[2px] md:px-2 md:py-[2px] rounded-full bg-cid-mint text-cid-emerald-dark text-[7.5px] md:text-[8.5px] font-semibold";
  const title = "m-0 text-[10.5px] md:text-[12px] font-bold text-cid-navy tracking-[-0.01em]";
  const sub = "mt-[2px] mb-0 text-[8.5px] md:text-[9.5px] leading-[1.35] text-cid-muted";
  const row =
    "flex items-center justify-between px-2 py-1.5 md:px-2.5 md:py-[7px] rounded-[8px] md:rounded-[10px] bg-white border border-cid-navy/8 text-[8.5px] md:text-[9.5px] font-semibold text-cid-navy";
  const rowSmall = "text-[7.5px] md:text-[8.5px] font-semibold text-cid-emerald";
  const btn =
    "h-[26px] md:h-[30px] rounded-[8px] md:rounded-[10px] bg-cid-emerald text-white grid place-items-center text-[8.5px] md:text-[10px] font-semibold";

  switch (step) {
    case 0:
      return (
        <div className={`${card} text-center`}>
          <span className={badge}>Zero App Required</span>
          <p className={`${title} mt-1.5 md:mt-2`}>Scan to Check In</p>
          <div className="grid place-items-center mx-auto mt-1.5 mb-1 md:mt-2 md:mb-1.5 w-[68px] h-[68px] md:w-[88px] md:h-[88px] rounded-[10px] md:rounded-[12px] bg-cid-bg border-[1.5px] border-cid-emerald/35">
            <CrispQRCode />
          </div>
          <p className={sub}>Works on any phone camera or browser</p>
        </div>
      );
    case 1:
      return (
        <div className={`${card} text-center`}>
          <span className={badge}>OTP Verification</span>
          <p className={`${title} mt-1.5 md:mt-2`}>Verify Mobile Number</p>
          <p className={sub}>Code sent to +91 ••••• ••442</p>
            <div className="flex justify-center gap-[5px] md:gap-1.5 my-2 md:my-2.5" aria-hidden="true">
            {["4", "8", "2", "9"].map((d) => (
              <span
                key={d}
                className="w-6 h-[30px] md:w-8 md:h-[38px] rounded-[7px] md:rounded-[9px] border-[1.5px] border-cid-emerald-bright bg-[#f0fdf9] grid place-items-center font-mono text-[13px] md:text-[15px] font-semibold text-cid-navy"
              >
                {d}
              </span>
            ))}
          </div>
          <div className={btn}>Verified · Returning Check</div>
        </div>
      );
    case 2:
      return (
        <>
          <div className="flex items-center gap-2 px-2.5 py-2 rounded-[10px] bg-gradient-to-br from-cid-navy to-[#0b3248] text-white shrink-0">
            <div className="w-6 h-4 rounded-[4px] bg-[#a7f3d0]/18 border border-[#a7f3d0]/35 grid place-items-center shrink-0" aria-hidden="true">
              <svg width="13" height="9" viewBox="0 0 18 12" fill="none">
                <rect x="1" y="1" width="16" height="10" rx="2" stroke="#a7f3d0" strokeWidth="1.5" />
                <line x1="4" y1="5" x2="10" y2="5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
                <line x1="4" y1="8" x2="8" y2="8" stroke="#a7f3d0" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <b className="block text-[9px] font-semibold leading-tight">Aadhaar / Passport / DL</b>
              <small className="block text-[7.5px] text-[#a7f3d0] leading-tight mt-0.5">
                Digital ID uploaded
              </small>
            </div>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-2 rounded-[10px] bg-[#f0fdf9] border border-cid-emerald-bright/28 shrink-0">
            <div className="w-5 h-5 rounded-full bg-cid-emerald-bright text-white grid place-items-center shrink-0" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <b className="block text-[9px] font-semibold text-cid-navy leading-tight">Live Selfie Match</b>
              <small className="block text-[7.5px] text-cid-emerald-dark leading-tight mt-0.5">
                Verified with ID
              </small>
            </div>
          </div>
          <div className={`${btn} !bg-cid-navy shrink-0`}>Continue to Guests</div>
        </>
      );
    case 3:
      return (
        <div className={card}>
          <div className="flex items-center justify-between mb-1.5">
            <p className={title}>Guest Party</p>
            <span className={badge}>3 Guests</span>
          </div>
          <div className="grid gap-1.5">
            {[
              { init: "AM", cls: "bg-cid-navy text-[#a7f3d0]", name: "Arjun Mehta", role: "Primary · ID Verified" },
              { init: "MM", cls: "bg-cid-teal text-white", name: "Meera Mehta", role: "Adult · Added in flow" },
              { init: "Aa", cls: "bg-[#d1fae5] text-cid-emerald-dark", name: "Aarav Mehta", role: "Child · Accompanying" },
            ].map((p) => (
              <div
                key={p.init}
                className="flex items-center gap-1.5 px-1.5 py-1.5 rounded-[8px] bg-cid-bg border border-cid-navy/7"
              >
                <span className={`w-5 h-5 rounded-full grid place-items-center text-[7px] font-bold shrink-0 ${p.cls}`}>
                  {p.init}
                </span>
                <div className="flex-1 min-w-0">
                  <b className="block text-[8.5px] text-cid-navy leading-tight truncate">{p.name}</b>
                  <small className="block text-[7px] text-cid-muted leading-tight truncate">{p.role}</small>
                </div>
                <span className="w-3.5 h-3.5 rounded-full bg-[#d1fae5] text-cid-emerald grid place-items-center text-[8px] font-bold shrink-0">
                  ✓
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 4:
      return (
        <>
          <div className={`${card} shrink-0`}>
            <span className={badge}>Front Desk Live</span>
            <p className={`${title} mt-1.5`}>Mehta Family (3)</p>
            <p className={sub}>ID proof, live selfie &amp; party ready</p>
            <div className={`${row} mt-2`}>
              <span>Room Assignment</span>
              <small className={rowSmall}>Room 304</small>
            </div>
          </div>
          <div className={`${btn} shrink-0`}>Approved in 1 Click ✓</div>
        </>
      );
    default:
      return (
        <>
          <div className="rounded-[10px] p-2.5 bg-gradient-to-br from-cid-navy to-[#083344] text-white shrink-0">
            <div className="flex items-center justify-between">
              <small className="text-[7px] tracking-[0.12em] uppercase text-[#6ee7b7]">
                Stay Portal Active
              </small>
              <span className="text-[7.5px] text-[#a7f3d0] font-semibold">● Live</span>
            </div>
            <b className="block mt-0.5 text-[16px] font-bold tracking-[-0.02em]">
              Room 304
            </b>
          </div>
          <div className={row}>
            <span>Wi-Fi · HotelGuest</span>
            <small className={rowSmall}>Copy Key</small>
          </div>
          <div className={row}>
            <span>Digital Invoice</span>
            <small className={rowSmall}>Download</small>
          </div>
          <div className={`${card} !py-1.5 shrink-0`}>
            <p className={`${sub} !m-0 font-semibold !text-cid-navy`}>Instant UPI Payments</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {["GPay", "PhonePe", "Paytm"].map((u) => (
                <span
                  key={u}
                  className="px-1.5 py-[2px] rounded-[5px] bg-[#f0f6f8] border border-cid-navy/8 text-[7.5px] font-semibold text-cid-navy"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>
        </>
      );
  }
}

export const HowItWorksSection = memo(function HowItWorksSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef(null);
  const inView = useInView(rootRef, "0px", 0.01);
  const screenRef = useRef(null);
  const copyRef = useRef(null);
  const chipsRef = useRef([]);
  const railRef = useRef(null);
  const stepBtnRefs = useRef([]);
  const staffRef = useRef(null);
  const prevXRef = useRef(null);
  const jumpTlRef = useRef(null);
  const activeRef = useRef(0);
  const railWidthRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Cute concierge literally jumps along the step rail to each active step node
  const jumpStaffToStep = useCallback((idx, animateJump = true) => {
    const rail = railRef.current;
    const btn = stepBtnRefs.current[idx];
    const staff = staffRef.current;
    if (!rail || !btn || !staff) return;

    const rRect = rail.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const staffW = staff.offsetWidth || 36;
    const targetX = bRect.left - rRect.left + bRect.width / 2 - staffW / 2;

    if (jumpTlRef.current) {
      jumpTlRef.current.kill();
      jumpTlRef.current = null;
    }

    if (
      !animateJump ||
      prevXRef.current === null ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.set(staff, { x: targetX, y: 0, rotation: 0, scaleY: 1, scaleX: 1 });
      prevXRef.current = targetX;
      return;
    }

    const dir = targetX >= prevXRef.current ? 1 : -1;
    const arm = staff.querySelector("[data-staff-arm]");
    const jumpHeight = Math.abs(targetX - prevXRef.current) > 120 ? -24 : -16;
    prevXRef.current = targetX;

    const tl = gsap.timeline({
      onComplete: () => {
        jumpTlRef.current = null;
      },
    });
    jumpTlRef.current = tl;

    // Parabolic jump across the rail to the target step node
    tl.to(
      staff,
      {
        x: targetX,
        rotation: dir * 9,
        duration: 0.44,
        ease: "power2.inOut",
      },
      0
    );
    tl.to(
      staff,
      {
        y: jumpHeight,
        scaleY: 1.08,
        scaleX: 0.94,
        duration: 0.21,
        ease: "power2.out",
      },
      0
    );
    tl.to(
      staff,
      {
        y: 0,
        rotation: 0,
        scaleY: 0.92,
        scaleX: 1.08,
        duration: 0.23,
        ease: "power2.in",
      },
      0.21
    );
    // Cute soft bounce settle + arm tap on arrival
    tl.to(
      staff,
      {
        scaleY: 1,
        scaleX: 1,
        duration: 0.22,
        ease: "back.out(2.2)",
      },
      0.44
    );
    if (arm) {
      tl.to(
        arm,
        {
          rotation: 30,
          svgOrigin: "41 36.5",
          duration: 0.13,
          ease: "power2.out",
        },
        0.44
      );
      tl.to(
        arm,
        {
          rotation: 0,
          svgOrigin: "41 36.5",
          duration: 0.22,
          ease: "back.out(1.8)",
        },
        0.57
      );
    }
  }, []);

  // Continuous ambient orbit ring + gentle chip float + varied ScrollTrigger entrance
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ambient = [];

    const ctx = gsap.context(() => {
      ambient.push(
        gsap.to(".hiw-orbit", {
          rotation: 360,
          duration: 38,
          repeat: -1,
          ease: "none",
        })
      );

      ambient.push(
        gsap.to(".hiw-chip-bob", {
          y: -7,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.45,
        })
      );

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          once: true,
        },
      });

      tl.fromTo(
        ".hiw-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.42, transformOrigin: "center center", clearProps: "transform" },
        0
      );
      tl.fromTo(
        ".hiw-eyebrow-txt",
        { opacity: 0, y: 5 },
        { opacity: 1, y: 0, duration: 0.36, clearProps: "opacity,transform" },
        0.04
      );
      tl.fromTo(
        ".hiw-word",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.52,
          ease: "power3.out",
          stagger: 0.045,
          clearProps: "transform,opacity",
        },
        0.06
      );
      tl.fromTo(
        ".hiw-phone-enter",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        0.1
      );
      tl.fromTo(
        ".hiw-node",
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          ease: "power2.out",
          stagger: 0.035,
          clearProps: "transform,opacity",
        },
        0.16
      );
    }, root);

    ambient.forEach((a) => a.pause());
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = Boolean(entries[0]?.isIntersecting);
          ambient.forEach((a) => (visible ? a.resume() : a.pause()));
        },
        { threshold: 0.01 }
      );
      observer.observe(root);
    } else {
      ambient.forEach((a) => a.resume());
    }

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  // Crisp transition on active step change
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (screenRef.current) {
      gsap.fromTo(
        screenRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, ease: "power3.out" }
      );
    }
    if (copyRef.current) {
      gsap.fromTo(
        copyRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.38, ease: "power3.out" }
      );
    }
    chipsRef.current.forEach((chip, i) => {
      if (!chip) return;
      gsap.fromTo(
        chip,
        { scale: 0.9, opacity: 0, y: 8 },
        { scale: 1, opacity: 1, y: 0, duration: 0.36, delay: 0.08 + i * 0.08, ease: "back.out(1.6)" }
      );
    });
  }, [active]);

  // Jump concierge whenever active step changes (auto or manual)
  useEffect(() => {
    jumpStaffToStep(active, prevXRef.current !== null);
  }, [active, jumpStaffToStep]);

  // Keep concierge aligned ONLY when the rail width genuinely changes (never kills active jump!)
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    railWidthRef.current = rail.getBoundingClientRect().width;

    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width ?? 0;
      if (Math.abs(w - railWidthRef.current) < 1) return;
      railWidthRef.current = w;
      jumpStaffToStep(activeRef.current, false);
    });
    ro.observe(rail);

    return () => {
      ro.disconnect();
    };
  }, [jumpStaffToStep]);

  useEffect(() => {
    return () => {
      if (jumpTlRef.current) jumpTlRef.current.kill();
    };
  }, []);

  // Smooth auto-cycle every 2.6s (pauses on hover and while offscreen)
  useEffect(() => {
    if (paused || !inView) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = window.setTimeout(() => {
      setActive((i) => (i + 1) % STEPS.length);
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [active, paused, inView]);

  const step = STEPS[active];
  const progressPct = (active / (STEPS.length - 1)) * 100;
  const goPrev = () => setActive((i) => (i - 1 + STEPS.length) % STEPS.length);
  const goNext = () => setActive((i) => (i + 1) % STEPS.length);

  return (
    <section
      id="how-it-works"
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full min-h-viewport md:h-viewport flex flex-col justify-center md:justify-between gap-3 md:gap-1.5 text-cid-navy font-sans antialiased px-4 sm:px-8 md:pr-24 lg:pr-28 pt-[calc(44px+env(safe-area-inset-top,0px))] md:pt-5 lg:pt-6 pb-[calc(22px+env(safe-area-inset-bottom,0px))] md:pb-5 lg:pb-6 overflow-hidden border-t border-cid-navy/6"
      style={HIW_BG}
      aria-label="How Check-InID works"
    >
      {/* Clean Minimal Editorial Header */}
      <div className="max-w-[1140px] w-full mx-auto text-center shrink-0">
        <div className="inline-flex items-center justify-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-cid-navy">
          <span className="hiw-rule w-6 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
          <span className="hiw-eyebrow-txt">02 · How It Works</span>
          <span className="hiw-rule w-6 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
        </div>
        <h2 className="mt-1.5 sm:mt-2 font-serif text-[clamp(28px,min(4.6vw,6.2vh),52px)] leading-[1.04] tracking-[-0.032em] font-semibold text-cid-navy">
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <span className="hiw-word inline-block">Arrival</span>{" "}
            <span className="hiw-word inline-block">to</span>{" "}
            <span className="hiw-word inline-block">room,</span>
          </span>{" "}
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <em className="italic text-cid-emerald">
              <span className="hiw-word inline-block">effortless.</span>
            </em>
          </span>
        </h2>
      </div>

      {/* Spacious Center Stage */}
      <div className="max-w-[980px] w-full mx-auto md:flex-1 min-h-0 flex flex-col md:grid md:grid-cols-[1fr_auto] items-center justify-center gap-3 md:gap-10 lg:gap-14 py-1 md:py-0">
        {/* Desktop Left: Airy Single-Step Editorial Spotlight */}
        <div className="hidden md:flex flex-col items-start text-left max-w-[420px]">
          <div ref={copyRef} className="w-full">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[clamp(52px,8vh,82px)] font-semibold leading-none tracking-[-0.04em] text-cid-emerald/25 select-none">
                {step.num}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-cid-mint border border-cid-emerald/20 text-cid-emerald-dark text-[11px] font-semibold tracking-[0.04em]">
                {step.tag}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(28px,3.8vh,38px)] font-semibold leading-[1.08] tracking-[-0.025em] text-cid-navy">
              {step.title}
            </h3>

            <p className="mt-3 text-[15.5px] lg:text-[16.5px] leading-[1.58] text-cid-muted max-w-[36ch]">
              {step.desc}
            </p>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous step"
              className="w-10 h-10 rounded-full border border-cid-navy/14 bg-white/85 text-cid-navy grid place-items-center cursor-pointer transition-all hover:bg-cid-navy hover:text-white hover:border-cid-navy"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next step"
              className="w-10 h-10 rounded-full border border-cid-navy/14 bg-white/85 text-cid-navy grid place-items-center cursor-pointer transition-all hover:bg-cid-navy hover:text-white hover:border-cid-navy"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="ml-2 font-mono text-[11.5px] font-medium text-cid-muted">
              {step.num} / 0{STEPS.length}
            </span>
          </div>
        </div>

        {/* Phone Stage with Rotating Dashed Orbit & Floating Step Chips */}
        <div className="relative shrink-0 grid place-items-center md:mr-20 lg:mr-28">
          {/* Ambient radial glow */}
          <div
            className="absolute w-[210px] h-[210px] md:w-[clamp(260px,40vh,360px)] md:h-[clamp(260px,40vh,360px)] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(16,185,129,.18) 0%, rgba(13,148,136,.06) 54%, transparent 74%)",
            }}
            aria-hidden="true"
          />

          {/* Slow rotating dashed orbital ring (desktop) */}
          <div
            className="hiw-orbit hidden md:block absolute w-[clamp(270px,42vh,370px)] h-[clamp(270px,42vh,370px)] rounded-full border border-dashed border-cid-emerald/25 pointer-events-none"
            aria-hidden="true"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cid-emerald-bright shadow-[0_0_10px_rgba(16,185,129,.7)]" />
          </div>

          {/* Floating context micro-chips anchored cleanly outside the phone */}
          {step.chips.map((chip, i) => (
            <div
              key={`${step.num}-${chip.label}`}
              ref={(el) => {
                chipsRef.current[i] = el;
              }}
              className={`hidden md:block absolute z-[4] pointer-events-none ${chip.pos}`}
              aria-hidden="true"
            >
              <div
                className={`hiw-chip-bob inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shadow-[0_14px_30px_-14px_rgba(4,28,44,.28)] backdrop-blur-md border ${
                  chip.tone === "mint"
                    ? "bg-white/95 border-cid-emerald/25 text-cid-navy"
                    : "bg-cid-navy text-[#a7f3d0] border-cid-navy"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    chip.tone === "mint" ? "bg-cid-emerald-bright" : "bg-[#34d399]"
                  }`}
                />
                {chip.label}
              </div>
            </div>
          ))}

          {/* Explicit-size Slim Smartphone Mockup (never stretches wide from inner content) */}
          <div
            className="hiw-phone-enter cid-phone-hw relative z-[2] w-[178px] h-[356px] [@media(max-height:680px)]:w-[158px] [@media(max-height:680px)]:h-[316px] md:w-[200px] md:h-[400px] lg:w-[212px] lg:h-[424px] [@media(max-height:700px)]:md:w-[172px] [@media(max-height:700px)]:md:h-[344px] rounded-[28px] md:rounded-[34px] p-[5px] md:p-[6px] shrink-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,.22),0_0_0_1px_rgba(4,28,44,.32),0_26px_54px_-22px_rgba(4,28,44,.44),0_10px_24px_-12px_rgba(5,150,105,.2)]"
            style={PHONE_BEZEL_BG}
          >
            <div className="relative w-full h-full rounded-[23px] md:rounded-[30px] bg-cid-bg overflow-hidden flex flex-col px-2.5 pt-2 pb-2 md:px-3 md:py-2.5">
              <div className="w-10 h-[9px] md:w-[54px] md:h-[13px] mx-auto mb-1.5 md:mb-2 rounded-full bg-cid-navy shadow-[inset_0_1px_2px_rgba(0,0,0,.45)] shrink-0" aria-hidden="true" />
              <div className="flex items-center justify-between pb-[5px] md:pb-2 border-b border-cid-navy/7 shrink-0">
                <span className="inline-flex items-center gap-1 text-[9.5px] md:text-[11px] font-bold text-cid-navy whitespace-nowrap">
                  <CheckInIdMark size={14} className="w-[13px] h-[13px] md:w-[14px] md:h-[14px]" />
                  <span>
                    Check-In<em className="not-italic text-cid-emerald">ID</em>
                  </span>
                </span>
                <span className="font-mono text-[7.5px] md:text-[8.5px] font-semibold leading-none px-[5px] py-[2.5px] md:px-1.5 md:py-1 rounded-full bg-cid-mint text-cid-emerald-dark whitespace-nowrap">
                  {step.num} / 06
                </span>
              </div>
              <div ref={screenRef} className="flex-1 min-h-0 overflow-hidden flex flex-col justify-center gap-1.5 md:gap-2 py-[5px] md:py-2">
                <PhonePreview step={active} />
              </div>
              <div className="w-12 h-[2.5px] md:w-[68px] md:h-[3px] mx-auto mt-[4px] md:mt-1.5 rounded-full bg-cid-navy/15 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Mobile Compact Active Step Copy + Prev/Next Arrow Controls */}
        <div className="md:hidden w-full max-w-[340px] text-center px-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cid-mint text-cid-emerald-dark font-mono text-[10px] font-semibold">
            {step.num} · {step.tag}
          </div>
          <h3 className="mt-1.5 font-serif text-[21px] font-semibold leading-tight text-cid-navy">
            {step.title}
          </h3>
          <p className="mt-1 text-[12.5px] leading-[1.45] text-cid-muted">
            {step.desc}
          </p>
          <div className="mt-2.5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous step"
              className="w-8 h-8 rounded-full border border-cid-navy/14 bg-white/90 text-cid-navy grid place-items-center cursor-pointer transition-all active:scale-95 hover:bg-cid-navy hover:text-white hover:border-cid-navy"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="font-mono text-[10.5px] font-medium text-cid-muted min-w-[44px]">
              {step.num} / 0{STEPS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next step"
              className="w-8 h-8 rounded-full border border-cid-navy/14 bg-white/90 text-cid-navy grid place-items-center cursor-pointer transition-all active:scale-95 hover:bg-cid-navy hover:text-white hover:border-cid-navy"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Sleek Connected 6-Step Horizontal Timeline Rail + Jumping Reception Staff */}
      <div className="max-w-[920px] w-full mx-auto shrink-0 pt-0 md:pt-1">
        <div ref={railRef} className="relative flex items-start justify-between pt-10 sm:pt-11">
          {/* Cute reception concierge who jumps to each active step */}
          <div
            ref={staffRef}
            className="pointer-events-none absolute left-0 top-0 w-9 h-10 sm:w-10 sm:h-11 z-[4] will-change-transform origin-bottom"
            aria-hidden="true"
          >
            <FeaturesConciergeSVG />
          </div>

          {/* Background track line */}
          <div
            className="absolute left-4 right-4 top-[calc(2.5rem+14px)] sm:top-[calc(2.75rem+14px)] md:top-[calc(2.75rem+17px)] h-[2px] rounded-full bg-cid-navy/10"
            aria-hidden="true"
          />
          {/* Animated emerald progress fill */}
          <div
            className="absolute left-4 right-4 top-[calc(2.5rem+14px)] sm:top-[calc(2.75rem+14px)] md:top-[calc(2.75rem+17px)] h-[2px] rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-cid-teal to-cid-emerald-bright transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {STEPS.map((s, idx) => {
            const isAct = idx === active;
            const isDone = idx < active;
            return (
              <button
                key={s.num}
                ref={(el) => {
                  stepBtnRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setActive(idx)}
                aria-current={isAct ? "step" : undefined}
                aria-label={`Step ${s.num}: ${s.title}`}
                className="hiw-node group relative z-[2] flex flex-col items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 outline-none focus-visible:ring-2 focus-visible:ring-cid-emerald-bright/40 rounded-lg"
              >
                <span
                  className={`w-[30px] h-[30px] md:w-[36px] md:h-[36px] rounded-full grid place-items-center font-mono text-[10px] md:text-[11px] font-semibold transition-all duration-300 ${
                    isAct
                      ? "bg-cid-navy text-[#6ee7b7] scale-110 shadow-[0_0_0_4px_rgba(16,185,129,.18),0_10px_20px_-8px_rgba(4,28,44,.5)]"
                      : isDone
                        ? "bg-cid-emerald-bright text-white"
                        : "bg-white border border-cid-navy/14 text-cid-muted group-hover:border-cid-emerald/45 group-hover:text-cid-navy"
                  }`}
                >
                  {isDone ? "✓" : s.num}
                </span>
                <span
                  className={`text-[9.5px] sm:text-[11px] md:text-[12px] font-medium whitespace-nowrap transition-colors ${
                    isAct ? "text-cid-navy font-semibold" : "text-cid-muted/80"
                  }`}
                >
                  <span className="hidden sm:inline">{s.short}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default HowItWorksSection;
