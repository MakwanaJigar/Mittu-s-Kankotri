/* =========================================================
   Dr. Mittal & Dhruv — Animated Wedding Kankotri (શુભ વિવાહ)
   Vanilla JS · no dependencies
   ========================================================= */
(() => {
  'use strict';

  /* ---------- settings you may want to edit ---------- */
  const CONFIG = {
    // Put an mp3 at this path to use your own song. Leave '' to use the built-in soft melody.
    music: '',
    autoScrollDelay: 4600,      // ms after the hero text finishes before auto-scroll starts
    event: {                    // used by the "Save the date" button (.ics file)
      title: 'શુભ વિવાહ — ચિ. ડૉ. મિત્તલ સંગ ચિ. ધ્રુવ (હસ્ત મેળાપ)',
      start: '20270128T140000Z', // હસ્ત મેળાપ — 28 Jan 2027, 7:30 pm IST
      end: '20270128T173000Z',   // કન્યા વિદાય — 11:00 pm IST
      location: 'ગોમતી પાર્ટી પ્લોટ, ફતેહપુરા બાયપાસ, મહેસાણા-૨',
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const SVGNS = 'http://www.w3.org/2000/svg';

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* =====================================================
     Toast
     ===================================================== */
  const toastEl = $('.toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* =====================================================
     Intro: doors → curtains → hero
     ===================================================== */
  const intro = $('#intro');
  const hero = $('#hero');
  const seqDelays = [0.15, 0.45, 0.9, 2.05, 2.3, 3.45, 3.7]; // seconds, matches reference pacing
  $$('.seq', hero).forEach(el => el.style.setProperty('--d', seqDelays[+el.dataset.seq] || 0));

  let introDone = false;
  let opened = false;

  async function openInvite() {
    if (opened) return;
    opened = true;
    Music.start();
    intro.classList.add('is-open');                 // doors swing
    await wait(reduced ? 50 : 1350);
    intro.classList.add('is-parting');              // curtains draw aside
    await wait(reduced ? 50 : 1150);
    startHero();
    await wait(reduced ? 50 : 1100);
    finishIntro();
  }

  function startHero() {
    if (hero.classList.contains('is-live')) return;
    hero.classList.add('is-live');
    Petals.start();
    const total = (seqDelays[seqDelays.length - 1] + 1.2) * 1000;
    setTimeout(() => AutoScroll.armAfterIntro(), reduced ? 300 : total + CONFIG.autoScrollDelay - 3000);
  }

  function finishIntro() {
    if (introDone) return;
    introDone = true;
    intro.classList.add('is-gone');
    document.body.classList.remove('is-locked');
    document.body.classList.add('is-ready');
    Frames.refresh();
  }

  $('.doors__hit').addEventListener('click', openInvite);
  $('.skip').addEventListener('click', () => {
    if (!opened) { opened = true; Music.start(); }
    startHero();
    finishIntro();
  });
  intro.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openInvite(); });

  /* =====================================================
     Ornamental frames (pearl borders, arches) drawn to size
     ===================================================== */
  const Frames = (() => {
    const frames = $$('.frame');

    function topPath(x0, y0, x1, ah, type, r) {
      const W = x1 - x0, xm = (x0 + x1) / 2;
      if (type === 'ogee') {
        return `M${x0} ${y0 + ah} C${x0} ${y0 + ah * .5} ${x0 + W * .2} ${y0 + ah * .45} ${x0 + W * .32} ${y0 + ah * .32}` +
          ` C${x0 + W * .43} ${y0 + ah * .2} ${xm - W * .04} ${y0 + ah * .14} ${xm} ${y0}` +
          ` C${xm + W * .04} ${y0 + ah * .14} ${x1 - W * .43} ${y0 + ah * .2} ${x1 - W * .32} ${y0 + ah * .32}` +
          ` C${x1 - W * .2} ${y0 + ah * .45} ${x1} ${y0 + ah * .5} ${x1} ${y0 + ah}`;
      }
      if (type === 'round') {
        return `M${x0} ${y0 + ah} C${x0} ${y0 + ah * .42} ${x0 + W * .22} ${y0} ${xm} ${y0} C${x1 - W * .22} ${y0} ${x1} ${y0 + ah * .42} ${x1} ${y0 + ah}`;
      }
      return `M${x0} ${y0 + r} Q${x0} ${y0} ${x0 + r} ${y0} L${x1 - r} ${y0} Q${x1} ${y0} ${x1} ${y0 + r}`;
    }
    function bottomPath(x0, y1, x1, bh, type, r) {
      const W = x1 - x0, xm = (x0 + x1) / 2;
      if (type === 'point') {
        return ` L${x1} ${y1 - bh} C${x1} ${y1 - bh * .5} ${x1 - W * .2} ${y1 - bh * .45} ${x1 - W * .32} ${y1 - bh * .32}` +
          ` C${x1 - W * .43} ${y1 - bh * .2} ${xm + W * .04} ${y1 - bh * .14} ${xm} ${y1}` +
          ` C${xm - W * .04} ${y1 - bh * .14} ${x0 + W * .43} ${y1 - bh * .2} ${x0 + W * .32} ${y1 - bh * .32}` +
          ` C${x0 + W * .2} ${y1 - bh * .45} ${x0} ${y1 - bh * .5} ${x0} ${y1 - bh}Z`;
      }
      return ` L${x1} ${y1 - r} Q${x1} ${y1} ${x1 - r} ${y1} L${x0 + r} ${y1} Q${x0} ${y1} ${x0} ${y1 - r}Z`;
    }
    function shape(w, h, inset, top, bottom) {
      const x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
      const ah = Math.min(w * .3, 170) - inset * .35;
      const bh = Math.min(w * .2, 110) - inset * .35;
      const r = Math.max(4, 18 - inset * .6);
      return topPath(x0, y0, x1, ah, top, r) + bottomPath(x0, y1, x1, bh, bottom, r);
    }

    function draw(el) {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      if (el._size === w + 'x' + h) return;
      el._size = w + 'x' + h;
      const top = el.dataset.top || 'flat', bottom = el.dataset.bottom || 'flat';
      let svg = el.querySelector(':scope > .frame__svg');
      const isNew = !svg;
      if (isNew) {
        svg = document.createElementNS(SVGNS, 'svg');
        svg.setAttribute('class', 'frame__svg');
        svg.setAttribute('aria-hidden', 'true');
        el.prepend(svg);
      }
      svg.setAttribute('viewBox', `-2 -2 ${w + 4} ${h + 4}`);
      const isCount = el.classList.contains('count-box');
      const fill = isCount ? 'rgba(255,250,246,.8)' : 'url(#frameFill)';
      svg.innerHTML = `
        <defs><linearGradient id="frameFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fdf3ef"/><stop offset=".35" stop-color="#fffaf6"/><stop offset="1" stop-color="#fffdfa"/></linearGradient></defs>
        <path d="${shape(w, h, 0, top, bottom)}" fill="${fill}" stroke="#e4bfb3" stroke-width="1.6" class="ln"/>
        <path d="${shape(w, h, 8, top, bottom)}" fill="none" stroke="#d8b8a6" stroke-width="6.6" stroke-linecap="round" stroke-dasharray="0 8.5" opacity=".45" class="pearl"/>
        <path d="${shape(w, h, 8, top, bottom)}" fill="none" stroke="#fbf1ea" stroke-width="5.4" stroke-linecap="round" stroke-dasharray="0 8.5" class="pearl"/>
        <path d="${shape(w, h, 15, top, bottom)}" fill="none" stroke="#dcbc92" stroke-width="1.2" class="ln"/>`;
      const lines = svg.querySelectorAll('.ln');
      const pearls = svg.querySelectorAll('.pearl');
      if (!el.classList.contains('drawn')) {
        lines.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
        pearls.forEach(p => { p.style.opacity = 0; p.style.transition = 'opacity 1.4s ease .6s'; });
        lines[0].style.fillOpacity = 0;
        lines[0].style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.65,.05,.3,1), fill-opacity 1.2s ease .5s';
      }
    }

    function reveal(el) {
      if (el.classList.contains('drawn')) return;
      el.classList.add('drawn');
      const svg = el.querySelector(':scope > .frame__svg');
      if (!svg) return;
      svg.querySelectorAll('.ln').forEach(p => { p.style.strokeDashoffset = 0; p.style.fillOpacity = 1; });
      svg.querySelectorAll('.pearl').forEach(p => { p.style.opacity = ''; });
    }

    const ro = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => draw(e.target))) : null;
    frames.forEach(el => { draw(el); ro && ro.observe(el); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    frames.forEach(el => io.observe(el));
    if (!ro) addEventListener('resize', () => frames.forEach(draw));
    return { refresh: () => frames.forEach(draw) };
  })();

  /* =====================================================
     Scroll reveals (fade-up, handwriting, flourish draw)
     ===================================================== */
  (() => {
    const els = $$('.reveal');
    // clip the inner text, not the observed element (observers ignore fully clipped targets)
    $$('.reveal.write').forEach(el => { el.innerHTML = '<span class="ink">' + el.innerHTML + '</span>'; });
    const io = new IntersectionObserver(entries => {
      const shown = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      shown.forEach((e, i) => {
        e.target.style.transitionDelay = (Math.min(i, 6) * 0.09) + 's';
        e.target.classList.add('in');
        io.unobserve(e.target);
        setTimeout(() => { e.target.style.transitionDelay = ''; }, 2000);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(el => io.observe(el));
  })();

  /* =====================================================
     Scratch-to-reveal heart
     ===================================================== */
  const Scratch = (() => {
    const box = $('#heart');
    const save = $('#save');
    const canvas = $('.heart__scratch', box);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let W = 0, H = 0, dpr = 1, drawing = false, last = null, revealed = false, moves = 0;
    const listeners = [];

    function paint() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      W = canvas.width = Math.round(r.width * dpr);
      H = canvas.height = Math.round(r.height * dpr);
      const g = ctx.createRadialGradient(W * .42, H * .32, W * .05, W * .5, H * .5, W * .7);
      g.addColorStop(0, '#c3cfae'); g.addColorStop(.55, '#9fb28f'); g.addColorStop(1, '#88a07a');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // glitter
      let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = `rgba(255,255,255,${.25 + rnd() * .55})`;
        ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, (.4 + rnd() * 1.1) * dpr, 0, 7); ctx.fill();
      }
      for (let i = 0; i < 16; i++) star(rnd() * W, rnd() * H * .9, (3 + rnd() * 5) * dpr);
    }
    function star(x, y, r) {
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath();
      ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
    }
    function pos(e) {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)];
    }
    function scratchTo(p) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = W * .13; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      if (last) { ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(p[0], p[1], W * .065, 0, 7); ctx.fill();
      last = p;
      if (++moves % 8 === 0) check();
    }
    function check() {
      // sample the inner region of the heart
      const data = ctx.getImageData(0, 0, W, H).data;
      let clear = 0, total = 0;
      const step = Math.max(4, Math.round(W / 60));
      for (let y = Math.round(H * .12); y < H * .78; y += step) {
        for (let x = Math.round(W * .15); x < W * .85; x += step) {
          total++;
          if (data[(y * W + x) * 4 + 3] < 40) clear++;
        }
      }
      if (clear / total > .5) reveal();
    }
    function reveal() {
      if (revealed) return;
      revealed = true;
      box.classList.add('is-revealed', 'is-touched');
      save.classList.add('is-revealed');
      const r = box.getBoundingClientRect();
      Petals.burst(r.left + r.width / 2, r.top + r.height / 2);
      listeners.forEach(fn => fn());
    }
    // gentle automatic scratching (used if auto-scroll waits here)
    function auto() {
      if (revealed || drawing) return;
      box.classList.add('is-touched');
      const pts = [];
      for (let row = 0; row < 6; row++) {
        for (let k = 0; k <= 10; k++) {
          const t = row % 2 ? 1 - k / 10 : k / 10;
          pts.push([W * (.14 + .72 * t), H * (.16 + row * .11 + k * .006)]);
        }
      }
      let i = 0; last = null;
      (function step() {
        if (revealed || drawing) return;
        scratchTo(pts[i++]);
        if (i < pts.length) requestAnimationFrame(step); else reveal();
      })();
    }

    canvas.addEventListener('pointerdown', e => {
      if (revealed) return;
      drawing = true; last = null; box.classList.add('is-touched');
      canvas.setPointerCapture(e.pointerId);
      AutoScroll.userPause();
      scratchTo(pos(e));
    });
    canvas.addEventListener('pointermove', e => { if (drawing) scratchTo(pos(e)); });
    const end = () => { if (drawing) { drawing = false; last = null; check(); } };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);

    let rw = 0;
    const ro = new ResizeObserver(() => { const w = box.offsetWidth; if (w !== rw && !revealed) { rw = w; paint(); } });
    ro.observe(box);
    return { get revealed() { return revealed; }, onReveal: fn => listeners.push(fn), auto, el: box };
  })();

  /* Save the date → .ics */
  $('#saveDate').addEventListener('click', () => {
    const e = CONFIG.event;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kankotri//EN', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@kankotri', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      'DTSTART:' + e.start, 'DTEND:' + e.end, 'SUMMARY:' + e.title, 'LOCATION:' + e.location, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'mittal-dhruv-wedding.ics' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('કેલેન્ડરમાં ઉમેરાયું ✨');
  });

  /* =====================================================
     Countdown
     ===================================================== */
  (() => {
    const root = $('#countdown');
    const target = new Date(root.dataset.target).getTime();
    const nums = {};
    $$('.tile__num', root).forEach(n => { nums[n.dataset.unit] = n; });
    const pad = n => String(n).padStart(2, '0');
    function update() {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      [['d', d], ['h', h], ['m', m], ['s', s]].forEach(([k, v]) => {
        const el = nums[k], txt = pad(v);
        if (el.textContent !== txt) {
          el.textContent = txt;
          el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
        }
      });
    }
    update();
    let timer = null;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) { update(); timer = setInterval(update, 1000); }
      else if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
    }).observe(root);
  })();

  /* =====================================================
     Gallery carousel
     ===================================================== */
  (() => {
    const root = $('#gallery');
    const slides = $$('.slide', root);
    const dots = $('.gallery__dots', root);
    const thumbs = $('.gallery__thumbs', root);
    let i = 0, timer = null, visible = false;

    slides.forEach((s, n) => {
      const d = document.createElement('button');
      d.type = 'button'; d.setAttribute('role', 'tab'); d.setAttribute('aria-label', 'ફોટો ' + (n + 1));
      d.addEventListener('click', () => go(n, true));
      dots.appendChild(d);
      const t = document.createElement('button');
      t.type = 'button'; t.setAttribute('aria-label', 'ફોટો ' + (n + 1) + ' જુઓ');
      t.innerHTML = `<img src="${s.getAttribute('src')}" alt="" loading="lazy">`;
      t.addEventListener('click', () => go(n, true));
      thumbs.appendChild(t);
    });
    function go(n, user) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      [...dots.children].forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-selected', k === i); });
      [...thumbs.children].forEach((t, k) => t.classList.toggle('is-active', k === i));
      if (user) restart();
    }
    function restart() { clearInterval(timer); timer = visible ? setInterval(() => go(i + 1), 3800) : null; }
    $('.gallery__nav--prev', root).addEventListener('click', () => go(i - 1, true));
    $('.gallery__nav--next', root).addEventListener('click', () => go(i + 1, true));
    // swipe
    const viewer = $('.gallery__viewer', root);
    let sx = null, sy = null;
    viewer.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    viewer.addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1), true);
      sx = null;
    });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; restart(); }, { threshold: .35 }).observe(viewer);
    go(0);
  })();

  /* =====================================================
     RSVP
     ===================================================== */
  (() => {
    const form = $('#rsvpForm');
    const guestsField = $('.field--guests', form);
    const out = $('output[name="guests"]', form);
    const done = $('.rsvp__done', form);
    let attend = 'yes', guests = 1;

    $$('.choice__btn', form).forEach(b => b.addEventListener('click', () => {
      attend = b.dataset.attend;
      $$('.choice__btn', form).forEach(x => x.classList.toggle('is-on', x === b));
      guestsField.classList.toggle('is-hidden', attend === 'no');
    }));
    $$('.stepper button', form).forEach(b => b.addEventListener('click', () => {
      guests = Math.min(10, Math.max(1, guests + +b.dataset.step));
      out.textContent = guests;
    }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.elements.name;
      if (!name.value.trim()) {
        const f = name.closest('.field');
        f.classList.remove('is-error'); void f.offsetWidth; f.classList.add('is-error');
        name.focus();
        toast('કૃપા કરી આપનું નામ લખો');
        return;
      }
      const data = { name: name.value.trim(), phone: form.elements.phone.value.trim(), attend, guests: attend === 'yes' ? guests : 0, message: form.elements.message.value.trim(), at: new Date().toISOString() };
      try {
        const all = JSON.parse(localStorage.getItem('kankotri-rsvp') || '[]');
        all.push(data);
        localStorage.setItem('kankotri-rsvp', JSON.stringify(all));
      } catch (_) { /* storage may be unavailable */ }
      done.textContent = attend === 'yes'
        ? `આભાર, ${data.name}! આપની પધરામણીની રાહ જોઈશું 💐`
        : `આભાર, ${data.name}. આપની ખોટ સાલશે — આપના આશીર્વાદ સાથે છે 🌸`;
      const r = form.getBoundingClientRect();
      Petals.burst(r.left + r.width / 2, r.top + r.height * .8);
      toast('આપનો જવાબ મળી ગયો');
    });
  })();

  /* =====================================================
     Butterflies (blessing + finale)
     ===================================================== */
  // inlined so it also works when the page is opened straight from disk
  const butterflySVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 50"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4a9b8"/><stop offset="1" stop-color="#e57d95"/></linearGradient></defs><g class="wl"><path d="M30 24 C20 4 2 2 4 14 C6 24 18 26 30 26Z" fill="url(#b)" stroke="#c9667e" stroke-width=".8"/><path d="M30 27 C20 30 8 40 14 46 C20 50 28 38 30 28Z" fill="#f2b7c4" stroke="#c9667e" stroke-width=".8"/></g><g class="wr"><path d="M30 24 C40 4 58 2 56 14 C54 24 42 26 30 26Z" fill="url(#b)" stroke="#c9667e" stroke-width=".8"/><path d="M30 27 C40 30 52 40 46 46 C40 50 32 38 30 28Z" fill="#f2b7c4" stroke="#c9667e" stroke-width=".8"/></g><path d="M30 16 V38" stroke="#7a4b55" stroke-width="2" stroke-linecap="round"/><path d="M30 17 Q26 8 22 6 M30 17 Q34 8 38 6" stroke="#7a4b55" fill="none" stroke-width=".8"/></svg>`;

  function makeButterfly() {
    const b = document.createElement('div');
    b.className = 'bfly';
    b.innerHTML = butterflySVG;
    const ph = Math.random() * .2;
    b.querySelectorAll('.wl,.wr').forEach(w => { w.style.animationDelay = -ph + 's'; });
    return b;
  }

  $('#blessBtn').addEventListener('click', e => {
    if (!butterflySVG) return;
    const r = e.currentTarget.getBoundingClientRect();
    const b = makeButterfly();
    b.style.position = 'fixed';
    b.style.left = '0'; b.style.top = '0';
    document.body.appendChild(b);
    const x0 = r.left + r.width / 2 - 16, y0 = r.top - 10;
    const x1 = x0 + (Math.random() * 120 - 60), y1 = -80;
    const cx = x0 + (Math.random() > .5 ? 140 : -140);
    const dur = 4200, t0 = performance.now();
    (function fly(now) {
      const t = Math.min(1, (now - t0) / dur), u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1 + Math.sin(t * 18) * 10;
      const y = u * u * y0 + 2 * u * t * (y0 * .5) + t * t * y1;
      b.style.transform = `translate(${x}px, ${y}px) rotate(${Math.sin(t * 12) * 12}deg) scale(${1 - t * .35})`;
      b.style.opacity = t > .85 ? (1 - t) / .15 : 1;
      if (t < 1) requestAnimationFrame(fly); else b.remove();
    })(t0);
    toast('આપના આશીર્વાદ માર્ગમાં છે 🦋');
  });

  const Finale = (() => {
    const root = $('.finale__butterflies');
    let flies = [], raf = 0, on = false;
    function init() {
      for (let k = 0; k < 4; k++) {
        const b = makeButterfly();
        b.style.left = '0'; b.style.top = '0';
        root.appendChild(b);
        flies.push({ el: b, cx: .2 + Math.random() * .6, cy: .25 + Math.random() * .3, rx: .08 + Math.random() * .12, ry: .05 + Math.random() * .08, sp: .25 + Math.random() * .3, ph: Math.random() * 6.28 });
      }
      new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(root);
    }
    function loop(now) {
      if (!on) { raf = 0; return; }
      const W = root.offsetWidth, H = root.offsetHeight, t = now / 1000;
      flies.forEach(f => {
        const a = t * f.sp + f.ph;
        const x = (f.cx + Math.sin(a) * f.rx) * W, y = (f.cy + Math.sin(a * 1.7) * f.ry) * H;
        const dir = Math.cos(a) > 0 ? 1 : -1;
        f.el.style.transform = `translate(${x}px, ${y}px) scaleX(${dir}) rotate(${Math.sin(a * 3) * 10}deg)`;
      });
      raf = requestAnimationFrame(loop);
    }
    return { init };
  })();
  Finale.init();

  /* =====================================================
     Falling rose petals (canvas)
     ===================================================== */
  const Petals = (() => {
    const c = $('#petals');
    const ctx = c.getContext('2d');
    let W, H, dpr, list = [], raf = 0, running = false;
    const COLORS = [['#f7c6cf', '#e98fa2'], ['#fbd9de', '#f0a5b4'], ['#f3b4c0', '#dc7b90']];
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(burst, x, y) {
      const s = 5 + Math.random() * 7;
      const col = COLORS[(Math.random() * COLORS.length) | 0];
      return burst
        ? { x, y, vx: (Math.random() - .5) * 5, vy: -2 - Math.random() * 4, s, r: Math.random() * 6, vr: (Math.random() - .5) * .2, sw: Math.random() * 6, col, life: 1, burst: true }
        : { x: Math.random() * W, y: -20 - Math.random() * H, vx: 0, vy: .35 + Math.random() * .55, s, r: Math.random() * 6, vr: (Math.random() - .5) * .03, sw: Math.random() * 6, col, life: 1 };
    }
    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.scale(1, .55 + Math.sin(p.sw * 2) * .3);
      const g = ctx.createLinearGradient(-p.s, 0, p.s, 0);
      g.addColorStop(0, p.col[0]); g.addColorStop(1, p.col[1]);
      ctx.fillStyle = g;
      ctx.globalAlpha = .85 * p.life;
      ctx.beginPath();
      ctx.moveTo(-p.s, 0);
      ctx.bezierCurveTo(-p.s * .5, -p.s * .9, p.s * .7, -p.s * .7, p.s, 0);
      ctx.bezierCurveTo(p.s * .6, p.s * .7, -p.s * .5, p.s * .8, -p.s, 0);
      ctx.fill();
      ctx.restore();
    }
    function loop() {
      ctx.clearRect(0, 0, W, H);
      for (let k = list.length - 1; k >= 0; k--) {
        const p = list[k];
        p.sw += .02;
        if (p.burst) { p.vy += .12; p.vx *= .985; p.life -= .009; }
        p.x += p.vx + Math.sin(p.sw) * .6;
        p.y += p.vy;
        p.r += p.vr;
        if (p.burst && p.life <= 0) { list.splice(k, 1); continue; }
        if (!p.burst && p.y > H + 20) Object.assign(p, make(false), { y: -20 });
        drawPetal(p);
      }
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running) return;
      running = true;
      size();
      const n = reduced ? 0 : Math.round(Math.min(18, 8 + W / 70));
      for (let k = 0; k < n; k++) list.push(make(false));
      if (!raf) raf = requestAnimationFrame(loop);
    }
    function burst(x, y) {
      if (reduced) return;
      for (let k = 0; k < 28; k++) list.push(make(true, x, y));
      if (!raf && running) raf = requestAnimationFrame(loop);
    }
    addEventListener('resize', () => running && size());
    document.addEventListener('visibilitychange', () => {
      if (!running) return;
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) raf = requestAnimationFrame(loop);
    });
    return { start, burst };
  })();

  /* =====================================================
     Auto-scroll
     ===================================================== */
  const AutoScroll = (() => {
    const btn = $('#autoBtn');
    const pauseBtn = $('#pauseBtn');
    let active = false, raf = 0, lastT = 0, acc = 0, armed = false, userTouched = false, heldAt = 0;

    function set(on) {
      active = on;
      btn.setAttribute('aria-pressed', on);
      pauseBtn.classList.toggle('is-hidden', !on);
      if (on && !raf) { lastT = performance.now(); raf = requestAnimationFrame(step); }
    }
    function step(now) {
      if (!active) { raf = 0; return; }
      const dt = Math.min(64, now - lastT); lastT = now;
      const speed = Math.max(42, Math.min(90, innerHeight * .075)); // px / s
      // wait at the scratch card until it is revealed
      const hr = Scratch.el.getBoundingClientRect();
      const atHeart = !Scratch.revealed && hr.top < innerHeight * .42 && hr.bottom > innerHeight * .3;
      if (atHeart) {
        if (!heldAt) heldAt = now;
        if (now - heldAt > 3200) Scratch.auto();
      } else {
        heldAt = 0;
        acc += speed * dt / 1000;
        const px = Math.floor(acc);
        if (px >= 1) { acc -= px; window.scrollBy(0, px); }
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) { set(false); return; }
      }
      raf = requestAnimationFrame(step);
    }
    function userPause() { if (active) set(false); userTouched = true; }

    btn.addEventListener('click', () => set(!active));
    pauseBtn.addEventListener('click', () => set(false));
    ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, e => {
      if (e.target.closest && e.target.closest('.fab-group, .autoscroll')) return;
      if (!document.body.classList.contains('is-ready')) return;
      userPause();
    }, { passive: true }));
    pauseBtn.classList.add('is-hidden');

    return {
      userPause,
      armAfterIntro() {
        if (armed) return; armed = true;
        if (!userTouched && !reduced && scrollY < 40) set(true);
      },
    };
  })();
  Scratch.onReveal(() => { /* auto-scroll simply continues on next frame */ });

  /* =====================================================
     Music — optional mp3, otherwise a soft generated melody
     ===================================================== */
  const Music = (() => {
    const btn = $('#musicBtn');
    let playing = false, audio = null, ctx = null, master = null, timer = null, nextT = 0, idx = 0;

    // Sa Re Ga Pa Dha (major pentatonic) phrase, gentle santoor-like plucks over a tanpura drone
    const BASE = 261.63;
    const SCALE = [0, 2, 4, 7, 9, 12, 14, 16];
    const PHRASE = [0, 2, 4, 3, 4, 5, 4, 3, 2, 3, 2, 1, 0, -1, 2, 4, 5, 7, 5, 4, 3, 4, 2, 0];

    function synthInit() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp); comp.connect(ctx.destination);
      // echo
      const delay = ctx.createDelay(); delay.delayTime.value = .36;
      const fb = ctx.createGain(); fb.gain.value = .32;
      const wet = ctx.createGain(); wet.gain.value = .35;
      delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);
      ctx._send = delay;
      // drone
      [[BASE / 2, .022], [BASE * .75, .016], [BASE, .01]].forEach(([fq, g]) => {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fq;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
        const gn = ctx.createGain(); gn.gain.value = g;
        const lfo = ctx.createOscillator(); lfo.frequency.value = .12 + Math.random() * .1;
        const lg = ctx.createGain(); lg.gain.value = g * .5; lfo.connect(lg); lg.connect(gn.gain);
        o.connect(lp); lp.connect(gn); gn.connect(master); o.start(); lfo.start();
      });
      return true;
    }
    function pluck(t, freq, vel) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o2.type = 'sine';
      o.frequency.value = freq; o2.frequency.value = freq * 2.01;
      const g2 = ctx.createGain(); g2.gain.value = .25;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(.16 * vel, t + .008);
      g.gain.exponentialRampToValueAtTime(.0008, t + 1.6);
      o.connect(g); o2.connect(g2); g2.connect(g);
      g.connect(master); g.connect(ctx._send);
      o.start(t); o2.start(t); o.stop(t + 1.7); o2.stop(t + 1.7);
    }
    function schedule() {
      while (nextT < ctx.currentTime + .6) {
        const deg = PHRASE[idx % PHRASE.length];
        const semis = deg < 0 ? -3 : SCALE[Math.min(deg, SCALE.length - 1)];
        const rest = idx % 8 === 7;
        if (!rest) {
          pluck(nextT, BASE * Math.pow(2, semis / 12), .7 + Math.random() * .3);
          if (idx % 4 === 0) pluck(nextT + .012, BASE / 2 * Math.pow(2, semis / 12), .35);
        }
        nextT += (idx % 4 === 3) ? .72 : .48;
        idx++;
      }
    }
    function play() {
      if (CONFIG.music) {
        if (!audio) { audio = new Audio(CONFIG.music); audio.loop = true; audio.volume = .6; }
        audio.play().then(() => setState(true)).catch(() => setState(false));
        return;
      }
      if (!ctx && !synthInit()) return;
      ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(.55, ctx.currentTime, .8);
      nextT = Math.max(nextT, ctx.currentTime + .1);
      clearInterval(timer); timer = setInterval(schedule, 150); schedule();
      setState(true);
    }
    function pause() {
      if (audio) audio.pause();
      if (ctx) {
        master.gain.setTargetAtTime(0, ctx.currentTime, .3);
        clearInterval(timer); timer = null;
        setTimeout(() => { if (!playing) ctx.suspend(); }, 900);
      }
      setState(false);
    }
    function setState(on) {
      playing = on;
      btn.classList.toggle('is-playing', on);
      btn.setAttribute('aria-pressed', on);
      btn.setAttribute('aria-label', on ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો');
    }
    btn.addEventListener('click', () => (playing ? pause() : play()));
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) { pause(); btn._resume = true; } else if (!document.hidden && btn._resume) { btn._resume = false; play(); } });
    return { start: () => { try { play(); } catch (_) { /* ignore */ } } };
  })();
})();
