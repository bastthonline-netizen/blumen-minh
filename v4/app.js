/* Blumen Minh, Version 4 */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OPEN = 8 * 60, CLOSE = 18 * 60 + 30, LAST_ORDER = 17 * 60 + 30;
  const TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const MONATE = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  /* ---------- Zeit in Wien, Feiertage ---------- */
  const wien = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Vienna' }));
  const key = d => `${d.getMonth() + 1}-${d.getDate()}`;
  const cache = {};
  function feiertage(y) {
    if (cache[y]) return cache[y];
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const ostern = new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
    const plus = n => { const t = new Date(ostern); t.setDate(t.getDate() + n); return key(t); };
    // Gesetzliche Feiertage in Österreich; am 8.12. dürfen Geschäfte öffnen
    return (cache[y] = new Set(['1-1', '1-6', '5-1', '8-15', '10-26', '11-1', '12-25', '12-26', plus(1), plus(39), plus(50), plus(60)]));
  }
  const offenAm = d => d.getDay() !== 0 && !feiertage(d.getFullYear()).has(key(d));
  const addDays = (d, n) => { const t = new Date(d); t.setDate(t.getDate() + n); return t; };

  /* ---------- Live-Status ---------- */
  function status() {
    const now = wien(), min = now.getHours() * 60 + now.getMinutes();
    if (offenAm(now) && min >= OPEN && min < CLOSE) {
      const rest = CLOSE - min;
      return rest <= 60
        ? { open: true, text: `Jetzt geöffnet, noch ${rest} Minuten`, short: `Offen, noch ${rest} Min.` }
        : { open: true, text: 'Jetzt geöffnet bis 18:30 Uhr', short: 'Offen bis 18:30' };
    }
    let wann = 'heute';
    if (!(offenAm(now) && min < OPEN)) {
      for (let n = 1; n < 10; n++) {
        const d = addDays(now, n);
        if (offenAm(d)) { wann = n === 1 ? 'morgen' : TAGE[d.getDay()]; break; }
      }
    }
    const nah = wann === 'heute' || wann === 'morgen';
    return {
      open: false,
      text: `Geschlossen, wieder ${nah ? wann : 'am ' + wann} ab 8 Uhr`,
      short: `${nah ? wann.charAt(0).toUpperCase() + wann.slice(1) : wann} ab 8 Uhr offen`
    };
  }
  function renderLive() {
    const s = status();
    $$('[data-live]').forEach(el => {
      el.classList.toggle('is-open', s.open);
      $$('[data-live-text]', el).forEach(t => (t.textContent = s.text));
      $$('[data-live-short]', el).forEach(t => (t.textContent = s.short));
    });
    const heuteOffen = offenAm(wien());
    $('[data-tage-mosa]')?.classList.toggle('is-today', heuteOffen);
    $('[data-tage-so]')?.classList.toggle('is-today', !heuteOffen);
  }
  renderLive();
  setInterval(renderLive, 30000);

  /* ---------- Saison ---------- */
  const SAISON = [
    ['Tulpen', 'Amaryllis', 'Ranunkeln', 'Anemonen'],
    ['Tulpen', 'Ranunkeln', 'Mimosen', 'Hyazinthen'],
    ['Narzissen', 'Tulpen', 'Ranunkeln', 'Hyazinthen'],
    ['Flieder', 'Tulpen', 'Narzissen', 'Kirschzweige'],
    ['Pfingstrosen', 'Flieder', 'Maiglöckchen', 'Schneeball'],
    ['Pfingstrosen', 'Gartenrosen', 'Rittersporn', 'Lavendel'],
    ['Sonnenblumen', 'Gartenrosen', 'Lavendel', 'Hortensien'],
    ['Dahlien', 'Sonnenblumen', 'Hortensien', 'Zinnien'],
    ['Dahlien', 'Astern', 'Hortensien', 'Hagebutten'],
    ['Chrysanthemen', 'Dahlien', 'Astern', 'Herbstlaub'],
    ['Chrysanthemen', 'Amaryllis', 'Eukalyptus', 'Beerenzweige'],
    ['Amaryllis', 'Christrosen', 'Ilex', 'Tannenzweige']
  ];
  const KURZ = ['Jän', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const monthsEl = $('[data-months]'), bloomsEl = $('[data-blooms]'), monatEl = $('[data-monat]');
  const nowMonth = wien().getMonth();
  if (monthsEl) {
    monthsEl.innerHTML = KURZ.map((k, i) =>
      `<button type="button" class="month${i === nowMonth ? ' is-now' : ''}" data-m="${i}" aria-pressed="${i === nowMonth}" aria-label="${MONATE[i]}${i === nowMonth ? ', aktueller Monat' : ''}">${k}</button>`).join('');
    const fill = m => {
      monatEl.textContent = m === nowMonth ? `Jetzt im ${MONATE[m]}` : `Im ${MONATE[m]}`;
      bloomsEl.innerHTML = SAISON[m].map(f => `<li>${f}</li>`).join('');
    };
    fill(nowMonth);
    let busy;
    monthsEl.addEventListener('click', e => {
      const b = e.target.closest('.month');
      if (!b || b.getAttribute('aria-pressed') === 'true') return;
      $$('.month', monthsEl).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const m = +b.dataset.m;
      if (reduce) return fill(m);
      clearTimeout(busy);
      bloomsEl.classList.add('is-out');
      busy = setTimeout(() => {
        fill(m);
        $$('li', bloomsEl).forEach((li, i) => (li.style.transitionDelay = `${i * 50}ms`));
        requestAnimationFrame(() => requestAnimationFrame(() => bloomsEl.classList.remove('is-out')));
        setTimeout(() => $$('li', bloomsEl).forEach(li => (li.style.transitionDelay = '')), 700);
      }, 280);
    });
    // Am Handy den aktuellen Monat in die Reihe holen, ohne die Seite zu bewegen
    const cur = $(`.month[data-m="${nowMonth}"]`, monthsEl);
    requestAnimationFrame(() => { if (monthsEl.scrollWidth > monthsEl.clientWidth) monthsEl.scrollLeft = cur.offsetLeft - 20; });
  }

  /* ---------- Vorbestellen ---------- */
  const wish = $('[data-wish]'), note = $('[data-note]');
  const tageSel = $('[data-tage]');
  if (tageSel) {
    const now = wien(), min = now.getHours() * 60 + now.getMinutes();
    const opts = [];
    for (let n = 0; n < 21 && opts.length < 8; n++) {
      const d = addDays(now, n);
      if (!offenAm(d) || (n === 0 && min >= LAST_ORDER)) continue;
      const lab = n === 0 ? 'heute' : n === 1 ? 'morgen' : `am ${TAGE[d.getDay()]}, ${d.getDate()}.${d.getMonth() + 1}.`;
      const txt = n === 0 ? 'Heute' : n === 1 ? 'Morgen' : `${TAGE[d.getDay()]}, ${d.getDate()}.${d.getMonth() + 1}.`;
      opts.push(`<option value="${lab}">${txt}</option>`);
    }
    tageSel.innerHTML = opts.join('');
  }
  const WAS = {
    'Strauß': ['einen Strauß', 'ihn'],
    'Topfpflanze': ['eine Topfpflanze', 'sie'],
    'Gesteck': ['ein Gesteck', 'es'],
    'anderes': ['Blumen', 'sie']
  };
  const liste = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} und ${a[a.length - 1]}`;
  const budgetEl = $('#budget'), budgetErr = $('#budget-err');
  function satz() {
    const f = wish.elements;
    const [ding, pron] = WAS[f.was.value] || WAS['Strauß'];
    const anlass = f.anlass.value;
    const farben = $$('input[name="farbe"]:checked', wish).map(i => i.value);
    const frei = farben.includes('frei'), bunt = farben.includes('bunt');
    const named = farben.filter(x => x !== 'frei' && x !== 'bunt');
    let s = `Guten Tag, ich hätte gern ${ding}${anlass ? ' ' + anlass : ''}`;
    if (!frei) {
      if (bunt && named.length) s += `, bunt gemischt mit ${liste(named)}`;
      else if (bunt) s += ', bunt gemischt';
      else if (named.length) s += `, in ${liste(named)}`;
    }
    const b = +budgetEl.value;
    if (budgetEl.value && b >= 5 && b <= 999) s += `, für etwa ${b} Euro`;
    s += '.';
    if (frei) s += ' Die Farben überlasse ich Ihnen.';
    const tag = f.tag.value;
    if (tag) s += ` Ich hole ${pron} ${tag} ab.`;
    const notiz = f.notiz.value.trim().replace(/[.!\s]+$/, '');
    if (notiz) s += ` Noch etwas: ${notiz}.`;
    return s;
  }
  function checkBudget() {
    const v = budgetEl.value, b = +v;
    const bad = v !== '' && (!(b >= 5 && b <= 999) || !Number.isFinite(b));
    budgetEl.setAttribute('aria-invalid', String(bad));
    budgetErr.textContent = bad ? 'Bitte einen Betrag zwischen 5 und 999 Euro eingeben.' : '';
  }
  let swapT;
  function update(animate) {
    const text = satz();
    if (note.textContent === text && !swapT) return;
    clearTimeout(swapT); swapT = null;
    if (!animate || reduce) { note.textContent = text; note.classList.remove('is-swap'); return; }
    note.classList.add('is-swap');
    // Text erst beim Einblenden neu berechnen, damit nie ein veralteter Satz stehen bleibt
    swapT = setTimeout(() => { note.textContent = satz(); note.classList.remove('is-swap'); swapT = null; }, 160);
  }
  if (wish) {
    wish.addEventListener('submit', e => e.preventDefault());
    wish.addEventListener('change', e => {
      const t = e.target;
      // „Sie entscheiden“ schließt einzelne Farben aus und umgekehrt
      if (t.name === 'farbe' && t.checked) {
        $$('input[name="farbe"]', wish).forEach(i => {
          if (t.value === 'frei' && i !== t) i.checked = false;
          if (t.value !== 'frei' && i.value === 'frei') i.checked = false;
        });
      }
      if (t === budgetEl) checkBudget();
      update(t.type === 'radio' || t.type === 'checkbox' || t.tagName === 'SELECT');
    });
    wish.addEventListener('input', e => {
      if (e.target === budgetEl && budgetEl.getAttribute('aria-invalid') === 'true') checkBudget();
      if (e.target.type === 'text' || e.target.type === 'number') update(false);
    });
    budgetEl.addEventListener('blur', checkBudget);
    update(false);

    const btn = $('[data-copy]'), label = $('[data-copy-label]'), icon = $('[data-copy-icon]');
    btn.addEventListener('click', async () => {
      const text = satz();
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch { ok = false; }
        ta.remove();
      }
      label.textContent = ok ? 'Kopiert' : 'Bitte direkt vorlesen';
      icon.innerHTML = ok ? '&#xe182;' : '&#xe1ca;';
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { label.textContent = 'Text kopieren'; icon.innerHTML = '&#xe1ca;'; }, 2400);
    });

    // Angebot wählt vor, was gewünscht ist
    $$('[data-pre-was]').forEach(a => a.addEventListener('click', () => {
      const r = $(`input[name="was"][value="${a.dataset.preWas}"]`, wish);
      if (r) r.checked = true;
      $$('input[name="anlass"]', wish).forEach(i => (i.checked = i.value === a.dataset.preAnlass));
      update(false);
    }));
  }

  /* ---------- Ab hier Bewegung ---------- */
  if (!window.gsap || !window.ScrollTrigger) { document.documentElement.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger);
  const hero = $('.hero');

  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const t = id === '#top' ? 0 : id === '#inhalt' ? null : $(id);
    if (!t && t !== 0) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: t === 0 ? 0 : -navH() + 1, duration: 1.5 });
    else if (t === 0) scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else scrollTo({ top: t.getBoundingClientRect().top + scrollY - navH() + 1, behavior: reduce ? 'auto' : 'smooth' });
  }));

  // Navigation: hell über dem Foto, danach als Fläche; beim Runterscrollen weg, beim Hochscrollen da
  const nav = $('[data-nav]'), dock = $('[data-dock]');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => {
      const y = self.scroll();
      const pastHero = hero ? y > hero.offsetHeight - navH() : y > 10;
      nav.classList.toggle('is-solid', pastHero || !hero);
      nav.classList.toggle('is-hidden', pastHero && y > 700 && self.direction === 1);
    }
  });
  if (hero && dock) ScrollTrigger.create({ trigger: '.hero .ctas', start: 'bottom top', onEnter: () => dock.classList.add('is-shown'), onLeaveBack: () => dock.classList.remove('is-shown') });
  if (!hero) nav.classList.add('is-solid');

  // Ablauf: Bild wechselt mit dem aktiven Schritt (Laptop)
  const frameImgs = $$('.ablauf-frame img'), steps = $$('.step');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const setStep = i => {
      steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
      frameImgs.forEach((im, k) => im.classList.toggle('is-on', k <= i));
    };
    const tr = steps.map((s, i) => ScrollTrigger.create({
      trigger: s, start: 'top 55%', end: 'bottom 55%', refreshPriority: -1,
      onToggle: self => self.isActive && setStep(i)
    }));
    return () => tr.forEach(t => t.kill());
  });

  if (reduce || !hero) return;
  const ease = 'expo.out';

  /* HERO: die Ladentür geht auf */
  gsap.timeline({ defaults: { ease } })
    .fromTo('.hero-media', { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' }, 0)
    .fromTo('.hero-media img', { scale: 1.3 }, { scale: 1, duration: 2.6, ease: 'power3.out' }, 0)
    .from('.hero h1 .ln > span', { yPercent: 110, duration: 1.4, stagger: .1 }, .75)
    .from('.hero [data-in]', { y: 18, opacity: 0, duration: 1.2, stagger: .08 }, .95)
    .from('.nav > *', { opacity: 0, duration: 1, stagger: .06 }, .6);
  gsap.to('.hero-media img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-copy', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: hero, start: '40% top', end: 'bottom top', scrub: true } });

  /* Bewertung: Zahl zählt hoch, Sterne erscheinen nacheinander */
  const num = $('[data-count]');
  if (num) {
    const o = { v: 0 };
    gsap.to(o, { v: 4.8, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.rating', start: 'top 75%' },
      onUpdate: () => (num.textContent = o.v.toFixed(1).replace('.', ',')) });
    gsap.from('.stars i', { opacity: 0, y: 8, duration: .8, stagger: .07, ease, scrollTrigger: { trigger: '.rating', start: 'top 75%' } });
    gsap.from('.rating-text, .rating .link', { opacity: 0, y: 14, duration: 1, stagger: .08, ease, delay: .3, scrollTrigger: { trigger: '.rating', start: 'top 75%' } });
  }

  /* Mosaik: die Bilder finden zusammen */
  const stage = $('.mosaic-stage'), tiles = $$('.tile');
  if (stage) {
    // feste Streuung, damit es bei jedem Besuch gleich aussieht
    const rot = [-11, 8, -6, 13, 9, -13, 6, -8];
    mm.add('(min-width: 901px)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.mosaic', start: 'top top', end: '+=120%', pin: true, scrub: .9, anticipatePin: 1 } });
      const sr = stage.getBoundingClientRect(), cx = sr.left + sr.width / 2, cy = sr.top + sr.height / 2;
      tiles.forEach((t, i) => {
        const r = t.getBoundingClientRect();
        const dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
        tl.from(t, { x: dx * .42, y: dy * .5 + (i % 2 ? 50 : -40), rotation: rot[i], scale: .7, duration: 1, ease: 'power3.out' }, (i % 4) * .07 + (i > 3 ? .05 : 0));
      });
      tl.from('.mosaic-text > *', { opacity: 0, y: 24, duration: .5, stagger: .08, ease: 'power2.out' }, .55);
      tl.to({}, { duration: .25 });
    });
    mm.add('(max-width: 900px)', () => {
      tiles.forEach((t, i) => {
        gsap.from(t, { x: (i % 2 ? 1 : -1) * 60, y: 50, rotation: rot[i] * .6, scale: .86, opacity: 0, ease: 'power2.out',
          scrollTrigger: { trigger: t, start: 'top 98%', end: 'top 62%', scrub: .6 } });
      });
      gsap.from('.mosaic-text > *', { opacity: 0, y: 20, duration: 1, stagger: .08, ease, scrollTrigger: { trigger: '.mosaic-text', start: 'top 85%' } });
    });
  }

  /* Bilder steigen aus dem Rahmen */
  const rise = (el, delay = 0) => {
    const img = el.querySelector('img');
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' }, delay })
      .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut' })
      .fromTo(img, { scale: 1.2 }, { scale: 1, duration: 2, ease: 'power3.out' }, 0);
  };
  $$('[data-rise]').forEach((el, i) => rise(el, el.closest('.offer') && i % 2 ? .1 : 0));
  mm.add('(max-width: 900px)', () => { $$('.step-img').forEach(el => rise(el)); });

  /* Anrufen und abholen: Text, dann die Nummer als Hauptsache */
  gsap.timeline({ scrollTrigger: { trigger: '.call', start: 'top 72%' } })
    .from('.call-copy > *', { y: 24, opacity: 0, duration: 1, stagger: .08, ease })
    .from('.call-num', { y: 36, opacity: 0, duration: 1.2, ease }, .15)
    .from('.call-live, .call-where', { y: 14, opacity: 0, duration: .9, stagger: .08, ease }, .45);

  /* Überschriften und Texte gleiten herein */
  $$('.ablauf-h, .angebot > h2, .saison-head > *, .order-head > *, .besuch-copy > *').forEach(el => {
    gsap.from(el, { y: 28, opacity: 0, duration: 1.2, ease, scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  $$('.offer h3, .offer p, .offer .more').forEach(el => gsap.from(el, { y: 16, opacity: 0, duration: 1, ease, scrollTrigger: { trigger: el, start: 'top 95%' } }));
  gsap.from('.note', { y: 40, opacity: 0, duration: 1.3, ease, scrollTrigger: { trigger: '.order-grid', start: 'top 80%' } });
  gsap.from('.wish > *', { y: 20, opacity: 0, duration: 1, ease, stagger: .06, scrollTrigger: { trigger: '.order-grid', start: 'top 82%' } });
  gsap.from('.months .month', { opacity: 0, y: 10, duration: .7, stagger: .025, ease, scrollTrigger: { trigger: '.months', start: 'top 92%' } });
  // Saisonblumen: CSS-Übergang, damit er sich nicht mit dem Monatswechsel beißt
  if (bloomsEl) {
    bloomsEl.classList.add('is-out');
    ScrollTrigger.create({ trigger: '.saison-stage', start: 'top 85%', once: true, onEnter: () => {
      $$('li', bloomsEl).forEach((li, i) => (li.style.transitionDelay = `${i * 70}ms`));
      bloomsEl.classList.remove('is-out');
      setTimeout(() => $$('li', bloomsEl).forEach(li => (li.style.transitionDelay = '')), 900);
    } });
  }

  // Footer: Name steigt auf
  gsap.from('.foot-word', { yPercent: 40, opacity: 0, duration: 1.6, ease, scrollTrigger: { trigger: '.foot', start: 'top 88%' } });

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
