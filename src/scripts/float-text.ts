// "Levitation" for the magic wand. While the wand is held:
//  - letters near its star lift and bob gently
//  - letters the star actually touches break free and drift around the screen
//    with no gravity, softly bouncing off the edges
// When the wand goes back, every letter glides home.
// Text is only split into letters while the wand is in hand, and put back exactly
// as it was afterwards, so normal reading (and screen readers) never see the split.

import { sfx } from './sfx';

const TARGETS = [
  '.hero .line',
  '.credentials li',
  '.project-card .title',
  '.project-card .description',
  '.project-card .tag',
  '.site-header nav a',
  '.see-more span',
].join(',');

const RADIUS = 110; // px around the star that feels the magic
const LIFT = 16; // max px a letter floats up
const SPRING = 0.12; // how quickly letters follow (0..1)
const TOUCH = 30; // px from the star that sets a letter free
const HOME_SPRING = 0.07; // how quickly freed letters glide home at the end
const DRIFT_MIN = 0.4; // freed letters never fully stop (px per frame)

interface Letter {
  el: HTMLElement;
  word: HTMLElement;
  ox: number; // center offset inside its word
  oy: number;
  phase: number;
  y: number;
  x: number;
  r: number;
  free: boolean;
  vx: number;
  vy: number;
  vr: number;
}
interface Run { wrapper: HTMLElement; original: Text }

export function createFloatText() {
  let runs: Run[] = [];
  let letters: Letter[] = [];
  let words = new Map<HTMLElement, DOMRect>();
  let dirty = true;
  let tip: { x: number; y: number } | null = null;
  let raf = 0;
  let active = false;
  let onSettled: (() => void) | null = null;
  let backup = 0;

  const markDirty = () => { dirty = true; };

  const split = () => {
    const roots = document.querySelectorAll<HTMLElement>(TARGETS);
    roots.forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          n.nodeValue?.trim() && !n.parentElement?.closest('.magic-i, .float-run')
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT,
      });
      const nodes: Text[] = [];
      while (walker.nextNode()) nodes.push(walker.currentNode as Text);

      nodes.forEach((text) => {
        const wrapper = document.createElement('span');
        wrapper.className = 'float-run';
        // keep spaces as real text so lines still wrap in the same places
        text.nodeValue!.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { wrapper.append(part); return; }
          const word = document.createElement('span');
          word.className = 'float-word';
          for (const ch of part) {
            const l = document.createElement('span');
            l.className = 'float-ch';
            l.textContent = ch;
            word.append(l);
          }
          wrapper.append(word);
        });
        text.replaceWith(wrapper);
        runs.push({ wrapper, original: text });
      });
    });

    letters = [];
    document.querySelectorAll<HTMLElement>('.float-ch').forEach((el, i) => {
      letters.push({
        el,
        word: el.parentElement as HTMLElement,
        ox: el.offsetLeft + el.offsetWidth / 2,
        oy: el.offsetTop + el.offsetHeight / 2,
        phase: i * 0.7,
        x: 0, y: 0, r: 0,
        free: false, vx: 0, vy: 0, vr: 0,
      });
    });
    dirty = true;
  };

  const unsplit = () => {
    runs.forEach(({ wrapper, original }) => wrapper.replaceWith(original));
    runs = [];
    letters = [];
    words.clear();
  };

  const frame = (t: number) => {
    if (dirty) {
      words.clear();
      letters.forEach((l) => {
        if (!words.has(l.word)) words.set(l.word, l.word.getBoundingClientRect());
      });
      dirty = false;
    }

    const time = t / 1000;
    let moving = false;

    const W = window.innerWidth, H = window.innerHeight;

    for (const l of letters) {
      const w = words.get(l.word)!;
      const hx = w.left + l.ox; // where the letter lives
      const hy = w.top + l.oy;
      let d = Infinity;
      if (tip) d = Math.hypot(hx + l.x - tip.x, hy + l.y - tip.y);

      if (l.free && active) {
        // zero-gravity drift around the screen
        l.vx *= 0.985; l.vy *= 0.985; l.vr *= 0.98;
        const sp = Math.hypot(l.vx, l.vy);
        if (sp < DRIFT_MIN) {
          const a = sp ? Math.atan2(l.vy, l.vx) : l.phase;
          l.vx = Math.cos(a) * DRIFT_MIN; l.vy = Math.sin(a) * DRIFT_MIN;
        }
        if (Math.abs(l.vr) < 0.3) l.vr = l.vr < 0 ? -0.3 : 0.3;
        l.x += l.vx; l.y += l.vy + Math.sin(time * 2 + l.phase) * 0.15; l.r += l.vr;
        // soft bounce off the screen edges
        const px = hx + l.x, py = hy + l.y;
        if (px < 12 && l.vx < 0) l.vx = -l.vx;
        if (px > W - 12 && l.vx > 0) l.vx = -l.vx;
        if (py < 12 && l.vy < 0) l.vy = -l.vy;
        if (py > H - 12 && l.vy > 0) l.vy = -l.vy;
        // the wand can nudge floating letters too
        if (d < TOUCH * 1.5) {
          const k = (TOUCH * 1.5 - d) / (TOUCH * 1.5);
          l.vx += ((px - tip!.x) / (d || 1)) * k * 1.5;
          l.vy += ((py - tip!.y) / (d || 1)) * k * 1.5;
        }
        l.el.style.transform = `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px) rotate(${l.r.toFixed(1)}deg)`;
        moving = true;
        continue;
      }

      if (!l.free && active && d < TOUCH) {
        // touched by the star: break free, pushed away from it
        l.free = true;
        l.el.classList.add('is-free');
        sfx.ting();
        const ang = Math.atan2(hy + l.y - tip!.y, hx + l.x - tip!.x) + (Math.random() - 0.5) * 1.2;
        const speed = 2 + Math.random() * 2;
        l.vx = Math.cos(ang) * speed;
        l.vy = Math.sin(ang) * speed - 1;
        l.vr = (Math.random() - 0.5) * 6;
        moving = true;
        continue;
      }

      let tx = 0, ty = 0, tr = 0, k = SPRING;
      if (l.free) {
        // wand put back: glide home, keep a little spin until it lands
        k = HOME_SPRING;
        tr = 0;
      } else if (tip && d < RADIUS) {
        const f = 1 - d / RADIUS;
        const ease = f * f * (3 - 2 * f); // smooth falloff
        ty = -ease * LIFT + Math.sin(time * 3 + l.phase) * 3 * ease;
        tx = Math.sin(time * 2 + l.phase * 1.7) * 2 * ease;
        tr = Math.sin(time * 2.5 + l.phase) * 8 * ease;
      }

      l.y += (ty - l.y) * k;
      l.x += (tx - l.x) * k;
      l.r += (tr - l.r) * k;

      if (Math.abs(l.y) > 0.3 || Math.abs(l.x) > 0.3 || Math.abs(l.r) > 0.3) {
        l.el.style.transform = `translate(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px) rotate(${l.r.toFixed(2)}deg)`;
        moving = true;
      } else if (l.el.style.transform) {
        l.el.style.transform = '';
        l.x = l.y = l.r = 0;
        if (l.free) { l.free = false; l.el.classList.remove('is-free'); }
      }
    }

    if (active || moving) {
      raf = requestAnimationFrame(frame);
    } else {
      finish(); // everything has floated back down
    }
  };

  // restore the original text (safe to call more than once)
  const finish = () => {
    cancelAnimationFrame(raf);
    clearTimeout(backup);
    window.removeEventListener('scroll', markDirty);
    window.removeEventListener('resize', markDirty);
    if (runs.length) unsplit();
    onSettled?.();
    onSettled = null;
  };

  return {
    start() {
      if (active) return;
      cancelAnimationFrame(raf);
      clearTimeout(backup);
      if (!runs.length) split();
      active = true;
      window.addEventListener('scroll', markDirty, { passive: true });
      window.addEventListener('resize', markDirty);
      raf = requestAnimationFrame(frame);
    },
    /** where the wand's star is, in viewport px */
    setTip(x: number, y: number) { tip = { x, y }; },
    /** let letters drift back, then restore the text */
    stop(done?: () => void) {
      active = false;
      tip = null;
      onSettled = done ?? null;
      // backup: if the tab is hidden, animation frames pause, so don't wait on them
      clearTimeout(backup);
      backup = window.setTimeout(finish, 3000);
    },
  };
}
