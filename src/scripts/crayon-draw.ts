// Crayon mode doodles: press and drag anywhere on the page to draw with the orange crayon.
// - Desktop only (mouse / pen). On phones a finger drag is scrolling, so nothing changes there.
// - A quick click is still a click (it closes an open note). Drawing only starts after a small drag.
// - Lines are thinner and softer than the clickable marks, fade away after a few seconds,
//   and all clear when the crayon goes back.
// - Strokes are stored in page coordinates, so they stay put on the page while you scroll.

import { startDraw, moveDraw, stopDraw } from './sfx';

type Pt = { x: number; y: number };
type Stroke = { pts: Pt[]; done: number | null };

const COLOR = '255, 132, 46'; // #FF842E, the crayon orange
const WIDTH = 3.5;
const HOLD = 2500; // ms a finished line stays before it starts fading
const FADE = 1000;
const START_AFTER = 5; // px of movement before a press turns into drawing

// things that keep their own click (never start a line on them)
const KEEP = '.crayon-spot, .crayon-note, .crayon-exit, .crayon-toast, button, input, textarea, select';

export function createCrayonDraw() {
  const canDraw = window.matchMedia('(hover: hover) and (pointer: fine)');
  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let strokes: Stroke[] = [];
  let current: Stroke | null = null;
  let press: (Pt & { id: number }) | null = null;
  let drew = false;
  let last: { x: number; y: number; t: number } | null = null;
  let raf = 0;
  let on = false;

  const size = () => {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  };

  const path = (s: Stroke, dx: number, dy: number) => {
    const p = s.pts;
    ctx!.beginPath();
    ctx!.moveTo(p[0].x - scrollX + dx, p[0].y - scrollY + dy);
    // smooth the line through midpoints so it looks hand drawn, not jagged
    for (let i = 1; i < p.length - 1; i++) {
      const mx = (p[i].x + p[i + 1].x) / 2, my = (p[i].y + p[i + 1].y) / 2;
      ctx!.quadraticCurveTo(p[i].x - scrollX + dx, p[i].y - scrollY + dy, mx - scrollX + dx, my - scrollY + dy);
    }
    const last = p[p.length - 1];
    ctx!.lineTo(last.x - scrollX + dx, last.y - scrollY + dy);
  };

  function paint() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const now = performance.now();
    strokes = strokes.filter((s) => s.done === null || now - s.done < HOLD + FADE);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of strokes) {
      if (s.pts.length < 2) continue;
      const age = s.done === null ? 0 : Math.max(0, now - s.done - HOLD);
      const a = 1 - Math.min(1, age / FADE);
      // main line + a thin offset pass for a waxy crayon edge
      ctx.strokeStyle = `rgba(${COLOR}, ${0.7 * a})`;
      ctx.lineWidth = WIDTH;
      path(s, 0, 0);
      ctx.stroke();
      ctx.strokeStyle = `rgba(${COLOR}, ${0.35 * a})`;
      ctx.lineWidth = 1.2;
      path(s, 0.9, 1.1);
      ctx.stroke();
    }
  }

  const loop = () => {
    paint();
    raf = strokes.length ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

  const onDown = (e: PointerEvent) => {
    if (!canDraw.matches || e.button !== 0 || e.pointerType === 'touch') return;
    if ((e.target as Element).closest?.(KEEP)) return;
    press = { x: e.pageX, y: e.pageY, id: e.pointerId };
    drew = false;
    e.preventDefault(); // no text selection while drawing
  };
  const onMove = (e: PointerEvent) => {
    if (!press || e.pointerId !== press.id) return;
    if (!current) {
      if (Math.hypot(e.pageX - press.x, e.pageY - press.y) < START_AFTER) return;
      current = { pts: [{ x: press.x, y: press.y }], done: null };
      strokes.push(current);
      drew = true;
      startDraw();
      last = { x: e.pageX, y: e.pageY, t: performance.now() };
    }
    // the scratch sound follows how fast the crayon moves
    const now = performance.now();
    if (last && now > last.t) {
      moveDraw(Math.hypot(e.pageX - last.x, e.pageY - last.y) / (now - last.t));
      last = { x: e.pageX, y: e.pageY, t: now };
    }
    // use every sample the browser has for a smooth line on fast moves
    const evs = e.getCoalescedEvents?.() ?? [e];
    for (const ev of evs.length ? evs : [e]) current.pts.push({ x: ev.pageX, y: ev.pageY });
    kick();
  };
  const onUp = (e: PointerEvent) => {
    if (!press || e.pointerId !== press.id) return;
    if (current) current.done = performance.now();
    current = null;
    last = null;
    stopDraw();
    press = null;
    kick();
  };
  const onScroll = () => { if (strokes.length) paint(); };

  return {
    start() {
      if (on) return;
      on = true;
      canvas = document.createElement('canvas');
      canvas.className = 'crayon-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      size();
      window.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      window.addEventListener('resize', size);
      window.addEventListener('scroll', onScroll, { passive: true });
    },
    stop() {
      if (!on) return;
      on = false;
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', size);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      raf = 0;
      strokes = [];
      current = null;
      last = null;
      stopDraw();
      press = null;
      const c = canvas;
      canvas = null;
      ctx = null;
      if (!c) return;
      // let the doodles fade with the marks instead of vanishing
      c.style.opacity = '0';
      setTimeout(() => c.remove(), 200);
    },
    /** true once, right after a drag ended, so the click that follows doesn't count as a click */
    consumeClick() {
      const d = drew;
      drew = false;
      return d;
    },
  };
}
