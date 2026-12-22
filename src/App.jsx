import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { CheckInCrowdHero } from "./components/CheckInCrowdHero";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { ContactSection } from "./components/ContactSection";
import { FloorElevatorNav } from "./components/FloorElevatorNav";
import {
  ElevatorPreloader,
  ElevatorTransition,
} from "./components/ElevatorPreloader";

gsap.registerPlugin(ScrollTrigger);

const FLOOR_META = {
  lobby: { order: 0, code: "L", label: "Lobby · Home" },
  comparison: { order: 1, code: "01", label: "Before & After" },
  "how-it-works": { order: 2, code: "02", label: "How It Works" },
  features: { order: 3, code: "03", label: "Features" },
  contact: { order: 4, code: "04", label: "Contact" },
};

const SLIDE_DURATION_MS = 850;

function isInteractiveTarget(target) {
  return Boolean(
    target?.closest?.(
      "button, a, input, textarea, select, [role='dialog'], [data-modal-open]"
    )
  );
}

export function App() {
  /* Single source of truth: drives FloorElevatorNav highlight, Lobby <-> 01 transforms,
     z-index, pointer-events, and scroll lock in the exact same React render frame. */
  const [currentFloor, setCurrentFloor] = useState("lobby");
  const [isSliding, setIsSliding] = useState(false);
  const [snapMode, setSnapMode] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [startReveal, setStartReveal] = useState(false);
  const [liftRide, setLiftRide] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const isLobby = currentFloor === "lobby";
  const isBusy = showPreloader || Boolean(liftRide) || modalOpen;

  const lenisRef = useRef(null);
  const slideTimerRef = useRef(null);
  const snapRaf1Ref = useRef(null);
  const snapRaf2Ref = useRef(null);
  const liftRideRef = useRef(null);
  const lastScrolledDownAtRef = useRef(0);
  const stateRef = useRef({
    currentFloor: "lobby",
    isLobby: true,
    isSliding: false,
    isBusy: true,
    snapMode: false,
  });

  const jumpToOffset = useCallback((floorId) => {
    let top = 0;
    if (floorId === "how-it-works" || floorId === "features" || floorId === "contact") {
      const el = document.getElementById(floorId);
      if (el) {
        top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
      }
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, { immediate: true, force: true });
    } else {
      window.scrollTo(0, top);
    }
  }, []);

  /* Initialize Lenis silky momentum scrolling synced directly with GSAP ticker */
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lenis = new Lenis({
      duration: 0.68,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1.0,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);

    // Respect initial scroll lock on Lobby
    if (stateRef.current.isLobby || stateRef.current.isBusy) {
      lenis.stop();
    }

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    stateRef.current = { currentFloor, isLobby, isSliding, isBusy, snapMode };
  }, [currentFloor, isLobby, isSliding, isBusy, snapMode]);

  /* Never let the browser restore a stale scroll offset across refreshes */
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    return () => {
      if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
      if (snapRaf1Ref.current) cancelAnimationFrame(snapRaf1Ref.current);
      if (snapRaf2Ref.current) cancelAnimationFrame(snapRaf2Ref.current);
    };
  }, []);

  /* Declarative body scroll lock + Lenis pause/resume synced from React state */
  useEffect(() => {
    const locked = isLobby || isSliding || isBusy;
    document.body.style.overflowY = locked ? "hidden" : "";
    if (lenisRef.current) {
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.resize();
        lenisRef.current.start();
      }
    }
    return () => {
      document.body.style.overflowY = "";
    };
  }, [isLobby, isSliding, isBusy]);

  const clearTimers = useCallback(() => {
    if (slideTimerRef.current) {
      clearTimeout(slideTimerRef.current);
      slideTimerRef.current = null;
    }
    if (snapRaf1Ref.current) {
      cancelAnimationFrame(snapRaf1Ref.current);
      snapRaf1Ref.current = null;
    }
    if (snapRaf2Ref.current) {
      cancelAnimationFrame(snapRaf2Ref.current);
      snapRaf2Ref.current = null;
    }
  }, []);

  const triggerDeckSlide = useCallback(
    (targetFloor) => {
      const s = stateRef.current;
      if (s.isBusy || s.isSliding) return;
      if (targetFloor === "comparison" && !s.isLobby) return;
      if (targetFloor === "lobby" && s.isLobby) return;

      clearTimers();
      jumpToOffset("lobby");
      stateRef.current = {
        ...stateRef.current,
        currentFloor: targetFloor,
        isLobby: targetFloor === "lobby",
        isSliding: true,
        snapMode: false,
      };
      setSnapMode(false);
      setIsSliding(true);
      setCurrentFloor(targetFloor);

      slideTimerRef.current = window.setTimeout(() => {
        slideTimerRef.current = null;
        stateRef.current = { ...stateRef.current, isSliding: false };
        setIsSliding(false);
        if (targetFloor === "comparison" && window.scrollY <= 4) {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }
      }, SLIDE_DURATION_MS);
    },
    [clearTimers, jumpToOffset]
  );

  /* Track active floor from real DOM positions during vertical scrolling below Lobby */
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 4) {
        lastScrolledDownAtRef.current = performance.now();
      }

      const s = stateRef.current;
      if (s.isBusy || s.isSliding || s.snapMode || s.isLobby) return;

      const threshold = window.innerHeight * 0.45;
      const cntTop =
        document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      const featTop =
        document.getElementById("features")?.getBoundingClientRect().top ?? Infinity;
      const hiwTop =
        document.getElementById("how-it-works")?.getBoundingClientRect().top ?? Infinity;

      let next = "comparison";
      if (cntTop <= threshold) next = "contact";
      else if (featTop <= threshold) next = "features";
      else if (hiwTop <= threshold) next = "how-it-works";

      if (next !== s.currentFloor) {
        stateRef.current = { ...stateRef.current, currentFloor: next };
        setCurrentFloor(next);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Wheel, touch, and keyboard transitions between Lobby (L) and Before & After (01) */
  useEffect(() => {
    let touchStartY = 0;
    let touchStartedAtTop = false;
    let touchStartedInteractive = false;

    const onWheel = (e) => {
      if (document.querySelector("[data-modal-open='true']")) return;
      const s = stateRef.current;
      if (s.isBusy || s.isSliding) {
        e.preventDefault();
        return;
      }

      if (s.isLobby) {
        e.preventDefault();
        if (e.deltaY > 14) triggerDeckSlide("comparison");
        return;
      }

      // Guard against Lenis/trackpad momentum bouncing straight back to Lobby at scrollY === 0
      const settledAtTop =
        window.scrollY <= 2 && performance.now() - lastScrolledDownAtRef.current > 500;
      if (s.currentFloor === "comparison" && settledAtTop && e.deltaY < -18) {
        e.preventDefault();
        triggerDeckSlide("lobby");
      }
    };

    const onTouchStart = (e) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
      touchStartedAtTop = window.scrollY <= 2;
      touchStartedInteractive = isInteractiveTarget(e.target);
    };

    const onTouchMove = (e) => {
      if (touchStartedInteractive || document.querySelector("[data-modal-open='true']")) return;

      const s = stateRef.current;
      if (s.isBusy || s.isSliding) {
        e.preventDefault();
        return;
      }

      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const dy = touchStartY - currentY;

      // Never cancel tiny 1-10px thumb jiggles so taps on buttons/links always fire click!
      if (Math.abs(dy) < 10) return;

      if (s.isLobby) {
        e.preventDefault();
        if (dy > 28) {
          touchStartY = currentY;
          triggerDeckSlide("comparison");
        }
        return;
      }

      // Only return to Lobby on an intentional fresh downward pull that started at the very top
      if (s.currentFloor === "comparison" && touchStartedAtTop && window.scrollY <= 2 && dy < -36) {
        e.preventDefault();
        touchStartY = currentY;
        triggerDeckSlide("lobby");
      }
    };

    const onKey = (e) => {
      if (isInteractiveTarget(e.target) || document.querySelector("[data-modal-open='true']")) return;
      const s = stateRef.current;
      if (s.isBusy || s.isSliding) return;

      if (
        s.isLobby &&
        (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ")
      ) {
        e.preventDefault();
        triggerDeckSlide("comparison");
      } else if (
        s.currentFloor === "comparison" &&
        window.scrollY <= 2 &&
        (e.key === "ArrowUp" || e.key === "PageUp")
      ) {
        e.preventDefault();
        triggerDeckSlide("lobby");
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [triggerDeckSlide]);

  const handleRevealStart = useCallback(() => {
    setStartReveal(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const rideToFloor = useCallback(
    (target) => {
      const s = stateRef.current;
      if (liftRideRef.current || target === s.currentFloor) return;

      clearTimers();
      stateRef.current = {
        ...stateRef.current,
        isSliding: false,
        isBusy: true,
      };
      setIsSliding(false);

      const fromMeta = FLOOR_META[s.currentFloor] ?? FLOOR_META.lobby;
      const toMeta = FLOOR_META[target] ?? FLOOR_META.lobby;
      const ride = {
        target,
        floorCode: toMeta.code,
        floorLabel: toMeta.label,
        direction: toMeta.order >= fromMeta.order ? "up" : "down",
      };
      liftRideRef.current = ride;
      setLiftRide(ride);
    },
    [clearTimers]
  );

  const handleRideMidpoint = useCallback(() => {
    const target = liftRideRef.current?.target;
    if (!target) return;

    /* Swap instantaneously behind closed elevator doors with transitions disabled */
    stateRef.current = {
      ...stateRef.current,
      currentFloor: target,
      isLobby: target === "lobby",
      isSliding: false,
      snapMode: true,
    };
    setSnapMode(true);
    setIsSliding(false);
    setCurrentFloor(target);

    if (target !== "lobby") {
      document.body.style.overflowY = "";
    }
    jumpToOffset(target);

    /* Wait two frames so the snapped transform paints before re-enabling transitions */
    snapRaf1Ref.current = requestAnimationFrame(() => {
      snapRaf1Ref.current = null;
      snapRaf2Ref.current = requestAnimationFrame(() => {
        snapRaf2Ref.current = null;
        setSnapMode(false);
        if (target !== "lobby") {
          ScrollTrigger.refresh();
        }
      });
    });
  }, [jumpToOffset]);

  const handleRideComplete = useCallback(() => {
    const target = liftRideRef.current?.target;
    liftRideRef.current = null;
    setLiftRide(null);
    if (target && target !== "lobby") {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, []);

  const panelTransitionClass = snapMode
    ? "transition-none"
    : "transition-[transform,opacity] duration-[750ms] ease-[cubic-bezier(.65,0,.35,1)]";

  return (
    <>
      {/* Persistent Floating Hotel Elevator Floor Nav (L · 01 · 02 · 03 · 04) */}
      <FloorElevatorNav
        activeFloor={currentFloor}
        onSelectFloor={rideToFloor}
        visible={!showPreloader}
      />

      {/* Top 100dvh Deck: Lobby (L) <-> Before & After (01) */}
      <div className="relative w-full h-viewport overflow-hidden">
        <div
          className={`absolute inset-0 w-full h-full will-change-[transform,opacity] ${panelTransitionClass}`}
          style={{
            transform: isLobby
              ? "translate3d(0, 0, 0) scale(1)"
              : "translate3d(-100%, 0, 0) scale(0.96)",
            opacity: isLobby ? 1 : 0.72,
            zIndex: isLobby ? 20 : 10,
            pointerEvents: isLobby ? "auto" : "none",
          }}
          aria-hidden={!isLobby}
        >
          <CheckInCrowdHero
            startReveal={startReveal}
            isActive={isLobby}
            onHowItWorks={() => rideToFloor("how-it-works")}
            onFeatures={() => rideToFloor("features")}
            onContact={() => rideToFloor("contact")}
            onModalChange={setModalOpen}
          />
        </div>
        <div
          className={`absolute inset-0 w-full h-full will-change-[transform,opacity] ${panelTransitionClass}`}
          style={{
            transform: isLobby
              ? "translate3d(100%, 0, 0)"
              : "translate3d(0, 0, 0)",
            opacity: 1,
            zIndex: isLobby ? 10 : 20,
            pointerEvents: isLobby ? "none" : "auto",
          }}
          aria-hidden={isLobby}
        >
          <ComparisonSection
            entered={!isLobby}
            loopsActive={
              !isLobby &&
              (currentFloor === "comparison" || currentFloor === "how-it-works")
            }
          />
        </div>
      </div>

      {/* Floor 02: How It Works (normal vertical scroll) */}
      <HowItWorksSection />

      {/* Floor 03: Features (normal vertical scroll) */}
      <FeaturesSection />

      {/* Floor 04: Clean Soft-Shadow Contact & Demo Request */}
      <ContactSection />

      {showPreloader && (
        <ElevatorPreloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      {liftRide && (
        <ElevatorTransition
          floorCode={liftRide.floorCode}
          floorLabel={liftRide.floorLabel}
          direction={liftRide.direction}
          onMidpoint={handleRideMidpoint}
          onComplete={handleRideComplete}
        />
      )}
    </>
  );
}

export default App;
