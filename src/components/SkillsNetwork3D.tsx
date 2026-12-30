import { useEffect, useRef } from "react";

const LABELS = [
  "Python",
  "SQL",
  "DSA",
  "Machine Learning",
  "Deep Learning",
  "NLP",
  "Generative AI",
  "PyTorch",
  "RAG",
  "Transformers",
  "XGBoost",
  "LangChain",
];

type Node3 = {
  x: number;
  y: number;
  z: number;
  hx: number;
  hy: number;
  hz: number;
  vx: number;
  vy: number;
  vz: number;
  label?: string;
  r: number;
};

/** Perspective skill network — cursor repulsion + soft return to orbit around the moon. */
export function SkillsNetwork3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    /** Cursor in canvas pixels; -1 means off-canvas */
    let mxPx = -1;
    let myPx = -1;
    let reduced = false;
    let visible = true;

    const nodes: Node3[] = [];
    const NODE_COUNT = 32;
    const FOCAL = 420;
    const REPEL_RADIUS = 120;
    const REPEL_STRENGTH = 2.4;
    const SPRING = 0.018;
    const DAMP = 0.92;
    const DRIFT = 0.04;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (w < 2 || h < 2) return;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const isLabel = i < LABELS.length;
        const x = (Math.random() - 0.5) * 520;
        const y = (Math.random() - 0.5) * 360;
        const z = Math.random() * 500 + 80;
        nodes.push({
          x,
          y,
          z,
          hx: x,
          hy: y,
          hz: z,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          vz: (Math.random() - 0.5) * 0.08,
          label: isLabel ? LABELS[i] : undefined,
          r: isLabel ? 2.4 : 1.2 + Math.random() * 1.2,
        });
      }
    };

    const project = (n: Node3, rotY: number, rotX: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      let x = n.x;
      let y = n.y;
      let z = n.z;

      const xz = x * cosY - z * sinY;
      z = x * sinY + z * cosY;
      x = xz;
      const yz = y * cosX - z * sinX;
      z = y * sinX + z * cosX;
      y = yz;

      const scale = FOCAL / (FOCAL + z);
      return {
        sx: w / 2 + x * scale,
        sy: h / 2 + y * scale,
        scale,
        depth: z,
      };
    };

    let t0 = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (reduced || !visible) return;
      if (now - t0 < 16) return;
      const dt = Math.min(48, now - t0) / 16;
      t0 = now;

      // Slow ambient orbit of the whole field around the moon
      const rotY = now * 0.00012;
      const rotX = Math.sin(now * 0.00008) * 0.08;

      // Soft home drift so the cloud stays alive
      for (const n of nodes) {
        n.hx += (Math.random() - 0.5) * DRIFT * dt;
        n.hy += (Math.random() - 0.5) * DRIFT * dt;
        n.hz += (Math.random() - 0.5) * DRIFT * 0.5 * dt;
        n.hx = Math.max(-280, Math.min(280, n.hx));
        n.hy = Math.max(-200, Math.min(200, n.hy));
        n.hz = Math.max(80, Math.min(560, n.hz));
      }

      // Cursor repulsion in screen space → push 3D nodes away, then spring home
      const hasCursor = mxPx >= 0 && myPx >= 0;

      for (const n of nodes) {
        // Spring back toward home (orbit around moon)
        n.vx += (n.hx - n.x) * SPRING * dt;
        n.vy += (n.hy - n.y) * SPRING * dt;
        n.vz += (n.hz - n.z) * SPRING * dt;

        if (hasCursor) {
          const p = project(n, rotY, rotX);
          const dx = p.sx - mxPx;
          const dy = p.sy - myPx;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
          if (dist < REPEL_RADIUS) {
            const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH * dt;
            // Push away from cursor in screen plane, mapped into x/y velocity
            n.vx += (dx / dist) * force * 1.1;
            n.vy += (dy / dist) * force * 1.1;
            // Slight depth kick so it feels 3D
            n.vz += force * 0.35;
          }
        }

        n.vx *= DAMP;
        n.vy *= DAMP;
        n.vz *= DAMP;

        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.z += n.vz * dt;

        // Soft bounds so nothing flies off forever
        if (n.x < -320 || n.x > 320) n.vx *= -0.5;
        if (n.y < -240 || n.y > 240) n.vy *= -0.5;
        if (n.z < 40 || n.z > 620) n.vz *= -0.5;
        n.x = Math.max(-340, Math.min(340, n.x));
        n.y = Math.max(-260, Math.min(260, n.y));
        n.z = Math.max(40, Math.min(640, n.z));
      }

      ctx.clearRect(0, 0, w, h);

      const projected = nodes.map((n) => ({ n, p: project(n, rotY, rotX) }));
      projected.sort((a, b) => b.p.depth - a.p.depth);

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.n.x - b.n.x;
          const dy = a.n.y - b.n.y;
          const dz = a.n.z - b.n.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist > 130) continue;
          const alpha = (1 - dist / 130) * 0.18 * Math.min(a.p.scale, b.p.scale);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(a.p.sx, a.p.sy);
          ctx.lineTo(b.p.sx, b.p.sy);
          ctx.stroke();
        }
      }

      for (const { n, p } of projected) {
        const r = n.r * p.scale * 1.6;
        const glow = n.label ? 0.5 : 0.3;

        // Brighter when near cursor
        let boost = 1;
        if (hasCursor) {
          const ddx = p.sx - mxPx;
          const ddy = p.sy - myPx;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < REPEL_RADIUS) boost = 1 + (1 - d / REPEL_RADIUS) * 0.55;
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(14, 165, 233, ${glow * 0.25 * p.scale * boost})`;
        ctx.arc(p.sx, p.sy, r * 3.2 * (boost > 1 ? 1.15 : 1), 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = n.label
          ? `rgba(186, 230, 253, ${0.85 * p.scale * Math.min(boost, 1.2)})`
          : `rgba(125, 211, 252, ${0.5 * p.scale * Math.min(boost, 1.2)})`;
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        if (n.label && p.scale > 0.55) {
          ctx.font = `${Math.max(9, 11 * p.scale)}px "IBM Plex Mono", ui-monospace, monospace`;
          ctx.fillStyle = `rgba(224, 242, 254, ${0.55 * p.scale})`;
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(n.label, p.sx, p.sy - r - 4);
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mxPx = e.clientX - rect.left;
      myPx = e.clientY - rect.top;
    };

    const onLeave = () => {
      mxPx = -1;
      myPx = -1;
    };

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced = mq.matches;
    const onMq = () => {
      reduced = mq.matches;
      if (!reduced && visible) {
        t0 = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    };
    mq.addEventListener("change", onMq);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible && !reduced) {
          t0 = performance.now();
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      },
      { rootMargin: "40px", threshold: 0.01 },
    );
    io.observe(canvas);

    resize();
    seed();
    window.addEventListener("resize", resize, { passive: true });
    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);

    if (!reduced) raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      mq.removeEventListener("change", onMq);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-auto absolute inset-0 z-[1] size-full opacity-70"
      aria-hidden
    />
  );
}
