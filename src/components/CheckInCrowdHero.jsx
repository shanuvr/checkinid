/* Check-InID interactive hero: travelers arrive in a calm queue on the left side of a
   boutique hotel reception desk with a Check-InID QR standee. When checked in, a digital
   pass arcs from the beacon to the front guest, they receive their emerald verified badge,
   and smoothly stroll past the desk to their room while the line steps forward. */
import { memo, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { CheckInIdLogo, CheckInIdMark } from "./CheckInIdLogo";
import {
  GuestCharacter,
  BackgroundWalkerSVG,
  ReceptionDeskScene,
  HotelElevatorBack,
  HotelElevatorFront,
} from "./ReceptionCharacters";

const GUEST_TYPE_COUNT = 6;

const DEFAULT_DATA = [
  {
    tag: "Returning",
    tc: "route",
    signal: "Welcome back, Arjun Mehta",
    lab: "Profile Found",
    line: "OTP received · Checked in",
    rtag: "Room 304",
    rc: "route",
    reply: "Checked in with 1 tap",
  },
  {
    tag: "OTP",
    tc: "plain",
    signal: "Meera Nair verified phone",
    lab: "OTP Received",
    line: "Saved family details ready",
    rtag: "Checked In",
    rc: "route",
    reply: "3 guests · 1-tap check-in",
  },
  {
    tag: "1-Tap",
    tc: "route",
    signal: "Rohan opened WhatsApp link",
    lab: "Existing Guest",
    line: "ID on file · Verify & confirm",
    rtag: "Approved",
    rc: "route",
    reply: "Straight to Room 208",
  },
  {
    tag: "Family",
    tc: "caution",
    signal: "Priya & family scanned QR",
    lab: "One Flow",
    line: "All members added together",
    rtag: "Ready",
    rc: "route",
    reply: "Room & Wi-Fi unlocked",
  },
  {
    tag: "Checkout",
    tc: "caution",
    signal: "Vikram tapped self-checkout",
    lab: "1-Tap Done",
    line: "Digital invoice & UPI settled",
    rtag: "Complete",
    rc: "route",
    reply: "Thanks for staying!",
  },
];

/* Balanced hospitality scene: 2 calmly spaced arriving guests on the left &
   1 verified guest strolling smoothly toward the lift on the right. */
const INITIAL_GUESTS = [
  { id: 1, compIdx: 1, role: "queue", slot: 0 }, // Woman with sand suitcase & phone (front)
  { id: 2, compIdx: 2, role: "queue", slot: 1 }, // Family (parent + child)
  { id: 3, compIdx: 4, role: "leaving", initialX: 73 }, // Verified guest heading to lift
];

const GREETINGS = [
  "Welcome in!",
  "Enjoy your stay!",
  "All set · Room 304",
  "Have a lovely stay!",
];


export const CheckInCrowdHero = memo(function CheckInCrowdHero({
  data = DEFAULT_DATA,
  demoHref = "#contact",
  howItWorksHref = "#how-it-works",
  startReveal = true,
  isActive = true,
  onHowItWorks,
  onFeatures,
  onContact,
  onModalChange,
  className = "",
}) {
  const rootRef = useRef(null);
  const guestElsRef = useRef({});
  const bgElsRef = useRef([]);
  const isActiveRef = useRef(isActive);
  const loopControlRef = useRef(null);
  const [guests, setGuests] = useState(INITIAL_GUESTS);
  const [videoOpen, setVideoOpen] = useState(false);
  const visualActive = isActive && !videoOpen;

  useEffect(() => {
    isActiveRef.current = visualActive;
    if (visualActive) {
      loopControlRef.current?.start();
    } else {
      loopControlRef.current?.stop();
    }
  }, [visualActive]);

  useEffect(() => {
    onModalChange?.(videoOpen);
    if (!videoOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [videoOpen, onModalChange]);

  useEffect(() => {
    return () => onModalChange?.(false);
  }, [onModalChange]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const $ = (s) => root.querySelector(s);
    const frozen =
      !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fx = $(".fx");
    const g = fx.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2);

    let W = root.clientWidth;
    let H = root.clientHeight;
    let BX = W / 2;
    let BY = 380;
    let liftX = 88;
    let hasLift = W >= 640;
    let guestW = 100;
    let guestTop = 0;
    let guestH = 150;
    let bgW = 68;

    let disposed = false;
    const measure = () => {
      if (disposed) return;
      W = root.clientWidth;
      H = root.clientHeight;
      hasLift = W >= 640;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rRect = root.getBoundingClientRect();
      const bEl = $(".beacon");
      if (bEl) {
        const bRect = bEl.getBoundingClientRect();
        BX = bRect.left - rRect.left + bRect.width / 2;
        BY = bRect.top - rRect.top + bRect.height / 2;
      }
      const lEl = $(".elevator-back");
      if (lEl && hasLift) {
        const lRect = lEl.getBoundingClientRect();
        liftX = ((lRect.left - rRect.left + lRect.width / 2) / W) * 100;
      }
      // Cache fixed character dimensions in root coordinates so the 60fps loop never reads layout.
      const stageEl = $(".guests-layer");
      const stageTop = stageEl ? stageEl.getBoundingClientRect().top - rRect.top : 0;
      const gEl = root.querySelector(".guest");
      if (gEl) {
        guestW = gEl.offsetWidth || 100;
        guestTop = stageTop + gEl.offsetTop;
        guestH = gEl.offsetHeight || 150;
      }
      const b0 = bgElsRef.current[0];
      if (b0) bgW = b0.offsetWidth || 68;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready?.then(measure).catch(() => {});

    const AC = getComputedStyle(root).getPropertyValue("--ac").trim() || "5,150,105";
    const COL = `rgb(${AC})`;
    const al = (o) => `rgba(${AC},${o})`;
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    /* Responsive 2-guest arrival spots (in % of width) with generous open lobby space */
    const getSlotX = (slot = 0) => {
      if (W < 640) return [28, 11][slot] ?? -14;
      if (W < 1024) return [30, 18][slot] ?? -12;
      return [32, 20.5][slot] ?? -12;
    };

    /* Live physics state for each guest */
    let nextId = 100;
    let compCursor = 3;
    let greetIdx = 0;
    const stateMap = new Map();
    INITIAL_GUESTS.forEach((item, idx) => {
      const startX =
        item.role === "leaving" ? item.initialX : getSlotX(item.slot);
      stateMap.set(item.id, {
        ...item,
        x: startX,
        targetX: item.role === "leaving" ? 112 : getSlotX(item.slot),
        ph: idx * 1.4,
        done: item.role === "leaving",
      });
    });

    /* Subtle distant ambient lobby passersby (only 2 total, calm staggered cooldowns) */
    const bgState = [
      { x: 18, dir: 1, speed: 2.8, wait: 0, active: true, ph: 0.4 },
      { x: 112, dir: -1, speed: 2.6, wait: 7.5, active: false, ph: 2.1 },
    ];

    /* Floating guest bubble */
    const tip = document.createElement("div");
    tip.className = "tip";
    tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
    root.appendChild(tip);
    const tbox = tip.querySelector(".tbox");
    let tboxW = 240;

    const btile = $(".btile");
    const cbox = $(".cbox");
    const clab = $(".cbox .lab");
    const ctxt = $(".cbox .txt");

    /* Hotel elevator / lift DOM handles (zero re-renders per frame) */
    const doorL = root.querySelector("[data-lift-door-l]");
    const doorR = root.querySelector("[data-lift-door-r]");
    const floorEl = root.querySelector("[data-lift-floor]");
    const arrowEl = root.querySelector("[data-lift-arrow]");
    const btnEl = root.querySelector("[data-lift-btn]");

    const lift = {
      open: false,
      phase: "idle", // idle | opening | closing | riding
      timer: 0,
      floorStep: 0,
      occupantId: null,
    };

    const setLiftDoors = (isOpen) => {
      lift.open = isOpen;
      if (doorL) doorL.style.transform = isOpen ? "translateX(-94%)" : "translateX(0%)";
      if (doorR) doorR.style.transform = isOpen ? "translateX(94%)" : "translateX(0%)";
      if (btnEl) btnEl.classList.toggle("lit", isOpen);
    };

    const setLiftFloor = (label, moving = false) => {
      if (floorEl) {
        floorEl.textContent = label;
        floorEl.classList.toggle("moving", moving);
      }
      if (arrowEl) arrowEl.classList.toggle("active", moving);
    };

    let comp = null;
    let active = null; // { guestId, d, t0, st }
    let di = 0;
    let nextCheckInAt = 0.2;

    /* Initialize hidden bubble states strictly via GSAP (avoids Tailwind v4 standalone scale-0 conflict) */
    gsap.set([tbox, cbox], { scale: 0, opacity: 0, transformOrigin: "50% 100%" });

    const pop = (el, on) => {
      if (!el) return;
      gsap.killTweensOf(el);
      if (frozen) {
        gsap.set(el, { scale: on ? 1 : 0, opacity: on ? 1 : 0, rotateX: 0 });
        return;
      }
      if (on) {
        gsap.fromTo(
          el,
          { scale: 0, opacity: 0, rotateX: 0 },
          { scale: 1, opacity: 1, rotateX: 0, duration: 0.34, ease: "back.out(1.7)" }
        );
      } else {
        gsap.to(el, { scale: 0, opacity: 0, duration: 0.2, ease: "power2.in" });
      }
    };

    const flipBubble = (d) => {
      const set = () => {
        tbox.className = "tbox reply";
        tbox.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>${d.reply}`;
        tboxW = tbox.offsetWidth || 240;
      };
      gsap.killTweensOf(tbox);
      if (frozen) {
        set();
        gsap.set(tbox, { scale: 1, opacity: 1, rotateX: 0 });
        return;
      }
      gsap
        .timeline()
        .to(tbox, {
          rotateX: 90,
          duration: 0.14,
          ease: "power2.in",
          transformPerspective: 600,
        })
        .call(set)
        .fromTo(
          tbox,
          { rotateX: -90, scale: 1, opacity: 1 },
          {
            rotateX: 0,
            scale: 1,
            opacity: 1,
            duration: 0.34,
            ease: "back.out(1.7)",
            transformPerspective: 600,
          }
        );
    };

    const hopGuest = (id) => {
      if (frozen) return;
      const wrap = guestElsRef.current[id];
      const inner = wrap?.querySelector(".guest-inner");
      if (!inner) return;
      gsap.killTweensOf(inner);
      gsap
        .timeline()
        .to(inner, { y: -18, scale: 1.04, duration: 0.22, ease: "power2.out" })
        .to(inner, { y: 0, scale: 1, duration: 0.34, ease: "bounce.out" });
    };

    const bumpBeacon = (k) => {
      if (frozen || !btile) return;
      gsap.killTweensOf(btile);
      gsap
        .timeline()
        .to(btile, { scale: k, duration: 0.18, ease: "power2.out" })
        .to(btile, { scale: 1, duration: 0.28, ease: "back.out(2)" });
    };

    const hitPhrase = (cls) => {
      if (frozen) return;
      const el = $("." + cls);
      if (!el) return;
      el.classList.remove("hit");
      void el.offsetWidth;
      el.classList.add("hit");
    };

    /* Hotel concierge warm wave & greeting pill handles */
    const conciergeArm = root.querySelector("[data-concierge-arm]");
    const conciergeHead = root.querySelector("[data-concierge-head]");
    const greetPill = root.querySelector("[data-concierge-greet]");
    if (greetPill) {
      gsap.set(greetPill, { scale: 0.85, opacity: 0 });
    }

    const waveConcierge = (msg) => {
      if (frozen) return;
      if (conciergeArm) {
        gsap.killTweensOf(conciergeArm);
        gsap
          .timeline()
          .to(conciergeArm, {
            rotation: -26,
            svgOrigin: "181 65",
            duration: 0.22,
            ease: "power2.out",
          })
          .to(conciergeArm, {
            rotation: 12,
            svgOrigin: "181 65",
            duration: 0.22,
            ease: "sine.inOut",
          })
          .to(conciergeArm, {
            rotation: -22,
            svgOrigin: "181 65",
            duration: 0.22,
            ease: "sine.inOut",
          })
          .to(conciergeArm, {
            rotation: 0,
            svgOrigin: "181 65",
            duration: 0.32,
            ease: "power2.out",
          });
      }
      if (conciergeHead) {
        gsap.killTweensOf(conciergeHead);
        gsap
          .timeline()
          .to(conciergeHead, { y: -2.2, rotation: -3, svgOrigin: "197 46", duration: 0.22, ease: "power2.out" })
          .to(conciergeHead, { y: 0, rotation: 0, svgOrigin: "197 46", duration: 0.35, ease: "power2.out" });
      }
      if (greetPill) {
        if (msg) greetPill.textContent = msg;
        gsap.killTweensOf(greetPill);
        gsap
          .timeline()
          .fromTo(
            greetPill,
            { scale: 0.78, opacity: 0, y: 6 },
            { scale: 1, opacity: 1, y: 0, duration: 0.32, ease: "back.out(1.7)" }
          )
          .to(greetPill, {
            scale: 0.88,
            opacity: 0,
            y: -4,
            duration: 0.26,
            delay: 1.55,
            ease: "power2.in",
          });
      }
    };

    const advanceQueue = (checkedInId) => {
      const checked = stateMap.get(checkedInId);
      if (checked) {
        checked.role = "leaving";
        checked.targetX = 112;
        checked.done = true;
      }

      // Shift the second arriving guest calmly forward to the front spot
      for (const gs of stateMap.values()) {
        if (gs.role === "queue") {
          gs.slot -= 1;
          gs.targetX = getSlotX(gs.slot);
        }
      }

      // Add a fresh arriving guest cleanly at slot 1
      const newId = nextId++;
      const newGuest = {
        id: newId,
        compIdx: compCursor++ % GUEST_TYPE_COUNT,
        role: "queue",
        slot: 1,
      };
      stateMap.set(newId, {
        ...newGuest,
        x: -14,
        targetX: getSlotX(1),
        ph: Math.random() * 6.283,
        done: false,
      });

      setGuests((prev) => {
        const cleaned = prev.filter((item) => {
          const st = stateMap.get(item.id);
          return st && !(st.role === "leaving" && st.x > 108);
        });
        return [...cleaned, newGuest];
      });
    };

    /* Digital Check-InID pass card flying along the Bezier arc */
    const drawPass = (x, y, rot, sc) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.45);
      g.shadowBlur = 14;
      g.fillStyle = "#ffffff";
      g.strokeStyle = COL;
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(-16, -11, 32, 22, 5);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.fillStyle = "#041c2c";
      g.beginPath();
      g.roundRect(-12.5, -7.5, 10, 7, 1.5);
      g.fill();
      g.fillStyle = "rgba(4,28,44,0.4)";
      g.fillRect(0.5, -6.5, 11.5, 2);
      g.fillStyle = "rgba(4,28,44,0.22)";
      g.fillRect(0.5, -2.5, 8.5, 2);
      g.fillStyle = "rgba(5,150,105,0.22)";
      g.fillRect(-12.5, 3, 18, 2.2);
      g.fillStyle = "#10b981";
      g.beginPath();
      g.arc(11.5, 5.5, 5.2, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "#ffffff";
      g.lineWidth = 1.6;
      g.lineCap = "round";
      g.lineJoin = "round";
      g.beginPath();
      g.moveTo(9.2, 5.5);
      g.lineTo(10.8, 7.1);
      g.lineTo(13.8, 3.8);
      g.stroke();
      g.restore();
    };

    const drawArcFX = (a, now, hx, hy) => {
      const P0 = [BX, BY];
      const isMobile = W < 640;
      const P1 = [(P0[0] + hx) / 2, Math.min(BY, hy) - (22 + Math.abs(hx - P0[0]) * 0.08)];
      const B = (u) => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0, u1, n) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) g.lineTo(q[0], q[1]);
          else g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = "round";

      if (a < 3.05) {
        const R = isMobile ? 18 : 28;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.1);
        g.globalAlpha = 0.85 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.3]);
        g.beginPath();
        g.arc(0, 0, R * (2.0 - 1.0 * e), 0, Math.PI * 2);
        g.stroke();
        g.restore();
      }
      if (a < 5.9) {
        g.save();
        g.lineWidth = 1.3;
        if (a < 3.05) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (5.9 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }
      if (a >= 2.2 && a < 3.05) {
        const u = ease((a - 2.2) / 0.85);
        g.save();
        g.shadowColor = al(0.75);
        g.shadowBlur = 12;
        for (let i = 0; i < 12; i++) {
          const u1 = u - (0.44 * i) / 12;
          const u0 = u - (0.44 * (i + 1)) / 12;
          if (u1 <= 0) break;
          const f = 1 - i / 12;
          g.globalAlpha = f * 0.2;
          g.lineWidth = 14 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.92;
          g.lineWidth = 5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        drawPass(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(q2[0] - q[0]) || 1e-6) * 0.55,
          Math.min(1, (a - 2.2) / 0.15)
        );
      }
      if (a >= 3.05 && a < 3.7) {
        const k = (a - 3.05) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.4;
        g.beginPath();
        g.arc(hx, hy, (isMobile ? 14 : 22) + e * (isMobile ? 22 : 32), 0, Math.PI * 2);
        g.stroke();
        g.restore();
      }
      if (a >= 4.4 && a < 5.1) {
        const u = 1 - ease((a - 4.4) / 0.7);
        const q = B(u);
        g.save();
        g.globalAlpha = 1;
        g.shadowColor = al(0.8);
        g.shadowBlur = 12;
        g.fillStyle = COL;
        g.beginPath();
        g.arc(q[0], q[1], 5.5, 0, Math.PI * 2);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(q[0], q[1], 2.2, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
    };

    const tick = (now, dt) => {
      const rRect = root.getBoundingClientRect();
      const cRect = comp ? cbox.getBoundingClientRect() : null;

      /* Move guests calmly along the reception queue / into the hotel lift */
      for (const gs of stateMap.values()) {
        if (gs.role === "queue") {
          gs.targetX = getSlotX(gs.slot);
        } else if (gs.role === "leaving") {
          gs.targetX = hasLift ? liftX : 112;
        }

        const dx = gs.targetX - gs.x;
        const speed = gs.role === "leaving" ? 8.0 : 7.5;
        const moving = Math.abs(dx) > 0.35;
        if (moving && !gs.inLift) {
          gs.x += Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
        } else if (!gs.inLift) {
          gs.x = gs.targetX;
        }

        /* On desktop/tablet: open lift doors as verified guest approaches, then close behind them */
        if (hasLift && gs.role === "leaving") {
          const distToLift = liftX - gs.x;
          if (
            !gs.inLift &&
            distToLift < 10.5 &&
            distToLift > -1 &&
            lift.phase === "idle"
          ) {
            setLiftDoors(true);
            lift.phase = "opening";
            lift.occupantId = gs.id;
          }
          if (!gs.inLift && Math.abs(dx) <= 0.45 && lift.occupantId === gs.id) {
            gs.inLift = true;
            gs.liftEnterAt = now;
            lift.phase = "entering";
            lift.timer = 0.42;
          }
        }

        const el = guestElsRef.current[gs.id];
        if (!el) continue;

        const px = (gs.x / 100) * W - guestW / 2;
        const bob =
          moving && !gs.inLift
            ? -Math.abs(Math.sin(now * Math.PI * 2.1 + gs.ph)) * 3.5
            : Math.sin(now * Math.PI * 0.45 + gs.ph) * 1.0;
        const tilt =
          moving && !gs.inLift
            ? Math.sin(now * Math.PI * 2.1 + gs.ph) * 0.85
            : Math.sin(now * Math.PI * 0.3 + gs.ph) * 0.35;

        const enterScale = gs.inLift ? 0.84 : 1;
        // Fade cleanly to 0 as soon as the guest settles in & doors begin closing so
        // no suitcase edge ever pokes past the left elevator jamb.
        const hideInLift =
          gs.inLift && (lift.phase === "closing" || lift.timer < 0.18);
        el.style.opacity = hideInLift ? "0" : gs.inLift ? "0.78" : "1";
        el.style.transform = `translate3d(${px.toFixed(1)}px,${bob.toFixed(
          1
        )}px,0) scale(${enterScale}) rotate(${tilt.toFixed(2)}deg)`;
        el.classList.toggle("done", !!gs.done);
        // Verified guests walk behind the lift doors (z-index: 3 < lift-front z-index: 4)
        el.style.zIndex = gs.role === "leaving" ? "3" : String(10 - gs.slot);

        // Clean up mobile guests exiting off the right edge
        if (!hasLift && gs.role === "leaving" && gs.x > 109) {
          stateMap.delete(gs.id);
        }
      }

      /* Elevator door closing & floor indicator riding sequence */
      if (hasLift) {
        if (lift.phase === "entering") {
          lift.timer -= dt;
          if (lift.timer <= 0) {
            setLiftDoors(false);
            lift.phase = "closing";
            lift.timer = 0.65;
          }
        } else if (lift.phase === "closing") {
          lift.timer -= dt;
          if (lift.timer <= 0) {
            // Guest is now safely hidden behind closed doors
            if (lift.occupantId !== null) {
              const goneId = lift.occupantId;
              stateMap.delete(goneId);
              setGuests((prev) => prev.filter((item) => item.id !== goneId));
              lift.occupantId = null;
            }
            lift.phase = "riding";
            lift.timer = 0.45;
            lift.floorStep = 1;
            setLiftFloor("1", true);
          }
        } else if (lift.phase === "riding") {
          lift.timer -= dt;
          if (lift.timer <= 0) {
            lift.floorStep += 1;
            if (lift.floorStep === 2) {
              setLiftFloor("2", true);
              lift.timer = 0.45;
            } else if (lift.floorStep === 3) {
              setLiftFloor("3", true);
              lift.timer = 0.65;
            } else {
              setLiftFloor("G", false);
              lift.phase = "idle";
            }
          }
        }
      }

      /* Move the 2 distant ambient background passersby */
      bgState.forEach((b, i) => {
        const el = bgElsRef.current[i];
        if (!el) return;
        if (!b.active) {
          b.wait -= dt;
          el.style.opacity = "0";
          if (b.wait <= 0) {
            b.dir = Math.random() < 0.5 ? 1 : -1;
            b.x = b.dir > 0 ? -9 : 109;
            b.active = true;
          }
          return;
        }
        b.x += b.dir * b.speed * dt;
        const bx = (b.x / 100) * W - bgW / 2;
        const bb = -Math.abs(Math.sin(now * Math.PI * 1.3 + b.ph)) * 1.6;
        el.style.opacity = "0.52";
        el.style.transform = `translate3d(${bx.toFixed(1)}px,${bb.toFixed(
          1
        )}px,0) scaleX(${b.dir})`;
        if (b.x > 113 || b.x < -13) {
          b.active = false;
          b.wait = 6 + Math.random() * 7;
        }
      });

      /* Start next check-in promptly when front guest (slot 0) is near the desk */
      if (!active && now >= nextCheckInAt) {
        const front = Array.from(stateMap.values()).find(
          (gs) => gs.role === "queue" && gs.slot === 0
        );
        if (front && Math.abs(front.x - front.targetX) < 4.5) {
          active = { guestId: front.id, d: data[di++ % data.length], t0: now, st: 0 };
        }
      }

      /* Render active check-in animation & floating bubble */
      g.clearRect(0, 0, W, H);
      if (active) {
        const gs = stateMap.get(active.guestId);
        const el = guestElsRef.current[active.guestId];
        if (gs && el) {
          const a = now - active.t0;
          const d = active.d;

          if (active.st < 1 && a >= 0.15) {
            active.st = 1;
            tbox.className = "tbox";
            tbox.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
            tboxW = tbox.offsetWidth || 240;
            pop(tbox, true);
          }
          if (active.st < 2 && a >= 0.8) {
            active.st = 2;
            comp = { d, t0: now, n: -1 };
            clab.textContent = d.lab;
            ctxt.textContent = "";
            pop(cbox, true);
          }
          if (active.st < 3 && a >= 2.2) {
            active.st = 3;
            if (comp) {
              pop(cbox, false);
              comp = null;
            }
            bumpBeacon(1.16);
            hitPhrase("p1");
          }
          if (active.st < 4 && a >= 3.05) {
            active.st = 4;
            gs.done = true;
            hopGuest(gs.id);
            waveConcierge(GREETINGS[greetIdx++ % GREETINGS.length]);
          }
          if (active.st < 5 && a >= 3.65) {
            active.st = 5;
            flipBubble(d);
            hitPhrase("p2");
          }
          if (active.st < 6 && a >= 4.8) {
            active.st = 6;
            bumpBeacon(1.1);
          }
          if (active.st < 7 && a >= 6.0) {
            active.st = 7;
            pop(tbox, false);
            advanceQueue(gs.id);
            waveConcierge("Enjoy your stay!");
          }
          if (a >= 6.35) {
            active = null;
            nextCheckInAt = now + 0.35;
          } else {
            const scale = gs.inLift ? 0.84 : 1;
            const px = (gs.x / 100) * W - guestW / 2;
            const bob =
              Math.abs(gs.targetX - gs.x) > 0.35 && !gs.inLift
                ? -Math.abs(Math.sin(now * Math.PI * 2.1 + gs.ph)) * 3.5
                : Math.sin(now * Math.PI * 0.45 + gs.ph) * 1.0;
            const hx = px + guestW * scale * 0.56;
            const hy = guestTop + bob + guestH * scale * 0.24;

            // Clamp bubble horizontally & keep safely clear of typing pill (.cbox)
            const isMobile = W < 640;
            const boxW = isMobile ? Math.max(40, tboxW) : Math.max(180, tboxW);
            const halfW = boxW / 2;
            const edgePad = isMobile ? 10 : 14;
            let tipX = Math.max(halfW + edgePad, Math.min(W - halfW - edgePad, hx));
            const tipY = hy - (isMobile ? 22 : 34);

            if (cRect && cRect.width > 0) {
              const cLeft = cRect.left - rRect.left - (isMobile ? 8 : 18);
              const cBottom = cRect.bottom - rRect.top + 8;
              if (tipX + halfW > cLeft && tipY - (isMobile ? 20 : 34) < cBottom) {
                tipX = Math.max(halfW + edgePad, cLeft - halfW);
              }
            }

            tip.style.transform = `translate(${tipX.toFixed(1)}px,${tipY.toFixed(1)}px)`;
            drawArcFX(a, now, hx, hy);
          }
        }
      }

      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.85) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }
    };

    if (frozen) {
      const sample = data[0];
      active = { guestId: INITIAL_GUESTS[0].id, d: sample, t0: 0, st: 2 };
      tbox.className = "tbox";
      tbox.innerHTML = `<span class="tg ${sample.tc}">${sample.tag}</span>${sample.signal}`;
      tboxW = tbox.offsetWidth || 240;
      clab.textContent = sample.lab;
      ctxt.textContent = sample.line;
      gsap.set([tbox, cbox], { scale: 1, opacity: 1 });
      if (greetPill) {
        greetPill.textContent = GREETINGS[0];
        gsap.set(greetPill, { scale: 1, opacity: 1 });
      }
      tick(2.4, 0.016);
      const p1 = $(".p1");
      if (p1) p1.classList.add("lit");
    } else {
      let last = performance.now();
      let now = 0;
      let loopRaf = 0;
      const loop = (ms) => {
        loopRaf = 0;
        const dt = Math.min(0.2, Math.max(0, (ms - last) / 1000));
        last = ms;
        if (!isActiveRef.current) return;
        now += dt;
        tick(now, dt);
        loopRaf = requestAnimationFrame(loop);
      };
      const start = () => {
        if (loopRaf || !isActiveRef.current) return;
        last = performance.now();
        loopRaf = requestAnimationFrame(loop);
      };
      const stop = () => {
        if (loopRaf) cancelAnimationFrame(loopRaf);
        loopRaf = 0;
      };
      loopControlRef.current = { start, stop };
      start();
    }

    return () => {
      disposed = true;
      loopControlRef.current?.stop();
      loopControlRef.current = null;
      ro.disconnect();
      gsap.killTweensOf([tbox, cbox, btile, conciergeArm, conciergeHead, greetPill].filter(Boolean));
      tip.remove();
    };
  }, [data]);

  /* Dedicated GSAP hero reveal — waits silently behind the elevator preloader
     and plays cleanly once startReveal switches to true. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const frozen =
      !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (frozen) return;

    const ctx = gsap.context(() => {
      const swooshPath = root.querySelector(".swoosh path");
      const swooshLen =
        swooshPath && swooshPath.getTotalLength ? swooshPath.getTotalLength() : 0;

      if (!startReveal) {
        gsap.set(
          ".nav .brand, .nav .links a, .nav .acts > *, .ruled-kick .kick-txt, h1 .w, .hero .lead, .hero .ctas .btn, .lobby-bg, .desk-wrap, .elevator-back, .elevator-front, .guests-layer",
          { opacity: 0 }
        );
        gsap.set(".ruled-kick .rule", { scaleX: 0, transformOrigin: "center center" });
        gsap.set("h1 .w", { yPercent: 112 });
        gsap.set(".btile", { scale: 0 });
        if (swooshPath && swooshLen) {
          gsap.set(swooshPath, {
            strokeDasharray: swooshLen,
            strokeDashoffset: swooshLen,
          });
        }
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Navbar subtle glide-in
      tl.fromTo(
        ".nav .brand, .nav .links a, .nav .acts > *",
        { y: -12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.045,
          clearProps: "transform,opacity",
        },
        0
      );

      // 2. Ruled eyebrow lines draw outward + text tightens gently into place
      tl.fromTo(
        ".ruled-kick .rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.6,
          ease: "power3.out",
          transformOrigin: "center center",
          clearProps: "transform",
        },
        0.08
      );
      tl.fromTo(
        ".ruled-kick .kick-txt",
        { opacity: 0, letterSpacing: "0.24em" },
        {
          opacity: 1,
          letterSpacing: "0.14em",
          duration: 0.7,
          ease: "power3.out",
          clearProps: "opacity,letterSpacing",
        },
        0.12
      );

      // 3. Editorial masked headline word-by-word rise
      tl.fromTo(
        "h1 .w",
        { yPercent: 112, opacity: 0, rotate: 1.5 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.07,
          clearProps: "transform,opacity",
        },
        0.18
      );

      // 4. Hand-draw the emerald curved swoosh beneath "that remember you."
      if (swooshPath && swooshLen) {
        gsap.set(swooshPath, {
          strokeDasharray: swooshLen,
          strokeDashoffset: swooshLen,
        });
        tl.to(
          swooshPath,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            ease: "power2.out",
          },
          0.68
        );
      }

      // 5. Subhead copy calm reveal
      tl.fromTo(
        ".hero .lead",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.58
      );

      // 6. Pill CTA buttons crisp staggered settle
      tl.fromTo(
        ".hero .ctas .btn",
        { y: 16, scale: 0.95, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
        },
        0.72
      );

      // 7. Reception stage settles in gently
      tl.fromTo(
        ".lobby-bg",
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: "power2.out", clearProps: "opacity" },
        0.32
      );
      tl.fromTo(
        ".desk-wrap, .elevator-back, .elevator-front",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.42
      );
      tl.fromTo(
        ".btile",
        { scale: 0 },
        {
          scale: 1,
          duration: 0.65,
          ease: "back.out(1.8)",
          clearProps: "transform",
        },
        0.52
      );
      tl.fromTo(
        ".guests-layer",
        { opacity: 0 },
        { opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "opacity" },
        0.56
      );
    }, root);

    return () => ctx.revert();
  }, [startReveal]);

  return (
    <section
      ref={rootRef}
      data-active={visualActive ? "true" : "false"}
      className={`cid-hero [--ac:5,150,105] [--m-floor:calc(22px+env(safe-area-inset-bottom,0px))] relative w-full h-viewport min-h-0 overflow-hidden flex flex-col bg-cid-bg text-cid-navy font-sans antialiased text-left ${className}`}
    >
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden bg-cid-bg" aria-hidden="true">
        <i className="cid-blob-1 absolute -left-[14%] top-[48%] w-[58%] h-[84%] rounded-full bg-[#a7f3d0] blur-[42px] sm:blur-[60px] opacity-20" />
        <i className="cid-blob-2 absolute left-[24%] top-[58%] w-[54%] h-[76%] rounded-full bg-[#5eead4] blur-[42px] sm:blur-[60px] opacity-20" />
        <i className="cid-blob-3 absolute -right-[16%] top-[42%] w-[56%] h-[88%] rounded-full bg-[#bae6fd] blur-[42px] sm:blur-[60px] opacity-20" />
        <i className="cid-blob-4 absolute left-[52%] top-[52%] w-[26%] h-[36%] rounded-full bg-[#d1fae5] blur-[42px] sm:blur-[60px] opacity-20" />
        <div
          className="absolute -inset-x-[28%] -top-[52%] h-[112%] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, #fff 64%, rgba(255,255,255,.88) 78%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>

      {/* Navigation */}
      <header className="nav relative z-[25] shrink-0 pt-[env(safe-area-inset-top,0px)] h-[calc(54px+env(safe-area-inset-top,0px))] sm:h-[clamp(54px,7.2vh,66px)]">
        <div className="max-w-[1240px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <a className="brand inline-flex items-center shrink-0 no-underline text-inherit" href="#" aria-label="Check-InID Home">
            <CheckInIdLogo className="h-[42px] sm:h-[52px]" />
          </a>
          <nav className="links hidden lg:flex gap-8 text-[14px] font-medium text-cid-ink" aria-label="Primary">
            <a
              href={howItWorksHref}
              onClick={(e) => {
                if (onHowItWorks) {
                  e.preventDefault();
                  onHowItWorks();
                }
              }}
              className="opacity-80 transition-all duration-200 hover:opacity-100 hover:text-cid-emerald no-underline"
            >
              How It Works
            </a>
            <a
              href="#features"
              onClick={(e) => {
                if (onFeatures) {
                  e.preventDefault();
                  onFeatures();
                }
              }}
              className="opacity-80 transition-all duration-200 hover:opacity-100 hover:text-cid-emerald no-underline"
            >
              Features
            </a>
            <a
              href={demoHref}
              onClick={(e) => {
                if (onContact) {
                  e.preventDefault();
                  onContact();
                }
              }}
              className="opacity-80 transition-all duration-200 hover:opacity-100 hover:text-cid-emerald no-underline"
            >
              Contact
            </a>
          </nav>
          <div className="acts flex items-center gap-2 shrink-0">
            <a
              className="btn hidden sm:inline-flex items-center justify-center gap-2 h-[clamp(36px,4.9vh,42px)] px-2.5 rounded-full text-cid-emerald text-[13.5px] font-medium whitespace-nowrap no-underline transition-colors hover:bg-cid-emerald/7 hover:text-cid-emerald-dark"
              href="https://wa.me/919495951442"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6A8.6 8.6 0 1 1 20.5 11.8Z"
                  stroke="#059669"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.3 9.1c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.3l.7 1.6c.1.2.1.4 0 .5l-.4.5c-.1.1-.2.3-.1.5.4.8 1.2 1.5 2 1.9.2.1.4 0 .5-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .6-.4 1.3-1 1.5-.6.2-1.4.2-2.7-.4a8.4 8.4 0 0 1-3.8-3.8c-.6-1.2-.5-2.1-.3-2.7Z"
                  fill="#059669"
                />
              </svg>
              WhatsApp Us
            </a>
            <a
              className="btn group inline-flex items-center justify-center gap-2 h-[34px] sm:h-[clamp(36px,4.9vh,42px)] px-3.5 sm:px-5 rounded-full bg-cid-navy text-white text-[12.5px] sm:text-[13.5px] font-medium whitespace-nowrap no-underline shadow-[0_8px_20px_-12px_rgba(4,28,44,.55)] transition-all duration-250 hover:bg-[#0a3048] hover:-translate-y-px"
              href={demoHref}
              onClick={(e) => {
                if (onContact) {
                  e.preventDefault();
                  onContact();
                }
              }}
            >
              Book a Free Demo <span className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Copy — centered editorial layout */}
      <main className="hero relative z-[20] shrink-0 w-full max-w-[960px] mx-auto mt-6 sm:mt-0 px-4 sm:px-6 pt-14 sm:pt-[clamp(22px,5vh,52px)] flex flex-col items-center text-center">
        <div className="ruled-kick inline-flex items-center justify-center gap-2.5 sm:gap-3.5 text-[9.5px] sm:text-[clamp(10.5px,1.4vh,12.5px)] font-bold tracking-[0.12em] sm:tracking-[0.14em] uppercase text-cid-navy">
          <span className="rule w-6 sm:w-[clamp(28px,3.8vw,48px)] h-[2px] rounded bg-cid-emerald-bright opacity-85" aria-hidden="true" />
          <span className="kick-txt">Hotel Check-In, Simplified</span>
          <span className="rule w-6 sm:w-[clamp(28px,3.8vw,48px)] h-[2px] rounded bg-cid-emerald-bright opacity-85" aria-hidden="true" />
        </div>
        <h1 className="mt-3 sm:mt-[clamp(12px,2vh,18px)] mb-0 font-serif text-[clamp(35px,9.8vw,46px)] sm:text-[clamp(44px,min(6.4vw,9.6vh),86px)] leading-[1.02] sm:leading-none tracking-[-0.03em] sm:tracking-[-0.035em] font-semibold text-cid-navy text-center">
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span className="ph p1 relative whitespace-nowrap">
              <span className="w inline-block will-change-[transform,opacity]">Guest</span>{" "}
              <span className="w inline-block will-change-[transform,opacity]">check-ins</span>
            </span>
          </span>
          <br />
          <span className="ph p2 relative whitespace-nowrap inline-block pb-1.5">
            <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
              <em className="italic font-semibold text-cid-emerald">
                <span className="w inline-block will-change-[transform,opacity]">that</span>{" "}
                <span className="w inline-block will-change-[transform,opacity]">remember</span>{" "}
                <span className="w inline-block will-change-[transform,opacity]">you.</span>
              </em>
            </span>
            <svg
              className="swoosh absolute inset-x-[10%] -bottom-[2px] w-[80%] h-[14px] pointer-events-none"
              viewBox="0 0 320 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M6 12 Q 160 0 314 10"
                fill="none"
                stroke="#10b981"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeOpacity="0.82"
              />
            </svg>
          </span>
        </h1>
        <p className="lead max-w-[340px] sm:max-w-[600px] mt-3 sm:mt-[clamp(12px,2vh,20px)] mx-auto mb-0 text-[13.5px] sm:text-[clamp(14.5px,min(1.22vw,2.1vh),18px)] leading-[1.48] sm:leading-[1.5] tracking-[-0.008em] text-[#334e5c] text-center">
          A contactless, white-label check-in from a guest’s own phone.
          <br />
          Zero app installation required.
        </p>
        <div className="ctas relative z-20 pointer-events-auto flex items-center justify-center flex-nowrap sm:flex-wrap gap-2 sm:gap-3.5 mt-3.5 sm:mt-[clamp(16px,2.5vh,26px)] w-full max-w-[360px] sm:max-w-none">
          <a
            className="btn group relative z-10 pointer-events-auto touch-manipulation inline-flex items-center justify-center gap-1.5 sm:gap-2 h-[40px] sm:h-[clamp(44px,5.8vh,50px)] px-3.5 sm:px-[clamp(22px,2.4vw,30px)] rounded-full text-white text-[12px] sm:text-[clamp(14px,1.8vh,15.5px)] font-semibold whitespace-nowrap no-underline shadow-[0_12px_26px_-14px_rgba(5,122,85,.65)] transition-all duration-250 hover:-translate-y-px active:scale-95"
            style={{ background: "linear-gradient(180deg,#057a55 0%,#046245 100%)" }}
            href={demoHref}
            onClick={(e) => {
              e.stopPropagation();
              if (onContact) {
                e.preventDefault();
                onContact();
              }
            }}
          >
            Book a Free Demo <span className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setVideoOpen(true);
            }}
            className="btn relative z-10 pointer-events-auto touch-manipulation select-none inline-flex items-center justify-center gap-1.5 sm:gap-2 h-[40px] sm:h-[clamp(44px,5.8vh,50px)] px-3.5 sm:px-[clamp(22px,2.4vw,30px)] rounded-full border border-cid-navy/16 bg-white/88 backdrop-blur-[10px] text-cid-navy text-[12px] sm:text-[clamp(14px,1.8vh,15.5px)] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 hover:bg-white hover:border-cid-navy/28 active:scale-95"
          >
            <svg width="10" height="11" viewBox="0 0 11 12" fill="none" aria-hidden="true" className="pointer-events-none">
              <path d="M1.5 1.3 9.7 6l-8.2 4.7V1.3Z" fill="#041c2c" />
            </svg>
            Watch Demo
          </button>
        </div>
      </main>

      {/* Boutique Hotel Reception Lobby Stage */}
      <div className="relative flex-1 min-h-[190px] sm:min-h-[220px] w-full mt-1.5 sm:mt-[clamp(4px,1vh,10px)]">
        {/* Subtle lobby wall arch & grounded floor */}
        <div className="lobby-bg absolute inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-[var(--m-floor)] sm:bottom-[clamp(24px,4.5vh,42px)] w-[96vw] sm:w-[min(760px,82vw)] h-[142px] sm:h-[clamp(130px,24vh,230px)] rounded-t-[50%_100%] border border-b-0 border-cid-teal/14"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.72) 0%, rgba(248,255,254,.2) 65%, rgba(248,255,254,0) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[var(--m-floor)] sm:h-[clamp(24px,4.5vh,42px)] border-t border-cid-navy/9"
            style={{
              background:
                "linear-gradient(180deg, rgba(4,28,44,.035) 0%, rgba(5,150,105,.06) 100%)",
            }}
          />
        </div>

        {/* Occasional distant lobby passersby */}
        {[0, 1].map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              bgElsRef.current[idx] = el;
            }}
            className="absolute z-[2] left-0 bottom-[calc(var(--m-floor)-1px)] sm:bottom-[calc(clamp(24px,4.5vh,42px)-2px)] w-[clamp(32px,9.2vw,44px)] sm:w-[clamp(54px,9.2vh,88px)] aspect-[80/120] sm:aspect-auto sm:h-[clamp(80px,13.8vh,132px)] will-change-[transform,opacity] pointer-events-none blur-[0.7px]"
            aria-hidden="true"
          >
            <BackgroundWalkerSVG />
          </div>
        ))}

        {/* Center boutique hotel reception desk with waving concierge & QR standee */}
        <div
          className="desk-wrap absolute z-[3] left-[62%] sm:left-1/2 -translate-x-1/2 bottom-[calc(var(--m-floor)-5px)] sm:bottom-[calc(clamp(24px,4.5vh,42px)-8px)] w-[clamp(142px,39vw,178px)] sm:w-[clamp(250px,42vh,390px)] aspect-[360/156] sm:aspect-auto sm:h-[clamp(108px,18.2vh,169px)] pointer-events-none"
          aria-hidden="true"
        >
          {/* Warm concierge greeting pill */}
          <div
            data-concierge-greet="true"
            className="absolute left-[58%] -top-[7px] sm:-top-[14px] -translate-x-1/2 px-1.5 py-[1.5px] sm:px-3 sm:py-1 rounded-full bg-white/95 border border-cid-emerald/25 shadow-[0_8px_20px_-10px_rgba(4,28,44,.28)] text-[7px] sm:text-[11px] font-semibold text-cid-navy whitespace-nowrap opacity-0 pointer-events-none"
          >
            Welcome in!
          </div>
          <ReceptionDeskScene />
        </div>

        {/* Right-side boutique hotel elevator / lift (desktop & tablet only) */}
        <div
          className="elevator-back hidden sm:block absolute z-[2] right-[clamp(20px,5.5vw,72px)] bottom-[calc(clamp(24px,4.5vh,42px)-8px)] w-[clamp(108px,19vh,156px)] aspect-[148/214] pointer-events-none"
          aria-hidden="true"
        >
          <HotelElevatorBack />
        </div>

        {/* Quiet architectural floor cues */}
        <span className="hidden sm:block absolute z-[3] left-[clamp(16px,6vw,72px)] bottom-[clamp(6px,1.2vh,12px)] text-[10.5px] font-semibold tracking-[0.1em] uppercase text-cid-navy/42 pointer-events-none whitespace-nowrap" aria-hidden="true">
          No queues · Check in on phone →
        </span>
        <span className="hidden sm:block absolute z-[3] right-[clamp(16px,6vw,72px)] bottom-[clamp(6px,1.2vh,12px)] text-[10.5px] font-semibold tracking-[0.1em] uppercase text-cid-navy/42 pointer-events-none whitespace-nowrap" aria-hidden="true">
          To rooms · Lift ↑
        </span>

        {/* Real moving queue of travelers with luggage (no z-index wrapper so guests layer inside lift) */}
        <div className="guests-layer absolute inset-0 pointer-events-none" aria-hidden="true">
          {guests.map((gItem) => (
            <div
              key={gItem.id}
              ref={(el) => {
                if (el) guestElsRef.current[gItem.id] = el;
                else delete guestElsRef.current[gItem.id];
              }}
              className="guest absolute left-0 bottom-[calc(var(--m-floor)-5px)] sm:bottom-[calc(clamp(24px,4.5vh,42px)-9px)] w-[clamp(50px,14.5vw,66px)] sm:w-[clamp(76px,14.2vh,134px)] aspect-[110/156] sm:aspect-auto sm:h-[clamp(108px,20.2vh,190px)] will-change-[transform,opacity] origin-[50%_95%] transition-opacity duration-[220ms] ease-out"
            >
              <div className="guest-inner relative w-full h-full origin-[50%_95%]">
                <GuestCharacter index={gItem.compIdx} />
                <i className="ok absolute right-[10%] sm:right-[12%] top-[7%] sm:top-[9%] w-4 h-4 sm:w-[clamp(20px,3vh,24px)] sm:h-[clamp(20px,3vh,24px)] rounded-full bg-cid-emerald-bright shadow-[0_0_0_2px_#fff,0_4px_10px_-3px_rgba(5,150,105,.6)] sm:shadow-[0_0_0_2.5px_#fff,0_6px_14px_-4px_rgba(5,150,105,.65)] grid place-items-center scale-0 transition-transform duration-450 ease-[cubic-bezier(.3,1.7,.5,1)]">
                  <svg className="w-[54%] h-[54%]" viewBox="0 0 24 24">
                    <path
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12.5l4.5 4.5L19 7.5"
                    />
                  </svg>
                </i>
              </div>
            </div>
          ))}
        </div>

        {/* Elevator sliding doors & header sit above entering guest */}
        <div
          className="elevator-front hidden sm:block absolute z-[4] right-[clamp(20px,5.5vw,72px)] bottom-[calc(clamp(24px,4.5vh,42px)-8px)] w-[clamp(108px,19vh,156px)] aspect-[148/214] pointer-events-none"
          aria-hidden="true"
        >
          <HotelElevatorFront />
        </div>

        {/* Center Check-InID Beacon anchored directly above reception desk */}
        <div
          className="beacon absolute z-[6] left-[62%] sm:left-1/2 -translate-x-1/2 bottom-[calc(var(--m-floor)+78px)] sm:bottom-[calc(clamp(24px,4.5vh,42px)+clamp(108px,18.2vh,169px)+12px)] w-[42px] h-[42px] sm:w-[clamp(44px,6vh,52px)] sm:h-[clamp(44px,6vh,52px)]"
          aria-hidden="true"
        >
          <div
            className="btile w-full h-full rounded-[12px] sm:rounded-[clamp(12px,1.7vh,15px)] grid place-items-center shadow-[inset_0_1px_0_rgba(255,255,255,.18),0_0_0_4px_rgba(255,255,255,.82),0_0_0_5px_rgba(5,150,105,.2),0_12px_24px_-10px_rgba(4,28,44,.45)]"
            style={{ background: "linear-gradient(145deg,#041c2c 0%,#083344 100%)" }}
          >
            <CheckInIdMark size={28} className="w-[56%] h-[56%]" />
          </div>
        </div>

        {/* Live typing status pill directly above anchored beacon */}
        <div
          className="absolute z-[13] left-[62%] sm:left-1/2 bottom-[calc(var(--m-floor)+128px)] sm:bottom-[calc(clamp(24px,4.5vh,42px)+clamp(108px,18.2vh,169px)+clamp(44px,6vh,52px)+22px)] pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute left-0 bottom-0 -translate-x-1/2 w-max">
            <div className="cbox flex items-center gap-[3px] sm:gap-2 h-[18px] sm:h-[clamp(26px,3.6vh,30px)] pl-[3px] pr-[5px] sm:pl-[5px] sm:pr-3 rounded-full bg-white/95 border border-cid-navy/8 shadow-[0_14px_30px_-14px_rgba(4,28,44,.28)] text-[7.5px] sm:text-[clamp(11px,1.5vh,12.5px)] max-w-[78vw] sm:max-w-none overflow-hidden text-ellipsis text-cid-navy whitespace-nowrap opacity-0 origin-bottom">
              <span className="lab h-[12px] leading-[12px] px-[4px] text-[6.5px] sm:h-[clamp(18px,2.4vh,20px)] sm:leading-[clamp(18px,2.4vh,20px)] sm:px-2 sm:text-[clamp(9.5px,1.25vh,10.5px)] rounded-full bg-cid-mint text-cid-emerald-dark font-mono font-medium" />
              <span className="txt" />
              <i className="cid-caret w-[1.5px] h-[13px] -ml-[5px] bg-cid-emerald" />
            </div>
          </div>
        </div>
      </div>

      {/* Animated Check-In FX canvas */}
      <canvas className="fx absolute z-[5] inset-0 w-full h-full pointer-events-none" aria-hidden="true" />

      {/* Demo Video Modal rendered via portal above all stacking contexts */}
      {videoOpen &&
        createPortal(
          <div
            data-modal-open="true"
            data-lenis-prevent="true"
            className="fixed inset-0 z-[9000] flex items-center justify-center bg-cid-navy/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Check-InID Demo Video"
            onClick={() => setVideoOpen(false)}
          >
            <div
              className="relative w-[min(360px,47.8dvh)] max-w-full aspect-[9/16] max-h-[85dvh] rounded-3xl overflow-hidden bg-black shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close demo video"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-cid-navy/85 text-white border border-white/25 grid place-items-center cursor-pointer touch-manipulation hover:bg-cid-emerald transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </button>
              <iframe
                className="w-full h-full border-0"
                src="https://www.youtube.com/embed/G4haA9vxdfw?autoplay=1&playsinline=1&rel=0"
                title="Check-InID Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
});

export default CheckInCrowdHero;
