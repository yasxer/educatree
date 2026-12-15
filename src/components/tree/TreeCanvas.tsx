'use client';

import { useEffect, useRef } from 'react';

/**
 * Generative autumn tree, after the EducaTree emblem: grows on load,
 * canopy rustles, leaves fall. Pointer = wind, tap = shake the tree.
 *
 * Performance: every leaf and branch is drawn once into cached bitmaps
 * ("baked") as soon as it has finished growing. A settled frame is only
 * ~5 drawImage calls plus a handful of falling leaves, so it stays smooth
 * on old phones. Weak devices also get fewer leaves, a lower pixel ratio
 * and 30 fps; the loop stops while the tree is off screen.
 */

const LEAF_COLORS = ['#7A1F2B', '#9B2630', '#B8402A', '#D8682C', '#E9A23B', '#F2C46B', '#C2552C', '#8E2A2E'];
const LAYERS = 3; // canopy layers that sway out of phase = rustle
const BRANCH_DUR = 0.3;
const LEAF_POP = 0.3;

type Branch = { x1: number; y1: number; cx: number; cy: number; x2: number; y2: number; w: number; depth: number; t0: number };
type Leaf = { x: number; y: number; s: number; c: number; rot: number; t0: number; layer: number };
type Fall = { x: number; y: number; vx: number; vy: number; rot: number; vr: number; s: number; c: number; ph: number; life: number };

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + v * amt)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

function makeSprite(color: string, size = 40) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  g.translate(size / 2, size / 2);
  const R = size * 0.44;
  g.beginPath();
  const N = 72;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const lobe = Math.pow(Math.abs(Math.cos(((a + Math.PI / 2) * 5) / 2)), 0.55);
    const jag = 0.06 * Math.cos(a * 20);
    const r = R * (0.48 + 0.48 * lobe + jag) * (a > Math.PI * 0.35 && a < Math.PI * 0.65 ? 0.75 : 1);
    const x = Math.cos(a - Math.PI / 2) * r;
    const y = Math.sin(a - Math.PI / 2) * r;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
  const grd = g.createRadialGradient(-R * 0.2, -R * 0.3, R * 0.1, 0, 0, R);
  grd.addColorStop(0, color);
  grd.addColorStop(1, shade(color, -0.22));
  g.fillStyle = grd;
  g.fill();
  return c;
}

/** Rough device tier: old / low-memory / few-core devices get the light version. */
function isLowEnd() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const cores = nav.hardwareConcurrency || 4;
  const mem = nav.deviceMemory ?? 8;
  const forced = new URLSearchParams(location.search).has('lite'); // ?lite previews the light version
  return forced || cores <= 4 || mem <= 4 || !!nav.connection?.saveData;
}

export default function TreeCanvas({ seed = 2017, label = "", className }: { seed?: number; label?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let low = isLowEnd();
    const sprites = LEAF_COLORS.map((c) => makeSprite(c));

    let W = 0, H = 0, dpr = 1;
    let branches: Branch[] = [];
    let leaves: Leaf[] = [];
    const falls: Fall[] = [];
    let trunkBase = { x: 0, y: 0, w: 10 };
    let anchor = { x: 0, y: 0 }; // where the crown sits on the trunk: layers sway around it
    let growEnd = 0;

    // baked bitmaps
    let wood!: HTMLCanvasElement;
    let woodCtx!: CanvasRenderingContext2D;
    let layers: HTMLCanvasElement[] = [];
    let layerCtx: CanvasRenderingContext2D[] = [];
    let bakedBranches = 0;
    let bakedLeaves = 0;

    let start = performance.now();
    let raf = 0;
    let running = false;
    let wind = 0;
    let lastFrame = 0;
    const pointer = { x: 0, active: false };

    // live frame-time check: if the device struggles anyway, drop to the light mode
    let slowFrames = 0, sampled = 0;

    function newLayer() {
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const g = c.getContext('2d')!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      return [c, g] as const;
    }

    function build() {
      const r = rng(seed);
      branches = [];
      leaves = [];
      const small = W < 520;
      const maxDepth = small || low ? 7 : 8;
      const perTip = small || low ? 9 : 11;
      const leafScale = small || low ? 1.25 : 1;

      // grow in unit space (trunk = 100), then fit to the canvas so the crown never clips
      const grow = (x: number, y: number, ang: number, len: number, w: number, depth: number, t0: number) => {
        const x2 = x + Math.cos(ang) * len;
        const y2 = y + Math.sin(ang) * len;
        const bend = (r() - 0.5) * len * 0.28;
        const cx = (x + x2) / 2 + Math.cos(ang + Math.PI / 2) * bend;
        const cy = (y + y2) / 2 + Math.sin(ang + Math.PI / 2) * bend;
        branches.push({ x1: x, y1: y, cx, cy, x2, y2, w, depth, t0 });
        const fromTip = maxDepth - depth;
        if (fromTip <= 2) {
          const n = fromTip === 0 ? perTip : fromTip === 1 ? 5 : 2;
          for (let i = 0; i < n; i++) {
            const d = Math.sqrt(r()) * (len * 1.35 + 16);
            const a = r() * Math.PI * 2;
            leaves.push({
              x: x2 + Math.cos(a) * d,
              y: y2 + Math.sin(a) * d * 0.85 - 4,
              s: (13 + r() * 10) * leafScale,
              c: Math.floor(r() * LEAF_COLORS.length),
              rot: r() * Math.PI * 2,
              t0: t0 + BRANCH_DUR + r() * 0.55,
              layer: Math.floor(r() * LAYERS),
            });
          }
        }
        if (depth >= maxDepth) return;
        const kids = depth === 0 ? 2 : r() < 0.18 ? 3 : 2;
        const spread = depth === 0 ? 0.5 : depth < 3 ? 0.46 + r() * 0.14 : 0.36 + r() * 0.2;
        for (let k = 0; k < kids; k++) {
          const off = (k / (kids - 1) - 0.5) * 2 * spread;
          const up = (-Math.PI / 2 - ang) * (depth < 3 ? 0.1 : 0.22); // keep the crown climbing
          const droop = depth > 4 ? Math.cos(ang) * 0.12 : 0;
          grow(x2, y2, ang + off + up + droop + (r() - 0.5) * 0.3, len * (depth === 0 ? 0.62 : 0.72 + r() * 0.1), w * 0.66, depth + 1, t0 + BRANCH_DUR * 0.85);
        }
      };
      grow(0, 0, -Math.PI / 2 + (r() - 0.5) * 0.05, 100, 26, 0, 0);

      // Round the crown into a dome, like the oak in the EducaTree logo:
      // the branch tips alone leave a flat, umbrella-like top.
      const tips = branches.filter((b) => b.depth === maxDepth);
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, lastT = 0;
      for (const b of tips) {
        x0 = Math.min(x0, b.x2); x1 = Math.max(x1, b.x2);
        y0 = Math.min(y0, b.y2); y1 = Math.max(y1, b.y2);
        lastT = Math.max(lastT, b.t0);
      }
      const pad = 18;
      const rx = (x1 - x0) / 2 + pad;
      const ry = Math.max((y1 - y0) / 2 + pad, rx * 0.66);
      const ccx = (x0 + x1) / 2;
      const ccy = y1 + pad * 0.6 - ry; // keep the crown's underside where the tips are, raise the top
      const addLeaf = (x: number, y: number, size: number) => {
        const d = Math.hypot((x - ccx) / rx, (y - ccy) / ry); // 0 centre → 1 edge
        leaves.push({
          x, y, s: size * leafScale,
          c: Math.floor(r() * LEAF_COLORS.length),
          rot: r() * Math.PI * 2,
          t0: lastT * 0.55 + d * lastT * 0.5 + r() * 0.35, // fills from the inside out
          layer: Math.floor(r() * LAYERS),
        });
      };
      // body of the dome (upper part only, so trunk and branches still show underneath)
      const fill = small || low ? 520 : 1000;
      for (let n = 0, tries = 0; n < fill && tries < fill * 6; tries++) {
        const px = (r() * 2 - 1), py = (r() * 2 - 1);
        if (px * px + py * py > 1 || py > 0.42) continue;
        addLeaf(ccx + px * rx, ccy + py * ry, 15 + r() * 11);
        n++;
      }
      // soft cloud-like bumps along the top edge
      const bumps = 9;
      for (let i = 0; i < bumps; i++) {
        const a = Math.PI * (1.08 + (0.84 * i) / (bumps - 1)) + (r() - 0.5) * 0.08;
        const bx = ccx + Math.cos(a) * rx * 0.9;
        const by = ccy + Math.sin(a) * ry * 0.9;
        const br = rx * (0.13 + r() * 0.05);
        for (let j = 0; j < (small || low ? 14 : 22); j++) {
          const aa = r() * Math.PI * 2, dd = Math.sqrt(r()) * br;
          addLeaf(bx + Math.cos(aa) * dd, by + Math.sin(aa) * dd, 14 + r() * 10);
        }
      }

      let minX = 0, maxX = 0, minY = 0;
      for (const L of leaves) {
        minX = Math.min(minX, L.x - L.s);
        maxX = Math.max(maxX, L.x + L.s);
        minY = Math.min(minY, L.y - L.s);
      }
      const baseY = H * 0.93;
      const k = Math.min((W * 0.96) / (maxX - minX), (baseY - H * 0.03) / -minY);
      const ox = W / 2 - ((minX + maxX) / 2) * k;
      const tx = (x: number) => ox + x * k;
      const ty = (y: number) => baseY + y * k;
      for (const b of branches) {
        b.x1 = tx(b.x1); b.y1 = ty(b.y1); b.cx = tx(b.cx); b.cy = ty(b.cy); b.x2 = tx(b.x2); b.y2 = ty(b.y2);
        b.w = Math.max(0.8, b.w * k);
      }
      for (const L of leaves) {
        L.x = tx(L.x); L.y = ty(L.y); L.s *= k;
      }
      trunkBase = { x: tx(0), y: baseY, w: 26 * k };
      anchor = { x: tx(0), y: ty(-100) };
      branches.sort((a, b) => a.t0 - b.t0);
      leaves.sort((a, b) => a.t0 - b.t0);
      growEnd = Math.max(branches[branches.length - 1].t0 + BRANCH_DUR, leaves[leaves.length - 1].t0 + LEAF_POP);

      [wood, woodCtx] = newLayer();
      layers = [];
      layerCtx = [];
      for (let i = 0; i < LAYERS; i++) {
        const [c, g] = newLayer();
        layers.push(c);
        layerCtx.push(g);
      }
      bakedBranches = 0;
      bakedLeaves = 0;
      drawRoots(woodCtx);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, low ? 1.5 : 2);
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      build();
    }

    function drawRoots(g: CanvasRenderingContext2D) {
      const { x, y, w } = trunkBase;
      g.fillStyle = '#3B1712';
      g.beginPath();
      g.moveTo(x - w * 1.6, y + 2);
      g.quadraticCurveTo(x - w * 0.4, y - w * 0.4, x - w * 0.45, y - w * 2);
      g.lineTo(x + w * 0.45, y - w * 2);
      g.quadraticCurveTo(x + w * 0.4, y - w * 0.4, x + w * 1.6, y + 2);
      g.closePath();
      g.fill();
    }

    function strokeBranch(g: CanvasRenderingContext2D, b: Branch, e: number) {
      const qx = b.x1 + (b.cx - b.x1) * e, qy = b.y1 + (b.cy - b.y1) * e;
      const mx = b.cx + (b.x2 - b.cx) * e, my = b.cy + (b.y2 - b.cy) * e;
      g.strokeStyle = b.depth < 2 ? '#3B1712' : b.depth < 5 ? '#4A1C16' : '#5E251B';
      g.lineWidth = b.w;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(b.x1, b.y1);
      g.quadraticCurveTo(qx, qy, qx + (mx - qx) * e, qy + (my - qy) * e);
      g.stroke();
    }

    function stampLeaf(g: CanvasRenderingContext2D, L: Leaf, scale: number) {
      const s = L.s * scale;
      const ca = Math.cos(L.rot) * dpr, sa = Math.sin(L.rot) * dpr;
      g.setTransform(ca, sa, -sa, ca, L.x * dpr, L.y * dpr);
      g.drawImage(sprites[L.c], -s / 2, -s / 2, s, s);
    }

    /** Move everything that has finished growing into the cached bitmaps. */
    function bake(t: number) {
      while (bakedBranches < branches.length && t >= branches[bakedBranches].t0 + BRANCH_DUR) {
        strokeBranch(woodCtx, branches[bakedBranches], 1);
        bakedBranches++;
      }
      while (bakedLeaves < leaves.length && t >= leaves[bakedLeaves].t0 + LEAF_POP) {
        const L = leaves[bakedLeaves];
        const g = layerCtx[L.layer];
        stampLeaf(g, L, 1);
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        bakedLeaves++;
      }
    }

    function spawnFall() {
      const src = leaves[Math.floor(Math.random() * leaves.length)];
      if (!src) return;
      falls.push({
        x: src.x, y: src.y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: 0.2 + Math.random() * 0.3,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.06,
        s: src.s * (1 + Math.random() * 0.4),
        c: src.c,
        ph: Math.random() * Math.PI * 2,
        life: 0,
      });
    }

    let spawnAcc = 0;
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      // light mode: 30 fps is plenty for a breeze
      if (low && lastFrame && now - lastFrame < 31) return;
      const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 1 / 60;
      if (lastFrame && sampled < 90 && !low && now - start > (growEnd + 0.5) * 1000) {
        sampled++;
        if (dt > 0.028) slowFrames++;
        if (sampled === 90 && slowFrames > 30) {
          low = true; // the device is struggling: switch to the light version
          resize();
          start = now - (growEnd + 1) * 1000;
        }
      }
      lastFrame = now;
      const t = reduce ? 1e6 : (now - start) / 1000;
      bake(t);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // ground shadow
      const gp = Math.min(1, t / 1.2);
      ctx.fillStyle = `rgba(74,14,23,${0.16 * gp})`;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, H * 0.93, W * 0.36, H * 0.028, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(wood, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // branches still growing
      for (let i = bakedBranches; i < branches.length; i++) {
        const b = branches[i];
        if (t < b.t0) break;
        const p = (t - b.t0) / BRANCH_DUR;
        strokeBranch(ctx, b, 1 - Math.pow(1 - p, 3));
      }

      // canopy layers: each sways around the crown base with its own phase
      wind += (Math.sin(now / 2300) * 0.3 - wind) * 0.03;
      for (let i = 0; i < LAYERS; i++) {
        const ph = i * 2.1;
        const a = reduce ? 0 : Math.sin(now / 1500 + ph) * 0.0045 + wind * 0.006;
        const dx = reduce ? 0 : Math.sin(now / 1100 + ph) * 1.2 + wind * 2;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.translate((anchor.x + dx) * dpr, anchor.y * dpr);
        ctx.rotate(a);
        ctx.translate(-anchor.x * dpr, -anchor.y * dpr);
        ctx.drawImage(layers[i], 0, 0);
      }

      // leaves still popping in (only a few at a time)
      for (let i = bakedLeaves; i < leaves.length; i++) {
        const L = leaves[i];
        if (t < L.t0) break;
        const p = (t - L.t0) / LEAF_POP;
        stampLeaf(ctx, L, p * (1 + Math.sin(p * Math.PI) * 0.35));
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!reduce && t > growEnd) {
        spawnAcc += dt * (low ? 0.6 : 1.1);
        while (spawnAcc > 1) {
          spawnAcc -= 1;
          if (falls.length < (low ? 8 : 16)) spawnFall();
        }
      }
      const step = dt * 60;
      for (let i = falls.length - 1; i >= 0; i--) {
        const f = falls[i];
        f.life += dt;
        f.vy = Math.min(f.vy + dt * 0.25, 1.1);
        f.x += (f.vx + Math.sin(f.life * 2.2 + f.ph) * 0.9 + wind * 0.6) * step;
        f.y += f.vy * step;
        f.rot += (f.vr + Math.sin(f.life * 2.2 + f.ph) * 0.02) * step;
        const alpha = f.y > H * 0.88 ? 1 - (f.y - H * 0.88) / (H * 0.08) : 1;
        if (alpha <= 0 || f.x < -40 || f.x > W + 40) {
          falls.splice(i, 1);
          continue;
        }
        const flutter = 0.6 + Math.abs(Math.sin(f.life * 2 + f.ph)) * 0.4;
        const ca = Math.cos(f.rot) * dpr, sa = Math.sin(f.rot) * dpr;
        ctx.globalAlpha = alpha;
        ctx.setTransform(ca, sa, -sa * flutter, ca * flutter, f.x * dpr, f.y * dpr);
        ctx.drawImage(sprites[f.c], -f.s / 2, -f.s / 2, f.s, f.s);
      }
      ctx.globalAlpha = 1;

      // reduced motion: one still picture, then the loop stops
      if (reduce) stop();
    }

    function play() {
      if (running) return;
      running = true;
      lastFrame = 0;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    const onMove = (e: PointerEvent) => {
      const x = e.clientX - canvas.getBoundingClientRect().left;
      if (pointer.active) {
        const vx = x - pointer.x;
        wind = Math.max(-1.5, Math.min(1.5, wind + vx * 0.01));
        if (Math.abs(vx) > 14 && falls.length < 24 && Math.random() < 0.3) spawnFall();
      }
      pointer.x = x;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);
    const onDown = () => {
      if (reduce) return;
      wind += (Math.random() > 0.5 ? 1 : -1) * 1.4;
      for (let i = 0; i < (low ? 6 : 12); i++) spawnFall();
    };

    resize();
    start = performance.now();
    play();

    const ro = new ResizeObserver(() => {
      const r = canvas.getBoundingClientRect();
      if (Math.abs(r.width - W) > 2 || Math.abs(r.height - H) > 2) {
        resize();
        start = performance.now() - (growEnd + 1) * 1000; // no regrow on resize
        if (!running) play();
      }
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()));
    io.observe(canvas);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [seed]);

  return <canvas ref={ref} className={className} aria-label={label} role="img" />;
}
