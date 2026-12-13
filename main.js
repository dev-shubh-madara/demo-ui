/* =============================================================
   Portfolio template · main.js
   -------------------------------------------------------------
    1. CONTENT ............ edit ALL your text and links here
    2. Config + helpers
    3. Icons
    4. Render (bindings, hero, about, skills, workflow, projects,
       github shell, journey, contact, footer)
    5. Navigation (menu, active link, scroll progress, anchors)
    6. Loader
    7. Motion (GSAP + ScrollTrigger + Lenis)
    8. Tilt + spotlight cards
   8b. Cursor swarm + scroll build (cursors draw each block in)
    9. GitHub live data (cached, fails gracefully)
   10. 3D scene (Three.js, lazy-loaded)
   11. Boot
   -------------------------------------------------------------
   Rules this file follows:
   - All text goes in through textContent (never innerHTML).
   - No API keys, no tracking, no inline scripts.
   - Works without GSAP, Lenis or WebGL (they only add motion).
   ============================================================= */
'use strict';

/* =============================================================
   1. CONTENT
   Anything that says [ADD LATER] shows up on the site as a
   yellow placeholder until you replace it.
   ============================================================= */
const CONTENT = {
  // Short brand shown in the top-left corner and the big footer word
  brand: { mark: 'YN', word: 'Yourname' },

  person: {
    name: 'Your Name',
    firstName: 'Your',
    lastName: 'Name',
    alias: 'your-handle',
    // Your photo. Put a file in assets/ and point to it, or use your GitHub avatar:
    // 'https://github.com/YOUR-GITHUB-USERNAME.png?size=400'
    avatar: 'favicon.svg',
    avatarAlt: 'Photo of Your Name',
  },

  links: {
    github: 'https://github.com/your-github-username',
    linkedin: 'https://www.linkedin.com/in/your-linkedin',
    email: 'you@example.com',
    resume: '[ADD LATER]',       // add resume.pdf to the repo and write 'resume.pdf' here
  },

  hero: {
    status: 'Open to new work',
    role: ['Student', 'Developer', 'Builder'],
    ctaPrimary: 'View Projects',
    ctaSecondary: 'Get in touch',
    metaLeft: 'Your college or company · Your city',
    metaRight: 'Your main skills go here',
    // Rotating line under the role (text-scramble effect)
    rotator: { prefix: 'I build', words: ['websites', 'apps', 'APIs', 'side projects'] },
  },

  about: {
    eyebrow: 'About',
    title: 'Write one line about yourself here.',
    story: [
      "Start with who you are: your name, what you study or where you work.",
      'Then say what you build and why you like building it.',
      'End with what you are looking for right now: an internship, freelance work, or just people to build with.',
    ],
    facts: ['Your college or company', 'Your year or role', 'Your city', 'What you are open to'],
    avatarCaption: '@your-handle',
    split: {
      core: {
        badge: 'Core',
        title: 'My core',
        sub: 'Skills I use every day.',
        items: ['Your strongest skill', 'Your second skill', 'Your third skill'],
      },
      ai: {
        badge: 'Hands-on',
        title: 'Built hands-on',
        sub: 'Things I have used in real projects.',
        items: ['A tool or framework', 'Another tool', 'Something you are learning'],
      },
    },
  },

  skills: {
    eyebrow: 'Skills',
    title: 'What I work with.',
    lead: 'Solid chips are core skills. Dashed chips are tools used hands-on in real projects.',
    legendCore: 'Core',
    legendAi: 'Hands-on',
    groups: [
      { name: 'Languages', items: [{ name: 'Language one', core: true }, { name: 'Language two' }] },
      { name: 'Frameworks', items: [{ name: 'Framework one' }, { name: 'Framework two' }] },
      { name: 'Tools & Deploy', items: [{ name: 'Git', core: true }, { name: 'GitHub', core: true }, { name: 'Vercel' }] },
    ],
  },

  workflow: {
    eyebrow: 'How I work',
    title: 'How I take an idea to a live project.',
    lead: 'A short line about the way you work.',
    steps: [
      { title: 'Plan', text: 'Break the idea into features, data and screens before writing code.' },
      { title: 'Build', text: 'Write the project in small pieces and keep it running.' },
      { title: 'Review & test', text: 'Run it, break it on purpose and fix what fails.' },
      { title: 'Ship', text: 'Deploy it and keep improving it.' },
    ],
    own: { title: 'What I own', items: ['The idea and the plan', 'Testing and debugging', 'Deploying'] },
    helps: { title: 'What helps me', items: ['Good docs', 'Feedback from users', 'Tools that save time'] },
    message: 'Write the one sentence you want a recruiter or client to remember.',
  },

  // Scrolling tech strip under the hero
  marquee: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub', 'Vercel', 'Three.js', 'GSAP'],

  projects: {
    eyebrow: 'Projects',
    title: 'Things I built and shipped.',
    moreTitle: 'More builds',
    // mock: 'chat' | 'music' | 'api' | 'vote'  (the small animated preview on each card)
    featured: [
      {
        name: 'Project one',
        kicker: 'What kind of project it is',
        mock: 'chat',
        lines: ['One or two lines on what it does.', 'And what you learned or what makes it different.'],
        features: ['Feature one', 'Feature two', 'Feature three'],
        tags: ['Tech one', 'Tech two'],
        repo: '[ADD LATER]',
        live: '[ADD LATER]',
        media: null,
      },
      {
        name: 'Project two',
        kicker: 'What kind of project it is',
        mock: 'api',
        lines: ['One or two lines on what it does.'],
        tags: ['Tech one', 'Tech two'],
        repo: '[ADD LATER]',
        media: null,
      },
    ],
    more: [
      { name: 'Small project', line: 'One line about it.', tags: ['Tech'], repo: '[ADD LATER]' },
      { name: 'Another one', line: 'One line about it.', tags: ['Tech'], live: '[ADD LATER]' },
    ],
  },

  github: {
    eyebrow: 'GitHub',
    title: 'Live from my GitHub.',
    lead: 'Pulled from the public GitHub API when you open this page.',
    username: 'your-github-username',
    recentCount: 6,
    graphColor: '22d3ee',
  },

  journey: {
    eyebrow: 'Journey',
    title: 'How I got here.',
    items: [
      { step: 'Start', title: 'Where you started', text: 'The first thing you built or learned.' },
      { step: 'Next', title: 'Your next step', text: 'What came after it.' },
      { step: 'Now', title: 'Where you are now', text: 'What you are working on today.', now: true },
    ],
  },

  contact: {
    title: "Let's build something.",
    availability: 'Open to new work',
    text: 'Tell people what kind of work you want and the fastest way to reach you.',
    formTitle: 'Send a quick message',
    formNote: 'This opens your email app with the message filled in. Nothing is stored on this site.',
    resumeLabel: 'Download resume',
  },

  footer: {
    line: 'Built with Three.js and GSAP.',
  },
};

/* =============================================================
   2. Config + helpers
   ============================================================= */
const LIBS = {
  three: 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js',
};
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefersReducedMotion = () => reducedMotionQuery.matches;
const isPlaceholder = (v) => !v || /\[ADD LATER\]/i.test(String(v));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const pad2 = (n) => String(n).padStart(2, '0');
let lenis = null; // set in section 7 when Lenis is available

/** Tiny DOM builder. Text always goes through textContent. */
function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [key, val] of Object.entries(props || {})) {
    if (val == null || val === false) continue;
    if (key === 'class') el.className = val;
    else if (key === 'text') el.textContent = val;
    else if (key.startsWith('on') && typeof val === 'function') el.addEventListener(key.slice(2), val);
    else el.setAttribute(key, val === true ? '' : String(val));
  }
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

/** Read a nested value like "hero.status" from CONTENT. */
const getPath = (path) => path.split('.').reduce((obj, k) => (obj == null ? undefined : obj[k]), CONTENT);

/** Storage that never throws (private mode, blocked storage, etc.). */
const safeStore = {
  get(area, key) { try { return window[area].getItem(key); } catch { return null; } },
  set(area, key, val) { try { window[area].setItem(key, val); } catch { /* ignore */ } },
};

/** Only allow https links on known hosts for data that comes from an API. */
function safeUrl(url, allowedHosts) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && allowedHosts.includes(u.hostname) ? u.href : null;
  } catch { return null; }
}

/* =============================================================
   3. Icons (inline SVG, built with createElementNS)
   ============================================================= */
const SVG_NS = 'http://www.w3.org/2000/svg';
const ICONS = {
  github: { fill: true, d: 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3' },
  linkedin: { fill: true, d: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z' },
  telegram: { fill: true, d: 'M11.94 0A12 12 0 1 0 12 24a12 12 0 0 0-.06-24zm4.97 7.22c.1 0 .32.02.46.14.12.1.16.23.17.33.02.09.04.3.02.47-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.22-.46-1.9-.9-1.05-.7-1.65-1.13-2.68-1.8-1.18-.79-.41-1.22.26-1.92.18-.18 3.25-2.98 3.3-3.23.01-.03.02-.15-.05-.21-.07-.06-.18-.04-.25-.03-.1.03-1.8 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.87-.44-.75-.25-1.35-.38-1.3-.79.03-.22.33-.44.9-.66 3.5-1.53 5.83-2.53 7-3.02 3.33-1.38 4.02-1.62 4.48-1.63z' },
  mail: { d: 'M4 6h16v12H4z M4.5 7l7.5 6 7.5-6' },
  arrow: { d: 'M7 17 17 7 M8 7h9v9' },
  download: { d: 'M12 4v11 M7 10l5 5 5-5 M5 20h14' },
  check: { d: 'M5 12.5l4.5 4.5L19 7' },
  sparkle: { d: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z' },
  repo: { d: 'M6 3h12v15H8.5A2.5 2.5 0 0 0 6 20.5z M6 20.5A2.5 2.5 0 0 0 8.5 23H18v-5' },
  globe: { d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c2.8 3.2 2.8 14.8 0 18 M12 3c-2.8 3.2-2.8 14.8 0 18' },
  up: { d: 'M12 19V5 M6 11l6-6 6 6' },
  copy: { d: 'M9 9h11v11H9z M5 15H4V4h11v1' },
};

function icon(name, cls = 'icon') {
  const def = ICONS[name];
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', def.d);
  if (def.fill) {
    path.setAttribute('fill', 'currentColor');
  } else {
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
  }
  svg.append(path);
  return svg;
}

/** A link button, or a visible [ADD LATER] chip when the URL is missing. */
function linkButton({ label, href, iconName, variant = 'btn-ghost', small = true, download = false }) {
  const size = small ? ' btn-sm' : '';
  if (isPlaceholder(href)) {
    return h('span', { class: `btn${size} is-disabled`, 'aria-disabled': 'true' },
      iconName && icon(iconName), `${label}: `, h('span', { class: 'placeholder', text: '[ADD LATER]' }));
  }
  const external = /^https?:\/\//i.test(href);
  return h('a', {
    class: `btn ${variant}${size}`,
    href,
    target: external ? '_blank' : null,
    rel: external ? 'noopener noreferrer' : null,
    download: download || null,
  }, iconName && icon(iconName), label, external && h('span', { class: 'sr-only', text: ' (opens in a new tab)' }));
}

const tagRow = (tags) => h('ul', { class: 'tag-row', 'aria-label': 'Tech stack' }, tags.map((t) => h('li', { class: 'tag', text: t })));

/** Wrap each word of a heading so it can slide up from a mask. */
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  words.forEach((w, i) => {
    el.append(h('span', { class: 'word' }, h('span', { class: 'word-inner', text: w })));
    if (i < words.length - 1) el.append(' ');
  });
}

/* =============================================================
   4. Render
   ============================================================= */

/* ---- 4a. Simple text bindings: <el data-bind="hero.status"> ---- */
function renderBindings() {
  $$('[data-bind]').forEach((el) => {
    const val = getPath(el.dataset.bind);
    if (typeof val === 'string') el.textContent = val;
  });
}

/* ---- 4b. Hero ---- */
function renderHero() {
  const role = $('#hero-role');
  role.textContent = '';
  CONTENT.hero.role.forEach((part, i) => {
    if (i > 0) role.append(h('span', { class: 'sep', 'aria-hidden': 'true' }), h('span', { class: 'sr-only', text: '|' }));
    role.append(h('span', { text: part }));
  });
}

/** "I build ___" line: words swap with a text-scramble effect. */
function initRotator() {
  const el = $('#rot-word');
  const words = CONTENT.hero.rotator.words;
  if (!el || !words.length) return;
  el.textContent = words[0];
  if (prefersReducedMotion()) return;
  const glyphs = '!<>-_/[]{}=+*^?#01';
  let index = 0;
  const scramble = (to) => {
    const from = el.textContent;
    const plan = Array.from({ length: Math.max(from.length, to.length) }, (_, k) => {
      const start = Math.floor(Math.random() * 10);
      return { from: from[k] || '', to: to[k] || '', start, end: start + 8 + Math.floor(Math.random() * 12) };
    });
    let frame = 0;
    const tick = () => {
      let out = '';
      let done = 0;
      for (const c of plan) {
        if (frame >= c.end) { done++; out += c.to; }
        else if (frame >= c.start) out += glyphs[Math.floor(Math.random() * glyphs.length)];
        else out += c.from;
      }
      el.textContent = out;
      if (done < plan.length) { frame++; requestAnimationFrame(tick); }
    };
    tick();
  };
  setInterval(() => {
    if (document.hidden) return;
    index = (index + 1) % words.length;
    scramble(words[index]);
  }, 2600);
}

/* ---- 4c. About ---- */
function renderAbout() {
  const A = CONTENT.about;
  const P = CONTENT.person;

  const img = h('img', { src: P.avatar, alt: P.avatarAlt, width: 400, height: 400, loading: 'lazy', decoding: 'async' });
  const avatar = h('div', { class: 'avatar' }, img, h('span', { class: 'avatar-fallback', 'aria-hidden': 'true', text: 'SM' }));
  img.addEventListener('error', () => avatar.classList.add('is-broken'), { once: true });

  const splitCard = (data, kind, iconName) => h('div', { class: `card split-card split-${kind}`, 'data-reveal': '' },
    h('h3', {}, data.title, ' ', h('span', { class: 'badge', text: data.badge })),
    h('p', { class: 'split-sub', text: data.sub }),
    h('ul', {}, data.items.map((item) => h('li', {}, icon(iconName), h('span', { text: item })))));

  $('#about-root').append(
    h('div', { class: 'about-top' },
      h('figure', { 'data-reveal': '' }, avatar, h('figcaption', { class: 'avatar-caption', text: A.avatarCaption })),
      h('div', { class: 'story', 'data-reveal': '' },
        A.story.map((p) => h('p', { text: p })),
        h('ul', { class: 'facts', 'aria-label': 'Quick facts' }, A.facts.map((f) => h('li', { class: 'fact', text: f }))))),
    h('div', { class: 'split' },
      splitCard(A.split.core, 'core', 'check'),
      splitCard(A.split.ai, 'ai', 'sparkle')));
}

/* ---- 4d. Skills ---- */
function renderSkills() {
  const S = CONTENT.skills;
  $('#skills-root').append(
    h('p', { class: 'legend' },
      h('span', {}, h('i', { class: 'dot dot-core', 'aria-hidden': 'true' }), S.legendCore),
      h('span', {}, h('i', { class: 'dot dot-ai', 'aria-hidden': 'true' }), S.legendAi)),
    h('div', { class: 'skills-grid' }, S.groups.map((g) => h('div', { class: 'card skill-group spot', 'data-reveal': '' },
      h('h3', {}, g.name, h('span', { class: 'count', text: pad2(g.items.length) })),
      h('ul', { class: 'chips' }, g.items.map((s) => h('li', { class: `chip ${s.core ? 'chip-core' : 'chip-ai'}` },
        icon(s.core ? 'check' : 'sparkle'),
        s.name,
        h('span', { class: 'sr-only', text: s.core ? ' (core skill)' : ' (hands-on, AI as helper)' }))))))));
}

/* ---- 4e. How I work (balanced AI use) ---- */
function renderWorkflow() {
  const W = CONTENT.workflow;
  const listCard = (data, kind, iconName) => h('div', { class: `card own-card own-${kind} spot`, 'data-reveal': '' },
    h('h3', {}, h('span', { class: 'own-icon' }, icon(iconName)), data.title),
    h('ul', {}, data.items.map((t) => h('li', { text: t }))));

  $('#workflow-root').append(
    h('ol', { class: 'steps' },
      h('li', { class: 'steps-line', 'aria-hidden': 'true' }, h('span')),
      W.steps.map((s, i) => h('li', { class: 'card step spot', 'data-reveal': '' },
        h('span', { class: 'step-num', 'aria-hidden': 'true', text: pad2(i + 1) }),
        h('h3', { text: s.title }),
        h('p', { text: s.text })))),
    h('div', { class: 'own-grid' },
      listCard(W.own, 'me', 'check'),
      listCard(W.helps, 'ai', 'sparkle')),
    h('p', { class: 'manifesto accent-text', 'data-reveal': '', text: W.message }));
}

/* ---- 4e+. Tech marquee under the hero ---- */
function renderMarquee() {
  const fill = (track, items) => {
    const row = () => items.map((t, i) => h('span', { class: `mq-item${i % 3 === 1 ? ' mq-outline' : ''}` }, t, icon('sparkle', 'icon mq-sep')));
    track.append(...row(), ...row()); // two copies = seamless loop
  };
  fill($('#marquee-a'), CONTENT.marquee);
  fill($('#marquee-b'), [...CONTENT.marquee].reverse());
}

/* ---- 4f. Projects ---- */

/** Decorative UI mock-ups shown until real screenshots are added. */
const mockLine = (cls, width) => {
  const s = h('span', { class: `mk-line ${cls || ''}` });
  s.style.width = width;
  return s;
};
const MOCKS = {
  chat: (p) => h('div', { class: 'mock mock-browser' },
    h('div', { class: 'mk-top' }, h('i'), h('i'), h('i'), h('span', { class: 'mk-url', text: p.name })),
    h('div', { class: 'mk-chat' },
      h('div', { class: 'mk-side' }, mockLine('', '80%'), mockLine('', '60%'), mockLine('', '70%'), mockLine('', '45%')),
      h('div', { class: 'mk-thread' },
        h('div', { class: 'mk-bubble mk-me' }, mockLine('', '100%')),
        h('div', { class: 'mk-bubble mk-ai' }, icon('sparkle', 'icon mk-ai-icon'),
          h('div', { class: 'mk-lines' }, mockLine('', '92%'), mockLine('', '76%'), mockLine('', '54%'))),
        h('div', { class: 'mk-bubble mk-me mk-short' }, mockLine('', '100%')),
        h('div', { class: 'mk-input' }, mockLine('', '55%'), h('span', { class: 'mk-send' }, icon('arrow')))))),
  music: () => h('div', { class: 'mock mock-player' },
    h('div', { class: 'mk-np' }, h('span', { class: 'mk-label', text: 'Now playing' }),
      h('div', { class: 'mk-eq' }, h('i'), h('i'), h('i'), h('i'), h('i'))),
    h('div', { class: 'mk-art' }, h('span', { class: 'mk-disc' }),
      h('div', { class: 'mk-lines' }, mockLine('mk-strong', '80%'), mockLine('', '50%'))),
    h('div', { class: 'mk-progress' }, h('span')),
    h('div', { class: 'mk-cmds' }, ['/play', '/skip', '/queue'].map((c) => h('span', { class: 'mk-cmd', text: c })))),
  api: () => h('div', { class: 'mock mock-term' },
    h('div', { class: 'mk-top' }, h('i'), h('i'), h('i'), h('span', { class: 'mk-url', text: 'music-api' })),
    h('div', { class: 'mk-term-body' },
      [['$', 'GET /stream'], ['›', 'api key: valid'], ['›', 'plan limit: ok'], ['✓', 'streaming audio']]
        .map(([prompt, text], i) => h('p', { class: `mk-tl mk-tl-${i}` }, h('span', { class: 'mk-p', text: prompt }), ` ${text}`)))),
  vote: () => h('div', { class: 'mock mock-poll' },
    h('span', { class: 'mk-label', text: 'LIVE POLL' }),
    mockLine('mk-strong', '85%'),
    ['78%', '52%', '30%'].map((w) => {
      const fill = h('span', { class: 'mk-fill' });
      fill.style.width = w;
      return h('div', { class: 'mk-opt' }, fill);
    }),
    h('span', { class: 'mk-btn', text: 'Vote' })),
};
function renderMedia(p, index) {
  const box = h('div', { class: 'project-media' });
  const m = p.media;
  if (m && !isPlaceholder(m.src)) {
    if (/\.(mp4|webm)$/i.test(m.src)) {
      const video = h('video', { src: m.src, poster: m.poster, muted: true, loop: true, playsinline: true, preload: 'none', 'aria-label': m.alt });
      video.muted = true;
      box.append(video);
      lazyVideo(video);
    } else {
      box.append(h('img', { src: m.src, alt: m.alt, loading: 'lazy', decoding: 'async', width: 1280, height: 800 }));
    }
  } else {
    box.classList.add('has-mock');
    box.append(
      h('span', { class: 'media-index', 'aria-hidden': 'true', text: index }),
      h('div', { class: 'mock-wrap', 'aria-hidden': 'true' }, (MOCKS[p.mock] || MOCKS.chat)(p)),
      h('span', { class: 'placeholder media-note', text: '[ADD SCREENSHOT]' }));
  }
  return box;
}

/** Demo videos only play while visible, never with reduced motion. */
function lazyVideo(video) {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) { video.controls = true; return; }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => { video.controls = true; });
    else video.pause();
  }, { threshold: 0.25 }).observe(video);
}

function projectLinks(p) {
  return h('div', { class: 'project-links' },
    p.repo !== undefined && linkButton({ label: 'GitHub', href: p.repo, iconName: 'github' }),
    (p.extra || []).map((x) => linkButton({ label: x.label, href: x.url, iconName: 'repo' })),
    p.live !== undefined && linkButton({ label: 'Live', href: p.live, iconName: 'globe' }));
}

function renderProjects() {
  const P = CONTENT.projects;
  const track = $('#projects-track');
  P.featured.forEach((p, i) => {
    const id = `project-${i + 1}`;
    track.append(h('li', { class: 'project-slide', 'data-reveal': '' },
      h('article', { class: 'card project-card tilt', 'data-tilt': '4', 'aria-labelledby': id },
        renderMedia(p, pad2(i + 1)),
        h('div', { class: 'project-body' },
          h('p', { class: 'project-kicker', text: p.kicker }),
          h('h3', { class: 'project-name', id, text: p.name }),
          p.lines.map((line) => h('p', { class: 'project-line', text: line })),
          p.features && h('ul', { class: 'project-features', 'aria-label': 'Features' }, p.features.map((f) => h('li', { text: f }))),
          tagRow(p.tags),
          projectLinks(p)))));
  });
  $('.projects-counter-total').textContent = pad2(P.featured.length);

  $('#more-grid').append(...P.more.map((p) => h('li', { 'data-reveal': '' },
    h('article', { class: 'card mini-card tilt', 'data-tilt': '7' },
      h('h4', { text: p.name }),
      h('p', { text: p.line }),
      tagRow(p.tags),
      projectLinks(p)))));
}

/* ---- 4g. GitHub (shell + skeletons; data arrives in section 9) ---- */
function renderGitHubShell() {
  const G = CONTENT.github;
  const sk = (w, hgt) => {
    const s = h('span', { class: 'skeleton', 'aria-hidden': 'true' });
    s.style.width = w; s.style.height = hgt;
    return s;
  };

  const graphImg = h('img', {
    src: `https://ghchart.rshah.org/${G.graphColor}/${encodeURIComponent(G.username)}`,
    alt: `GitHub contribution graph for ${G.username} over the past year`,
    loading: 'lazy', decoding: 'async', width: 663, height: 104,
  });
  const graphFrame = h('div', { class: 'gh-graph-frame' }, graphImg);
  graphImg.addEventListener('error', () => {
    graphFrame.replaceChildren(h('p', { class: 'gh-fallback' },
      'The contribution graph could not load right now. ',
      h('a', { href: CONTENT.links.github, target: '_blank', rel: 'noopener noreferrer', text: 'See it on GitHub' }), '.'));
  }, { once: true });

  $('#github-root').append(
    h('div', { class: 'gh-grid' },
      h('div', { class: 'card gh-card gh-profile', id: 'gh-profile', 'data-reveal': '' },
        sk('64px', '64px'), h('div', { class: 'gh-profile-text' }, sk('160px', '18px'), sk('120px', '14px'))),
      h('div', { class: 'card gh-card gh-stat', 'data-reveal': '' },
        h('h3', { text: 'Public repositories' }),
        h('span', { class: 'gh-num', id: 'gh-repo-count', text: '—' }),
        h('p', { text: 'Counted live from GitHub' })),
      h('div', { class: 'card gh-card gh-langs', 'data-reveal': '' },
        h('h3', { text: 'Languages' }),
        h('div', { class: 'lang-list', id: 'gh-langs' }, sk('100%', '28px'), sk('80%', '28px'), sk('60%', '28px')),
        h('p', { class: 'lang-note', text: 'Share of public repos by primary language.' })),
      h('div', { class: 'card gh-card gh-recent', 'data-reveal': '' },
        h('h3', { text: 'Recently updated repos' }),
        h('ul', { class: 'repo-list', id: 'gh-repos' }, Array.from({ length: 4 }, () => h('li', {}, sk('100%', '86px'))))),
      h('div', { class: 'card gh-card gh-graph', 'data-reveal': '' },
        h('h3', { text: 'Contributions in the last year' }),
        graphFrame)),
    h('p', { class: 'gh-status', id: 'gh-status', role: 'status', text: 'Loading from GitHub…' }));
}

/* ---- 4h. Journey ---- */
function renderJourney() {
  const list = $('#timeline');
  list.append(h('li', { class: 'timeline-fill', 'aria-hidden': 'true' }));
  CONTENT.journey.items.forEach((item) => list.append(
    h('li', { class: `card timeline-item${item.now ? ' is-now' : ''}`, 'data-reveal': '' },
      h('p', { class: 'timeline-step', text: item.step }),
      h('h3', { text: item.title }),
      h('p', { text: item.text }))));
}

/* ---- 4i. Contact ---- */

function contactRow({ label, value, href, iconName }) {
  const missing = isPlaceholder(value) || !href;
  const inner = [
    icon(iconName),
    h('span', {},
      h('span', { class: 'contact-link-label', text: label }), h('br'),
      missing ? h('span', { class: 'placeholder', text: '[ADD LATER]' }) : h('span', { class: 'contact-link-value', text: value })),
  ];
  if (missing) return h('li', {}, h('div', { class: 'contact-link', 'aria-disabled': 'true' }, inner));
  const external = /^https?:/.test(href);
  return h('li', {}, h('a', {
    class: 'contact-link', href,
    target: external ? '_blank' : null, rel: external ? 'noopener noreferrer' : null,
  }, inner, icon('arrow', 'icon arrow'), external && h('span', { class: 'sr-only', text: ' (opens in a new tab)' })));
}

function renderContact() {
  const C = CONTENT.contact;
  const L = CONTENT.links;
  const hasEmail = !isPlaceholder(L.email);

  const status = h('p', { class: 'form-status', id: 'form-status', role: 'status' });
  const form = h('form', { class: 'card form', novalidate: true, 'data-reveal': '' },
    h('h3', { text: C.formTitle }),
    h('p', { text: C.formNote }),
    h('div', { class: 'field' }, h('label', { for: 'f-name', text: 'Your name' }),
      h('input', { id: 'f-name', name: 'from_name', type: 'text', autocomplete: 'name', required: true, maxlength: 80 })),
    h('div', { class: 'field' }, h('label', { for: 'f-org', text: 'Company or college (optional)' }),
      h('input', { id: 'f-org', name: 'org', type: 'text', autocomplete: 'organization', maxlength: 80 })),
    h('div', { class: 'field' }, h('label', { for: 'f-msg', text: 'Message' }),
      h('textarea', { id: 'f-msg', name: 'message', required: true, maxlength: 2000 })),
    h('button', { class: 'btn btn-primary', type: 'submit' }, icon('mail'), 'Write the email'),
    status);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.classList.remove('is-warn');
    if (!hasEmail) {
      status.classList.add('is-warn');
      status.textContent = 'My email is not added yet. Please message me on LinkedIn for now.';
      return;
    }
    if (!form.reportValidity()) return;
    const name = $('#f-name').value.trim();
    const org = $('#f-org').value.trim();
    const msg = $('#f-msg').value.trim();
    const subject = `Internship opportunity: message from ${name}`;
    const body = `${msg}\n\n${name}${org ? `, ${org}` : ''}`;
    window.location.href = `mailto:${L.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Opening your email app…';
  });

  const actions = h('div', { class: 'contact-actions' },
    h('span', { id: 'resume-slot' }, linkButton({ label: C.resumeLabel, href: L.resume, iconName: 'download', variant: 'btn-primary', small: false, download: true })));

  if (hasEmail && navigator.clipboard) {
    const copyBtn = h('button', { class: 'btn btn-ghost', type: 'button' }, icon('copy'), 'Copy email');
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(L.email); copyBtn.lastChild.textContent = 'Copied!'; }
      catch { copyBtn.lastChild.textContent = L.email; }
      setTimeout(() => { copyBtn.lastChild.textContent = 'Copy email'; }, 2000);
    });
    actions.append(copyBtn);
  }

  $('#contact-root').append(
    h('div', { 'data-reveal': '' },
      h('p', { class: 'eyebrow' }, h('span', { class: 'eyebrow-num', text: '07' }), 'Contact'),
      h('h2', { class: 'contact-title', id: 'contact-title', text: C.title }),
      h('p', { class: 'availability' }, h('span', { class: 'pulse-dot', 'aria-hidden': 'true' }), C.availability),
      h('p', { class: 'contact-text', text: C.text }),
      h('ul', { class: 'contact-links' },
        contactRow({ label: 'Email', value: L.email, href: hasEmail ? `mailto:${L.email}` : null, iconName: 'mail' }),
        contactRow({ label: 'LinkedIn', value: L.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, ''), href: L.linkedin, iconName: 'linkedin' }),
        contactRow({ label: 'GitHub', value: '@' + CONTENT.github.username, href: L.github, iconName: 'github' })),
      actions),
    form);

  checkResume();
}

/** If resume.pdf is not in the repo yet, show [ADD LATER] instead of a broken link. */
async function checkResume() {
  const href = CONTENT.links.resume;
  if (isPlaceholder(href) || location.protocol === 'file:') return;
  try {
    const res = await fetch(href, { method: 'HEAD', cache: 'no-store' });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || type.includes('text/html')) {
      $('#resume-slot').replaceChildren(linkButton({ label: CONTENT.contact.resumeLabel, href: null, iconName: 'download', small: false }));
    }
  } catch { /* offline: keep the link */ }
}

/* ---- 4j. Footer ---- */
function renderFooter() {
  const L = CONTENT.links;
  const ext = { target: '_blank', rel: 'noopener noreferrer' };
  $('#footer-root').append(
    h('p', { class: 'footer-word', 'aria-hidden': 'true', text: CONTENT.brand.word.toUpperCase() }),
    h('div', { class: 'footer-row' },
      h('p', { text: `© ${new Date().getFullYear()} ${CONTENT.person.name}. ${CONTENT.footer.line}` }),
      h('nav', { 'aria-label': 'Footer' },
        h('a', { href: L.github, ...ext, text: 'GitHub' }),
        h('a', { href: L.linkedin, ...ext, text: 'LinkedIn' }),
        h('a', { class: 'to-top', href: '#hero' }, icon('up'), 'Back to top'))));
}

function renderAll() {
  renderBindings();
  renderHero();
  renderMarquee();
  renderAbout();
  renderSkills();
  renderWorkflow();
  renderProjects();
  renderGitHubShell();
  renderJourney();
  renderContact();
  renderFooter();
}

/* =============================================================
   5. Navigation
   ============================================================= */
function initNav() {
  const nav = $('#nav');
  const toggle = $('#nav-toggle');
  const menu = $('#nav-menu');
  const bar = $('#nav-progress-bar');
  const links = $$('a', menu);
  const toggleLabel = $('.sr-only', toggle);

  // ---- Mobile menu ----
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? 'Close menu' : 'Open menu';
    menu.classList.toggle('is-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) links[0].focus();
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  toggle.addEventListener('click', () => setOpen(!isOpen()));
  links.forEach((a) => a.addEventListener('click', () => isOpen() && setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
    if (e.key === 'Tab') { // keep focus inside the open menu
      const items = [toggle, ...links];
      const i = items.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && isOpen() && setOpen(false));

  // ---- Scrolled state + progress bar ----
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('is-scrolled', window.scrollY > 20);
    bar.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : '0');
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // ---- Active section highlight ----
  if ('IntersectionObserver' in window) {
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const link = byId.get(entry.target.id);
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach((s) => io.observe(s));
  }

  // ---- In-page links: smooth via Lenis when present, then move focus ----
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id.length > 1 && document.getElementById(id.slice(1));
    if (!target) return;
    e.preventDefault();
    const focusTarget = () => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    if (lenis) {
      lenis.scrollTo(id === '#hero' ? 0 : target, { offset: -8, duration: 1.4, onComplete: focusTarget });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      focusTarget();
    }
    history.replaceState(null, '', id);
  });
}

/* =============================================================
   6. Loader
   The cursors orbit the little square (drawn by the swarm in 8b),
   then burst out when the loader fades.
   ============================================================= */
function runLoader() {
  const loader = $('#loader');
  const seen = safeStore.get('sessionStorage', 'intro-seen') === '1';
  // performance.now() = ms since navigation started
  const minTime = prefersReducedMotion() ? 0 : seen ? 700 : 1900;
  const fonts = document.fonts ? Promise.race([document.fonts.ready, wait(1600)]) : Promise.resolve();
  return fonts
    .then(() => wait(Math.max(0, minTime - performance.now())))
    .then(() => {
      loader.classList.add('is-done');
      safeStore.set('sessionStorage', 'intro-seen', '1');
    });
}

/* =============================================================
   7. Motion (GSAP + ScrollTrigger + Lenis)
   ============================================================= */
function initMotion() {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger || prefersReducedMotion()) return false;
  gsap.registerPlugin(ScrollTrigger);

  // ---- Smooth scroll ----
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // ---- Projects: pinned horizontal showcase (created first so later triggers account for the pin) ----
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (min-height: 680px)', () => {
    const section = $('#projects');
    const pin = $('#projects-pin');
    const track = $('#projects-track');
    const viewport = $('.projects-viewport');
    const slides = $$('.project-slide', track);
    const now = $('.projects-counter-now');
    const fill = $('#projects-counter-fill');
    section.classList.add('is-horizontal');

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const pos = self.progress * (slides.length - 1);
          now.textContent = pad2(Math.round(pos) + 1);
          fill.style.transform = `scaleX(${(pos + 1) / slides.length})`;
        },
      },
    });

    // Keyboard users: tabbing into an off-screen card scrolls the page to it.
    const onFocus = (e) => {
      const slide = e.target.closest('.project-slide');
      const st = tween.scrollTrigger;
      viewport.scrollLeft = 0;
      if (!slide || !st || !distance()) return;
      const x = Math.min(distance(), Math.max(0, slide.offsetLeft - slides[0].offsetLeft));
      const y = st.start + (x / distance()) * (st.end - st.start);
      if (lenis) lenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
    };
    track.addEventListener('focusin', onFocus);
    return () => {
      section.classList.remove('is-horizontal');
      track.removeEventListener('focusin', onFocus);
    };
  });

  // ---- Hero drifts away as you scroll ----
  gsap.to('.hero-inner', {
    yPercent: -18, autoAlpha: 0.15, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // Titles, cards and chips are no longer animated here: the cursors
  // in section 8b type and draw them in as they scroll into view.

  // ---- Progress lines (workflow + journey) ----
  gsap.fromTo('.steps-line span', { scaleX: 0 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 55%', scrub: true },
  });
  gsap.fromTo('.timeline-fill', { scaleY: 0 }, {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '#timeline', start: 'top 75%', end: 'bottom 55%', scrub: true },
  });

  // ---- Marquee rows drift against each other while scrolling ----
  gsap.fromTo('.marquee-row', { xPercent: (i) => (i ? -4 : 4) }, {
    xPercent: (i) => (i ? 4 : -4), ease: 'none',
    scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  // ---- Parallax on the footer wordmark ----
  gsap.fromTo('.footer-word', { xPercent: -6 }, {
    xPercent: 4, ease: 'none',
    scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true },
  });

  return true;
}

/** Recalculate trigger positions after layout changes (fonts, GitHub data). */
const refreshScroll = () => { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); };

/* =============================================================
   8. Tilt, spotlight + magnetic buttons
   ============================================================= */

/** Buttons that lean toward the mouse (desktop only). */
function initCursorFx() {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.hero-ctas .btn, .contact-actions .btn, .form .btn').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--tx', `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px`);
      btn.style.setProperty('--ty', `${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--tx', '0px');
      btn.style.setProperty('--ty', '0px');
    });
  });
}

function initTilt() {
  if (prefersReducedMotion()) return;
  const track = (el, x, y, max) => {
    const r = el.getBoundingClientRect();
    const px = (x - r.left) / r.width;
    const py = (y - r.top) / r.height;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    if (max) {
      el.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - py) * max * 2).toFixed(2)}deg`);
    }
  };
  const reset = (el) => {
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  $$('.tilt, .spot').forEach((el) => {
    const max = el.classList.contains('tilt') ? Number(el.dataset.tilt || 6) : 0;
    let frame = 0;
    let timer = 0;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      el.classList.add('is-tilting');
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => track(el, e.clientX, e.clientY, max));
    });
    el.addEventListener('pointerleave', () => reset(el));
    // Touch: a short tilt toward the tap point, then settle back.
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || !max) return;
      track(el, e.clientX, e.clientY, max * 0.8);
      clearTimeout(timer);
      timer = setTimeout(() => reset(el), 450);
    });
  });
}

/* =============================================================
   8b. Cursor swarm + scroll build
   - A swarm of coloured cursors drifts over the page.
   - Every block starts invisible. When it scrolls into view, a
     cursor flies to it, drags a blue selection box over it, then
     types the text (headings) or drops the block in (cards).
   - Skipped for reduced motion. If anything breaks, every block
     is shown straight away.
   ============================================================= */
const BUILD = {
  // Plain-text elements that get typed letter by letter
  type: '.hero-status [data-bind], .hero-title .line-inner, .section-title, .section-lead, .sub-title, .project-kicker, .project-name, .contact-title, .contact-text, .manifesto, .step h3, .timeline-item h3, .mini-card h4, .split-sub',
  // Blocks that get a box dragged over them, then appear
  box: '.nav .brand, .nav-toggle, .hero-status, .hero-alias, .hero-role, .hero-rotator, .hero-ctas, .hero-meta, .eyebrow, .marquee-row, .legend, [data-reveal]',
  desktopNav: '.nav-links > li',
  autoStartMs: 5000, // builds the hero by itself if the visitor hasn't scrolled yet
  colors: ['#ff5c8a', '#ffb020', '#3ddc97', '#4da3ff', '#b07cff', '#ff7a45', '#2fd3e0', '#f1f2f5', '#2f6bff'],
};

/* ---- Swarm ---- */
const swarm = { on: false, mode: 'orbit', list: [], streams: [], mouse: { x: -999, y: -999 }, W: 0, H: 0, ctx: null };
const ARROW = [[0, 0], [0, 15], [4, 11.3], [7, 18], [9.6, 16.9], [6.7, 10.3], [12, 10.3]];
const ARROW_DIR = Math.atan2(12, 6) - Math.PI; // where the arrow tip points when not rotated

function makeCursor(i) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  return {
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2,
    c: BUILD.colors[i % BUILD.colors.length], s: 0.75 + Math.random() * 0.5,
    ph: Math.random() * Math.PI * 2, r: 40 + Math.random() * 160, w: 0.6 + Math.random() * 1.1,
    trail: [], busy: false,
  };
}

function initSwarm() {
  const cv = $('#swarm');
  if (!cv || prefersReducedMotion()) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  swarm.ctx = ctx;
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    swarm.W = window.innerWidth;
    swarm.H = window.innerHeight;
    cv.width = Math.round(swarm.W * dpr);
    cv.height = Math.round(swarm.H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size();
  window.addEventListener('resize', size);
  const n = window.innerWidth < 700 ? 18 : 34;
  for (let i = 0; i < n; i++) swarm.list.push(makeCursor(i));
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    swarm.mouse.x = e.clientX;
    swarm.mouse.y = e.clientY;
  }, { passive: true });
  swarm.mode = $('#loader').classList.contains('is-done') ? 'free' : 'orbit';
  swarm.on = true;
  requestAnimationFrame(swarmFrame);
}

/** Loader finished: every cursor shoots outward from the square. */
function burstSwarm() {
  if (!swarm.on || swarm.mode !== 'orbit') return;
  swarm.mode = 'free';
  const cx = swarm.W / 2;
  const cy = swarm.H / 2;
  swarm.list.forEach((p) => {
    const a = Math.atan2(p.y - cy, p.x - cx);
    const sp = 6 + Math.random() * 7;
    p.vx = Math.cos(a) * sp;
    p.vy = Math.sin(a) * sp;
  });
}

/** A short line of cursors streaking across the screen. */
function streamCursors(y, dir) {
  for (let i = 0; i < 8; i++) {
    swarm.streams.push({
      x: dir > 0 ? -30 - i * 36 : swarm.W + 30 + i * 36, y: y + (Math.random() - 0.5) * 16,
      vx: dir * (8 + Math.random() * 3), vy: (Math.random() - 0.5) * 0.3,
      c: BUILD.colors[(Math.random() * BUILD.colors.length) | 0], s: 0.8, trail: [],
    });
  }
}

function drawCursor(ctx, p, angle) {
  if (p.trail.length > 1) {
    ctx.beginPath();
    ctx.moveTo(p.trail[0][0], p.trail[0][1]);
    for (const [tx, ty] of p.trail) ctx.lineTo(tx, ty);
    ctx.strokeStyle = p.c;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2 * p.s;
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(angle - ARROW_DIR);
  ctx.scale(p.s, p.s);
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ARROW.forEach(([ax, ay], k) => (k ? ctx.lineTo(ax, ay) : ctx.moveTo(ax, ay)));
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(0, 0, 0, .6)';
  ctx.stroke();
  ctx.restore();
}

function swarmFrame(now) {
  requestAnimationFrame(swarmFrame);
  if (document.hidden) return;
  const { ctx, W, H, mouse } = swarm;
  const t = now / 1000;
  ctx.clearRect(0, 0, W, H);
  buildTick(now);

  for (const p of swarm.list) {
    if (!p.busy) {
      if (swarm.mode === 'orbit') {
        const tx = W / 2 + Math.cos(t * p.w * 2 + p.ph) * p.r * (1 - 0.25 * Math.sin(t * 2));
        const ty = H / 2 + Math.sin(t * p.w * 2 + p.ph) * p.r * 0.55;
        p.vx = (p.vx + (tx - p.x) * 0.012) * 0.86;
        p.vy = (p.vy + (ty - p.y) * 0.012) * 0.86;
      } else {
        p.vx += Math.cos(t * 0.7 + p.ph) * 0.025;
        p.vy += Math.sin(t * 0.6 + p.ph * 1.3) * 0.025;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 16000) {
          const d = Math.sqrt(d2) || 1;
          const f = ((16000 - d2) / 16000) * 0.9;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 2.4) { p.vx *= 2.4 / sp; p.vy *= 2.4 / sp; }
        else if (sp < 0.35) { p.vx *= 1.05; p.vy *= 1.05; }
        p.vx *= 0.985;
        p.vy *= 0.985;
      }
      p.x += p.vx;
      p.y += p.vy;
      if (swarm.mode === 'free') {
        if (p.x < -30) p.x = W + 30; else if (p.x > W + 30) p.x = -30;
        if (p.y < -30) p.y = H + 30; else if (p.y > H + 30) p.y = -30;
      }
    }
    p.trail.push([p.x, p.y]);
    if (p.trail.length > 6) p.trail.shift();
    if (Math.abs(p.trail[0][0] - p.x) > 200 || Math.abs(p.trail[0][1] - p.y) > 200) p.trail = [[p.x, p.y]];
    // Builder cursors stand upright like a real mouse pointer
    drawCursor(ctx, p, p.busy ? ARROW_DIR : Math.atan2(p.vy, p.vx));
  }

  for (let i = swarm.streams.length - 1; i >= 0; i--) {
    const s = swarm.streams[i];
    s.x += s.vx;
    s.y += s.vy;
    s.trail.push([s.x, s.y]);
    if (s.trail.length > 10) s.trail.shift();
    drawCursor(ctx, s, Math.atan2(s.vy, s.vx));
    if (s.x > W + 400 || s.x < -400) swarm.streams.splice(i, 1);
  }
}

/* ---- Build engine ---- */
const build = { on: false, armed: false, targets: [], queue: [], active: [], lastStart: 0, io: null, ruler: null, map: new WeakMap(), scanned: new WeakSet() };
const easeOut = (k) => 1 - Math.pow(1 - k, 3);
const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function initBuild() {
  if (!swarm.on || !('IntersectionObserver' in window)) return;
  try {
    const ruler = $('#ruler');
    build.ruler = ruler;
    for (let x = 0; x < 4000; x += 100) {
      const b = h('b', { text: String(x) });
      b.style.left = `${x}px`;
      ruler.append(b);
    }
    const wide = window.matchMedia('(min-width: 900px)').matches;
    const all = $$([BUILD.type, BUILD.box, wide ? BUILD.desktopNav : null].filter(Boolean).join(', '));
    all.forEach((el) => {
      const isText = el.matches(BUILD.type) && el.children.length === 0;
      if (isText && !el.textContent.trim()) return; // empty lead, nothing to build
      const t = { el, kind: isText ? 'type' : 'box', kids: [], parent: null, state: 'idle', label: labelFor(el) };
      el.setAttribute('data-b', '');
      build.map.set(el, t);
      build.targets.push(t);
    });
    // Blocks inside other blocks wait for their parent to finish first
    build.targets.forEach((t) => {
      let p = t.el.parentElement;
      while (p && !build.map.has(p)) p = p.parentElement;
      if (p) { t.parent = build.map.get(p); t.parent.kids.push(t); }
    });
    build.io = new IntersectionObserver(onBuildVisible, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
    // Keyboard users never land on something invisible
    document.addEventListener('focusin', (e) => {
      for (let n = e.target; n; n = n.parentElement) {
        const t = build.map.get(n);
        if (t && t.state !== 'done') revealNow(t);
      }
    });
    document.documentElement.classList.add('build-on');
    build.on = true;
  } catch (err) {
    console.warn('Scroll build skipped.', err);
    document.documentElement.classList.remove('build-on');
  }
}

function labelFor(el) {
  const cls = [...el.classList].find((c) => !/^(is-|card$|spot$|tilt$)/.test(c));
  return el.tagName.toLowerCase() + (cls ? `.${cls}` : '');
}

/** Wait for the first scroll (or a few seconds), then start building. */
function armBuild() {
  if (!build.on) return;
  const hint = $('#build-hint');
  const go = () => {
    if (build.armed) return;
    build.armed = true;
    hint.classList.remove('is-on');
    build.targets.forEach((t) => { if (!t.parent) build.io.observe(t.el); });
  };
  if (window.scrollY > 40 || location.hash.length > 1) return go();
  hint.classList.add('is-on');
  ['wheel', 'touchmove', 'keydown', 'scroll'].forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
  setTimeout(go, BUILD.autoStartMs);
}

function onBuildVisible(entries) {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    build.io.unobserve(e.target);
    const t = build.map.get(e.target);
    if (t && t.state === 'idle') { t.state = 'queued'; build.queue.push(t); }
  });
}

function takeCursor(x, y) {
  let best = null;
  let bestD = Infinity;
  for (const p of swarm.list) {
    if (p.busy) continue;
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < bestD) { bestD = d; best = p; }
  }
  if (!best) { // every cursor is busy: bring in a new one from the edge
    best = makeCursor(swarm.list.length);
    best.x = Math.random() < 0.5 ? -20 : swarm.W + 20;
    swarm.list.push(best);
  }
  best.busy = true;
  return best;
}

function releaseCursor(p) {
  if (!p) return;
  p.busy = false;
  p.vx = (Math.random() - 0.5) * 4;
  p.vy = (Math.random() - 0.5) * 4;
}

/** A red guide line sweeps across each section the first time it builds. */
function scanSection(el) {
  const sec = el.closest('section, .marquee, .nav') || el;
  if (build.scanned.has(sec)) return;
  build.scanned.add(sec);
  const r = sec.getBoundingClientRect();
  const line = h('div', { class: 'scanline' });
  $('#build-layer').append(line);
  const x0 = Math.max(0, r.left);
  const x1 = Math.min(swarm.W, r.right);
  line.animate(
    [{ transform: `translateX(${x0}px)`, opacity: 1 }, { transform: `translateX(${x1}px)`, opacity: 0.15 }],
    { duration: 1100, easing: 'cubic-bezier(.5,0,.3,1)' },
  ).onfinish = () => line.remove();
  const y = clamp(r.top + 120, 90, swarm.H - 60);
  streamCursors(y, Math.random() > 0.5 ? 1 : -1);
}

function startJob(t, now, speed) {
  const r = t.el.getBoundingClientRect();
  // Scrolled past or hidden: no time for a show, just place it
  if (r.width < 2 || r.height < 2 || r.bottom < -40 || r.top > swarm.H + 40) return revealNow(t);
  build.lastStart = now;
  const cur = takeCursor(r.left, r.top);
  const box = h('div', { class: `bbox${r.top < 90 ? ' is-low' : ''}` },
    h('span', { class: 'bbox-label' }, t.label, h('em', { text: `${Math.round(r.width)} × ${Math.round(r.height)}` })),
    h('i'), h('i'), h('i'), h('i'));
  const guides = ['h', 'h', 'v', 'v'].map((d) => h('div', { class: `bguide ${d}` }));
  $('#build-layer').append(box, ...guides);
  scanSection(t.el);
  const dist = Math.hypot(r.left - cur.x, r.top - cur.y);
  Object.assign(t, {
    state: 'run', phase: 'fly', t0: now, speed, cur, box, guides, fx: cur.x, fy: cur.y,
    flyMs: clamp(dist / 1.8, 240, 600) / speed, dragMs: 340 / speed,
  });
  build.active.push(t);
}

function placeBox(t, x, y, w, hh) {
  t.box.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  t.box.style.width = `${Math.max(0, w).toFixed(1)}px`;
  t.box.style.height = `${Math.max(0, hh).toFixed(1)}px`;
  const [top, bottom, left, right] = t.guides;
  top.style.transform = `translateY(${y.toFixed(1)}px)`;
  bottom.style.transform = `translateY(${(y + hh).toFixed(1)}px)`;
  left.style.transform = `translateX(${x.toFixed(1)}px)`;
  right.style.transform = `translateX(${(x + w).toFixed(1)}px)`;
}

function beginType(t, r) {
  t.text = t.el.textContent;
  t.el.style.minHeight = `${r.height}px`;
  t.el.style.minWidth = `${r.width}px`;
  t.node = document.createTextNode('');
  t.el.replaceChildren(t.node);
  t.el.classList.add('is-built', 'is-typing');
  t.n = 0;
  t.typeMs = clamp(t.text.length * 24, 300, 1400) / t.speed;
}

function endType(t) {
  if (!t.node) return;
  t.node.nodeValue = t.text;
  t.el.classList.remove('is-typing');
  t.el.style.minHeight = '';
  t.el.style.minWidth = '';
  t.node = null;
}

const range = document.createRange();
function caretPoint(t, r) {
  if (t.n > 0) {
    range.setStart(t.node, 0);
    range.setEnd(t.node, t.n);
    const rects = range.getClientRects();
    const last = rects[rects.length - 1];
    if (last) return [last.right + 3, last.top + last.height * 0.55];
  }
  return [r.left, r.top + Math.min(r.height * 0.5, 30)];
}

/** One frame of one job. Returns true when the job is finished. */
function stepJob(t, now) {
  const r = t.el.getBoundingClientRect();
  const el = now - t.t0;
  if (t.phase === 'fly') {
    const e = easeInOut(Math.min(1, el / t.flyMs));
    t.cur.x = t.fx + (r.left - t.fx) * e;
    t.cur.y = t.fy + (r.top - t.fy) * e;
    placeBox(t, r.left, r.top, 0, 0);
    if (el >= t.flyMs) { t.phase = 'drag'; t.t0 = now; }
  } else if (t.phase === 'drag') {
    const e = easeOut(Math.min(1, el / t.dragMs));
    const w = r.width * e;
    const hh = r.height * e;
    t.cur.x = r.left + w;
    t.cur.y = r.top + hh;
    placeBox(t, r.left, r.top, w, hh);
    if (el >= t.dragMs) {
      t.box.classList.add('is-full');
      if (t.kind === 'type') { beginType(t, r); t.phase = 'type'; }
      else { t.el.classList.add('is-built'); t.phase = 'hold'; }
      t.t0 = now;
    }
  } else if (t.phase === 'type') {
    placeBox(t, r.left, r.top, r.width, r.height);
    const n = Math.round(t.text.length * Math.min(1, el / t.typeMs));
    if (n !== t.n) { t.n = n; t.node.nodeValue = t.text.slice(0, n); }
    const [cx, cy] = caretPoint(t, r);
    t.cur.x += (cx - t.cur.x) * 0.5;
    t.cur.y += (cy - t.cur.y) * 0.5;
    if (el >= t.typeMs) { endType(t); t.phase = 'hold'; t.t0 = now; }
  } else {
    placeBox(t, r.left, r.top, r.width, r.height);
    if (el >= 420 / t.speed) { finishJob(t); return true; }
  }
  return false;
}

function finishJob(t) {
  t.state = 'done';
  const parts = [t.box, ...(t.guides || [])].filter(Boolean);
  parts.forEach((n) => n.classList.add('is-out'));
  setTimeout(() => parts.forEach((n) => n.remove()), 450);
  t.box = null;
  t.guides = null;
  releaseCursor(t.cur);
  t.cur = null;
  t.kids.forEach((k) => { if (k.state === 'idle') build.io.observe(k.el); });
}

/** Show a block at once (scrolled past, focused by keyboard, or no time). */
function revealNow(t) {
  build.queue = build.queue.filter((q) => q !== t);
  const i = build.active.indexOf(t);
  if (i >= 0) build.active.splice(i, 1);
  endType(t);
  t.el.classList.add('is-built');
  finishJob(t);
}

function buildTick(now) {
  if (!build.on) return;
  const backlog = build.queue.length + build.active.length;
  const speed = backlog > 10 ? 2.6 : backlog > 5 ? 1.7 : 1;
  const maxActive = swarm.W < 700 ? 3 : 4;
  if (build.queue.length && build.active.length < maxActive && now - build.lastStart > 110 / speed) {
    startJob(build.queue.shift(), now, speed);
  }
  for (let i = build.active.length - 1; i >= 0; i--) {
    if (stepJob(build.active[i], now)) build.active.splice(i, 1);
  }
  build.ruler.classList.toggle('is-on', build.active.length > 0);
}

/* =============================================================
   9. GitHub live data
   - Two public API calls, cached in localStorage for 6 hours.
   - On rate limit / offline: uses old cache, else a friendly fallback.
   - Everything from the API goes in through textContent.
   ============================================================= */
const GH = { api: 'https://api.github.com', cacheKey: 'gh-cache-v1', ttl: 6 * 60 * 60 * 1000 };
const LANG_COLORS = {
  Python: '#4f8fd6', JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26',
  CSS: '#8f6bd6', Shell: '#89e051', Java: '#b07219', Kotlin: '#a97bff', Dart: '#00b4ab',
};

async function fetchJSON(url, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, signal: ctrl.signal });
    if (!res.ok) {
      const err = new Error(`GitHub API ${res.status}`);
      err.rateLimited = res.status === 403 || res.status === 429;
      throw err;
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function readGitHubCache() {
  try {
    const data = JSON.parse(safeStore.get('localStorage', GH.cacheKey) || 'null');
    return data && data.user && Array.isArray(data.repos) ? data : null;
  } catch { return null; }
}

async function loadGitHub() {
  const user = encodeURIComponent(CONTENT.github.username);
  const cached = readGitHubCache();
  if (cached && Date.now() - cached.t < GH.ttl) return renderGitHub(cached, 'cached');
  try {
    const [u, repos] = await Promise.all([
      fetchJSON(`${GH.api}/users/${user}`),
      fetchJSON(`${GH.api}/users/${user}/repos?per_page=100&sort=pushed`),
    ]);
    const data = {
      t: Date.now(),
      user: { login: u.login, name: u.name, bio: u.bio, avatar: u.avatar_url, url: u.html_url, publicRepos: u.public_repos },
      repos: (Array.isArray(repos) ? repos : []).map((r) => ({
        name: r.name, url: r.html_url, desc: r.description, lang: r.language, pushed: r.pushed_at, fork: r.fork,
      })),
    };
    safeStore.set('localStorage', GH.cacheKey, JSON.stringify(data));
    renderGitHub(data, 'live');
  } catch (err) {
    if (cached) renderGitHub(cached, 'stale');
    else renderGitHubError(err);
  }
}

function timeAgo(iso) {
  const diffSec = (new Date(iso).getTime() - Date.now()) / 1000;
  if (!Number.isFinite(diffSec)) return '';
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [unit, sec] of units) {
    if (Math.abs(diffSec) >= sec) return rtf.format(Math.round(diffSec / sec), unit);
  }
  return 'just now';
}

function countUp(el, target) {
  if (prefersReducedMotion() || !Number.isFinite(target)) { el.textContent = String(target); return; }
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / 1100);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function renderGitHub(data, source) {
  const { user, repos } = data;
  const login = CONTENT.github.username;
  const profileUrl = safeUrl(user.url, ['github.com']) || CONTENT.links.github;
  const avatarUrl = safeUrl(user.avatar, ['avatars.githubusercontent.com']);

  // Profile card
  $('#gh-profile').replaceChildren(
    avatarUrl ? h('img', { src: avatarUrl, alt: '', width: 64, height: 64, loading: 'lazy' }) : h('span', { class: 'brand-mark', text: 'SM' }),
    h('div', {},
      h('p', { class: 'gh-handle', text: `@${user.login || login}` }),
      h('p', { class: 'gh-bio', text: user.bio || user.name || CONTENT.person.name }),
      h('a', { href: profileUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Open profile', icon('arrow'), h('span', { class: 'sr-only', text: ' (opens in a new tab)' }))));

  // Repo count
  countUp($('#gh-repo-count'), Number(user.publicRepos) || 0);

  // Languages (primary language per non-fork repo)
  const own = repos.filter((r) => !r.fork);
  const counts = {};
  own.forEach((r) => { if (r.lang) counts[r.lang] = (counts[r.lang] || 0) + 1; });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const langList = $('#gh-langs');
  if (!langs.length) {
    langList.replaceChildren(h('p', { class: 'gh-fallback', text: 'No language data yet.' }));
  } else {
    const rows = langs.map(([name, n]) => {
      const pct = n / total;
      const barFill = h('span');
      barFill.style.setProperty('--lang', LANG_COLORS[name] || '#8b9ab5');
      barFill.dataset.pct = pct.toFixed(3);
      return h('div', { class: 'lang-row' },
        h('div', { class: 'lang-row-top' }, h('span', { text: name }), h('span', { text: `${Math.round(pct * 100)}%` })),
        h('div', { class: 'lang-bar', 'aria-hidden': 'true' }, barFill));
    });
    langList.replaceChildren(...rows);
    animateBars(langList);
  }

  // Recent repos (skip forks and the profile README repo)
  const recent = own
    .filter((r) => r.name.toLowerCase() !== login.toLowerCase())
    .sort((a, b) => new Date(b.pushed) - new Date(a.pushed))
    .slice(0, CONTENT.github.recentCount);
  const repoList = $('#gh-repos');
  if (!recent.length) {
    repoList.replaceChildren(h('li', { class: 'gh-fallback', text: 'No public repositories yet.' }));
  } else {
    repoList.replaceChildren(...recent.map((r) => {
      const url = safeUrl(r.url, ['github.com']) || profileUrl;
      const lang = r.lang ? h('span', { class: 'lang-dot', text: r.lang }) : null;
      if (lang) lang.style.setProperty('--lang', LANG_COLORS[r.lang] || '#8b9ab5');
      return h('li', {}, h('a', { class: 'repo', href: url, target: '_blank', rel: 'noopener noreferrer' },
        h('span', { class: 'repo-name' }, icon('repo'), h('span', { text: r.name })),
        h('span', { class: 'repo-desc', text: r.desc || 'No description yet.' }),
        h('span', { class: 'repo-meta' }, lang, h('span', { text: `updated ${timeAgo(r.pushed)}` })),
        h('span', { class: 'sr-only', text: ' (opens in a new tab)' })));
    }));
  }

  // Status line
  const status = $('#gh-status');
  const when = new Date(data.t).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  const text = {
    live: 'Live from the GitHub API just now.',
    cached: `From the GitHub API, cached ${when}.`,
    stale: `GitHub is rate-limiting right now, showing data from ${when}.`,
  }[source];
  status.textContent = text;
  status.style.setProperty('--status', source === 'stale' ? '#fbbf24' : '#34d399');

  requestAnimationFrame(refreshScroll);
}

function renderGitHubError(err) {
  const link = () => h('a', { href: CONTENT.links.github, target: '_blank', rel: 'noopener noreferrer', text: CONTENT.links.github.replace(/^https?:\/\//, '') });
  const msg = err && err.rateLimited
    ? 'GitHub is limiting requests right now, so live stats are paused. Everything is on '
    : 'Live GitHub data could not load. Everything is on ';
  $('#gh-profile').replaceChildren(h('p', { class: 'gh-fallback' }, msg, link(), '.'));
  $('#gh-repo-count').textContent = '—';
  $('#gh-langs').replaceChildren(h('p', { class: 'gh-fallback', text: 'Unavailable for now.' }));
  $('#gh-repos').replaceChildren(h('li', { class: 'gh-fallback' }, 'See all repositories on ', link(), '.'));
  const status = $('#gh-status');
  status.textContent = 'GitHub API unavailable. Try again in a few minutes.';
  status.style.setProperty('--status', '#fbbf24');
  requestAnimationFrame(refreshScroll);
}

function animateBars(root) {
  const bars = $$('[data-pct]', root);
  const fillBars = () => bars.forEach((b) => b.style.setProperty('--pct', b.dataset.pct));
  if (!('IntersectionObserver' in window)) return fillBars();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); fillBars(); }
  }, { threshold: 0.3 });
  io.observe(root);
}

/** Only call the API when the section gets close to the viewport. */
function initGitHubLazy() {
  const section = $('#github');
  if (!('IntersectionObserver' in window)) return loadGitHub();
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { io.disconnect(); loadGitHub(); }
  }, { rootMargin: '800px 0px' });
  io.observe(section);
}

/* =============================================================
   10. 3D scene (Three.js)
   A neural-network tunnel: glowing particles + connected nodes,
   with a blue ribbon sculpture (gold beads) as the core at the start. The camera flies through
   it as you scroll and leans toward the mouse.
   Skipped for reduced motion, Save-Data, or no WebGL (CSS fallback stays).
   ============================================================= */
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

const PARTICLE_VERTEX = `
  uniform float uTime;
  uniform float uSize;
  attribute vec3 aColor;
  attribute float aScale;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.25 + aSeed) * 0.25;
    p.y += cos(uTime * 0.2 + aSeed * 1.3) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float depth = -mv.z;
    gl_PointSize = uSize * aScale / max(depth, 0.5);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.65 + 0.35 * sin(uTime * 1.5 + aSeed * 6.0);
    vAlpha = twinkle * smoothstep(60.0, 12.0, depth) * smoothstep(0.3, 2.5, depth);
    vColor = aColor;
  }
`;
const PARTICLE_FRAGMENT = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`;

async function initScene() {
  const canvas = $('#scene');
  const conn = navigator.connection || {};
  if (!canvas || prefersReducedMotion() || conn.saveData || !hasWebGL()) return;

  let THREE;
  try {
    THREE = await import(LIBS.three);
  } catch (err) {
    console.warn('3D scene skipped, Three.js failed to load.', err);
    return;
  }

  const mobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const lowPower = mobile || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('3D scene skipped, WebGL renderer failed.', err);
    return;
  }
  const DPR = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75); // capped pixel ratio
  renderer.setPixelRatio(DPR);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0b0e, 6, 46);
  const camera = new THREE.PerspectiveCamera(mobile ? 70 : 60, window.innerWidth / window.innerHeight, 0.1, 160);

  const TUNNEL = 110;                       // how far the camera travels over the full page
  const COUNT = lowPower ? 900 : 2600;      // fewer particles on phones / weak devices
  const NODES = lowPower ? 60 : 150;
  const LINK_DIST = lowPower ? 9 : 7;
  const uTime = { value: 0 };
  const palette = [new THREE.Color('#2f6bff'), new THREE.Color('#e8eefc'), new THREE.Color('#ffb020')];

  const makePointsMaterial = (size) => new THREE.ShaderMaterial({
    uniforms: { uTime, uSize: { value: size * DPR } },
    vertexShader: PARTICLE_VERTEX,
    fragmentShader: PARTICLE_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const makePoints = (n, place, scaleRange, colorBias) => {
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const scale = new Float32Array(n);
    const seed = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const [x, y, z] = place(i);
      pos.set([x, y, z], i * 3);
      const r = Math.random();
      const c = r < colorBias[0] ? palette[0] : r < colorBias[1] ? palette[1] : palette[2];
      col.set([c.r, c.g, c.b], i * 3);
      scale[i] = scaleRange[0] + Math.random() * (scaleRange[1] - scaleRange[0]);
      seed[i] = Math.random() * 100;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scale, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    return { geo, pos };
  };

  const tunnelPoint = (rMin, rMax, zStart, zLen) => {
    const angle = Math.random() * Math.PI * 2;
    const r = rMin + Math.pow(Math.random(), 0.7) * (rMax - rMin);
    return [Math.cos(angle) * r, Math.sin(angle) * r * 0.75, zStart - Math.random() * zLen];
  };

  // ---- Dust particles ----
  const dust = makePoints(COUNT, () => tunnelPoint(1.5, 15, 12, TUNNEL + 40), [0.4, 1.8], [0.6, 0.92]);
  const dustPoints = new THREE.Points(dust.geo, makePointsMaterial(40));
  scene.add(dustPoints);

  // ---- Neural nodes + connections ----
  const nodes = makePoints(NODES, () => tunnelPoint(2.5, 9, 4, TUNNEL + 36), [2.2, 3.6], [0.78, 0.94]);
  scene.add(new THREE.Points(nodes.geo, makePointsMaterial(40)));
  const linePos = [];
  for (let i = 0; i < NODES; i++) {
    const near = [];
    for (let j = 0; j < NODES; j++) {
      if (i === j) continue;
      const dx = nodes.pos[i * 3] - nodes.pos[j * 3];
      const dy = nodes.pos[i * 3 + 1] - nodes.pos[j * 3 + 1];
      const dz = nodes.pos[i * 3 + 2] - nodes.pos[j * 3 + 2];
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < LINK_DIST * LINK_DIST) near.push([d2, j]);
    }
    near.sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, j]) => {
      if (j < i) return; // avoid drawing each pair twice
      linePos.push(...nodes.pos.subarray(i * 3, i * 3 + 3), ...nodes.pos.subarray(j * 3, j * 3 + 3));
    });
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
  scene.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({
    color: 0x2f6bff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false,
  })));

  // ---- The core: blue ribbon sculpture with gold beads, inside a faint wire shell ----
  const core = new THREE.Group();
  const lineMat = (color, opacity) => new THREE.LineBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const outer = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.5, 1)), lineMat(0x2f6bff, mobile ? 0.1 : 0.16));
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x8fb0ff, transparent: true, opacity: mobile ? 0.14 : 0.24, blending: THREE.AdditiveBlending, depthWrite: false });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.008, 6, 160), ringMat);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.006, 6, 160), ringMat);
  ring1.rotation.x = Math.PI * 0.42;
  ring2.rotation.set(Math.PI * 0.6, Math.PI * 0.2, 0);

  class Helix extends THREE.Curve {
    constructor(turns, phase, radius) { super(); this.turns = turns; this.phase = phase; this.radius = radius; }
    getPoint(u, out = new THREE.Vector3()) {
      const a = u * Math.PI * 2 * this.turns + this.phase;
      const r = this.radius * (0.55 + 0.45 * Math.sin(u * Math.PI + 0.3));
      return out.set(Math.cos(a) * r * 1.15, (u - 0.5) * 3.6, Math.sin(a) * r);
    }
  }
  const ribbonMat = new THREE.MeshPhysicalMaterial({ color: 0x2a63ff, metalness: 0.15, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x061a5e, emissiveIntensity: 0.7 });
  const ribbon2Mat = new THREE.MeshPhysicalMaterial({ color: 0x5b93ff, metalness: 0.1, roughness: 0.2, clearcoat: 1, emissive: 0x0b2a88, emissiveIntensity: 0.5 });
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0x3f7dff, metalness: 0.2, roughness: 0.06, clearcoat: 1, flatShading: true, emissive: 0x0a2a99, emissiveIntensity: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffb21e, metalness: 0.55, roughness: 0.22, emissive: 0xff7a00, emissiveIntensity: 0.45 });
  const sculptMats = [ribbonMat, ribbon2Mat, crystalMat, goldMat];

  const inner = new THREE.Group(); // the sculpture
  const c1 = new Helix(1.6, 0, 1.05);
  const c2 = new Helix(1.25, Math.PI * 0.9, 0.85);
  const tube1 = new THREE.Mesh(new THREE.TubeGeometry(c1, mobile ? 220 : 420, 0.15, mobile ? 20 : 36, false), ribbonMat);
  tube1.scale.set(1, 1, 0.62);
  const tube2 = new THREE.Mesh(new THREE.TubeGeometry(c2, mobile ? 180 : 360, 0.1, mobile ? 16 : 28, false), ribbon2Mat);
  const spikeUp = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.1, 6), crystalMat);
  spikeUp.position.y = 1.15;
  const spikeDown = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.1, 6), crystalMat);
  spikeDown.rotation.x = Math.PI;
  spikeDown.position.y = -1.15;
  inner.add(tube1, tube2, spikeUp, spikeDown);
  const beadGeo = new THREE.SphereGeometry(0.15, mobile ? 16 : 32, mobile ? 16 : 32);
  [0.06, 0.2, 0.34, 0.5, 0.63, 0.78, 0.93].forEach((u, i) => {
    const bead = new THREE.Mesh(beadGeo, goldMat);
    bead.position.copy((i % 2 ? c2 : c1).getPoint(u));
    if (!(i % 2)) bead.position.z *= 0.62;
    bead.scale.setScalar(0.8 + ((i * 37) % 5) / 10);
    inner.add(bead);
  });
  inner.rotation.z = -0.18;
  core.add(outer, ring1, ring2, inner);
  scene.add(core);

  scene.add(new THREE.AmbientLight(0x8899ff, 0.45));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 5, 6);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0x3d6bff, 30, 20);
  rimLight.position.set(-4, -1, -3);
  const warmLight = new THREE.PointLight(0xffa040, 14, 14);
  warmLight.position.set(2, -3, 4);
  core.add(rimLight, warmLight); // lights travel with the sculpture

  // ---- Layout + resize ----
  const layout = () => {
    const w = window.innerWidth;
    const hgt = window.innerHeight;
    camera.aspect = w / hgt;
    camera.updateProjectionMatrix();
    renderer.setSize(w, hgt, false);
    const narrow = w < 900;
    core.position.set(narrow ? 0 : 4.1, narrow ? 2.4 : 0.1, narrow ? -6 : 0);
    core.scale.setScalar(narrow ? 0.75 : 1);
    // On phones the sculpture sits behind the text, so it is see-through there
    sculptMats.forEach((m) => { m.transparent = narrow; m.opacity = narrow ? 0.4 : 1; m.needsUpdate = true; });
  };
  layout();
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(layout, 120); });

  // ---- Input ----
  const state = { mx: 0, my: 0, camX: 0, camY: 0, camZ: 9, lastY: window.scrollY, spin: 0 };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    state.mx = (e.clientX / window.innerWidth) * 2 - 1;
    state.my = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  // ---- Render loop (paused when the tab is hidden) ----
  const clock = new THREE.Clock();
  let rafId = 0;
  let first = true;
  const frame = () => {
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const vel = Math.abs(window.scrollY - state.lastY);
    state.lastY = window.scrollY;
    state.spin += (Math.min(vel, 80) * 0.02 - state.spin) * 0.08;

    const ease = (k) => Math.min(1, dt * k);
    state.camZ += (9 - p * TUNNEL - state.camZ) * ease(3);
    state.camX += (state.mx * 0.9 - state.camX) * ease(2);
    state.camY += (-state.my * 0.6 - state.camY) * ease(2);
    camera.position.set(state.camX + Math.sin(p * Math.PI * 2) * 1.4, state.camY + Math.cos(p * Math.PI * 1.5) * 0.5 - 0.5, state.camZ);
    camera.lookAt(camera.position.x * 0.4, camera.position.y * 0.4, camera.position.z - 12);
    camera.rotateZ(Math.sin(p * Math.PI) * 0.22); // gentle cinematic roll

    core.rotation.y += dt * (0.25 + state.spin);
    core.rotation.x = Math.sin(t * 0.3) * 0.15 + state.camY * 0.1;
    inner.rotation.y += dt * 0.2;
    inner.position.y = Math.sin(t * 0.9) * 0.12;
    ring1.rotation.z += dt * 0.15;
    ring2.rotation.z -= dt * 0.1;
    dustPoints.rotation.z = t * 0.01;
    uTime.value = t;

    renderer.render(scene, camera);
    if (first) { first = false; document.documentElement.classList.add('webgl-ready'); }
  };
  const start = () => { if (!rafId) { clock.getDelta(); frame(); } };
  const stop = () => { cancelAnimationFrame(rafId); rafId = 0; };
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    stop();
    document.documentElement.classList.remove('webgl-ready'); // CSS fallback shows again
  });
  reducedMotionQuery.addEventListener('change', (e) => {
    if (e.matches) { stop(); document.documentElement.classList.remove('webgl-ready'); }
  });
  if (!document.hidden) start();
}

/** Run heavy work when the browser is idle (keeps first load fast). */
const whenIdle = (fn) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 600));

/* =============================================================
   11. Boot
   main.js is loaded with `defer` BEFORE the motion libraries, so
   content renders right away. DOMContentLoaded fires only after
   GSAP / ScrollTrigger / Lenis (also deferred) have run.
   ============================================================= */
renderAll();
initNav();
initSwarm();   // cursors start orbiting the loader right away
initBuild();   // hides every block until a cursor builds it
const loaderDone = runLoader();

document.addEventListener('DOMContentLoaded', () => {
  initMotion();
  initTilt();
  initCursorFx();
  initRotator();
  initGitHubLazy();
  if (document.fonts) document.fonts.ready.then(refreshScroll);
  window.addEventListener('load', refreshScroll, { once: true });
  loaderDone.then(() => {
    burstSwarm();
    armBuild();
    whenIdle(initScene);
  });
});
