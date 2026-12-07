"use client";
import { useEffect, useRef, useState } from "react";

// Hero photo collage: hover (laptop) or tap (phone) to wipe from AFTER to BEFORE.
// While nobody has touched it, each photo briefly shows its "before" in turn as a hint.
const TILES = [
  { after: "/reel/story-fountain-after.jpg", before: "/reel/story-fountain-before.jpg", label: "Fountain resurfacing", alt: "backyard fountain pool", big: true },
  { after: "/reel/story-mirror-after.jpg", before: "/reel/story-mirror-before.jpg", label: "LED mirror", alt: "bathroom vanity mirror" },
  { after: "/reel/story-lights-after.jpg", before: "/reel/story-lights-before.jpg", label: "Recessed lights", alt: "living room ceiling lights" },
];

export default function HeroBeforeAfter() {
  const [shown, setShown] = useState([false, false, false]); // true = showing BEFORE
  const [touched, setTouched] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const rootRef = useRef(null);
  const pointerType = useRef("mouse");

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Hint loop: one tile at a time peeks at its "before", only while on screen and untouched
  useEffect(() => {
    if (touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers = [];
    let visible = false;
    let i = 0;
    const set = (k, v) => setShown((s) => s.map((x, j) => (j === k ? v : x)));
    const step = () => {
      if (!visible) return;
      const k = i % TILES.length;
      set(k, true);
      timers.push(setTimeout(() => set(k, false), 1600));
      i++;
      timers.push(setTimeout(step, i % TILES.length === 0 ? 6000 : 2400));
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) timers.push(setTimeout(step, 1400));
      if (!visible) { timers.forEach(clearTimeout); timers = []; setShown([false, false, false]); }
    }, { threshold: 0.4 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [touched]);

  const show = (k, v) => {
    setTouched(true);
    setShown((s) => s.map((x, j) => (j === k ? v : touched ? x : false)));
  };

  return (
    <div ref={rootRef} className="anim-scale-in grid grid-cols-2 gap-3 md:gap-4" style={{ animationDelay: "120ms" }}>
      {TILES.map((t, k) => {
        const before = shown[k];
        return (
          <button
            key={t.label}
            type="button"
            aria-pressed={before}
            aria-label={`${t.label}: show ${before ? "after" : "before"} photo`}
            onPointerDown={(e) => { pointerType.current = e.pointerType; }}
            onMouseEnter={() => canHover && show(k, true)}
            onMouseLeave={() => canHover && show(k, false)}
            onClick={() => { if (pointerType.current !== "mouse" || !canHover) show(k, !before); }}
            className={`group relative overflow-hidden text-left cursor-pointer select-none ${
              t.big
                ? "row-span-2 rounded-[28px] border-2 border-[#c8763a] min-h-[340px] md:min-h-[480px]"
                : "rounded-[22px] min-h-[160px] md:min-h-[232px]"
            }`}
          >
            <img src={t.after} alt={`${t.alt}, after`} draggable="false"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            {/* BEFORE wipes down over the AFTER photo */}
            <img src={t.before} alt={`${t.alt}, before`} draggable="false" loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-[clip-path] duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
              style={{ clipPath: before ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }} />
            <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wider border-2 transition-colors duration-300 ${
              before ? "bg-white border-zinc-300 text-zinc-700" : "bg-white border-[#c8763a] text-zinc-950"}`}>
              {before ? "Before" : "After"}
            </span>
            <span className={`absolute left-3 bottom-3 bg-white rounded-full px-3 py-1.5 font-black ${t.big ? "text-xs md:text-sm" : "text-xs"}`}>
              {t.label}
            </span>
            {t.big && (
              <span className={`absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-zinc-700 transition-opacity duration-300 ${touched ? "opacity-0" : "opacity-100"}`}>
                {canHover ? "Hover for before" : "Tap for before"}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
