/* Floor 04 — Clean, Balanced Soft-Shadow Contact & Demo Section for Check-InID.
   Pure Tailwind CSS v4 + GSAP.
   Spacious two-column layout with crisp, compact inputs and Check-InID's
   oceanic navy (#041c2c) & emerald (#059669 / #10b981) palette. */
import { memo, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckInIdMark } from "./CheckInIdLogo";
import { GuestCharacter } from "./ReceptionCharacters";

gsap.registerPlugin(ScrollTrigger);

/* Dense, waist-up cropped crowd promenade (inspired by layered depth crowds) using
   100% our clean, friendly flat-editorial GuestCharacter SVGs — no Open Peeps/weird eyes. */
const WALKERS = [
  // Back atmospheric layer (smaller, softly blurred & faded, higher up so heads peek over)
  { id: "b0", compIdx: 0, mode: "ltr", dur: 28, delay: -1, layer: "back" },
  { id: "b1", compIdx: 3, mode: "rtl", dur: 30, delay: -5, layer: "back" },
  { id: "b2", compIdx: 4, mode: "ltr", dur: 27, delay: -10, layer: "back" },
  { id: "b3", compIdx: 5, mode: "rtl", dur: 29, delay: -14, layer: "back" },
  { id: "b4", compIdx: 1, mode: "ltr", dur: 26, delay: -19, layer: "back" },
  { id: "b5", compIdx: 2, mode: "rtl", dur: 31, delay: -24, layer: "back" },
  { id: "b6", compIdx: 0, mode: "rtl", dur: 28, delay: -27, layer: "back" },

  // Mid layer
  { id: "m0", compIdx: 2, mode: "rtl", dur: 22, delay: -2, layer: "mid" },
  { id: "m1", compIdx: 1, mode: "turn-l", dur: 19, delay: -6, layer: "mid" },
  { id: "m2", compIdx: 5, mode: "ltr", dur: 23, delay: -10, layer: "mid" },
  { id: "m3", compIdx: 0, mode: "turn-r", dur: 20, delay: -13, layer: "mid" },
  { id: "m4", compIdx: 3, mode: "rtl", dur: 21, delay: -16, layer: "mid" },
  { id: "m5", compIdx: 4, mode: "ltr", dur: 24, delay: -19, layer: "mid" },
  { id: "m6", compIdx: 1, mode: "rtl", dur: 22, delay: -22, layer: "mid" },

  // Crisp foreground half-body layer (larger, waist-up cropped cleanly at bottom edge)
  { id: "f0", compIdx: 1, mode: "ltr", dur: 17, delay: -1, layer: "front", verified: true },
  { id: "f1", compIdx: 4, mode: "rtl", dur: 18, delay: -5, layer: "front" },
  { id: "f2", compIdx: 2, mode: "turn-l", dur: 16, delay: -8, layer: "front", verified: true },
  { id: "f3", compIdx: 0, mode: "ltr", dur: 19, delay: -11, layer: "front" },
  { id: "f4", compIdx: 5, mode: "turn-r", dur: 17, delay: -14, layer: "front", verified: true },
  { id: "f5", compIdx: 3, mode: "rtl", dur: 18, delay: -16, layer: "front" },
];

const CARD_STYLE = {
  background: "#ffffff",
  boxShadow:
    "0 24px 54px -26px rgba(4, 28, 44, 0.16), 0 4px 16px -6px rgba(4, 28, 44, 0.05)",
};

const TOGGLE_TRACK_STYLE = {
  background: "#edf5f2",
  boxShadow: "inset 0 1px 3px rgba(4, 28, 44, 0.06)",
};

const TOGGLE_ACTIVE_STYLE = {
  background: "#ffffff",
  boxShadow: "0 2px 8px -2px rgba(4, 28, 44, 0.14)",
};

export const ContactSection = memo(function ContactSection() {
  const sectionRef = useRef(null);
  const bodyRef = useRef(null);
  const laneRef = useRef(null);
  const walkerRefs = useRef([]);
  const [mode, setMode] = useState("demo"); // "demo" | "direct"
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", property: "" });

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".cnt-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // Playful strolling characters right above the footer (left->right, right->left, & midway turns)
  useEffect(() => {
    const lane = laneRef.current;
    if (!lane) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const anims = [];
    let laneW = lane.offsetWidth || 960;
    const laneRO =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            const next = entries[0]?.contentRect?.width;
            if (next) laneW = next;
          })
        : null;
    laneRO?.observe(lane);

    const ctx = gsap.context(() => {
      const getW = () => laneW;

      WALKERS.forEach((w, i) => {
        const el = walkerRefs.current[i];
        if (!el) return;
        const inner = el.querySelector(".walker-inner");

        // Gentle walking bob
        if (inner) {
          anims.push(
            gsap.to(inner, {
              y: -3.5,
              rotation: i % 2 === 0 ? 1.5 : -1.5,
              duration: 0.34 + (i % 3) * 0.06,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            })
          );
        }

        const tl = gsap.timeline({ repeat: -1 });
        const off = 140;

        if (w.mode === "ltr") {
          gsap.set(el, { scaleX: 1 });
          tl.fromTo(
            el,
            { x: () => -off },
            { x: () => getW() + off, duration: w.dur, ease: "none" }
          );
        } else if (w.mode === "rtl") {
          gsap.set(el, { scaleX: -1 });
          tl.fromTo(
            el,
            { x: () => getW() + off },
            { x: () => -off, duration: w.dur, ease: "none" }
          );
        } else if (w.mode === "turn-l") {
          const mid = () => getW() * 0.42;
          tl.set(el, { scaleX: 1 })
            .fromTo(el, { x: () => -off }, { x: mid, duration: w.dur * 0.44, ease: "power1.out" })
            .to(el, { duration: 1.0 })
            .set(el, { scaleX: -1 })
            .to(el, { x: () => -off, duration: w.dur * 0.46, ease: "power1.in" });
        } else {
          const mid = () => getW() * 0.56;
          tl.set(el, { scaleX: -1 })
            .fromTo(
              el,
              { x: () => getW() + off },
              { x: mid, duration: w.dur * 0.44, ease: "power1.out" }
            )
            .to(el, { duration: 1.1 })
            .set(el, { scaleX: 1 })
            .to(el, { x: () => getW() + off, duration: w.dur * 0.46, ease: "power1.in" });
        }

        if (w.delay < 0) {
          tl.progress((Math.abs(w.delay) % w.dur) / w.dur);
        }
        anims.push(tl);
      });
    }, lane);

    // Keep the 20 walker loops paused until the Contact floor is actually near view.
    anims.forEach((a) => a.pause());
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = Boolean(entries[0]?.isIntersecting);
          anims.forEach((a) => (visible ? a.resume() : a.pause()));
        },
        { rootMargin: "120px 0px", threshold: 0.01 }
      );
      observer.observe(lane);
    } else {
      anims.forEach((a) => a.resume());
    }

    return () => {
      observer?.disconnect();
      laneRO?.disconnect();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, ease: "power3.out" });
  }, [mode, submitted]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!form.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }
    if (!form.property.trim()) {
      setError("Please enter your property name.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setError("");
    setForm({ name: "", phone: "", property: "" });
  };

  const waMessage = encodeURIComponent(
    `Hi Check-InID team, I'd like to book a free demo.\nName: ${form.name}\nPhone: ${form.phone}\nProperty: ${form.property}`
  );
  const mailBody = encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nProperty: ${form.property}`
  );

  const inputCls =
    "w-full h-10 px-3.5 rounded-xl bg-[#f5faf8] border border-cid-navy/10 text-[13.5px] font-medium text-cid-navy placeholder:text-cid-muted/55 placeholder:font-normal outline-none transition-all focus:bg-white focus:border-cid-emerald focus:ring-2 focus:ring-cid-emerald/15";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-viewport flex flex-col justify-between text-cid-navy font-sans antialiased px-4 sm:px-8 md:pr-24 lg:pr-28 pt-[calc(56px+env(safe-area-inset-top,0px))] md:pt-14 pb-[calc(24px+env(safe-area-inset-bottom,0px))] md:pb-6 overflow-hidden border-t border-cid-navy/6"
      style={{
        background:
          "radial-gradient(ellipse 56% 52% at 72% 45%, rgba(255,255,255,.8), transparent 68%), radial-gradient(ellipse 48% 44% at 14% 78%, rgba(167,243,208,.2), transparent 68%), #f1f8f6",
      }}
      aria-label="Contact Check-InID"
    >
      <div className="max-w-[980px] w-full mx-auto flex-1 flex flex-col lg:grid lg:grid-cols-[1fr_410px] items-center justify-center gap-8 lg:gap-14 py-4">
        {/* Left: Clean Editorial Headline */}
        <div className="cnt-reveal text-center lg:text-left max-w-[440px]">
          <div className="inline-flex items-center justify-center lg:justify-start gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-cid-navy">
            <span className="w-6 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
            <span>04 · Contact</span>
            <span className="w-6 sm:w-9 h-[2px] rounded bg-cid-emerald-bright lg:hidden" aria-hidden="true" />
          </div>

          <h2 className="mt-3 font-serif text-[clamp(30px,min(4.8vw,6.2vh),50px)] leading-[1.05] tracking-[-0.032em] font-semibold text-cid-navy">
            Ready for calm <em className="italic text-cid-emerald">check-ins?</em>
          </h2>

          <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-cid-muted max-w-[38ch] mx-auto lg:mx-0">
            See Check-InID live under your hotel’s own name, logo, colors, and UPI details — zero app installation required.
          </p>

          <p className="mt-5 hidden sm:block text-[11px] font-mono tracking-[0.08em] uppercase text-cid-muted/80">
            Hotels · Resorts · Homestays · Serviced Apartments
          </p>
        </div>

        {/* Right: Sleek, Properly Proportioned Form Card */}
        <div
          className="cnt-reveal w-full max-w-[410px] rounded-3xl border border-cid-navy/6 p-5 sm:p-7"
          style={CARD_STYLE}
        >
          {/* Header Row: Title + Compact Toggle */}
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-cid-navy/6">
            <div>
              <h3 className="text-[16px] font-bold tracking-[-0.015em] text-cid-navy">
                {mode === "direct" ? "Direct Contact" : "Book a Free Demo"}
              </h3>
              <p className="text-[12px] text-cid-muted mt-0.5">
                {mode === "direct" ? "Call, WhatsApp, or email us" : "Quick walkthrough for your team"}
              </p>
            </div>

            <div
              className="relative z-20 p-0.5 rounded-full grid grid-cols-2 shrink-0 touch-manipulation"
              style={TOGGLE_TRACK_STYLE}
              role="tablist"
              aria-label="Contact mode"
            >
              {[
                { id: "demo", label: "Demo" },
                { id: "direct", label: "Direct" },
              ].map((t) => {
                const isAct = mode === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isAct}
                    onClick={() => {
                      setMode(t.id);
                      setError("");
                    }}
                    className={`h-8 min-w-[54px] px-3 rounded-full text-[11.5px] font-semibold cursor-pointer touch-manipulation select-none transition-all duration-200 ${
                      isAct ? "text-cid-navy" : "text-cid-muted hover:text-cid-navy"
                    }`}
                    style={isAct ? TOGGLE_ACTIVE_STYLE : undefined}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Body */}
          <div ref={bodyRef} className="mt-4">
            {mode === "direct" ? (
              <div className="space-y-2.5">
                <a
                  href="https://wa.me/919495951442"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between w-full h-11 px-4 rounded-xl bg-[#f5faf8] border border-cid-navy/8 text-[13.5px] font-semibold text-cid-navy hover:border-cid-emerald/45 hover:bg-white transition-colors"
                >
                  <span className="text-[11.5px] font-medium text-cid-muted">WhatsApp</span>
                  <span>+91 9495951442</span>
                </a>
                <a
                  href="mailto:info@checkinid.com"
                  className="flex items-center justify-between w-full h-11 px-4 rounded-xl bg-[#f5faf8] border border-cid-navy/8 text-[13.5px] font-semibold text-cid-navy hover:border-cid-emerald/45 hover:bg-white transition-colors"
                >
                  <span className="text-[11.5px] font-medium text-cid-muted">Email</span>
                  <span>info@checkinid.com</span>
                </a>
                <a
                  href="https://www.checkinid.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between w-full h-11 px-4 rounded-xl bg-[#f5faf8] border border-cid-navy/8 text-[13.5px] font-semibold text-cid-navy hover:border-cid-emerald/45 hover:bg-white transition-colors"
                >
                  <span className="text-[11.5px] font-medium text-cid-muted">Website</span>
                  <span>www.checkinid.com</span>
                </a>
              </div>
            ) : submitted ? (
              <div className="flex flex-col items-center text-center py-2">
                <div className="w-11 h-11 rounded-full bg-cid-mint border border-cid-emerald/25 grid place-items-center text-cid-emerald mb-2.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-[14px] font-semibold text-cid-navy">
                  Request ready for {form.property}
                </p>
                <p className="mt-1 text-[12.5px] text-cid-muted">
                  Send your details to our team on WhatsApp or email.
                </p>

                <div className="mt-4 w-full grid grid-cols-2 gap-2.5">
                  <a
                    href={`https://wa.me/919495951442?text=${waMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="h-10 rounded-xl bg-cid-emerald text-white font-semibold text-[13px] grid place-items-center hover:bg-cid-emerald-dark transition-colors"
                  >
                    WhatsApp →
                  </a>
                  <a
                    href={`mailto:info@checkinid.com?subject=${encodeURIComponent("Free Demo Request — " + form.property)}&body=${mailBody}`}
                    className="h-10 rounded-xl bg-cid-navy text-white font-semibold text-[13px] grid place-items-center hover:bg-[#083344] transition-colors"
                  >
                    Email
                  </a>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-3 text-[12px] font-medium text-cid-muted hover:text-cid-navy cursor-pointer bg-transparent border-0"
                >
                  Edit details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div>
                  <label htmlFor="cid-name" className="block text-[11.5px] font-semibold text-cid-navy mb-1">
                    Your Name
                  </label>
                  <input
                    id="cid-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (error) setError("");
                    }}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="cid-phone" className="block text-[11.5px] font-semibold text-cid-navy mb-1">
                    Phone Number
                  </label>
                  <input
                    id="cid-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (error) setError("");
                    }}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="cid-property" className="block text-[11.5px] font-semibold text-cid-navy mb-1">
                    Property Name
                  </label>
                  <input
                    id="cid-property"
                    type="text"
                    autoComplete="organization"
                    value={form.property}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, property: e.target.value }));
                      if (error) setError("");
                    }}
                    className={inputCls}
                  />
                </div>

                {error && (
                  <p className="text-[11.5px] font-medium text-amber-700" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 w-full h-10 rounded-xl bg-cid-navy text-white font-semibold text-[13.5px] cursor-pointer shadow-[0_10px_20px_-10px_rgba(4,28,44,.45)] hover:bg-cid-emerald hover:shadow-[0_10px_20px_-10px_rgba(5,150,105,.5)] active:scale-[0.99] transition-all duration-200"
                >
                  Submit Request →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Half-Body Layered Crowd Strip (cropped cleanly at waist/chest above Footer) */}
      <div
        ref={laneRef}
        className="relative -mx-4 sm:-mx-8 md:-mr-24 lg:-mr-28 h-[108px] sm:h-[144px] mt-2 overflow-hidden pointer-events-none select-none shrink-0"
        aria-hidden="true"
      >
        {/* Subtle bottom fade tint so the waist-up crop looks seamless */}
        <div
          className="absolute inset-x-0 bottom-0 h-10 sm:h-12 z-[4] pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(241,248,246,0) 0%, rgba(241,248,246,0.55) 100%)",
          }}
        />

        {WALKERS.map((w, i) => {
          const layerCls =
            w.layer === "back"
              ? "w-[74px] sm:w-[98px] -bottom-[32px] sm:-bottom-[44px] opacity-38 blur-[1px] z-[1]"
              : w.layer === "mid"
                ? "w-[88px] sm:w-[118px] -bottom-[50px] sm:-bottom-[68px] opacity-78 z-[2]"
                : "w-[104px] sm:w-[140px] -bottom-[68px] sm:-bottom-[94px] opacity-100 z-[3]";
          return (
            <div
              key={w.id}
              ref={(el) => {
                walkerRefs.current[i] = el;
              }}
              className={`absolute left-0 aspect-[110/156] will-change-transform ${layerCls}`}
            >
              <div className="walker-inner relative w-full h-full origin-bottom">
                <GuestCharacter index={w.compIdx} />
                {w.verified && (
                  <span className="absolute right-[8%] top-[6%] w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-cid-emerald-bright text-white grid place-items-center text-[8px] sm:text-[10px] font-bold shadow-[0_0_0_2px_#fff,0_4px_10px_rgba(5,150,105,.5)]">
                    ✓
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle Grounded Footer */}
      <footer className="max-w-[980px] w-full mx-auto pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-cid-muted border-t border-cid-navy/8">
        <div className="inline-flex items-center gap-2 font-bold text-cid-navy">
          <CheckInIdMark size={18} />
          <span>
            Check-In<em className="not-italic text-cid-emerald">ID</em>
          </span>
          <span className="font-normal text-cid-muted">· Hotel Check-In, Simplified</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="tel:+919495951442" className="hover:text-cid-emerald transition-colors">+91 9495951442</a>
          <span>·</span>
          <a href="mailto:info@checkinid.com" className="hover:text-cid-emerald transition-colors">info@checkinid.com</a>
          <span className="hidden sm:inline">·</span>
          <a href="https://www.checkinid.com" target="_blank" rel="noreferrer" className="hidden sm:inline hover:text-cid-emerald transition-colors">www.checkinid.com</a>
        </div>
      </footer>
    </section>
  );
});

export default ContactSection;
