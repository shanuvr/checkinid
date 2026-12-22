/* Floor 03 — Calm, editorial 100svh Features Showcase for Check-InID.
   Pure Tailwind CSS + GSAP ScrollTrigger.
   Replaces cluttered bento card soup with 4 clean editorial tabs and ONE spacious
   interactive showcase that fits cleanly inside 100svh on both desktop & mobile. */
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FeaturesConciergeSVG } from "./ReceptionCharacters";

gsap.registerPlugin(ScrollTrigger);

const TABS = [
  {
    id: "memory",
    label: "Guest Memory",
    short: "Memory",
    kicker: "Biggest Differentiator",
    title: "It remembers your returning guests.",
    desc: "A guest registers once and their profile (plus family members) stays saved securely. Next visit, they verify one OTP, confirm, and skip starting from zero — where permitted by local verification rules.",
    points: [
      "Repeat guests skip repetitive paper forms",
      "Family & group details recalled together",
      "Honest compliance with local verification rules",
    ],
  },
  {
    id: "whitelabel",
    label: "White-Label",
    short: "Brand",
    kicker: "100% Your Brand",
    title: "Your hotel name. Front and center.",
    desc: "Every guest touchpoint — QR check-in, OTP screen, Stay Portal, and direct UPI payments — runs completely under your property’s own brand identity.",
    points: [
      "Your hotel logo, name, and colors",
      "Your own UPI payment details directly",
      "Zero third-party branding on guest screens",
    ],
  },
  {
    id: "frontdesk",
    label: "Front Desk",
    short: "Desk",
    kicker: "Calm Operations",
    title: "Approve arrivals in one click.",
    desc: "No more typing ID details or handling photocopies. Guests submit via QR, WhatsApp, or SMS inside your property geofence, and staff verify everything in one live view.",
    points: [
      "Aadhaar, passport, or DL + live selfie match",
      "Optional 500 m geofence radius at property",
      "Unified live dashboard with 1-click room assign",
    ],
  },
  {
    id: "checkout",
    label: "Stay & Checkout",
    short: "Stay",
    kicker: "End-to-End Flow",
    title: "Stay Portal to 1-tap checkout.",
    desc: "Give guests their room number, Wi-Fi details, digital invoice, and UPI payment options on their phone — then wrap up smoothly with self-checkout and review prompts.",
    points: [
      "UPI payments: Google Pay, PhonePe, Paytm",
      "Guided checkout room condition video",
      "Instant Google review prompt at checkout",
    ],
  },
];

const BRANDS = [
  { id: "yours", name: "Your Hotel", initials: "YH", tagline: "Signature Hospitality", accent: "#059669", soft: "#e6f7f2", upi: "yourhotel@upi" },
  { id: "joys", name: "JOYS Stay", initials: "JS", tagline: "Comfort Stay Always", accent: "#0d9488", soft: "#ccfbf1", upi: "joysstay@upi" },
  { id: "coastal", name: "Coastal Stay", initials: "CS", tagline: "Boutique Beachfront", accent: "#041c2c", soft: "#e6f0f5", upi: "coastal@upi" },
];

function ShowcasePanel({ tabId, visitMode, setVisitMode, brandIdx, setBrandIdx }) {
  const brand = BRANDS[brandIdx];

  if (tabId === "memory") {
    return (
      <div className="w-full rounded-3xl p-6 sm:p-8 bg-cid-navy text-white shadow-[0_28px_64px_-28px_rgba(4,28,44,.55)] border border-white/10">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6ee7b7]">
              Guest Profile
            </span>
            <p className="mt-1 text-[17px] sm:text-[19px] font-semibold text-white">
              Mehta Family · 3 Guests
            </p>
          </div>
          <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/12">
            <button
              type="button"
              onClick={() => setVisitMode("first")}
              className={`px-3 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors ${
                visitMode === "first" ? "bg-white text-cid-navy" : "text-white/70 hover:text-white"
              }`}
            >
              1st Visit
            </button>
            <button
              type="button"
              onClick={() => setVisitMode("return")}
              className={`px-3 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer transition-colors ${
                visitMode === "return"
                  ? "bg-cid-emerald-bright text-cid-navy"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Return Visit
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          {visitMode === "first" ? (
            <>
              {[
                ["01", "Mobile OTP Verification", "New guest verified"],
                ["02", "ID Proof + Live Selfie", "Saved securely"],
                ["03", "Add Family Members", "All 3 profiles stored"],
              ].map(([n, t, s]) => (
                <div key={n} className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/7 border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[#6ee7b7]">{n}</span>
                    <span className="text-[13.5px] font-medium">{t}</span>
                  </div>
                  <span className="text-[11px] text-white/60">{s}</span>
                </div>
              ))}
            </>
          ) : (
            <>
              {[
                ["✓", "Profile Recognised", "3 members ready"],
                ["01", "Verify One OTP", "Confirm details"],
                ["→", "Straight to Room", "Where permitted"],
              ].map(([n, t, s]) => (
                <div key={t} className="flex items-center justify-between px-4 py-3 rounded-2xl bg-cid-emerald-bright/14 border border-cid-emerald-bright/35">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[12px] text-[#6ee7b7] font-bold">{n}</span>
                    <span className="text-[13.5px] font-semibold">{t}</span>
                  </div>
                  <span className="text-[11px] text-[#a7f3d0]">{s}</span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    );
  }

  if (tabId === "whitelabel") {
    return (
      <div className="w-full rounded-3xl p-6 sm:p-8 bg-white border border-cid-navy/8 shadow-[0_28px_64px_-32px_rgba(4,28,44,.24)]">
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-cid-muted">
            Live Brand Preview
          </span>
          <div className="flex gap-1.5">
            {BRANDS.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBrandIdx(i)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer transition-all ${
                  i === brandIdx
                    ? "bg-cid-navy border-cid-navy text-white"
                    : "bg-cid-bg border-cid-navy/12 text-cid-muted hover:border-cid-emerald/40"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl p-5 sm:p-6 border border-cid-navy/8 transition-colors duration-300"
          style={{ background: brand.soft }}
        >
          <div className="flex items-center gap-3.5">
            <span
              className="w-12 h-12 rounded-2xl text-white font-bold text-[15px] grid place-items-center transition-colors duration-300 shrink-0"
              style={{ background: brand.accent }}
            >
              {brand.initials}
            </span>
            <div>
              <b className="block text-[18px] text-cid-navy leading-tight">{brand.name}</b>
              <small className="block text-[12.5px] text-cid-muted mt-0.5">{brand.tagline}</small>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-cid-navy/10 grid grid-cols-2 gap-3 text-[12px]">
            <div>
              <span className="block text-cid-muted text-[10.5px] uppercase tracking-wider">Check-In</span>
              <b className="block text-cid-navy mt-0.5">Contactless Web</b>
            </div>
            <div>
              <span className="block text-cid-muted text-[10.5px] uppercase tracking-wider">Direct UPI</span>
              <code className="block font-mono text-cid-navy mt-0.5">{brand.upi}</code>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tabId === "frontdesk") {
    return (
      <div className="w-full rounded-3xl p-6 sm:p-8 bg-white border border-cid-navy/8 shadow-[0_28px_64px_-32px_rgba(4,28,44,.24)]">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-cid-navy/8">
          <span className="text-[14px] font-bold text-cid-navy">Unified Front-Desk View</span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cid-mint text-cid-emerald-dark text-[10.5px] font-semibold">
            ● Within 500 m
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            { name: "Mehta Family (3)", meta: "Aadhaar + Selfie Verified", action: "Approve · 304", active: true },
            { name: "Rohan Nair", meta: "Passport · WhatsApp Link", action: "Approved ✓", active: false },
            { name: "Priya Kapoor", meta: "Driving Licence · OTP Done", action: "Review", active: false },
          ].map((g) => (
            <div
              key={g.name}
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border ${
                g.active
                  ? "bg-cid-bg border-cid-emerald/30"
                  : "bg-white border-cid-navy/8"
              }`}
            >
              <div className="min-w-0">
                <b className="block text-[13.5px] text-cid-navy truncate">{g.name}</b>
                <small className="block text-[11.5px] text-cid-muted truncate">{g.meta}</small>
              </div>
              <span
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                  g.active
                    ? "bg-cid-emerald text-white"
                    : "bg-cid-mint text-cid-emerald-dark"
                }`}
              >
                {g.action}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-3xl p-6 sm:p-8 bg-white border border-cid-navy/8 shadow-[0_28px_64px_-32px_rgba(4,28,44,.24)]">
      <div className="rounded-2xl p-5 bg-gradient-to-br from-cid-navy to-[#083344] text-white flex items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6ee7b7]">
            Stay Portal
          </span>
          <b className="block text-[26px] font-bold leading-tight mt-0.5">Room 304</b>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-cid-emerald-bright/20 border border-cid-emerald-bright/35 text-[#a7f3d0] text-[11px] font-semibold">
          Wi-Fi &amp; Invoice Ready
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="px-4 py-3 rounded-2xl bg-cid-bg border border-cid-navy/8">
          <span className="block text-[10.5px] uppercase tracking-wider text-cid-muted font-semibold">
            Instant UPI
          </span>
          <b className="block text-[12.5px] text-cid-navy mt-1">GPay · PhonePe · Paytm</b>
        </div>
        <div className="px-4 py-3 rounded-2xl bg-cid-bg border border-cid-navy/8">
          <span className="block text-[10.5px] uppercase tracking-wider text-cid-muted font-semibold">
            1-Tap Self-Checkout
          </span>
          <b className="block text-[12.5px] text-cid-navy mt-1">Video + Review Prompt</b>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const tabWrapRef = useRef(null);
  const tabBtnsRef = useRef([]);
  const staffRef = useRef(null);
  const rippleRef = useRef(null);
  const prevXRef = useRef(null);

  const [tabIdx, setTabIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visitMode, setVisitMode] = useState("return");
  const [brandIdx, setBrandIdx] = useState(1);

  const activeTab = TABS[tabIdx];

  /* Move cute concierge character smoothly above the active tab & play tap animation */
  const moveStaffToTab = useCallback((idx, playTap = true) => {
    const wrap = tabWrapRef.current;
    const btn = tabBtnsRef.current[idx];
    const staff = staffRef.current;
    const ripple = rippleRef.current;
    if (!wrap || !btn || !staff) return;

    const wRect = wrap.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    const targetX = bRect.left - wRect.left + bRect.width / 2 - staff.offsetWidth / 2;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || prevXRef.current === null) {
      gsap.set(staff, { x: targetX, rotation: 0, y: 0 });
      if (ripple) gsap.set(ripple, { x: bRect.left - wRect.left + bRect.width / 2 });
      prevXRef.current = targetX;
      return;
    }

    const dir = targetX >= prevXRef.current ? 1 : -1;
    prevXRef.current = targetX;
    const arm = staff.querySelector("[data-staff-arm]");

    const tl = gsap.timeline();
    // Cute glide across the tab bar with slight forward lean
    tl.to(staff, {
      x: targetX,
      rotation: dir * 6,
      duration: 0.52,
      ease: "power3.inOut",
    });
    tl.to(staff, {
      rotation: 0,
      duration: 0.22,
      ease: "power2.out",
    });

    if (playTap) {
      // Little joyful hop + tapping arm reaching down to click the tab
      tl.to(staff, { y: -6, duration: 0.14, ease: "power2.out" }, "-=0.14");
      if (arm) {
        tl.to(
          arm,
          {
            rotation: 30,
            svgOrigin: "41 36.5",
            duration: 0.14,
            ease: "power2.out",
          },
          "<"
        );
        tl.to(arm, {
          rotation: 0,
          svgOrigin: "41 36.5",
          duration: 0.22,
          ease: "back.out(1.8)",
        });
      }
      tl.to(staff, { y: 0, duration: 0.2, ease: "bounce.out" }, "-=0.18");

      // Subtle emerald tap ripple right on the tab underline
      if (ripple) {
        gsap.set(ripple, {
          x: bRect.left - wRect.left + bRect.width / 2,
          scale: 0.3,
          opacity: 0.9,
        });
        gsap.to(ripple, {
          scale: 2.3,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
        });
      }
    }
  }, []);

  // Lightweight GSAP editorial text-reveal on scroll
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          once: true,
        },
      });

      tl.fromTo(
        ".feat-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.42, transformOrigin: "center center", clearProps: "transform" },
        0
      );
      tl.fromTo(
        ".feat-eyebrow-txt",
        { opacity: 0, y: 5 },
        { opacity: 1, y: 0, duration: 0.36, clearProps: "opacity,transform" },
        0.04
      );
      tl.fromTo(
        ".feat-word",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.055,
          clearProps: "transform,opacity",
        },
        0.06
      );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.38, ease: "power3.out" });
  }, [tabIdx]);

  // Reposition concierge whenever active tab changes or container resizes
  useEffect(() => {
    moveStaffToTab(tabIdx, prevXRef.current !== null);
  }, [tabIdx, moveStaffToTab]);

  useEffect(() => {
    const wrap = tabWrapRef.current;
    if (!wrap) return undefined;
    const onResize = () => moveStaffToTab(tabIdx, false);
    const ro = new ResizeObserver(onResize);
    ro.observe(wrap);
    wrap.addEventListener("scroll", onResize, { passive: true });
    return () => {
      ro.disconnect();
      wrap.removeEventListener("scroll", onResize);
    };
  }, [tabIdx, moveStaffToTab]);

  /* Auto-tap a RANDOM different tab every ~3.8s so the concierge feels lively & playful */
  useEffect(() => {
    if (paused) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = window.setTimeout(() => {
      setTabIdx((curr) => {
        const choices = [0, 1, 2, 3].filter((i) => i !== curr);
        return choices[Math.floor(Math.random() * choices.length)];
      });
    }, 3800);
    return () => window.clearTimeout(t);
  }, [tabIdx, paused]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative w-full min-h-viewport flex flex-col justify-center bg-cid-bg text-cid-navy font-sans px-5 sm:px-8 pt-[calc(64px+env(safe-area-inset-top,0px))] sm:pt-24 md:pt-28 pb-[calc(28px+env(safe-area-inset-bottom,0px))] sm:pb-24 md:pb-28 overflow-hidden border-t border-cid-navy/6"
      style={{
        background:
          "radial-gradient(ellipse 55% 45% at 15% 15%, rgba(167,243,208,.22), transparent 70%), radial-gradient(ellipse 50% 45% at 88% 85%, rgba(94,234,212,.15), transparent 70%), #f8fffe",
      }}
      aria-label="Check-InID Features"
    >
      <div
        className="max-w-[1160px] w-full mx-auto flex flex-col gap-3 sm:gap-5 lg:gap-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Clean Minimal Header */}
        <div className="feat-reveal text-center">
          <div className="inline-flex items-center justify-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-cid-navy">
            <span className="feat-rule w-6 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
            <span className="feat-eyebrow-txt">03 · Features</span>
            <span className="feat-rule w-6 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
          </div>
          <h2 className="mt-1.5 sm:mt-2 font-serif text-[clamp(26px,min(4.6vw,6.4vh),50px)] leading-[1.04] tracking-[-0.032em] font-semibold text-cid-navy">
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <span className="feat-word inline-block">Built</span>{" "}
              <span className="feat-word inline-block">for</span>
            </span>{" "}
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <em className="italic text-cid-emerald">
                <span className="feat-word inline-block">calm</span>{" "}
                <span className="feat-word inline-block">hospitality.</span>
              </em>
            </span>
          </h2>
        </div>

        {/* Tactile Single-Line Tab Pills + Cute Gliding Reception Concierge on ALL screens */}
        <div
          ref={tabWrapRef}
          className="feat-reveal relative flex items-center justify-center gap-1.5 sm:gap-3 pt-10 sm:pt-11 pb-2"
          role="tablist"
          aria-label="Feature categories"
        >
          {/* Cute mini concierge who glides above & taps tabs */}
          <div
            ref={staffRef}
            className="pointer-events-none absolute left-0 top-0 w-9 h-10 sm:w-11 sm:h-12 z-[2] will-change-transform origin-bottom"
            aria-hidden="true"
          >
            <FeaturesConciergeSVG />
          </div>

          {/* Subtle emerald tap ripple dot right on the tab edge */}
          <span
            ref={rippleRef}
            className="pointer-events-none absolute left-0 bottom-[6px] w-3 h-3 -ml-1.5 rounded-full bg-cid-emerald-bright/70 opacity-0 z-[1]"
            aria-hidden="true"
          />

          {TABS.map((tab, idx) => {
            const isAct = idx === tabIdx;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabBtnsRef.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isAct}
                onClick={() => setTabIdx(idx)}
                className={`relative inline-flex items-center justify-center gap-1 sm:gap-2 h-8 sm:h-10 px-2.5 sm:px-4 rounded-full border text-[11px] sm:text-[13.5px] whitespace-nowrap cursor-pointer transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-cid-emerald-bright/25 ${
                  isAct
                    ? "bg-cid-navy border-cid-navy text-white font-semibold shadow-[0_10px_24px_-12px_rgba(4,28,44,.5)]"
                    : "bg-white/70 border-cid-navy/12 text-cid-ink font-medium hover:bg-white hover:border-cid-emerald/45 hover:text-cid-navy hover:-translate-y-px"
                }`}
              >
                <span
                  className={`font-mono text-[9px] sm:text-[10px] font-semibold ${
                    isAct ? "text-[#6ee7b7]" : "text-cid-emerald"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="sm:hidden">{tab.short}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <p className="feat-reveal -mt-2 sm:-mt-3 text-center text-[11px] font-mono tracking-[0.06em] text-cid-muted/75">
          Tap any tab to explore · Auto-switches every few seconds
        </p>

        {/* Single Spacious 2-Column Showcase */}
        <div
          ref={panelRef}
          className="feat-reveal grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] items-center gap-5 lg:gap-12"
        >
          {/* Left: Pure Editorial Typography (zero nested box clutter) */}
          <div className="text-left max-w-[460px]">
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-cid-emerald">
              {activeTab.kicker}
            </span>
            <h3 className="mt-1.5 font-serif text-[clamp(22px,min(2.9vw,4.5vh),34px)] leading-[1.08] tracking-[-0.025em] font-semibold text-cid-navy">
              {activeTab.title}
            </h3>
            <p className="mt-2 text-[13.5px] sm:text-[14.5px] leading-[1.52] text-cid-muted">
              {activeTab.desc}
            </p>
            <ul className="mt-3.5 space-y-2 p-0 list-none">
              {activeTab.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2.5 text-[13px] sm:text-[14px] font-medium text-cid-navy">
                  <span className="w-[18px] h-[18px] rounded-full bg-cid-mint text-cid-emerald grid place-items-center text-[10px] font-bold shrink-0">
                    ✓
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: ONE Clean Interactive Preview */}
          <div className="w-full">
            <ShowcasePanel
              tabId={activeTab.id}
              visitMode={visitMode}
              setVisitMode={setVisitMode}
              brandIdx={brandIdx}
              setBrandIdx={setBrandIdx}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
