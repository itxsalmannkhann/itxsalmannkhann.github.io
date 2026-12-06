/* ============================================================
   Salman Khan — portfolio behaviour
   ============================================================ */
(() => {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- small SVG icon set ---------- */
  const ico = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'
  };

  /* ============================================================
     MARQUEE
     ============================================================ */
  const stripItems = [
    'Machine Learning', 'Computer Vision', 'Deep Learning', 'Generative AI',
    'NLP', 'Multimodal AI', 'PyTorch', 'OpenCV', 'Federated Learning', 'Intelligent Automation'
  ];
  const track = $('#stripTrack');
  const half = stripItems.map(t => `<span class="strip__item mono">${t}</span>`).join('');
  track.innerHTML = half + half;

  /* ============================================================
     TIMELINE
     ============================================================ */
  $('#timeline').innerHTML = S.education.map(e => `
    <article class="tl-item reveal">
      <p class="tl-item__year mono">${e.period}</p>
      <div class="tl-item__main">
        <h3>${e.institution}</h3>
        <p class="tl-item__cred">${e.credential}</p>
        ${e.highlight ? `<span class="tl-item__badge mono"><svg viewBox="0 0 16 16" width="11" height="11" fill="none" aria-hidden="true"><path d="M8 1.5 9.9 5.6l4.6.6-3.3 3.2.8 4.5L8 11.8 4 13.9l.8-4.5L1.5 6.2l4.6-.6z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>${e.highlight}</span>` : ''}
      </div>
      <div class="tl-item__detail">
        <p>${e.detail}</p>
        ${e.tags.length ? `<div class="tl-item__tags">${e.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
      </div>
    </article>
  `).join('');

  /* ============================================================
     EXPERIENCE
     ============================================================ */
  const job = S.experience[0];
  $('#exp').innerHTML = `
    <aside class="exp__card reveal">
      <p class="mono" style="color:var(--fog-4);margin-bottom:.75rem">Current role</p>
      <h3 class="exp__org">${job.org}</h3>
      <p class="exp__role">${job.role}</p>
      <div class="exp__meta mono">
        <div><span>Period</span><span>${job.period}</span></div>
        <div><span>Location</span><span>${job.place}</span></div>
        <div><span>Mode</span><span>Part-time, concurrent with study</span></div>
      </div>
      <a class="exp__link" href="${job.url}" target="_blank" rel="noopener">ajdigitalagency.com ${ico.ext}</a>
    </aside>
    <div class="exp__groups reveal">
      <p style="color:var(--fog-2);font-size:1.0625rem;line-height:1.6;padding-bottom:1.5rem;max-width:52ch">${job.summary}</p>
      ${job.groups.map((g, i) => `
        <section class="exp__group">
          <h4><i>${String(i + 1).padStart(2, '0')}</i>${g.label}</h4>
          <ul>${g.items.map(x => `<li>${x}</li>`).join('')}</ul>
        </section>
      `).join('')}
    </div>
  `;

  /* ============================================================
     SKILLS
     ============================================================ */
  $('#skills').innerHTML = S.skillGroups.map(g => `
    <section class="skill-row reveal">
      <div class="skill-row__head">
        <h3 class="skill-row__title">${g.label}</h3>
        ${g.note ? `<p class="skill-row__note">${g.note}</p>` : ''}
      </div>
      <div class="skill-row__items">
        ${g.items.map(it => `<span class="chip" data-level="${it.level}" title="${it.name} — ${it.level}">${it.name}</span>`).join('')}
      </div>
    </section>
  `).join('');

  /* ============================================================
     PROJECT SCHEMATICS
     ============================================================ */
  const diagrams = {
    floorplan: `
      <svg viewBox="0 0 280 120" role="img" aria-label="Floor plan schematic with detected rooms">
        <rect x="4" y="6" width="272" height="108" fill="none" stroke="var(--hair-strong)"/>
        <g stroke="var(--fog-3)" fill="none" stroke-width="1">
          <rect x="16" y="18" width="96" height="62"/>
          <rect x="112" y="18" width="70" height="34"/>
          <rect x="182" y="18" width="82" height="62"/>
          <rect x="16" y="80" width="60" height="26"/>
          <rect x="76" y="52" width="106" height="54"/>
          <rect x="182" y="80" width="82" height="26"/>
        </g>
        <g stroke="var(--flare)" fill="none" stroke-width="1.2" stroke-dasharray="3 2">
          <rect x="20" y="22" width="88" height="54"/>
          <rect x="186" y="22" width="74" height="54"/>
        </g>
        <g fill="var(--flare)">
          <circle cx="30" cy="32" r="2"/><circle cx="196" cy="32" r="2"/>
        </g>
        <text x="30" y="46" font-family="var(--ff-mono)" font-size="6" fill="var(--flare)" letter-spacing="1">LIVING</text>
        <text x="196" y="46" font-family="var(--ff-mono)" font-size="6" fill="var(--flare)" letter-spacing="1">BED 01</text>
        <text x="118" y="38" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">BATH</text>
        <text x="88" y="72" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">HALL</text>
        <text x="22" y="98" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">KITCHEN</text>
      </svg>`,
    omics: `
      <svg viewBox="0 0 280 120" role="img" aria-label="Three omics modalities fusing into a classifier">
        <g font-family="var(--ff-mono)" font-size="6" letter-spacing="1" fill="var(--fog-3)">
          <text x="4" y="16">GENOMIC</text>
          <text x="4" y="62">TRANSCRIPTOMIC</text>
          <text x="4" y="108">EPIGENOMIC</text>
        </g>
        <g stroke="var(--fog-4)" fill="none" stroke-width=".8">
          <rect x="4" y="20" width="66" height="10"/><rect x="4" y="66" width="66" height="10"/><rect x="4" y="112" width="66" height="6"/>
        </g>
        <g stroke="var(--flare)" stroke-width="1" fill="none">
          <path d="M70 25h24l16 32M70 71h24l16-14M70 115h24l16-58"/>
        </g>
        <rect x="110" y="42" width="46" height="32" fill="none" stroke="var(--fog-3)"/>
        <text x="118" y="60" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-2)" letter-spacing="1">FUSION</text>
        <path d="M156 58h26" stroke="var(--flare)" stroke-width="1"/>
        <rect x="182" y="42" width="44" height="32" fill="none" stroke="var(--flare)"/>
        <text x="189" y="60" font-family="var(--ff-mono)" font-size="6" fill="var(--flare)" letter-spacing="1">MODEL</text>
        <path d="M226 58h18" stroke="var(--flare)" stroke-width="1"/>
        <g font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)">
          <text x="248" y="52">stage</text>
          <text x="248" y="66">bio-marker</text>
        </g>
      </svg>`,
    federated: `
      <svg viewBox="0 0 280 120" role="img" aria-label="Federated clients sending updates to an aggregator with an on-chain audit log">
        <g fill="none" stroke="var(--fog-3)" stroke-width="1">
          <circle cx="34" cy="26" r="9"/><circle cx="34" cy="60" r="9"/><circle cx="34" cy="94" r="9"/>
          <circle cx="34" cy="60" r="9" stroke="var(--flare)"/>
        </g>
        <g font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)">
          <text x="48" y="28">client a</text><text x="48" y="62" fill="var(--flare)">client b</text><text x="48" y="96">client c</text>
        </g>
        <g stroke="var(--fog-4)" stroke-width=".8" fill="none" stroke-dasharray="2 3">
          <path d="M43 26h48v32"/><path d="M43 94h48V58"/><path d="M43 60h48"/>
        </g>
        <rect x="91" y="36" width="58" height="44" fill="none" stroke="var(--fog-3)"/>
        <text x="98" y="54" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-2)" letter-spacing="1">VERIFY</text>
        <text x="98" y="66" font-family="var(--ff-mono)" font-size="6" fill="var(--flare)" letter-spacing="1">REJECT</text>
        <path d="M149 58h26" stroke="var(--flare)" stroke-width="1"/>
        <rect x="175" y="36" width="42" height="44" fill="none" stroke="var(--flare)"/>
        <text x="181" y="54" font-family="var(--ff-mono)" font-size="6" fill="var(--flare)" letter-spacing="1">CHAIN</text>
        <text x="181" y="66" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">audit</text>
        <path d="M217 58h20" stroke="var(--fog-4)" stroke-width=".8"/>
        <text x="241" y="60" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)">global</text>
      </svg>`,
    gesture: `
      <svg viewBox="0 0 280 120" role="img" aria-label="Hand landmarks mapped to slide navigation commands">
        <g fill="none" stroke="var(--fog-3)" stroke-width="1">
          <circle cx="70" cy="60" r="34"/>
        </g>
        <g fill="var(--flare)">
          <circle cx="70" cy="40" r="2.4"/><circle cx="58" cy="46" r="2.4"/><circle cx="52" cy="58" r="2.4"/><circle cx="56" cy="70" r="2.4"/>
        </g>
        <g fill="none" stroke="var(--flare)" stroke-width=".9">
          <path d="M70 40 66 56M58 46 66 56M52 58 66 56M56 70 66 56M66 56v14"/>
        </g>
        <text x="42" y="108" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">LANDMARKS</text>
        <path d="M106 60h30" stroke="var(--flare)" stroke-width="1"/>
        <rect x="136" y="44" width="52" height="32" fill="none" stroke="var(--fog-3)"/>
        <text x="143" y="62" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-2)" letter-spacing="1">GESTURE</text>
        <path d="M188 60h26" stroke="var(--flare)" stroke-width="1"/>
        <g font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)">
          <text x="220" y="50">next</text><text x="220" y="64" fill="var(--flare)">prev</text><text x="220" y="78">blank</text>
        </g>
      </svg>`,
    crop: `
      <svg viewBox="0 0 280 120" role="img" aria-label="Feature table feeding a regression model into a prediction readout">
        <g stroke="var(--fog-4)" fill="none" stroke-width=".8">
          <path d="M6 22h58v76H6zM6 41h58M6 60h58M6 79h58M25 22v76M44 22v76"/>
        </g>
        <g fill="var(--fog-3)" font-family="var(--ff-mono)" font-size="5.5">
          <text x="9" y="34">rain</text><text x="9" y="53">soil</text><text x="9" y="72">area</text><text x="9" y="91">temp</text>
        </g>
        <path d="M64 60h24" stroke="var(--flare)" stroke-width="1"/>
        <rect x="88" y="40" width="56" height="40" fill="none" stroke="var(--fog-3)"/>
        <text x="95" y="58" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-2)" letter-spacing="1">MODEL</text>
        <text x="95" y="70" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">regress</text>
        <path d="M144 60h24" stroke="var(--flare)" stroke-width="1"/>
        <g fill="none" stroke="var(--flare)" stroke-width="1">
          <path d="M172 84V38"/><path d="M168 84h40"/>
        </g>
        <path d="M172 84 176 74 182 76 188 64 194 66 200 52 208 54" stroke="var(--flare)" fill="none" stroke-width="1"/>
        <text x="176" y="100" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)">yield / ha</text>
      </svg>`,
    attendance: `
      <svg viewBox="0 0 280 120" role="img" aria-label="Session QR code scanned by a phone, writing an attendance record">
        <g fill="none" stroke="var(--fog-3)" stroke-width="1">
          <rect x="16" y="18" width="54" height="54"/>
          <rect x="24" y="26" width="14" height="14" fill="var(--flare)" stroke="none"/>
          <rect x="48" y="50" width="14" height="14" fill="var(--flare)" stroke="none"/>
          <path d="M24 48h14v10H24zM48 26h14v10H48z"/>
        </g>
        <text x="20" y="88" font-family="var(--ff-mono)" font-size="6" fill="var(--fog-3)" letter-spacing="1">SESSION</text>
        <path d="M78 56h22" stroke="var(--flare)" stroke-width="1" stroke-dasharray="3 2"/>
        <rect x="100" y="20" width="34" height="62" rx="4" fill="none" stroke="var(--fog-3)"/>
        <path d="M108 74h18" stroke="var(--fog-4)"/>
        <text x="106" y="40" font-family="var(--ff-mono)" font-size="5.5" fill="var(--flare)">SCAN</text>
        <path d="M134 52h24" stroke="var(--flare)" stroke-width="1"/>
        <g stroke="var(--fog-4)" fill="none" stroke-width=".8">
          <path d="M158 24h76M158 38h76M158 52h76M158 66h76M158 80h76"/>
          <path d="M186 24v56M228 24v56"/>
        </g>
        <path d="M158 38h76v14h-76z" fill="oklch(76% 0.09 120 / 0.16)" stroke="none"/>
        <text x="162" y="34" font-family="var(--ff-mono)" font-size="5.5" fill="var(--fog-3)">id</text>
        <text x="190" y="34" font-family="var(--ff-mono)" font-size="5.5" fill="var(--fog-3)">present</text>
      </svg>`
  };

  /* ============================================================
     PROJECTS
     ============================================================ */
  const statusOrder = [
    { key: 'all', label: 'All work' },
    { key: 'live', label: 'Built' },
    { key: 'in-progress', label: 'In progress' },
    { key: 'concept', label: 'Concept' }
  ];

  const isLive = p => p.status === 'built' || p.status === 'prototype';

  $('#projFilter').innerHTML = statusOrder.map(f => {
    const n = f.key === 'all' ? S.projects.length
      : f.key === 'live' ? S.projects.filter(isLive).length
      : S.projects.filter(p => p.status === f.key).length;
    return `<button class="filter" data-filter="${f.key}" aria-pressed="${f.key === 'all'}">${f.label}<span class="count">${String(n).padStart(2, '0')}</span></button>`;
  }).join('');

  $('#projects').innerHTML = S.projects.map(p => `
    <article class="proj" data-status="${p.status}" data-live="${isLive(p)}">
      <h3>
        <button class="proj__btn" aria-expanded="false" aria-controls="panel-${p.id}"
                aria-label="Show details for ${p.title}">
          <span class="proj__num mono">${p.num}</span>
          <span>
            <span class="proj__title">${p.title}</span>
            <span class="proj__meta">
              <span class="proj__status" data-s="${p.status}">${p.statusLabel}</span>
              <span class="proj__year mono">${p.year}</span>
            </span>
            <span class="proj__cats">${p.categories.slice(0, 2).join(' · ')}</span>
          </span>
          <span class="proj__cats-wide">${p.categories.join('<br>')}</span>
          <span class="proj__toggle" aria-hidden="true">${ico.plus}</span>
        </button>
      </h3>
      <div class="proj__panel" id="panel-${p.id}" data-open="false">
        <div class="proj__inner">
          <div class="proj__body">
            <div class="p-main">
              <p class="p-tagline">${p.tagline}</p>
              <div class="p-diagram" aria-hidden="true">${diagrams[p.diagram] || ''}</div>
              <div class="p-block">
                <h5>Problem</h5>
                <p>${p.problem}</p>
              </div>
              <div class="p-block">
                <h5>Approach</h5>
                <p>${p.approach}</p>
              </div>
              <div class="p-block">
                <h5>Key features</h5>
                <ul class="p-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
              </div>
            </div>
            <aside class="p-side">
              <dl class="p-side__block">
                <dt class="mono">Status</dt>
                <dd>
                  <span class="proj__status" data-s="${p.status}">${p.statusLabel}</span>
                  <p class="p-note">${p.statusNote}</p>
                </dd>
              </dl>
              <dl class="p-side__block">
                <dt class="mono">Year</dt>
                <dd>${p.year}</dd>
              </dl>
              <dl class="p-side__block">
                <dt class="mono">Stack</dt>
                <dd><div class="p-stack">${p.stack.map(s => `<span>${s}</span>`).join('')}</div></dd>
              </dl>
              <dl class="p-side__block">
                <dt class="mono">Repository</dt>
                <dd>${p.links && p.links.length
                  ? p.links.map(l => `<a class="btn btn--sm btn--ghost" href="${l.url}" target="_blank" rel="noopener">${l.label} ${ico.ext}</a>`).join(' ')
                  : '<span style="color:var(--fog-3)">No public repository yet — available on request.</span>'}</dd>
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  // accordion behaviour: one open at a time, keyboard accessible
  const projBtns = $$('.proj__btn');
  projBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      projBtns.forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).dataset.open = 'false';
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        document.getElementById(btn.getAttribute('aria-controls')).dataset.open = 'true';
      }
    });
  });

  // filters
  $$('.filter').forEach(f => {
    f.addEventListener('click', () => {
      $$('.filter').forEach(x => x.setAttribute('aria-pressed', 'false'));
      f.setAttribute('aria-pressed', 'true');
      const k = f.dataset.filter;
      $$('.proj').forEach(p => {
        const show = k === 'all' || (k === 'live' ? p.dataset.live === 'true' : p.dataset.status === k);
        p.hidden = !show;
      });
    });
  });

  /* ============================================================
     EXPLORATIONS / ACHIEVEMENTS / INTERESTS / GOALS
     ============================================================ */
  $('#explorations').innerHTML = S.explorations.map(x => `
    <article class="ach__item reveal">
      <p class="ach__kind">${x.tag}</p>
      <h4 class="ach__title" style="font-size:1.125rem">${x.title}</h4>
      <p class="ach__detail">${x.detail}</p>
    </article>
  `).join('');

  $('#ach').innerHTML = S.achievements.map(a => `
    <article class="ach__item reveal" data-featured="${a.featured ? 'true' : 'false'}">
      <div class="ach__top"><span class="mono ach__year">${a.year}</span><span class="ach__kind">${a.kind}</span></div>
      <h3 class="ach__title">${a.title}</h3>
      <p class="ach__org">${a.org}</p>
      <p class="ach__detail">${a.detail}</p>
    </article>
  `).join('');

  $('#interests-list').innerHTML = S.interests.map((x, i) => `
    <span class="interest">${x}<i>${String(i + 1).padStart(2, '0')}</i></span>
  `).join('');

  $('#goal-list').innerHTML = S.goals.map((g, i) => `
    <div class="goal">
      <i>${String(i + 1).padStart(2, '0')}</i>
      <div><h4>${g.title}</h4><p>${g.detail}</p></div>
    </div>
  `).join('');

  $('#role-list').innerHTML = S.roles.map(r => `<span class="role">${r}</span>`).join('');
  $('#year').textContent = new Date().getFullYear();

  /* ============================================================
     NAV: stuck state, scroll spy, mobile sheet
     ============================================================ */
  const nav = $('#nav');
  const progress = $('#progress');
  const links = $$('.nav__link');
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-stuck', y > 24);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.scale = `${h > 0 ? Math.min(y / h, 1) : 0} 1`;

    // scroll spy
    let active = null;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) active = s;
    }
    links.forEach(a => a.setAttribute('aria-current', active && a.getAttribute('href') === '#' + active.id ? 'true' : 'false'));
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  const burger = $('#burger');
  const sheet = $('#sheet');
  const setSheet = open => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sheet.dataset.open = String(open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setSheet(burger.getAttribute('aria-expanded') !== 'true'));
  $$('#sheet a').forEach(a => a.addEventListener('click', () => setSheet(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setSheet(false); burger.focus(); }
  });

  /* close the sheet when the viewport grows past the mobile breakpoint */
  window.matchMedia('(min-width: 940px)').addEventListener('change', e => {
    if (e.matches && burger.getAttribute('aria-expanded') === 'true') setSheet(false);
  });

  /* ============================================================
     REVEAL ON SCROLL
     ============================================================ */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('is-in'));
  }

  // hero schematic draw-in
  requestAnimationFrame(() => document.getElementById('spec').classList.add('is-ready'));

  /* ============================================================
     CONTACT FORM — inline validation + feedback
     ============================================================ */
  const form = $('#contactForm');
  const status = $('#formStatus');
  const btn = $('#submitBtn');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const validators = {
    name: v => v.trim().length >= 2,
    email: v => emailRe.test(v.trim()),
    message: v => v.trim().length >= 10
  };

  // map field name -> wrapper id (the message field's wrapper is "f-msg")
  const wrapId = f => (f === 'message' ? 'f-msg' : 'f-' + f);

  const check = (field, show = true) => {
    const input = $('#' + field);
    const wrap = $('#' + wrapId(field));
    const ok = validators[field](input.value);
    if (show && wrap) wrap.dataset.invalid = String(!ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };

  Object.keys(validators).forEach(f => {
    const input = $('#' + f);
    input.addEventListener('blur', () => { if (input.value) check(f); });
    input.addEventListener('input', () => {
      const wrap = $('#' + wrapId(f));
      if (wrap && wrap.dataset.invalid === 'true') check(f);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(validators).map(f => check(f));
    if (!results.every(Boolean)) {
      const firstBad = Object.keys(validators).find(f => !validators[f]($('#' + f).value));
      if (firstBad) $('#' + firstBad).focus();
      return;
    }

    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#message').value.trim();
    const subject = encodeURIComponent(`Portfolio enquiry — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);

    btn.disabled = true;
    const original = btn.innerHTML;
    btn.innerHTML = 'Opening mail client…';

    setTimeout(() => {
      window.location.href = `mailto:khanhackersalman@gmail.com?subject=${subject}&body=${body}`;
      status.dataset.show = 'true';
      btn.innerHTML = 'Message ready';
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = original;
      }, 2600);
    }, 320);
  });

  /* ============================================================
     SPEC CLOCK (subtle live detail in the hero figure)
     ============================================================ */
  const clock = document.getElementById('specClock');
  const tick = () => {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} PKT`;
  };
  tick();
  setInterval(tick, 1000);
})();
