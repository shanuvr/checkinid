/* Floor 01 — Live Animated "Before vs. After" Check-In Comparison.
   Pure Tailwind CSS + GSAP + our cohesive GuestCharacter SVGs.
   Show, don't tell:
   - Left stage (Without Check-InID): crowded line of tiny travelers stuck waiting
     behind a slow paper register desk — barely moving, fidgeting impatiently.
   - Right stage (With Check-InID): travelers scan fast, pop a green checkmark,
     and breeze straight through to their room continuously. */
import { memo, useEffect, useRef } from "react";
import gsap from "gsap";
import { GuestCharacter } from "./ReceptionCharacters";

const SLOW_QUEUE = [
  { id: "s1", idx: 0, x: 14 },
  { id: "s2", idx: 1, x: 27 },
  { id: "s3", idx: 2, x: 40 },
  { id: "s4", idx: 3, x: 53 },
  { id: "s5", idx: 4, x: 66 },
];

const FAST_FLOW = [
  { id: "f1", idx: 1 },
  { id: "f2", idx: 2 },
  { id: "f3", idx: 0 },
  { id: "f4", idx: 5 },
];

export const ComparisonSection = memo(function ComparisonSection({ entered = true }) {
  const sectionRef = useRef(null);
  const fastGuestsRef = useRef([]);
  const fastBadgesRef = useRef([]);
  const slowGuestsRef = useRef([]);
  const qrStandeeRef = useRef(null);

  // Crisp GSAP editorial text-reveal whenever Floor 01 is entered (never reverts mid-scroll toward 02)
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || !entered) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.25 });

      tl.fromTo(
        ".cmp-rule",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.55, transformOrigin: "center center", clearProps: "transform" },
        0
      );
      tl.fromTo(
        ".cmp-eyebrow-txt",
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.5, clearProps: "opacity,transform" },
        0.05
      );
      tl.fromTo(
        ".cmp-word",
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          ease: "expo.out",
          stagger: 0.06,
          clearProps: "transform,opacity",
        },
        0.1
      );
      tl.fromTo(
        ".cmp-caption",
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.12, clearProps: "transform,opacity" },
        0.38
      );
    }, root);

    return () => ctx.revert();
  }, [entered]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const anims = [];
    const fastTimelines = [];
    const firstFast = fastGuestsRef.current[0];
    const laneEl = firstFast?.parentElement || root;
    let laneW = laneEl.clientWidth || root.clientWidth || 600;
    let guestW = firstFast?.offsetWidth || 90;
    let qrCenterX = laneW * 0.4;
    let qrHalfW = 18;
    const measureLane = () => {
      const nextLaneW = laneEl.clientWidth || root.clientWidth || laneW || 600;
      const nextGuestW = fastGuestsRef.current[0]?.offsetWidth || guestW || 90;
      const qrEl = qrStandeeRef.current;
      const nextQrCenterX = qrEl ? qrEl.offsetLeft : nextLaneW * 0.4;
      const nextQrHalfW = qrEl ? qrEl.offsetWidth / 2 : 18;
      const changed =
        Math.abs(nextLaneW - laneW) > 1 ||
        Math.abs(nextGuestW - guestW) > 1 ||
        Math.abs(nextQrCenterX - qrCenterX) > 1;
      laneW = nextLaneW;
      guestW = nextGuestW;
      qrCenterX = nextQrCenterX;
      qrHalfW = nextQrHalfW;
      if (changed) {
        fastTimelines.forEach((tl) => {
          const prog = tl.progress();
          tl.invalidate().progress(prog);
        });
      }
    };
    measureLane();
    const laneRO =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measureLane) : null;
    laneRO?.observe(laneEl);

    const ctx = gsap.context(() => {
      /* 1. LEFT STAGE (Slow paper queue): gentle impatient fidgeting & slow sigh bob */
      slowGuestsRef.current.forEach((el, i) => {
        if (!el) return;
        anims.push(
          gsap.to(el, {
            y: i === 4 ? -3 : -1.8,
            rotation: i % 2 === 0 ? 1.4 : -1.4,
            duration: 0.55 + (i % 3) * 0.22,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.16,
          })
        );
      });

      // Slow paper desk stamp/stack pulse
      anims.push(
        gsap.to(".slow-paper", {
          y: -2.5,
          rotation: 2,
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        })
      );

      // Tiny impatient clock hand slowly ticking
      anims.push(
        gsap.to(".slow-hand", {
          rotation: 360,
          svgOrigin: "12 12",
          duration: 6,
          repeat: -1,
          ease: "none",
        })
      );

      // Subtle floating "Still waiting..." bubble drift
      anims.push(
        gsap.to(".slow-bubble", {
          y: -3,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      );

      /* 2. RIGHT STAGE (Calm Check-InID flow): walk to QR -> stop & scan -> ✓ -> room! */
      const LOOP_DUR = 10.0;
      const STAGGER = LOOP_DUR / FAST_FLOW.length;
      const startX = () => -guestW - 16;
      // Align the guest's outstretched right hand & phone directly with the QR standee
      const stopX = () => qrCenterX - guestW * 0.82 - qrHalfW * 0.6;
      const exitX = () => laneW + 16;

      fastGuestsRef.current.forEach((el, i) => {
        if (!el) return;
        const badge = fastBadgesRef.current[i];

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0,
        });

        // 1. Walk steadily in from the left and stop cleanly right in front of the QR standee
        tl.fromTo(
          el,
          { x: startX, y: 0 },
          { x: stopX, duration: 2.1, ease: "none" },
          0
        );
        tl.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power1.out" },
          0
        );

        // 2. Brief full stop at the QR standee while scanning phone
        tl.to(el, { duration: 0.42 });

        // 3. Verified! Gentle happy hop + emerald checkmark pop right at the QR standee
        tl.to(el, { y: -6, duration: 0.2, ease: "power2.out" });
        if (badge) {
          tl.fromTo(
            badge,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.26, ease: "back.out(2)" },
            "<"
          );
        }
        tl.to(el, { y: 0, duration: 0.22, ease: "bounce.out" });

        // 4. Short smiling pause so the verified badge reads clearly before departing
        tl.to(el, { duration: 0.45 });

        // 5. Walk briskly and evenly past the QR standee toward their room (no pile-up!)
        tl.to(el, {
          x: exitX,
          duration: 3.0,
          ease: "none",
        });
        tl.to(el, { opacity: 0, duration: 0.45, ease: "power1.in" }, "-=0.45");

        if (badge) {
          tl.set(badge, { scale: 0, opacity: 0 });
        }

        // Keep exact 2.5s spacing across all 4 guests so only one scans at a time
        const used = tl.duration();
        if (used < LOOP_DUR) {
          tl.to({}, { duration: LOOP_DUR - used });
        }

        tl.progress((i * STAGGER) / LOOP_DUR);
        fastTimelines.push(tl);
        anims.push(tl);
      });

      // Soft pulsing glow on the Check-InID QR scanner hub
      anims.push(
        gsap.to(".fast-qr-ring", {
          scale: 1.45,
          opacity: 0,
          duration: 1.5,
          repeat: -1,
          ease: "power2.out",
        })
      );
    }, root);

    // Pause every looping animation until Floor 01 is actually on screen.
    anims.forEach((a) => a.pause());

    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = Boolean(entries[0]?.isIntersecting);
          anims.forEach((a) => (visible ? a.resume() : a.pause()));
        },
        { threshold: 0.01 }
      );
      observer.observe(root);
    } else {
      anims.forEach((a) => a.resume());
    }

    return () => {
      observer?.disconnect();
      laneRO?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="comparison"
      ref={sectionRef}
      className="relative w-full h-viewport flex flex-col justify-center bg-cid-bg text-cid-navy font-sans px-3.5 sm:px-8 pt-[calc(24px+env(safe-area-inset-top,0px))] sm:pt-[max(14px,env(safe-area-inset-top,14px))] pb-[calc(14px+env(safe-area-inset-bottom,0px))] sm:pb-[calc(18px+env(safe-area-inset-bottom,0px))] overflow-hidden border-t border-cid-navy/6"
      style={{
        background:
          "radial-gradient(ellipse 52% 45% at 85% 20%, rgba(167,243,208,.22), transparent 70%), radial-gradient(ellipse 48% 42% at 15% 85%, rgba(244,241,236,.78), transparent 70%), #f8fffe",
      }}
      aria-label="Before and After Check-InID"
    >
        <div className="max-w-[1180px] w-full mx-auto flex flex-col gap-2.5 sm:gap-7">
          {/* Clean Minimal Editorial Header */}
              <div className="cmp-enter text-center px-10 sm:px-0">
                <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3 text-[9.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-cid-navy">
                  <span className="cmp-rule w-5 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
                  <span className="cmp-eyebrow-txt">01 · Before &amp; After</span>
                  <span className="cmp-rule w-5 sm:w-9 h-[2px] rounded bg-cid-emerald-bright" aria-hidden="true" />
                </div>
                  <h2 className="mt-1 sm:mt-2 font-serif text-[clamp(22px,6vw,26px)] sm:text-[clamp(26px,min(4.6vw,6.2vh),52px)] leading-[1.06] sm:leading-[1.04] tracking-[-0.03em] sm:tracking-[-0.032em] font-semibold text-cid-navy">
                    <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                      <span className="cmp-word inline-block">From</span>{" "}
                      <span className="cmp-word inline-block">waiting</span>{" "}
                      <span className="cmp-word inline-block">lines</span>{" "}
                      <span className="cmp-word inline-block">to</span>
                    </span>{" "}
                    <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                      <em className="italic text-cid-emerald">
                        <span className="cmp-word inline-block">walk</span>{" "}
                        <span className="cmp-word inline-block">right</span>{" "}
                        <span className="cmp-word inline-block">in.</span>
                      </em>
                    </span>
                  </h2>
              </div>

              {/* Live Side-by-Side Animated Stages (Stacked cleanly on mobile so BOTH animate live!) */}
                <div className="cmp-enter grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-6 items-stretch">
                  {/* LEFT STAGE: WITHOUT CHECK-INID (Crowded, stuck waiting queue) */}
                    <div className="relative rounded-2xl sm:rounded-3xl bg-[#f3efe8] border border-cid-navy/10 overflow-hidden flex flex-col shadow-[0_18px_40px_-28px_rgba(4,28,44,.22)]">
                      {/* Stage top bar */}
                          <div className="px-3.5 sm:px-6 pt-2.5 sm:pt-5 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[9.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-cid-muted">
                              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-400" aria-hidden="true" />
                              Without Check-InID
                            </span>
                                <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/80 border border-cid-navy/10 text-[9.5px] sm:text-[10.5px] font-semibold text-slate-600">
                                  <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.2" />
                                    <path className="slow-hand" d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                                  </svg>
                                  Slow Queue
                                </span>
                              </div>

                              {/* Animated lobby floor scene */}
                                <div className="relative h-[126px] sm:h-[245px] lg:h-[275px] w-full overflow-hidden">
                                  {/* Subtle impatient status bubble */}
                                    <div className="slow-bubble absolute left-[16%] sm:left-[22%] top-[10%] sm:top-[20%] z-[4] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/90 border border-cid-navy/10 text-[9px] sm:text-[10.5px] font-semibold text-slate-600 shadow-sm">
                                      Still waiting…
                                    </div>

                                    {/* Ground line */}
                                    <div className="absolute inset-x-0 bottom-0 h-4 sm:h-7 bg-gradient-to-b from-cid-navy/[0.04] to-cid-navy/[0.09] border-t border-cid-navy/10" />

                                    {/* 5 Tiny characters stuck waiting in line */}
                                    {SLOW_QUEUE.map((g, i) => (
                                      <div
                                        key={g.id}
                                        ref={(el) => {
                                          slowGuestsRef.current[i] = el;
                                        }}
                                        className="absolute bottom-[11px] sm:bottom-[20px] w-[42px] sm:w-[74px] lg:w-[82px] aspect-[110/156] -translate-x-1/2 grayscale-[0.45] opacity-90"
                                        style={{ left: `${g.x}%`, zIndex: 10 - i }}
                                        aria-hidden="true"
                                      >
                                        <GuestCharacter index={g.idx} />
                                      </div>
                                    ))}

                                    {/* Cluttered paper register counter blocking the right end */}
                                      <div className="absolute right-[5%] sm:right-[7%] bottom-[12px] sm:bottom-[24px] w-[46px] sm:w-[70px] flex flex-col items-center z-[12]" aria-hidden="true">
                                        {/* Stack of paper forms */}
                                        <div className="slow-paper mb-0.5 flex flex-col items-center">
                                          <div className="w-6 sm:w-9 h-2.5 sm:h-4 rounded-[2px] bg-white border border-slate-300 shadow-xs rotate-[-4deg]" />
                                          <div className="w-7 sm:w-10 h-2 sm:h-3 rounded-[2px] bg-[#faf8f4] border border-slate-300 -mt-1.5 rotate-[3deg]" />
                                        </div>
                                        {/* Counter block */}
                                            <div className="w-full h-9 sm:h-16 rounded-t-md bg-slate-600 border-t-[4px] sm:border-t-[5px] border-[#dfd8cc] flex items-center justify-center">
                                              <span className="text-[6.5px] sm:text-[8px] font-mono uppercase tracking-wider text-white/65">
                                                Forms
                                              </span>
                                            </div>
                                        </div>
                                      </div>

                                      {/* Clean 1-line caption */}
                                          <div className="cmp-caption px-3.5 sm:px-6 py-2 sm:py-4 bg-white/55 border-t border-cid-navy/8">
                                            <p className="text-[11px] sm:text-[13.5px] leading-[1.35] font-medium text-cid-ink/80">
                                              Paper forms, ID photocopies, manual typing, and tired lobby queues.
                                            </p>
                                          </div>
                                      </div>

                                      {/* RIGHT STAGE: WITH CHECK-INID (Fast, effortless contactless flow) */}
                                        <div className="relative rounded-2xl sm:rounded-3xl bg-cid-navy text-white border border-white/10 overflow-hidden flex flex-col shadow-[0_28px_60px_-28px_rgba(4,28,44,.55)]">
                                          <div
                                            className="absolute -right-20 -top-20 w-64 h-64 rounded-full pointer-events-none opacity-35"
                                            style={{
                                              background:
                                                "radial-gradient(circle, rgba(16,185,129,.55) 0%, transparent 70%)",
                                            }}
                                            aria-hidden="true"
                                          />

                                          {/* Stage top bar */}
                                              <div className="relative z-[2] px-3.5 sm:px-6 pt-2.5 sm:pt-5 flex items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[9.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6ee7b7]">
                                                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cid-emerald-bright shadow-[0_0_8px_rgba(16,185,129,.85)]" aria-hidden="true" />
                                                  With Check-InID
                                                </span>
                                                  <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-cid-emerald-bright/15 border border-cid-emerald-bright/30 text-[9.5px] sm:text-[10.5px] font-semibold text-[#a7f3d0]">
                                                    Fast &amp; Calm ✓
                                                  </span>
                                              </div>

                                              {/* Animated contactless check-in lane */}
                                                <div className="relative h-[126px] sm:h-[245px] lg:h-[275px] w-full overflow-hidden">
                                                  {/* Ground line */}
                                                  <div className="absolute inset-x-0 bottom-0 h-4 sm:h-7 bg-gradient-to-b from-cid-emerald-bright/[0.08] to-cid-emerald-bright/[0.16] border-t border-cid-emerald-bright/25" />

                                                  {/* Center subtle QR Scan checkpoint standee */}
                                                  <div
                                                    ref={qrStandeeRef}
                                                    className="absolute left-[40%] -translate-x-1/2 bottom-[12px] sm:bottom-[24px] z-[2] flex flex-col items-center pointer-events-none"
                                                    aria-hidden="true"
                                                  >
                                                          <div className="relative grid place-items-center mb-1">
                                                            <span className="fast-qr-ring absolute w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-cid-emerald-bright/70" />
                                                            <div className="w-6 h-6 sm:w-9 sm:h-9 rounded-lg bg-white border-[1.5px] border-cid-emerald-bright grid place-items-center shadow-[0_0_18px_rgba(16,185,129,.45)]">
                                                              <div className="grid grid-cols-2 gap-[2px] w-3 h-3 sm:w-4 sm:h-4">
                                                                <i className="rounded-[1px] bg-cid-navy" />
                                                                <i className="rounded-[1px] bg-cid-emerald-bright" />
                                                                <i className="rounded-[1px] bg-cid-emerald-bright" />
                                                                <i className="rounded-[1px] bg-cid-navy" />
                                                              </div>
                                                            </div>
                                                          </div>
                                                          <div className="w-1 h-5 sm:h-10 rounded-full bg-cid-emerald-bright/45" />
                                                        </div>

                                                        {/* Arrow cue toward room on right */}
                                                        <span
                                                          className="absolute right-3.5 sm:right-6 top-[22%] sm:top-1/2 sm:-translate-y-1/2 font-mono text-[8.5px] sm:text-[10.5px] tracking-[0.12em] uppercase text-[#a7f3d0]/70"
                                                          aria-hidden="true"
                                                        >
                                                          To Room →
                                                        </span>

                                                        {/* Tiny characters gliding through effortlessly with emerald ✓ badge */}
                                                        {FAST_FLOW.map((g, i) => (
                                                          <div
                                                            key={g.id}
                                                            ref={(el) => {
                                                              fastGuestsRef.current[i] = el;
                                                            }}
                                                            className="absolute left-0 bottom-[11px] sm:bottom-[20px] w-[44px] sm:w-[78px] lg:w-[86px] aspect-[110/156] z-[5] will-change-transform"
                                                            aria-hidden="true"
                                                          >
                                                            <span
                                                              ref={(el) => {
                                                                fastBadgesRef.current[i] = el;
                                                              }}
                                                              className="absolute -top-2 right-0.5 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-cid-emerald-bright text-white grid place-items-center text-[9px] sm:text-[12px] font-bold shadow-[0_0_0_2px_#041c2c,0_6px_14px_rgba(16,185,129,.65)] opacity-0"
                                                            >
                                                              ✓
                                                            </span>
                                                            <GuestCharacter index={g.idx} />
                                                          </div>
                                                        ))}
                                                      </div>

                                                      {/* Clean 1-line caption */}
                                                          <div className="cmp-caption relative z-[2] px-3.5 sm:px-6 py-2 sm:py-4 bg-white/[0.05] border-t border-white/10">
                                                            <p className="text-[11px] sm:text-[13.5px] leading-[1.35] font-medium text-white/85">
                                                              Zero-app scan, 1-click approve, and remembered next visit{" "}
                                                              <span className="text-[#a7f3d0]/80">(where permitted).</span>
                                                            </p>
                                                          </div>
                                                  </div>
                                                  </div>
                                                </div>
                                              </section>
                                              );
});

export default ComparisonSection;
