/* Versions-Umschalter für die Probewebsite: Version 4 und Version 6 im selben Repo.
   Einbinden mit <script src=".../versionen.js" data-current="4|6" defer>. */
(() => {
  const me = document.currentScript;
  const current = me && me.dataset.current;
  const root = current === '4' ? '../' : './';
  const items = [
    { id: '4', label: 'Version 4', href: root + 'v4/' },
    { id: '6', label: 'Version 6', href: root }
  ];

  const css = `
.vswitch { position: fixed; z-index: 29; left: 50%; top: calc(var(--nav-h, 68px) + 10px);
  transform: translateX(-50%); display: flex; gap: 2px; padding: 3px; border-radius: 999px;
  background: rgba(18, 26, 22, .72); border: 1px solid rgba(255, 255, 255, .16);
  -webkit-backdrop-filter: blur(12px) saturate(140%); backdrop-filter: blur(12px) saturate(140%);
  box-shadow: 0 8px 24px -10px rgba(18, 26, 22, .45);
  font: 500 13px/1 'Satoshi', ui-sans-serif, system-ui, sans-serif; letter-spacing: .01em;
  transition: opacity 200ms ease, transform 260ms cubic-bezier(.23, 1, .32, 1); }
.vswitch a { position: relative; display: inline-flex; align-items: center; height: 32px; padding: 0 14px;
  border-radius: 999px; color: rgba(255, 255, 255, .82); text-decoration: none; white-space: nowrap;
  transition: background-color 200ms ease, color 200ms ease, transform 140ms cubic-bezier(.23, 1, .32, 1); }
.vswitch a::before { content: ''; position: absolute; inset: -6px -1px; }
.vswitch a[aria-current] { background: #fbfbf8; color: #1d3a2c; }
.vswitch a:active { transform: scale(.96); }
.vswitch a:focus-visible { outline: 2px solid #f0a9bd; outline-offset: 2px; }
@media (hover: hover) and (pointer: fine) {
  .vswitch a:not([aria-current]):hover { color: #fff; background: rgba(255, 255, 255, .12); }
}

.vswitch.is-away { opacity: 0; transform: translate(-50%, -8px); pointer-events: none; }
@media (prefers-reduced-transparency: reduce) { .vswitch { background: #1d3a2c; } }
@media (prefers-reduced-motion: reduce) { .vswitch, .vswitch a { transition: none; } }
@media print { .vswitch { display: none; } }`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const nav = document.createElement('nav');
  nav.className = 'vswitch';
  nav.setAttribute('aria-label', 'Entwurf wechseln');
  items.forEach(it => {
    const a = document.createElement('a');
    a.href = it.href;
    a.textContent = it.label;
    if (it.id === current) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
  const skip = document.querySelector('.skip');
  if (skip) skip.after(nav); else document.body.prepend(nav);

  // Nur oben auf der Seite zeigen, damit der Umschalter keine Überschriften verdeckt.
  const hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => nav.classList.toggle('is-away', !e.isIntersecting), { rootMargin: '0px 0px -40% 0px' }).observe(hero);
  }
})();
