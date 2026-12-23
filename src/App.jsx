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
ScrollTrigger.config({ ignoreMobileResize: true });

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
  const tickerCbRef = useRef(null);
  const slideTimerRef = useRef(null);
  const snapRaf1Ref = useRef(null);
  const snapRaf2Ref = useRef(null);
  const liftRideRef = useRef(null);
  const lastScrolledDownAtRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const sectionTopsRef = useRef({ hiw: Infinity, features: Infinity, contact: Infinity });
  const stateRef = useRef({
    currentFloor: "lobby",
    isLobby: true,
    isSliding: false,
    isBusy: true,
    snapMode: false,
  });

  const measureSectionTops = useCallback(() => {
    const topOf = (id) => {
      const el = document.getElementById(id);
      return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
    };
    sectionTopsRef.current = {
      hiw: topOf("how-it-works"),
      features: topOf("features"),
      contact: topOf("contact"),
    };
  }, []);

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

  /* Cache section offsets once and on resize/layout changes instead of reading
     them on every scroll frame. */
  useEffect(() => {
    measureSectionTops();
    let resizeRaf = 0;
    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        measureSectionTops();
      });
    };
    const onLoad = () => measureSectionTops();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("load", onLoad);
    document.fonts?.ready?.then(measureSectionTops).catch(() => {});
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
    };
  }, [measureSectionTops]);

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

  /* Lenis smooth scrolling on desktop & mobile (skipped only for reduced-motion).
     Ticker callback is only attached while scrolling is unlocked on Floors 01–04. */
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 0.45,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.1,
      touchInertiaExponent: 1.5,
      touchMultiplier: 1,
      autoRaf: false,
      autoResize: true,
      virtualScroll: ({ deltaY, event }) => {
        const s = stateRef.current;
        if (s.isLobby || s.isSliding || s.isBusy) return false;
        if (s.currentFloor === "comparison" && window.scrollY <= 2) {
          const isTouch = event?.type?.startsWith("touch");
          if (deltaY < (isTouch ? -24 : -18)) return false;
        }
        return true;
      },
    });

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    lenisRef.current = lenis;
    tickerCbRef.current = onTick;

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const s = stateRef.current;
    if (s.isLobby || s.isSliding || s.isBusy) {
      lenis.stop();
    } else {
      gsap.ticker.add(onTick);
    }

    return () => {
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
      tickerCbRef.current = null;
    };
  }, []);

  /* Declarative body scroll lock + conditional Lenis ticker synced from React state */
  useEffect(() => {
    const locked = isLobby || isSliding || isBusy;
    document.body.style.overflowY = locked ? "hidden" : "";
    const lenis = lenisRef.current;
    const onTick = tickerCbRef.current;
    if (lenis && onTick) {
      if (locked) {
        gsap.ticker.remove(onTick);
        lenis.stop();
      } else {
        lenis.resize();
        lenis.start();
        gsap.ticker.add(onTick);
      }
    }
    return () => {
      document.body.style.overflowY = "";
      if (onTick) gsap.ticker.remove(onTick);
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
      }, SLIDE_DURATION_MS);
    },
    [clearTimers, jumpToOffset]
  );

  /* Track active floor from cached offsets on a rAF-throttled scroll listener.
     Uses directional thresholds (hysteresis) so the active floor never flickers
     while scrolling across a section boundary. */
  useEffect(() => {
    let raf = 0;

    const updateFloor = () => {
      raf = 0;
      const y = window.scrollY;
      const prevY = lastScrollYRef.current;
      const movingDown = y >= prevY;
      lastScrollYRef.current = y;

      if (y > 4) {
        lastScrolledDownAtRef.current = performance.now();
      }

      const s = stateRef.current;
      if (s.isBusy || s.isSliding || s.snapMode || s.isLobby) return;

      const vh = window.innerHeight;
      const line = y + vh * (movingDown ? 0.42 : 0.58);
      const { hiw, features, contact } = sectionTopsRef.current;

      let next = "comparison";
      if (line >= contact) next = "contact";
      else if (line >= features) next = "features";
      else if (line >= hiw) next = "how-it-works";

      if (next !== s.currentFloor) {
        stateRef.current = { ...stateRef.current, currentFloor: next };
        setCurrentFloor(next);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateFloor);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* Wheel, touch, and keyboard transitions between Lobby (L) and Before & After (01).
     Only attach these non-passive listeners on those two floors so native scrolling
     through 02 / 03 / 04 stays fully compositor-driven with zero interception latency. */
  const interceptBoundary = currentFloor === "lobby" || currentFloor === "comparison";
  useEffect(() => {
    if (!interceptBoundary) return undefined;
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

      // Guard against trackpad momentum bouncing straight back to Lobby at scrollY === 0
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
      if (touchStartedInteractive) return;

      const s = stateRef.current;
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const dy = touchStartY - currentY;

      // Fast-path downward native scrolling on Floor 01 -> 02 with zero DOM queries
      if (!s.isLobby && !s.isBusy && !s.isSliding && (!touchStartedAtTop || dy >= 0)) return;

      if (document.querySelector("[data-modal-open='true']")) return;

      if (s.isBusy || s.isSliding) {
        e.preventDefault();
        return;
      }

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
  }, [interceptBoundary, triggerDeckSlide]);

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
    lastScrollYRef.current = window.scrollY;
    measureSectionTops();

    /* Wait two frames so the snapped transform paints before re-enabling transitions */
    snapRaf1Ref.current = requestAnimationFrame(() => {
      snapRaf1Ref.current = null;
      snapRaf2Ref.current = requestAnimationFrame(() => {
        snapRaf2Ref.current = null;
        setSnapMode(false);
      });
    });
  }, [jumpToOffset, measureSectionTops]);

  const handleRideComplete = useCallback(() => {
    const target = liftRideRef.current?.target;
    liftRideRef.current = null;
    setLiftRide(null);
    if (target && target !== "lobby") {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, []);

  const handleHowItWorks = useCallback(() => rideToFloor("how-it-works"), [rideToFloor]);
  const handleFeatures = useCallback(() => rideToFloor("features"), [rideToFloor]);
  const handleContact = useCallback(() => rideToFloor("contact"), [rideToFloor]);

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
          className={`absolute inset-0 w-full h-full ${panelTransitionClass}`}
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
            isActive={isLobby && !showPreloader && !liftRide}
            onHowItWorks={handleHowItWorks}
            onFeatures={handleFeatures}
            onContact={handleContact}
            onModalChange={setModalOpen}
          />
        </div>
        <div
          className={`absolute inset-0 w-full h-full ${panelTransitionClass}`}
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
          <ComparisonSection entered={!isLobby} />
        </div>
      </div>

      {/* Keep below-fold floors hidden while locked on Lobby so 100svh never leaks Floor 02 */}
      <div className={isLobby ? "invisible" : "visible"}>
        {/* Floor 02: How It Works (normal vertical scroll) */}
        <HowItWorksSection />

        {/* Floor 03: Features (normal vertical scroll) */}
        <FeaturesSection />

        {/* Floor 04: Clean Soft-Shadow Contact & Demo Request */}
        <ContactSection />
      </div>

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
