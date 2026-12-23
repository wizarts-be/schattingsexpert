// Laat de daklijn van een polygoon overgaan in een andere dakvorm.
const rustig = matchMedia('(prefers-reduced-motion: reduce)');
export function maakDak(vorm, start) {
  let nu = start, raf = 0;
  const teken = (d) => vorm.setAttribute('points', [...d, [150, 98], [2, 98]].map((p) => p.join(',')).join(' '));
  return (doel) => {
    cancelAnimationFrame(raf);
    if (rustig.matches) { nu = doel; return teken(doel); }
    const van = nu, begin = performance.now();
    const stap = (t) => {
      const k = Math.min(Math.max((t - begin) / 380, 0), 1), e = 1 - (1 - k) ** 4;
      nu = van.map(([x, y], i) => [x + (doel[i][0] - x) * e, y + (doel[i][1] - y) * e]);
      teken(nu);
      if (k < 1) raf = requestAnimationFrame(stap);
    };
    raf = requestAnimationFrame(stap);
  };
}
