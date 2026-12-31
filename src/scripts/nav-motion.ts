// Turns the numbers in src/data/nav-motion.json into CSS for the navbar.
//   time: how long it takes (ms) · soft: 0 snappy to 100 gentle · slide: how far it moves (px) · scroll: how much scrolling flips it (px)
export type NavMotion = { time: number; soft: number; slide: number; scroll: number };

export const navVars = ({ time, soft, slide }: NavMotion) => {
  const s = soft / 100;
  const ease = `cubic-bezier(${(0.5 * s).toFixed(2)}, 0, ${(0.2 + 0.2 * s).toFixed(2)}, 1)`;
  return `--nav-time:${time}ms;--nav-ease:${ease};--nav-slide:${slide}px`;
};
