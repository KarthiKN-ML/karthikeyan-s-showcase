import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props = { className?: string };

type Node = { id: number; x: number; y: number; r: number };

/** Interactive neural-network visual — only the neuron under the cursor moves. */
export function NeuralBrainVisual({ className = "" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverId, setHoverId] = useState<number | null>(null);
  const [offsets, setOffsets] = useState<Record<number, { x: number; y: number }>>({});
  const rafRef = useRef(0);
  const targets = useRef<Record<number, { x: number; y: number }>>({});
  const currents = useRef<Record<number, { x: number; y: number }>>({});

  const nodes: Node[] = useMemo(
    () => [
      { id: 0, x: 80, y: 120, r: 5 },
      { id: 1, x: 160, y: 90, r: 6 },
      { id: 2, x: 240, y: 100, r: 5.5 },
      { id: 3, x: 320, y: 140, r: 5 },
      { id: 4, x: 140, y: 180, r: 6.5 },
      { id: 5, x: 200, y: 180, r: 7 },
      { id: 6, x: 260, y: 190, r: 6 },
      { id: 7, x: 300, y: 220, r: 5 },
      { id: 8, x: 120, y: 260, r: 5.5 },
      { id: 9, x: 180, y: 270, r: 6 },
      { id: 10, x: 230, y: 280, r: 5.5 },
      { id: 11, x: 280, y: 270, r: 5 },
      { id: 12, x: 100, y: 320, r: 4.5 },
      { id: 13, x: 160, y: 340, r: 5 },
      { id: 14, x: 250, y: 340, r: 5 },
      { id: 15, x: 310, y: 320, r: 4.5 },
      { id: 16, x: 60, y: 200, r: 4.5 },
      { id: 17, x: 350, y: 210, r: 4.5 },
      { id: 18, x: 200, y: 50, r: 5 },
      { id: 19, x: 280, y: 50, r: 4.5 },
    ],
    [],
  );

  const links = useMemo(
    () => [
      [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 7],
      [4, 5], [5, 6], [6, 7], [4, 8], [5, 9], [5, 10], [6, 11],
      [8, 9], [9, 10], [10, 11], [8, 12], [9, 13], [10, 14], [11, 15],
      [0, 16], [16, 8], [3, 17], [17, 7], [1, 18], [2, 19], [18, 19],
    ],
    [],
  );

  const tick = useCallback(() => {
    let moving = false;
    const next: Record<number, { x: number; y: number }> = { ...currents.current };
    for (const n of nodes) {
      const t = targets.current[n.id] ?? { x: 0, y: 0 };
      const c = currents.current[n.id] ?? { x: 0, y: 0 };
      const nx = c.x + (t.x - c.x) * 0.22;
      const ny = c.y + (t.y - c.y) * 0.22;
      next[n.id] = { x: nx, y: ny };
      if (Math.abs(t.x - nx) > 0.05 || Math.abs(t.y - ny) > 0.05) moving = true;
    }
    currents.current = next;
    setOffsets({ ...next });
    if (moving) rafRef.current = requestAnimationFrame(tick);
  }, [nodes]);

  const schedule = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  const svgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };

  const nearest = (x: number, y: number) => {
    let best: number | null = null;
    let bestD = 28; // hit radius in SVG units
    for (const n of nodes) {
      const ox = offsets[n.id]?.x ?? 0;
      const oy = offsets[n.id]?.y ?? 0;
      const dx = n.x + ox - x;
      const dy = n.y + oy - y;
      const d = Math.hypot(dx, dy);
      if (d < bestD) {
        bestD = d;
        best = n.id;
      }
    }
    return best;
  };

  const onMove = (e: React.MouseEvent) => {
    const p = svgPoint(e.clientX, e.clientY);
    if (!p) return;
    const id = nearest(p.x, p.y);
    setHoverId(id);

    // Reset all targets first
    for (const n of nodes) {
      if (n.id !== id) targets.current[n.id] = { x: 0, y: 0 };
    }

    if (id !== null) {
      const n = nodes.find((node) => node.id === id)!;
      const ox = offsets[id]?.x ?? 0;
      const oy = offsets[id]?.y ?? 0;
      // Pull slightly toward cursor from rest position
      const dx = p.x - (n.x + ox);
      const dy = p.y - (n.y + oy);
      const pull = 10;
      const len = Math.hypot(dx, dy) || 1;
      targets.current[id] = {
        x: Math.max(-14, Math.min(14, (dx / len) * pull)),
        y: Math.max(-14, Math.min(14, (dy / len) * pull)),
      };
    }
    schedule();
  };

  const onLeave = () => {
    setHoverId(null);
    for (const n of nodes) targets.current[n.id] = { x: 0, y: 0 };
    schedule();
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const pos = (n: Node) => {
    const o = offsets[n.id] ?? { x: 0, y: 0 };
    return { x: n.x + o.x, y: n.y + o.y };
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative aspect-square w-full cursor-crosshair overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 via-background to-amber-50 shadow-2xl shadow-sky-900/10 ring-1 ring-border/40 ${className}`}
      style={{ touchAction: "none" }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 400 400"
        className="size-full"
        aria-label="Interactive neural network — hover a neuron"
      >
        <defs>
          <radialGradient id="ng" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(56,189,248)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="rgb(56,189,248)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lineG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(14,165,233)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="rgb(251,146,60)" stopOpacity="0.45" />
          </linearGradient>
          <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="200" cy="200" r="180" fill="url(#ng)" />

        {/* Links follow node positions */}
        <g stroke="url(#lineG)" strokeWidth="1.25" fill="none" opacity="0.75">
          {links.map(([a, b], i) => {
            const na = nodes[a]!;
            const nb = nodes[b]!;
            const pa = pos(na);
            const pb = pos(nb);
            const active = hoverId === a || hoverId === b;
            return (
              <line
                key={i}
                x1={pa.x}
                y1={pa.y}
                x2={pb.x}
                y2={pb.y}
                strokeWidth={active ? 2 : 1.25}
                opacity={active ? 1 : 0.75}
                style={{ transition: "stroke-width 0.15s ease, opacity 0.15s ease" }}
              />
            );
          })}
        </g>

        {/* Neurons */}
        <g>
          {nodes.map((n) => {
            const p = pos(n);
            const active = hoverId === n.id;
            return (
              <g key={n.id} style={{ transition: "none" }}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={active ? n.r * 3.2 : n.r * 2.4}
                  fill={active ? "rgb(251,146,60)" : "rgb(14,165,233)"}
                  opacity={active ? 0.22 : 0.12}
                  style={{ transition: "r 0.15s ease, opacity 0.15s ease, fill 0.15s ease" }}
                />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={active ? n.r * 1.35 : n.r}
                  fill={active ? "rgb(251,146,60)" : "rgb(14,165,233)"}
                  opacity={0.95}
                  filter={active ? "url(#nodeGlow)" : undefined}
                  style={{ transition: "r 0.15s ease, fill 0.15s ease" }}
                />
              </g>
            );
          })}
        </g>
      </svg>

      <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] tracking-[0.2em] text-muted-foreground/70 uppercase">
        Hover a neuron
      </p>
    </div>
  );
}
