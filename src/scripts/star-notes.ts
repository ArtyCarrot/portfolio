// Orange stars that open a small note (Fit Loop final design, Transfer wireframes).
import { sfx } from './sfx';

const GAP = 8;        // space between a number and its note
const OVERHANG = 20;  // a note may poke this far past the screen edge before it drops below instead
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

let open: HTMLButtonElement | null = null;
let pinned = false;

const noteOf = (m: HTMLButtonElement) => document.getElementById(m.getAttribute('aria-controls')!) as HTMLElement;

// the block that lifts above its neighbors while a note is open
const rowOf = (m: HTMLButtonElement) => m.closest('.fd-row') ?? m.closest('[data-fd-screen]');

// Same placement as in Figma: beside the number (toward the middle of the screen),
// or below / above it when there isn't room on the side.
function place(m: HTMLButtonElement, note: HTMLElement) {
  const screen = m.closest<HTMLElement>('[data-fd-screen]')!;
  const W = screen.clientWidth, H = screen.clientHeight;
  const r = m.offsetWidth / 2;
  const mx = m.offsetLeft, my = m.offsetTop; // markers are centered on their left/top
  note.style.left = '0px'; note.style.top = '0px';
  const w = note.offsetWidth, h = note.offsetHeight;
  let x = mx < W / 2 ? mx + r + GAP : mx - r - GAP - w;
  let y = my - r - 6;
  if (x < -OVERHANG || x + w > W + OVERHANG) {
    // no room on the side: go below, or above if that fits better.
    // On small screens it may hang past the image; it sits on top of the next content.
    x = Math.min(Math.max(mx - w / 2, 0), Math.max(W - w, 0));
    y = my + r + GAP;
    const above = my - r - GAP - h;
    if (y + h > H && above >= -8) y = above;
  } else {
    y = Math.min(Math.max(y, -8), H - h + 8);
  }
  note.style.left = `${Math.round(x)}px`;
  note.style.top = `${Math.round(y)}px`;
}

function show(m: HTMLButtonElement, pin: boolean) {
  if (open && open !== m) hide(false);
  const note = noteOf(m);
  if (open !== m) {
    note.hidden = false;
    note.classList.remove('is-on'); void note.offsetWidth; note.classList.add('is-on');
    place(m, note);
    m.setAttribute('aria-expanded', 'true');
    rowOf(m)?.classList.add('has-open');
    open = m;
    if (pin) sfx.noteOpen();
  } else if (pin && !pinned) {
    sfx.noteOpen();
  }
  pinned = pinned || pin;
}

function hide(withSound: boolean) {
  if (!open) return;
  noteOf(open).hidden = true;
  open.setAttribute('aria-expanded', 'false');
  rowOf(open)?.classList.remove('has-open');
  if (withSound && pinned) sfx.noteClose();
  open = null;
  pinned = false;
}

document.querySelectorAll<HTMLButtonElement>('.fd-marker').forEach((m) => {
  m.addEventListener('click', (e) => {
    e.stopPropagation();
    if (open === m && pinned) hide(true);   // same number again closes it
    else show(m, true);
  });
  // desktop: hovering peeks the note, leaving closes it unless it was clicked
  m.addEventListener('pointerenter', () => { if (canHover.matches && !pinned) show(m, false); });
  m.addEventListener('pointerleave', () => { if (canHover.matches && !pinned && open === m) hide(false); });
});

// click anywhere else (but not inside the note, so the text can be selected)
document.addEventListener('click', (e) => {
  if (!open) return;
  if ((e.target as Element).closest?.('.fd-note')) return;
  hide(true);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !open) return;
  const m = open;
  hide(true);
  m.focus();
});

window.addEventListener('resize', () => { if (open) place(open, noteOf(open)); });
