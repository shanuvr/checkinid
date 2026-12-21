/* Boutique hotel elevator (lift) components for Check-InID — pure Tailwind CSS:
   1. ElevatorPreloader: Initial 3s descending arrival (3 -> 2 -> 1 -> L).
   2. ElevatorTransition: Fast floor-to-floor lift ride when navigating via header links. */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CheckInIdMark } from "./CheckInIdLogo";

const FLOORS = ["3", "2", "1", "L"];

const MOTION_BANDS_BG = {
  background:
    "repeating-linear-gradient(180deg, transparent 0px, transparent 110px, rgba(167,243,208,.028) 140px, transparent 175px)",
};

const SEAM_BG = {
  background:
    "linear-gradient(90deg, rgba(248,255,254,0) 0%, rgba(167,243,208,.35) 50%, rgba(248,255,254,0) 100%)",
};

const HUB_BASE_CLASS =
  "pl-hub absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] flex flex-col items-center gap-[clamp(12px,2vh,16px)] w-[clamp(228px,76vw,292px)] px-[clamp(20px,4vw,26px)] pt-[clamp(20px,3vh,26px)] pb-[clamp(18px,2.6vh,22px)] rounded-[clamp(16px,2.4vh,20px)] bg-cid-navy-deep/90 border backdrop-blur-md transition-[border-color,box-shadow] duration-300";

export function ElevatorPreloader({ onRevealStart, onComplete }) {
  const rootRef = useRef(null);
  const [floor, setFloor] = useState(FLOORS[0]);
  const [arrived, setArrived] = useState(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced =
      !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onRevealStart?.();
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const arrowLoop = gsap.fromTo(
        ".pl-arrow",
        { y: -7, opacity: 0.4 },
        { y: 7, opacity: 1, duration: 0.55, ease: "power1.inOut", repeat: -1 }
      );

      const motionLoop = gsap.to(".pl-motion", {
        yPercent: -18,
        duration: 1.9,
        ease: "none",
      });

      const tl = gsap.timeline();

      tl.from(".pl-hub", {
        opacity: 0,
        scale: 0.94,
        duration: 0.35,
        ease: "power2.out",
      });

      tl.to(".pl-bar i", { scaleX: 1, duration: 1.75, ease: "power1.inOut" }, 0.05);

      const stepTimes = [0.58, 1.14, 1.7];
      stepTimes.forEach((time, idx) => {
        tl.call(
          () => {
            const nextFloor = FLOORS[idx + 1];
            setFloor(nextFloor);
            if (nextFloor === "L") {
              setArrived(true);
              arrowLoop.kill();
              gsap.to(".pl-motion", { opacity: 0, duration: 0.35, ease: "power2.out" });
              motionLoop.pause();
            }
            gsap.fromTo(
              ".pl-floor",
              { yPercent: -105, opacity: 0.35 },
              { yPercent: 0, opacity: 1, duration: 0.28, ease: "power3.out" }
            );
          },
          [],
          time
        );
      });

      tl.to(".pl-hub", { opacity: 0, scale: 0.95, duration: 0.32, ease: "power2.in" }, 2.12);
      tl.call(() => setOpening(true), [], 2.18);
      tl.to(".pl-seam", { opacity: 1, scaleX: 1.2, duration: 0.45, ease: "power2.out" }, 2.18);
      tl.to(".pl-door.left", { xPercent: -102, duration: 0.9, ease: "expo.inOut" }, 2.22);
      tl.to(".pl-door.right", { xPercent: 102, duration: 0.9, ease: "expo.inOut" }, 2.22);
      tl.to(".pl-seam", { opacity: 0, duration: 0.45, ease: "power2.in" }, 2.6);
      tl.call(() => onRevealStart?.(), [], 3.15);
      tl.call(() => onComplete?.(), [], 3.25);
    }, root);

    return () => ctx.revert();
  }, [onRevealStart, onComplete]);

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 h-screen h-[100svh] z-[9999] overflow-hidden font-sans antialiased ${opening ? "pointer-events-none" : "pointer-events-auto"
        }`}
      role="status"
      aria-label="Descending to Check-InID lobby"
    >
      <div
        className="pl-door left cid-brushed-door absolute inset-y-0 left-0 w-[50.2%] overflow-hidden will-change-transform border-r border-cid-emerald-bright/22"
        aria-hidden="true"
      >
        <div className="pl-motion absolute inset-x-0 -inset-y-[40%] pointer-events-none will-change-[transform,opacity]" style={MOTION_BANDS_BG} />
      </div>
      <div
        className="pl-door right cid-brushed-door absolute inset-y-0 right-0 w-[50.2%] overflow-hidden will-change-transform border-l border-cid-emerald-bright/22"
        aria-hidden="true"
      >
        <div className="pl-motion absolute inset-x-0 -inset-y-[40%] pointer-events-none will-change-[transform,opacity]" style={MOTION_BANDS_BG} />
      </div>
      <div
        className="pl-seam absolute left-1/2 inset-y-0 w-[clamp(90px,14vw,160px)] -translate-x-1/2 scale-x-0 opacity-0 pointer-events-none"
        style={SEAM_BG}
        aria-hidden="true"
      />

      <div
        className={`${HUB_BASE_CLASS} ${arrived
            ? "border-cid-emerald-bright/55 shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_0_42px_-10px_rgba(16,185,129,.52),0_24px_60px_-20px_rgba(0,0,0,.65)]"
            : "border-[#a7f3d0]/16 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_24px_60px_-20px_rgba(0,0,0,.65)]"
          }`}
      >
        <div className="inline-flex items-center gap-2 text-[clamp(15.5px,2.2vh,18px)] font-bold tracking-[-0.02em] text-cid-bg">
          <CheckInIdMark size={24} />
          <span>
            Check-In<em className="not-italic text-cid-emerald-bright">ID</em>
          </span>
        </div>

        <div className="flex items-center justify-center gap-[clamp(10px,2vw,14px)] min-h-[clamp(54px,8.5vh,68px)]">
          <div className="w-[clamp(22px,3.2vh,26px)] h-[clamp(28px,4vh,34px)] grid place-items-center overflow-hidden" aria-hidden="true">
            {arrived ? (
              <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] shadow-[0_0_14px_rgba(16,185,129,.85)]" />
            ) : (
              <span className="pl-arrow grid place-items-center text-cid-emerald-bright will-change-[transform,opacity]">
                <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                  <path
                    d="M10 3v15m0 0-5.5-5.5M10 18l5.5-5.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            )}
          </div>
          <div className="overflow-hidden h-[clamp(52px,8vh,64px)] min-w-[1.15ch] grid place-items-center">
            <span
              className={`pl-floor block font-mono text-[clamp(46px,7.4vh,58px)] font-medium leading-none tracking-[-0.04em] text-center will-change-[transform,opacity] transition-[color,text-shadow] duration-250 ${arrived
                  ? "text-[#34d399] [text-shadow:0_0_24px_rgba(16,185,129,.65)]"
                  : "text-cid-bg"
                }`}
            >
              {floor}
            </span>
          </div>
        </div>

        <div
          className={`text-[clamp(9.5px,1.35vh,11px)] font-semibold tracking-[0.2em] uppercase text-center transition-colors duration-250 ${arrived ? "text-[#a7f3d0]" : "text-cid-bg/55"
            }`}
        >
          {arrived ? "Lobby · Check-In" : "Arriving"}
        </div>

        <div className="pl-bar w-full h-[2px] rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
          <i className="block w-full h-full bg-gradient-to-r from-cid-teal via-cid-emerald-bright to-[#6ee7b7] scale-x-0 origin-left" />
        </div>
      </div>
    </div>
  );
}

/* Crisp floor-to-floor lift transition triggered when clicking nav links */
export function ElevatorTransition({
  floorCode = "01",
  floorLabel = "How It Works",
  direction = "up",
  onMidpoint,
  onComplete,
}) {
  const rootRef = useRef(null);
  const onMidpointRef = useRef(onMidpoint);
  const onCompleteRef = useRef(onComplete);
  const [arrived, setArrived] = useState(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    onMidpointRef.current = onMidpoint;
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced =
      !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onMidpointRef.current?.();
      onCompleteRef.current?.();
      return;
    }

    const isUp = direction === "up";
    const ctx = gsap.context(() => {
      gsap.set(".pl-door.left", { xPercent: -102 });
      gsap.set(".pl-door.right", { xPercent: 102 });
      gsap.set(".pl-hub", { opacity: 0, scale: 0.94 });

      const tl = gsap.timeline();

      tl.to(".pl-door.left", { xPercent: 0, duration: 0.48, ease: "expo.inOut" }, 0);
      tl.to(".pl-door.right", { xPercent: 0, duration: 0.48, ease: "expo.inOut" }, 0);
      tl.to(".pl-hub", { opacity: 1, scale: 1, duration: 0.24, ease: "power2.out" }, 0.36);
      tl.to(".pl-motion", { yPercent: isUp ? 16 : -16, duration: 0.85, ease: "none" }, 0.38);
      tl.to(".pl-bar i", { scaleX: 1, duration: 0.72, ease: "power1.inOut" }, 0.38);

      const arrowLoop = gsap.fromTo(
        ".pl-arrow",
        { y: isUp ? 6 : -6, opacity: 0.4 },
        { y: isUp ? -6 : 6, opacity: 1, duration: 0.38, ease: "power1.inOut", repeat: 2 }
      );

      tl.call(() => onMidpointRef.current?.(), [], 0.56);

      tl.call(
        () => {
          arrowLoop.kill();
          setArrived(true);
        },
        [],
        1.1
      );
      tl.fromTo(
        ".pl-floor",
        { yPercent: isUp ? 80 : -80, opacity: 0.4 },
        { yPercent: 0, opacity: 1, duration: 0.24, ease: "power3.out" },
        1.1
      );

      tl.to(".pl-hub", { opacity: 0, scale: 0.95, duration: 0.24, ease: "power2.in" }, 1.42);
      tl.call(() => setOpening(true), [], 1.46);
      tl.to(".pl-seam", { opacity: 1, scaleX: 1.2, duration: 0.32, ease: "power2.out" }, 1.46);
      tl.to(".pl-door.left", { xPercent: -102, duration: 0.68, ease: "expo.inOut" }, 1.48);
      tl.to(".pl-door.right", { xPercent: 102, duration: 0.68, ease: "expo.inOut" }, 1.48);
      tl.to(".pl-seam", { opacity: 0, duration: 0.35, ease: "power2.in" }, 1.75);
      tl.call(() => onCompleteRef.current?.(), [], 2.2);
    }, root);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 h-screen h-[100svh] z-[9999] overflow-hidden font-sans antialiased ${opening ? "pointer-events-none" : "pointer-events-auto"
        }`}
      role="status"
      aria-label={`Heading to floor ${floorCode} ${floorLabel}`}
    >
      <div
        className="pl-door left cid-brushed-door absolute inset-y-0 left-0 w-[50.2%] overflow-hidden will-change-transform border-r border-cid-emerald-bright/22"
        aria-hidden="true"
      >
        <div className="pl-motion absolute inset-x-0 -inset-y-[40%] pointer-events-none will-change-[transform,opacity]" style={MOTION_BANDS_BG} />
      </div>
      <div
        className="pl-door right cid-brushed-door absolute inset-y-0 right-0 w-[50.2%] overflow-hidden will-change-transform border-l border-cid-emerald-bright/22"
        aria-hidden="true"
      >
        <div className="pl-motion absolute inset-x-0 -inset-y-[40%] pointer-events-none will-change-[transform,opacity]" style={MOTION_BANDS_BG} />
      </div>
      <div
        className="pl-seam absolute left-1/2 inset-y-0 w-[clamp(90px,14vw,160px)] -translate-x-1/2 scale-x-0 opacity-0 pointer-events-none"
        style={SEAM_BG}
        aria-hidden="true"
      />

      <div
        className={`${HUB_BASE_CLASS} ${arrived
            ? "border-cid-emerald-bright/55 shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_0_42px_-10px_rgba(16,185,129,.52),0_24px_60px_-20px_rgba(0,0,0,.65)]"
            : "border-[#a7f3d0]/16 shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_24px_60px_-20px_rgba(0,0,0,.65)]"
          }`}
      >
        <div className="inline-flex items-center gap-2 text-[clamp(15.5px,2.2vh,18px)] font-bold tracking-[-0.02em] text-cid-bg">
          <CheckInIdMark size={24} />
          <span>
            Check-In<em className="not-italic text-cid-emerald-bright">ID</em>
          </span>
        </div>

        <div className="flex items-center justify-center gap-[clamp(10px,2vw,14px)] min-h-[clamp(54px,8.5vh,68px)]">
          <div className="w-[clamp(22px,3.2vh,26px)] h-[clamp(28px,4vh,34px)] grid place-items-center overflow-hidden" aria-hidden="true">
            {arrived ? (
              <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] shadow-[0_0_14px_rgba(16,185,129,.85)]" />
            ) : (
              <span className="pl-arrow grid place-items-center text-cid-emerald-bright will-change-[transform,opacity]">
                <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                  {direction === "up" ? (
                    <path
                      d="M10 19V4m0 0-5.5 5.5M10 4l5.5 5.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M10 3v15m0 0-5.5-5.5M10 18l5.5-5.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </span>
            )}
          </div>
          <div className="overflow-hidden h-[clamp(52px,8vh,64px)] min-w-[1.15ch] grid place-items-center">
            <span
              className={`pl-floor block font-mono text-[clamp(46px,7.4vh,58px)] font-medium leading-none tracking-[-0.04em] text-center will-change-[transform,opacity] transition-[color,text-shadow] duration-250 ${arrived
                  ? "text-[#34d399] [text-shadow:0_0_24px_rgba(16,185,129,.65)]"
                  : "text-cid-bg"
                }`}
            >
              {floorCode}
            </span>
          </div>
        </div>

        <div
          className={`text-[clamp(9.5px,1.35vh,11px)] font-semibold tracking-[0.2em] uppercase text-center transition-colors duration-250 ${arrived ? "text-[#a7f3d0]" : "text-cid-bg/55"
            }`}
        >
          {arrived ? floorLabel : `Heading to ${floorLabel}`}
        </div>

        <div className="pl-bar w-full h-[2px] rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
          <i className="block w-full h-full bg-gradient-to-r from-cid-teal via-cid-emerald-bright to-[#6ee7b7] scale-x-0 origin-left" />
        </div>
      </div>
    </div>
  );
}

export default ElevatorPreloader;
