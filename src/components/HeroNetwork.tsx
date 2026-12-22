"use client";
import { useEffect, useRef, useState } from "react";
import StaticNetwork, { H, LAYERS, W, layout } from "./StaticNetwork";

/*
 * The hero network, alive: edges draw in layer by layer, then cyan pulses run "inference" from the input
 * layer to the output. With a fine pointer the lit path re-routes toward the cursor and a click fires a wave
 * through every layer. Canvas 2D; paused off-screen and in hidden tabs. Under reduced motion the static SVG
 * is shown instead (globals.css), and this never starts.
 */

const nodes = layout(LAYERS);
const DEFAULT_PATH = [1, 2, 4, 1];
const ACCENT = "34, 211, 238";
const FG = "237, 237, 239";
const PAPER = "#0A0A0B";
const DRAW_IN_MS = 800;
const SEG_S = 0.34; // seconds for a pulse to cross one layer
const MAX_PULSES = 4;

type Edge = { l: number; i: number; j: number; ax: number; ay: number; bx: number; by: number };
const edges: Edge[] = [];
for (let l = 0; l < LAYERS.length - 1; l++)
  nodes[l].forEach((a, i) => nodes[l + 1].forEach((b, j) => edges.push({ l, i, j, ax: a.x, ay: a.y, bx: b.x, by: b.y })));
const edgeIndex = (l: number, i: number, j: number) => edges.findIndex((e) => e.l === l && e.i === i && e.j === j);
// Flat node ids: layer offset + index.
const offset = LAYERS.map((_, l) => LAYERS.slice(0, l).reduce((a, b) => a + b, 0));
const nodeCount = LAYERS.reduce((a, b) => a + b, 0);

type Pulse = { path: number[]; seg: number; t: number };

function start(wrap: HTMLDivElement, cv: HTMLCanvasElement) {
  const maybe = cv.getContext("2d");
  if (!maybe) return () => {};
  const ctx: CanvasRenderingContext2D = maybe;
  const section = wrap.closest("section") ?? wrap;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  let scale = 1;
  let dpr = 1;
  const base = document.createElement("canvas"); // all edges at rest, drawn once per resize
  const glow = document.createElement("canvas"); // soft cyan dot, reused for pulse heads and node flashes

  const litE = new Float32Array(edges.length);
  const nearE = new Float32Array(edges.length);
  const litN = new Float32Array(nodeCount);
  const flash = new Float32Array(nodeCount);
  let path = DEFAULT_PATH.slice();
  let pulses: Pulse[] = [];
  let wave = -1; // 0..LAYERS-1 while a click wave runs
  let cursor: { x: number; y: number } | null = null;
  let drawStart = -1;
  let nextSpawn = 0;
  let raf = 0;
  let last = 0;
  let onScreen = true;

  function resize() {
    const r = wrap.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    scale = r.width / W;
    for (const c of [cv, base]) {
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(((r.width * H) / W) * dpr);
    }
    const b = base.getContext("2d")!;
    b.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    b.strokeStyle = `rgba(${FG}, 0.13)`;
    b.lineWidth = 0.8;
    b.beginPath();
    for (const e of edges) {
      b.moveTo(e.ax, e.ay);
      b.lineTo(e.bx, e.by);
    }
    b.stroke();

    const g = 48;
    glow.width = glow.height = g;
    const gc = glow.getContext("2d")!;
    const grad = gc.createRadialGradient(g / 2, g / 2, 0, g / 2, g / 2, g / 2);
    grad.addColorStop(0, `rgba(${ACCENT}, 0.95)`);
    grad.addColorStop(0.25, `rgba(${ACCENT}, 0.45)`);
    grad.addColorStop(1, `rgba(${ACCENT}, 0)`);
    gc.fillStyle = grad;
    gc.fillRect(0, 0, g, g);
  }

  const dot = (x: number, y: number, size: number, alpha: number) => {
    ctx.globalAlpha = alpha;
    ctx.drawImage(glow, x - size / 2, y - size / 2, size, size);
    ctx.globalAlpha = 1;
  };

  /** A head at t along an edge, with a faint trail behind it. */
  const pulseOn = (e: Edge, t: number, strength: number) => {
    const x = e.ax + (e.bx - e.ax) * t;
    const y = e.ay + (e.by - e.ay) * t;
    const t0 = Math.max(0, t - 0.45);
    const x0 = e.ax + (e.bx - e.ax) * t0;
    const y0 = e.ay + (e.by - e.ay) * t0;
    const trail = ctx.createLinearGradient(x0, y0, x, y);
    trail.addColorStop(0, `rgba(${ACCENT}, 0)`);
    trail.addColorStop(1, `rgba(${ACCENT}, ${0.75 * strength})`);
    ctx.strokeStyle = trail;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x, y);
    ctx.stroke();
    dot(x, y, 20, strength);
  };

  function routeTo(x: number, y: number) {
    // The lit path goes through the node nearest the cursor, and through the node nearest its height elsewhere.
    let best = { l: 0, i: 0, d: Infinity };
    nodes.forEach((layer, l) => layer.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < best.d) best = { l, i, d };
    }));
    path = nodes.map((layer, l) => {
      if (l === best.l) return best.i;
      let k = 0;
      layer.forEach((p, i) => { if (Math.abs(p.y - y) < Math.abs(layer[k].y - y)) k = i; });
      return k;
    });
  }

  function spawn() {
    const p = nodes.map((layer) => Math.floor(Math.random() * layer.length));
    pulses.push({ path: p, seg: 0, t: 0 });
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (drawStart < 0) drawStart = now;
    const intro = Math.min(1, (now - drawStart) / DRAW_IN_MS);
    const ease = 1 - Math.exp(-dt * 8);

    // Targets: lit path edges and nodes; edges near the cursor brighten a little.
    edges.forEach((e, k) => {
      const on = path[e.l] === e.i && path[e.l + 1] === e.j ? 1 : 0;
      litE[k] += (on - litE[k]) * ease;
      let near = 0;
      if (cursor) {
        const vx = e.bx - e.ax, vy = e.by - e.ay;
        const t = Math.max(0, Math.min(1, ((cursor.x - e.ax) * vx + (cursor.y - e.ay) * vy) / (vx * vx + vy * vy)));
        const d = Math.hypot(e.ax + vx * t - cursor.x, e.ay + vy * t - cursor.y);
        near = Math.max(0, 1 - d / 55);
      }
      nearE[k] += (near - nearE[k]) * ease;
    });
    nodes.forEach((layer, l) => layer.forEach((_, i) => {
      const n = offset[l] + i;
      litN[n] += ((path[l] === i ? 1 : 0) - litN[n]) * ease;
      flash[n] = Math.max(0, flash[n] - dt * 2.2);
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);

    if (intro < 1) {
      // Draw-in: each layer's edges grow from left to right, one layer after another.
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      ctx.strokeStyle = `rgba(${FG}, 0.13)`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (const e of edges) {
        const f = Math.max(0, Math.min(1, intro * (LAYERS.length - 1) - e.l));
        if (!f) continue;
        ctx.moveTo(e.ax, e.ay);
        ctx.lineTo(e.ax + (e.bx - e.ax) * f, e.ay + (e.by - e.ay) * f);
      }
      ctx.stroke();
    } else {
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    }

    // Lit and near edges on top of the base.
    edges.forEach((e, k) => {
      const f = intro < 1 ? Math.max(0, Math.min(1, intro * (LAYERS.length - 1) - e.l)) : 1;
      const a = Math.max(litE[k] * 0.9, nearE[k] * 0.35);
      if (a < 0.02 || !f) return;
      ctx.strokeStyle = `rgba(${litE[k] > nearE[k] ? ACCENT : FG}, ${a})`;
      ctx.lineWidth = 0.8 + 0.8 * litE[k];
      ctx.beginPath();
      ctx.moveTo(e.ax, e.ay);
      ctx.lineTo(e.ax + (e.bx - e.ax) * f, e.ay + (e.by - e.ay) * f);
      ctx.stroke();
    });

    if (intro >= 1) {
      // Automatic inference pulses, a few at a time, staggered.
      if (now >= nextSpawn && pulses.length < MAX_PULSES) {
        spawn();
        nextSpawn = now + 380 + Math.random() * 420;
      }
      pulses = pulses.filter((p) => {
        p.t += dt / SEG_S;
        if (p.t >= 1) {
          p.seg++;
          p.t -= 1;
          flash[offset[p.seg] + p.path[p.seg]] = 1;
          if (p.seg >= LAYERS.length - 1) return false;
        }
        pulseOn(edges[edgeIndex(p.seg, p.path[p.seg], p.path[p.seg + 1])], p.t, 1);
        return true;
      });

      // Click wave: every edge of a layer at once, layer after layer.
      if (wave >= 0) {
        const l = Math.floor(wave);
        const t = wave - l;
        for (const e of edges) if (e.l === l) pulseOn(e, t, 0.55);
        const before = l;
        wave += dt / (SEG_S * 0.8);
        if (Math.floor(wave) !== before) {
          nodes[before + 1].forEach((_, i) => (flash[offset[before + 1] + i] = 1));
          if (wave >= LAYERS.length - 1) wave = -1;
        }
      }
    }

    // Nodes last, so arriving pulses light them up.
    nodes.forEach((layer, l) => {
      const shown = intro >= 1 || intro * (LAYERS.length - 1) >= l - 0.001;
      if (!shown) return;
      layer.forEach((p, i) => {
        const n = offset[l] + i;
        const lit = litN[n];
        const f = flash[n];
        if (f > 0.01) dot(p.x, p.y, 34, f * 0.8);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5 + 2 * lit + f, 0, Math.PI * 2);
        ctx.fillStyle = lit + f > 0.5 ? `rgb(${ACCENT})` : PAPER;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = `rgba(${ACCENT}, ${0.55 + 0.45 * Math.max(lit, f)})`;
        ctx.stroke();
      });
    });

    loop();
  }

  const loop = () => {
    if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    last = performance.now();
    loop();
  };

  const local = (e: PointerEvent) => {
    const r = wrap.getBoundingClientRect();
    return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale, inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
  };
  const onMove = (e: PointerEvent) => {
    const p = local(e);
    cursor = p;
    routeTo(p.x, p.y);
  };
  const onLeave = () => {
    cursor = null;
    path = DEFAULT_PATH.slice();
  };
  const onDown = (e: PointerEvent) => {
    if ((e.target as Element).closest("a, button")) return;
    if (local(e).inside && wave < 0) wave = 0;
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) wake();
  });
  io.observe(wrap);
  document.addEventListener("visibilitychange", wake);
  if (fine) {
    section.addEventListener("pointermove", onMove as EventListener);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("pointerdown", onDown as EventListener);
  }
  wake();

  return () => {
    cancelAnimationFrame(raf);
    raf = -1; // stops loop() from scheduling again
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", wake);
    section.removeEventListener("pointermove", onMove as EventListener);
    section.removeEventListener("pointerleave", onLeave);
    section.removeEventListener("pointerdown", onDown as EventListener);
  };
}

export default function HeroNetwork({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setLive(true);
  }, []);

  useEffect(() => {
    if (!live || !wrap.current || !canvas.current) return;
    const w = wrap.current, c = canvas.current;
    // Draw in after the intro has handed over (or right away when there is no intro).
    const playing = () => ["play", "run", "reveal"].includes(document.documentElement.dataset.intro ?? "");
    if (!playing()) return start(w, c);
    let stop: (() => void) | undefined;
    const go = () => { if (!stop) stop = start(w, c); };
    addEventListener("intro:done", go);
    addEventListener("intro:skip", go);
    return () => {
      removeEventListener("intro:done", go);
      removeEventListener("intro:skip", go);
      stop?.();
    };
  }, [live]);

  return (
    <div ref={wrap} className={className} style={style} aria-hidden="true">
      {/* Sizes the box; visible only under reduced motion (globals.css). */}
      <StaticNetwork className="net-static block h-auto w-full" />
      {live && <canvas ref={canvas} className="absolute inset-0 h-full w-full" />}
    </div>
  );
}
