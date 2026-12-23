/* Persistent Floating Hotel Elevator Floor Selector — pure Tailwind CSS.
   Desktop (>=768px): sleek vertical frosted-glass elevator keypad on the right edge.
   Mobile (<768px): clean hamburger button opening a frosted-glass elevator floor menu. */
import { useEffect, useRef, useState } from "react";

const FLOORS = [
  { id: "lobby", code: "L", label: "Lobby · Home" },
  { id: "comparison", code: "01", label: "Before & After" },
  { id: "how-it-works", code: "02", label: "How It Works" },
  { id: "features", code: "03", label: "Features" },
  { id: "contact", code: "04", label: "Contact" },
];

export function FloorElevatorNav({ activeFloor = "lobby", onSelectFloor, visible = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onOutside = (e) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("keydown", onEsc);
    };
  }, [menuOpen]);

  const handlePick = (id) => {
    setMenuOpen(false);
    onSelectFloor?.(id);
  };

  return (
    <div
      className={`transition-opacity duration-500 ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Desktop: Sleek vertical elevator button panel */}
      <nav
        aria-label="Floor navigation"
        className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-2 py-2.5 px-2 rounded-full bg-white/72 backdrop-blur-xl border border-cid-navy/10 shadow-[0_18px_40px_-20px_rgba(4,28,44,.28),inset_0_1px_0_rgba(255,255,255,.85)]"
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-cid-emerald-bright shadow-[0_0_8px_rgba(16,185,129,.8)] mb-0.5"
          aria-hidden="true"
        />
        {FLOORS.map((f, idx) => {
          const isAct = activeFloor === f.id;
          return (
            <div key={f.id} className="flex flex-col items-center gap-2">
              {idx === 1 && (
                <span className="w-5 h-px bg-cid-navy/12 -my-0.5" aria-hidden="true" />
              )}
              <button
                type="button"
                onClick={() => handlePick(f.id)}
                aria-current={isAct ? "page" : undefined}
                aria-label={`Go to floor ${f.code}: ${f.label}`}
                className={`group relative w-9 h-9 rounded-full grid place-items-center font-mono text-[11px] font-semibold cursor-pointer transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-cid-emerald-bright/30 ${
                  isAct
                    ? "bg-cid-navy text-[#6ee7b7] shadow-[0_0_0_2px_rgba(16,185,129,.35),0_8px_18px_-8px_rgba(4,28,44,.55)]"
                    : "bg-transparent text-cid-ink/75 hover:bg-cid-mint hover:text-cid-emerald-dark"
                }`}
              >
                <span>{f.code}</span>
                <span className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-full bg-cid-navy text-white font-sans text-[11.5px] font-medium whitespace-nowrap opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-[0_8px_20px_-10px_rgba(4,28,44,.45)]">
                  {f.label}
                </span>
              </button>
            </div>
          );
        })}
      </nav>

      {/* Mobile: Sleek top-right hamburger button + expandable elevator floor menu */}
      <div
        ref={mobileRef}
        className="md:hidden fixed right-3 top-[calc(60px+env(safe-area-inset-top,0px))] z-50 flex flex-col items-end pointer-events-none"
      >
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Open floor menu"
          className={`pointer-events-auto w-9 h-9 rounded-full grid place-items-center backdrop-blur-xl border cursor-pointer transition-all duration-200 outline-none shadow-[0_10px_24px_-12px_rgba(4,28,44,.32),inset_0_1px_0_rgba(255,255,255,.88)] ${
            menuOpen
              ? "bg-cid-navy border-cid-navy text-[#6ee7b7]"
              : "bg-white/85 border-cid-navy/12 text-cid-navy"
          }`}
        >
          <span className="relative w-4 h-3 flex flex-col justify-between items-center" aria-hidden="true">
            <span
              className={`block w-full h-[1.8px] rounded-full bg-current transition-all duration-200 origin-center ${
                menuOpen ? "translate-y-[5.1px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-full h-[1.8px] rounded-full bg-current transition-opacity duration-150 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block w-full h-[1.8px] rounded-full bg-current transition-all duration-200 origin-center ${
                menuOpen ? "-translate-y-[5.1px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        {/* Expandable frosted-glass elevator floor menu */}
        <nav
          aria-label="Floor navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute right-0 top-full mt-2 w-48 p-2 rounded-2xl bg-white/92 backdrop-blur-2xl border border-cid-navy/10 shadow-[0_24px_52px_-20px_rgba(4,28,44,.38),inset_0_1px_0_rgba(255,255,255,.9)] origin-top-right transition-all duration-200 ${
            menuOpen
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-95 -translate-y-1.5 pointer-events-none"
          }`}
        >
          <div className="flex items-center gap-2 px-2.5 pt-1 pb-2 text-[9.5px] font-mono font-semibold tracking-[0.14em] uppercase text-cid-muted border-b border-cid-navy/8">
            <span className="w-1.5 h-1.5 rounded-full bg-cid-emerald-bright shadow-[0_0_6px_rgba(16,185,129,.8)]" aria-hidden="true" />
            <span>Select Floor</span>
          </div>

          <div className="flex flex-col gap-1 pt-2">
            {FLOORS.map((f, idx) => {
              const isAct = activeFloor === f.id;
              return (
                <div key={f.id} className="flex flex-col gap-1">
                  {idx === 1 && (
                    <span className="mx-2 my-0.5 h-px bg-cid-navy/8" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    onClick={() => handlePick(f.id)}
                    aria-current={isAct ? "page" : undefined}
                    className={`flex items-center gap-2.5 w-full px-2.5 py-2 rounded-xl text-left cursor-pointer transition-all duration-150 outline-none ${
                      isAct
                        ? "bg-cid-navy text-white shadow-[0_8px_18px_-10px_rgba(4,28,44,.55)]"
                        : "text-cid-navy hover:bg-cid-mint"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg grid place-items-center font-mono text-[10.5px] font-semibold shrink-0 ${
                        isAct
                          ? "bg-cid-emerald-bright/20 text-[#6ee7b7] border border-cid-emerald-bright/30"
                          : "bg-cid-bg text-cid-emerald border border-cid-navy/8"
                      }`}
                    >
                      {f.code}
                    </span>
                    <span className="text-[12.5px] font-semibold flex-1">{f.label}</span>
                    {isAct && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cid-emerald-bright" aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

export default FloorElevatorNav;
