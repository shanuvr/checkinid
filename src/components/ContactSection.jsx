/* Floor 04 — Clean, Balanced Soft-Shadow Contact & Demo Section for Check-InID.
   Pure Tailwind CSS v4 + GSAP.
   Spacious two-column layout with crisp, compact inputs and Check-InID's
   oceanic navy (#041c2c) & emerald (#059669 / #10b981) palette. */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckInIdMark } from "./CheckInIdLogo";

gsap.registerPlugin(ScrollTrigger);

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

export function ContactSection() {
  const sectionRef = useRef(null);
  const bodyRef = useRef(null);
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
      className="relative w-full min-h-[100svh] flex flex-col justify-between text-cid-navy font-sans antialiased px-4 sm:px-8 md:pr-24 lg:pr-28 pt-[calc(56px+env(safe-area-inset-top,0px))] md:pt-14 pb-[calc(74px+env(safe-area-inset-bottom,0px))] md:pb-6 overflow-hidden border-t border-cid-navy/6"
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
              className="p-0.5 rounded-full grid grid-cols-2 shrink-0"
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
                    className={`h-7 px-3 rounded-full text-[11.5px] font-semibold cursor-pointer transition-all duration-200 ${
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
                    placeholder="Arjun Mehta"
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
                    placeholder="+91 98765 43210"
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
                    placeholder="e.g. JOYS Stay"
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
}

export default ContactSection;
