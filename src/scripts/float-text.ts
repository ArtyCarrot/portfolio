// "Levitation" for the magic wand: while the wand is held, letters near its star
// float up and bob gently, then drift back into place once the wand moves on.
// Text is only split into letters while the wand is in hand, and put back exactly
// as it was afterwards, so normal reading (and screen readers) never see the split.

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

interface Letter {
  el: HTMLElement;
  word: HTMLElement;
  ox: number; // center offset inside its word
  oy: number;
  phase: number;
  y: number;
  x: number;
  r: number;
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

    for (const l of letters) {
      const w = words.get(l.word)!;
      let f = 0;
      if (tip) {
        const dx = w.left + l.ox - tip.x;
        const dy = w.top + l.oy - tip.y;
        const d = Math.hypot(dx, dy);
        if (d < RADIUS) f = 1 - d / RADIUS;
      }
      const ease = f * f * (3 - 2 * f); // smooth falloff
      const ty = ease ? -ease * LIFT + Math.sin(time * 3 + l.phase) * 3 * ease : 0;
      const tx = ease ? Math.sin(time * 2 + l.phase * 1.7) * 2 * ease : 0;
      const tr = ease ? Math.sin(time * 2.5 + l.phase) * 8 * ease : 0;

      l.y += (ty - l.y) * SPRING;
      l.x += (tx - l.x) * SPRING;
      l.r += (tr - l.r) * SPRING;

      if (Math.abs(l.y) > 0.05 || Math.abs(l.x) > 0.05 || Math.abs(l.r) > 0.05) {
        l.el.style.transform = `translate(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px) rotate(${l.r.toFixed(2)}deg)`;
        moving = true;
      } else if (l.el.style.transform) {
        l.el.style.transform = '';
        l.x = l.y = l.r = 0;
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
      backup = window.setTimeout(finish, 1500);
    },
  };
}
