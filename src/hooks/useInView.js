import { useEffect, useRef, useState } from "react";

/* Lightweight visibility hook: true only while the element is near/in the viewport.
   Used to pause offscreen timers and looping animations for smooth scrolling. */
export function useInView(ref, rootMargin = "0px", threshold = 0) {
  const supported = typeof IntersectionObserver !== "undefined";
  const [inView, setInView] = useState(!supported);
  const stateRef = useRef(!supported);

  useEffect(() => {
    const el = ref.current;
    if (!el || !supported) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible !== stateRef.current) {
          stateRef.current = visible;
          setInView(visible);
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, threshold, supported]);

  return inView;
}
