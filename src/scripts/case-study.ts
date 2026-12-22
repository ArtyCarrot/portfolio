// Shared by every case study page: side nav, scroll reveal, chart spots, next-project video.
import { sfx } from './sfx';
// Side nav: mark the section in view, and fill the little progress bar as you read.
const items = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc]')];
const sections = items
  .map((a) => document.getElementById(a.dataset.toc!))
  .filter((s): s is HTMLElement => !!s);

const setCurrent = (id: string) => {
  items.forEach((a) => {
    if (a.dataset.toc === id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
};

// the current section = the last one whose top has passed 35% of the screen
const nav = document.querySelector<HTMLElement>('.cs-nav');
const fill = document.querySelector<HTMLElement>('[data-progress]');
const main = document.querySelector<HTMLElement>('.cs-main');
let ticking = false;
function update() {
  ticking = false;
  const line = window.innerHeight * 0.35;
  let current = sections[0]?.id;
  for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1]?.id;
  if (current) setCurrent(current);
  if (fill && main) {
    const r = main.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = Math.min(Math.max(-r.top / Math.max(total, 1), 0), 1);
    fill.style.transform = `scaleX(${Math.max(p, 0.1)})`;
  }
}
// scroll reveal: each piece of a section arrives in reading order.
// Wrappers are opened up so their parts come in one by one; grids stagger card by card;
// images and screens get their own slower, softer "settle" instead of a slide.
const WRAPPERS = '.cs-head, .cs-block, .cs-persona, .cs-persona__top, .cs-ideation, .cs-picks, .fd, .fd__intro, .fd-row';
const GROUPS = '.cs-grid3, .cs-grid2, .cs-points, .cs-journey, .cs-persona__gpn, .cs-meta';
const MEDIA = 'img, figure, .showcase, .cs-heromedia, .fd-screen, .cs-next__card';
const targets: HTMLElement[] = [];
const mark = (el: HTMLElement, i: number) => {
  el.dataset.reveal = el.matches(MEDIA) ? 'media' : 'up';
  el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
  targets.push(el);
};
const collect = (parent: Element) => {
  [...parent.children].forEach((child, i) => {
    const el = child as HTMLElement;
    if (el.matches('script, style, template, [hidden]')) return;
    if (el.matches(WRAPPERS)) collect(el);
    else if (el.matches(GROUPS)) [...el.children].filter((c) => !(c as HTMLElement).hidden).forEach((c, j) => mark(c as HTMLElement, j));
    else mark(el, i);
  });
};
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.cs-main > .cs-sec, .cs-main > .cs-next').forEach((sec) => collect(sec));
  document.documentElement.classList.add('cs-reveal-on');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      io.unobserve(el);
      // once it has landed, hand the element back to its own styles (hovers, notes, etc.)
      const done = (ev: TransitionEvent) => {
        if (ev.target !== el || ev.propertyName !== 'transform') return;
        el.removeEventListener('transitionend', done);
        el.removeAttribute('data-reveal');
      };
      el.addEventListener('transitionend', done);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
}

// chart spots: hover peeks (mouse), click / tap pins it open; outside click or Esc closes
const dotBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-dot]')];
let pinned: HTMLButtonElement | null = null;
const show = (btn: HTMLButtonElement, on: boolean) => {
  const note = document.getElementById(btn.getAttribute('aria-controls')!);
  if (note) note.hidden = !on;
  btn.setAttribute('aria-expanded', String(on));
};
const closeOthers = (keep?: HTMLButtonElement) => dotBtns.forEach((b) => { if (b !== keep) show(b, false); });
const canHover = matchMedia('(hover: hover)').matches;
dotBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (pinned === btn) { show(btn, false); pinned = null; sfx.noteClose(); return; }
    closeOthers(btn);
    show(btn, true);
    pinned = btn;
    sfx.noteOpen();
  });
  if (canHover) {
    btn.addEventListener('mouseenter', () => { if (!pinned) { closeOthers(btn); show(btn, true); } });
    btn.addEventListener('mouseleave', () => { if (pinned !== btn) show(btn, false); });
  }
});
document.addEventListener('click', () => {
  if (pinned) { show(pinned, false); pinned = null; sfx.noteClose(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && pinned) { const b = pinned; show(b, false); pinned = null; sfx.noteClose(); b.focus(); }
});

// next project card: the demo plays only while you hover / focus it (like the homepage cards)
const nextCard = document.querySelector<HTMLAnchorElement>('.cs-next__card');
const nextVideo = document.querySelector<HTMLVideoElement>('[data-next-video]');
if (nextCard && nextVideo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const play = () => { nextVideo.play().catch(() => {}); };
  const stop = () => { nextVideo.pause(); };
  nextCard.addEventListener('mouseenter', play);
  nextCard.addEventListener('focus', play);
  nextCard.addEventListener('mouseleave', stop);
  nextCard.addEventListener('blur', stop);
}


const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);
update();
