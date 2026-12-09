import { useCallback, useEffect, useRef, useState } from "react";

type Props = { className?: string };

/** Interactive neural-network visual — tilts, shifts and reacts when cursor touches it. */
export function NeuralBrainVisual({ className = "" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);
  const [active, setActive] = useState(false);
  const rafRef = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const tick = useCallback(() => {
    // Smooth lerp toward target
    current.current.x += (target.current.x - current.current.x) * 0.14;
    current.current.y += (target.current.y - current.current.y) * 0.14;
    setTx(current.current.x);
    setTy(current.current.y);
    if (
      Math.abs(target.current.x - current.current.x) > 0.0008 ||
      Math.abs(target.current.y - current.current.y) > 0.0008
    ) {
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    target.current = { x: nx, y: ny };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  const onEnter = () => setActive(true);

  const onLeave = () => {
    setActive(false);
    target.current = { x: 0, y: 0 };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  // Touch support
  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el || !e.touches[0]) return;
    const t = e.touches[0];
    const r = el.getBoundingClientRect();
    const nx = ((t.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((t.clientY - r.top) / r.height - 0.5) * 2;
    target.current = { x: nx, y: ny };
    setActive(true);
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  const onTouchEnd = () => {
    setActive(false);
    target.current = { x: 0, y: 0 };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Stronger parallax / 3D amounts so movement is clearly visible
  const rotY = tx * 18;
  const rotX = -ty * 14;
  const shiftX = tx * 22;
  const shiftY = ty * 22;
  const scale = active ? 1.05 : 1;

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className={`relative aspect-square w-full cursor-crosshair overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 via-background to-amber-50 shadow-2xl shadow-sky-900/10 ring-1 ring-border/40 ${className}`}
      style={{ perspective: "1000px", touchAction: "none" }}
    >
      <div
        className="size-full will-change-transform"
        style={{
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
          transformStyle: "preserve-3d",
          transition: active ? "none" : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <svg
          viewBox="0 0 400 400"
          className="size-full"
          aria-label="Interactive neural network diagram"
          style={{
            transform: `translate3d(${shiftX}px, ${shiftY}px, 0)`,
            transition: active ? "none" : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <defs>
            <radialGradient id="ng" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgb(56,189,248)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="rgb(56,189,248)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="lineG" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(14,165,233)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="rgb(251,146,60)" stopOpacity="0.5" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#ng)" />
          <g stroke="url(#lineG)" strokeWidth="1.25" fill="none" opacity="0.75">
            <line x1="80" y1="120" x2="160" y2="90" />
            <line x1="160" y1="90" x2="240" y2="100" />
            <line x1="240" y1="100" x2="320" y2="140" />
            <line x1="80" y1="120" x2="140" y2="180" />
            <line x1="160" y1="90" x2="200" y2="180" />
            <line x1="240" y1="100" x2="260" y2="190" />
            <line x1="320" y1="140" x2="300" y2="220" />
            <line x1="140" y1="180" x2="200" y2="180" />
            <line x1="200" y1="180" x2="260" y2="190" />
            <line x1="260" y1="190" x2="300" y2="220" />
            <line x1="140" y1="180" x2="120" y2="260" />
            <line x1="200" y1="180" x2="180" y2="270" />
            <line x1="200" y1="180" x2="230" y2="280" />
            <line x1="260" y1="190" x2="280" y2="270" />
            <line x1="120" y1="260" x2="180" y2="270" />
            <line x1="180" y1="270" x2="230" y2="280" />
            <line x1="230" y1="280" x2="280" y2="270" />
            <line x1="120" y1="260" x2="100" y2="320" />
            <line x1="180" y1="270" x2="160" y2="340" />
            <line x1="230" y1="280" x2="250" y2="340" />
            <line x1="280" y1="270" x2="310" y2="320" />
            <line x1="80" y1="120" x2="60" y2="200" />
            <line x1="60" y1="200" x2="120" y2="260" />
            <line x1="320" y1="140" x2="350" y2="210" />
            <line x1="350" y1="210" x2="300" y2="220" />
            <line x1="160" y1="90" x2="200" y2="50" />
            <line x1="240" y1="100" x2="280" y2="50" />
            <line x1="200" y1="50" x2="280" y2="50" />
          </g>
          <g fill="rgb(14,165,233)">
            <circle cx="80" cy="120" r="14" opacity="0.12" />
            <circle cx="80" cy="120" r="5" opacity="0.9" />
            <circle cx="160" cy="90" r="17" opacity="0.12" />
            <circle cx="160" cy="90" r="6" opacity="0.9" />
            <circle cx="240" cy="100" r="15" opacity="0.12" />
            <circle cx="240" cy="100" r="5.5" opacity="0.9" />
            <circle cx="320" cy="140" r="14" opacity="0.12" />
            <circle cx="320" cy="140" r="5" opacity="0.9" />
            <circle cx="140" cy="180" r="18" opacity="0.12" />
            <circle cx="140" cy="180" r="6.5" opacity="0.9" />
            <circle cx="200" cy="180" r="20" opacity="0.12" />
            <circle cx="200" cy="180" r="7" opacity="0.9" />
            <circle cx="260" cy="190" r="17" opacity="0.12" />
            <circle cx="260" cy="190" r="6" opacity="0.9" />
            <circle cx="300" cy="220" r="14" opacity="0.12" />
            <circle cx="300" cy="220" r="5" opacity="0.9" />
            <circle cx="120" cy="260" r="15" opacity="0.12" />
            <circle cx="120" cy="260" r="5.5" opacity="0.9" />
            <circle cx="180" cy="270" r="17" opacity="0.12" />
            <circle cx="180" cy="270" r="6" opacity="0.9" />
            <circle cx="230" cy="280" r="15" opacity="0.12" />
            <circle cx="230" cy="280" r="5.5" opacity="0.9" />
            <circle cx="280" cy="270" r="14" opacity="0.12" />
            <circle cx="280" cy="270" r="5" opacity="0.9" />
            <circle cx="100" cy="320" r="13" opacity="0.12" />
            <circle cx="100" cy="320" r="4.5" opacity="0.9" />
            <circle cx="160" cy="340" r="14" opacity="0.12" />
            <circle cx="160" cy="340" r="5" opacity="0.9" />
            <circle cx="250" cy="340" r="14" opacity="0.12" />
            <circle cx="250" cy="340" r="5" opacity="0.9" />
            <circle cx="310" cy="320" r="13" opacity="0.12" />
            <circle cx="310" cy="320" r="4.5" opacity="0.9" />
            <circle cx="60" cy="200" r="13" opacity="0.12" />
            <circle cx="60" cy="200" r="4.5" opacity="0.9" />
            <circle cx="350" cy="210" r="13" opacity="0.12" />
            <circle cx="350" cy="210" r="4.5" opacity="0.9" />
            <circle cx="200" cy="50" r="14" opacity="0.12" />
            <circle cx="200" cy="50" r="5" opacity="0.9" />
            <circle cx="280" cy="50" r="13" opacity="0.12" />
            <circle cx="280" cy="50" r="4.5" opacity="0.9" />
          </g>
          {/* Cursor-attracted pulse dots */}
          <circle
            cx={170 + tx * 28}
            cy={135 + ty * 28}
            r={active ? 5.5 : 3.2}
            fill="rgb(251,146,60)"
            filter={active ? "url(#glow)" : undefined}
            style={{ transition: "r 0.2s ease" }}
          >
            <animate attributeName="opacity" values="0.35;1;0.35" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle
            cx={230 + tx * 32}
            cy={230 + ty * 32}
            r={active ? 5.5 : 3.2}
            fill="rgb(251,146,60)"
            filter={active ? "url(#glow)" : undefined}
            style={{ transition: "r 0.2s ease" }}
          >
            <animate attributeName="opacity" values="0.35;1;0.35" dur="1.7s" begin="0.35s" repeatCount="indefinite" />
          </circle>
          <circle
            cx={155 + tx * 24}
            cy={305 + ty * 24}
            r={active ? 4.8 : 2.8}
            fill="rgb(251,146,60)"
            filter={active ? "url(#glow)" : undefined}
            style={{ transition: "r 0.2s ease" }}
          >
            <animate attributeName="opacity" values="0.35;1;0.35" dur="2s" begin="0.7s" repeatCount="indefinite" />
          </circle>
          {/* Extra reactive node near center when active */}
          <circle
            cx={200 + tx * 12}
            cy={180 + ty * 12}
            r={active ? 3.5 : 0}
            fill="rgb(56,189,248)"
            opacity={active ? 0.9 : 0}
            style={{ transition: "r 0.25s ease, opacity 0.25s ease" }}
          />
        </svg>
      </div>
      <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] tracking-[0.2em] text-muted-foreground/70 uppercase">
        Neural network · move cursor
      </p>
    </div>
  );
}
