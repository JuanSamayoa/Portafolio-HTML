import { animate, inView, scroll, stagger, spring } from 'motion';

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROOT = document.documentElement;

// ============================================================
// Fallback de seguridad: garantiza contenido visible en ≤ 800 ms.
// Principio progressive enhancement: nada oculto por defecto en
// CSS estático; si el script falla, los elementos se revelan.
// ============================================================

let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

const applyFallback = () => {
  if (REDUCED) return;
  ROOT.querySelectorAll<HTMLElement>('.reveal:not(.reveal-visible)').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  ROOT.querySelectorAll<HTMLElement>('.hero-title-word').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
};

fallbackTimer = setTimeout(applyFallback, 700);

// ============================================================
// Hero: entrada coreografiada con stagger + spring
// ============================================================

const revealHero = () => {
  if (REDUCED) return;
  ROOT.setAttribute('data-hero-anim', 'true');

  const hero = document.getElementById('hero');
  if (hero) hero.setAttribute('data-hero-anim', 'true');
  if (!hero) return;

  const heroLeft = hero.querySelector<HTMLElement>('.hero-left');
  const heroCard = hero.querySelector<HTMLElement>('.hero-card');
  const heroTitleWords = Array.from(hero.querySelectorAll<HTMLElement>('.hero-title-word'));
  const heroSubtitle = hero.querySelector<HTMLElement>('.hero-subtitle');
  const heroDesc = hero.querySelector<HTMLElement>('.hero-desc');
  const heroTags = hero.querySelector<HTMLElement>('.hero-tags');
  const heroActions = hero.querySelector<HTMLElement>('.hero-actions');
  const heroLang = hero.querySelector<HTMLElement>('.language-strip');
  const heroBadge = hero.querySelector<HTMLElement>('.hero-available');

  if (heroLeft) {
    animate(heroLeft, {
      opacity: [0, 1],
      y: [28, 0],
      transition: { delay: 0.08, duration: 0.7, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  if (heroTitleWords.length) {
    animate(heroTitleWords, {
      opacity: [0, 1],
      y: [22, 0],
      filter: ['blur(6px)', 'blur(0px)'],
      transition: { duration: 0.45, ease: 'cubic-bezier(0.22, 1, 0.36, 1)', delay: stagger(0.07) },
    });
  }

  if (heroBadge) {
    animate(heroBadge, {
      opacity: [0, 1],
      y: [12, 0],
      transition: { delay: 0.05, duration: 0.4, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  if (heroSubtitle) {
    animate(heroSubtitle, {
      opacity: [0, 1],
      y: [14, 0],
      transition: { delay: 0.35, duration: 0.5, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  if (heroDesc) {
    animate(heroDesc, {
      opacity: [0, 1],
      y: [16, 0],
      transition: { delay: 0.45, duration: 0.5, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  if (heroTags) {
    animate(heroTags, {
      opacity: [0, 1],
      y: [14, 0],
      transition: { delay: 0.55, duration: 0.45, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  if (heroActions) {
    animate(heroActions, {
      opacity: [0, 1],
      y: [14, 0],
      transition: { delay: 0.62, duration: 0.45, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  if (heroLang) {
    animate(heroLang, {
      opacity: [0, 1],
      y: [12, 0],
      transition: { delay: 0.68, duration: 0.4, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  // Tarjeta terminal: entrada lateral + escala
  if (heroCard) {
    animate(heroCard, {
      opacity: [0, 1],
      x: [40, 0],
      scale: [0.94, 1],
      transition: { delay: 0.18, duration: 0.6, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    });
  }

  // Líneas de terminal secuenciales
  const terminalLines = Array.from(document.querySelectorAll<HTMLElement>('.terminal-body > div'));
  if (terminalLines.length) {
    terminalLines.forEach((line, i) => {
      animate(line, {
        opacity: [0, 1],
        x: [-8, 0],
        transition: { delay: 0.4 + i * 0.07, duration: 0.35, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      });
    });
  }
};

// ============================================================
// Hero: tilt interactivo 3D + spotlight radial
// ============================================================

const enableHeroTilt = () => {
  if (REDUCED) return;
  const card = document.querySelector<HTMLElement>('.hero-card');
  if (!card) return;

  const MAX_DEG = 3;
  let active = false;

  const onLeave = () => {
    active = false;
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '50%');
    card.classList.remove('is-tilt-active');
  };

  const onEnter = () => {
    active = true;
    card.classList.add('is-tilt-active');
  };

  const onMove = (event: MouseEvent) => {
    if (!active) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = (event.clientX - cx) / (rect.width / 2);
    const dy = (event.clientY - cy) / (rect.height / 2);

    const tiltX = Math.max(-MAX_DEG, Math.min(MAX_DEG, dy * -MAX_DEG));
    const tiltY = Math.max(-MAX_DEG, Math.min(MAX_DEG, dx * MAX_DEG));

    card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0)`;
    card.style.setProperty('--mouse-x', String(Math.round((event.clientX - rect.left) / rect.width * 100)));
    card.style.setProperty('--mouse-y', String(Math.round((event.clientY - rect.top) / rect.height * 100)));
  };

  card.addEventListener('mouseenter', onEnter);
  card.addEventListener('mousemove', onMove, { passive: true });
  card.addEventListener('mouseleave', onLeave);

  card.addEventListener('touchstart', (event) => {
    const touch = (event as TouchEvent).touches[0];
    if (!touch) return;
    const rect = card.getBoundingClientRect();
    const rx = Math.round((touch.clientX - rect.left) / rect.width * 100);
    const ry = Math.round((touch.clientY - rect.top) / rect.height * 100);
    card.style.setProperty('--mouse-x', String(rx));
    card.style.setProperty('--mouse-y', String(ry));
    card.classList.add('is-tilt-active');
  }, { passive: true });
};

// ============================================================
// Scroll: barra de progreso + parallax del grid hero
// ============================================================

const setupScrollEffects = () => {
  const heroGrid = document.querySelector<HTMLElement>('.hero-bg-grid');

  // Barra de progreso superior vinculada al scroll con motion.scroll
  scroll((progress: number) => {
    ROOT.style.setProperty('--scroll-progress', String(progress));
  });

  // Parallax sutil del grid hero
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (heroGrid) {
          heroGrid.style.transform = `translateY(${scrollY * 0.12}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
};

// ============================================================
// Revelado cinemático de secciones (inView)
// ============================================================

const revealSections = () => {
  // Movimiento reducido: sin scrubbing ni ocultamiento; todo visible y sin transform.
  if (REDUCED) {
    document
      .querySelectorAll<HTMLElement>('.reveal, .section-tag, .section-title, .contact-title')
      .forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    return;
  }

  const isDesktop = () => window.matchMedia('(min-width: 961px)').matches;
  const inHero = (el: HTMLElement) => Boolean(el.closest('#hero'));

  const siblingIndex = (el: HTMLElement, selector: string) => {
    const parent = el.parentElement;
    if (!parent) return 0;
    const matches = Array.from(parent.children).filter((child) =>
      (child as HTMLElement).matches(selector),
    );
    return Math.max(0, matches.indexOf(el));
  };

  const bound = new WeakSet<HTMLElement>();

  // Vincula la animación directamente al progreso del scroll (scrubbing continuo).
  const scrub = (
    el: HTMLElement,
    keyframes: Record<string, any>,
    offset: [string, string],
  ) => {
    if (bound.has(el) || inHero(el)) return;
    bound.add(el);
    el.style.transition = 'none';
    const controls = animate(el, keyframes as any);
    scroll(controls as any, { target: el, offset: offset as any });
  };

  const HEADER_OFFSET: [string, string] = ['start 92%', 'start 42%'];

  // 1. Encabezados con wrapper .reveal: slide-up + unmask, sin scale.
  const headerWrappers = Array.from(
    document.querySelectorAll<HTMLElement>(
      '.impact-header, .services-header, .stack-header, .case-header',
    ),
  );
  for (const el of headerWrappers) {
    scrub(el, { opacity: [0, 1], y: [64, 0] }, HEADER_OFFSET);
  }

  // 2. Encabezados sueltos fuera de un wrapper animado o de una columna split.
  const skipHeaderSelector =
    '.impact-header, .services-header, .stack-header, .case-header, .sobre-grid > .reveal, .contact-grid > .reveal, .case-card';
  const standaloneHeaders = Array.from(
    document.querySelectorAll<HTMLElement>('.section-tag, .section-title, .contact-title'),
  ).filter((el) => !inHero(el) && !el.closest(skipHeaderSelector));
  for (const el of standaloneHeaders) {
    scrub(el, { opacity: [0, 1], y: [64, 0] }, HEADER_OFFSET);
  }

  // 3. Tarjetas en grid: desplazamiento y escala con cascada por columna.
  const cardSelector =
    '.impact-card, .service-card, .project-card, .toolkit-card, .stack-category, .cert-card, .faq-item';
  const cards = Array.from(document.querySelectorAll<HTMLElement>(cardSelector));
  for (const el of cards) {
    if (inHero(el)) continue;
    const index = siblingIndex(el, cardSelector);
    // Desfase escalonado en el offset según la columna dentro de la fila.
    const endOffset = 38 - (index % 3) * 3;
    const offset: [string, string] = ['start 94%', `start ${endOffset}%`];
    el.style.transformOrigin = 'center center';
    scrub(el, { opacity: [0, 1], y: [84, 0], scale: [0.9, 1] }, offset);
  }

  // 4. Casos de éxito: desplazamiento lateral alternado vinculado al scroll.
  const caseCards = Array.from(document.querySelectorAll<HTMLElement>('.case-card'));
  caseCards.forEach((el) => {
    if (inHero(el)) return;
    const index = siblingIndex(el, '.case-card');
    const fromX = index % 2 === 0 ? -96 : 96;
    el.style.transformOrigin = 'center center';
    scrub(
      el,
      { opacity: [0, 1], x: [fromX, 0], scale: [0.92, 1] },
      ['start 92%', 'start 36%'],
    );
  });

  // 5. Sobre mí y Contacto: split-slide opuesto (desktop) o slide-up (móvil).
  const splitColumns = Array.from(
    document.querySelectorAll<HTMLElement>('.sobre-grid > .reveal, .contact-grid > .reveal'),
  );
  splitColumns.forEach((el) => {
    if (inHero(el)) return;
    const index = siblingIndex(el, '.reveal');
    const dir = index % 2 === 0 ? -1 : 1;
    const keyframes = isDesktop()
      ? { opacity: [0, 1], x: [dir * 72, 0] }
      : { opacity: [0, 1], y: [72, 0] };
    scrub(el, keyframes, ['start 92%', 'start 38%']);
  });

  // 6. Experiencia: deslizamiento horizontal vinculado al scroll.
  const expItems = Array.from(document.querySelectorAll<HTMLElement>('.exp-item'));
  for (const el of expItems) {
    scrub(el, { opacity: [0, 1], x: [68, 0] }, ['start 92%', 'start 40%']);
  }

  // 7. Cualquier .reveal restante: slide-up suave.
  const remaining = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  for (const el of remaining) {
    scrub(el, { opacity: [0, 1], y: [64, 0] }, HEADER_OFFSET);
  }
};

// ============================================================
// Contadores numéricos (Impact): desaceleración exponencial
// ============================================================

const animateCounters = () => {
  if (REDUCED) return;
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-count-target]'));
  if (!items.length) return;

  const animateValue = (el: HTMLElement, end: number, suffix: string, duration = 1400) => {
    const begin = performance.now();

    const frame = (now: number) => {
      const elapsed = now - begin;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.exp(-5 * t);
      const value = end * eased;
      if (t < 1) {
        el.textContent = String(Math.round(value)) + suffix;
        requestAnimationFrame(frame);
      } else {
        el.textContent = String(end) + suffix;
      }
    };

    requestAnimationFrame(frame);
  };

  inView(document.body, () => {
    for (const el of items) {
      if (!el) continue;
      const target = el.getAttribute('data-count-target');
      const suffix = el.getAttribute('data-count-suffix') ?? '';
      const end = Number(target);
      if (Number.isNaN(end)) continue;
      animateValue(el, end, suffix, end >= 100 ? 900 : 1400);
    }
  });
};

// ============================================================
// Timeline Experience: progreso iluminado por scroll
// ============================================================

const setupExperienceTimeline = () => {
  const container = document.querySelector<HTMLElement>('#experiencia .exp-timeline');
  if (!container) return;

  const items = Array.from(container.querySelectorAll<HTMLElement>('.exp-item'));
  if (!items.length) return;

  let ticking = false;
  const update = () => {
    const viewTop = window.scrollY;
    let visibleIndex = -1;
    for (let i = 0; i < items.length; i++) {
      const r = items[i].getBoundingClientRect();
      if (r.bottom >= viewTop + 40) {
        visibleIndex = i;
        break;
      }
    }
    if (visibleIndex < 0) return;
    const progress = (visibleIndex + 1) / items.length;
    const clamped = Math.min(1, Math.max(0, progress));
    ROOT.style.setProperty('--exp-progress-length', `${clamped * 100}%`);
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  update();
};

// ============================================================
// Microinteracciones 3D en tarjetas (Projects, Services, Cases)
// ============================================================

const enableCardTilt = () => {
  if (REDUCED) return;
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-card, .service-card, .case-card'));
  if (!cards.length) return;

  const MAX_TILT = 4;

  const onEnter = (card: HTMLElement) => {
    card.classList.add('is-tilt-active');
  };

  const onMove = (card: HTMLElement, event: MouseEvent) => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (event.clientX - cx) / (rect.width / 2);
    const dy = (event.clientY - cy) / (rect.height / 2);
    const tiltX = Math.max(-MAX_TILT, Math.min(MAX_TILT, dy * -MAX_TILT));
    const tiltY = Math.max(-MAX_TILT, Math.min(MAX_TILT, dx * MAX_TILT));
    card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0)`;
    card.style.setProperty('--mouse-x', String(Math.round((event.clientX - rect.left) / rect.width * 100)));
    card.style.setProperty('--mouse-y', String(Math.round((event.clientY - rect.top) / rect.height * 100)));
  };

  const onLeave = (card: HTMLElement) => {
    card.classList.remove('is-tilt-active');
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '50%');
  };

  for (const card of cards) {
    card.addEventListener('mouseenter', () => onEnter(card));
    card.addEventListener('mousemove', (event: MouseEvent) => onMove(card, event), { passive: true });
    card.addEventListener('mouseleave', () => onLeave(card));
  }
};

// ============================================================
// Botones magnéticos y conmutador ES|EN elástico
// ============================================================

const enableMagneticButtons = () => {
  if (REDUCED) return;
  const buttons = Array.from(document.querySelectorAll<HTMLElement>('.btn, .lang-btn'));
  for (const btn of buttons) {
    btn.addEventListener('mousemove', (event: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    }, { passive: true });
    btn.addEventListener('mouseleave', () => {
      animate(btn, { x: 0, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    });
  }
};

const enableElasticToggle = () => {
  if (REDUCED) return;
  const langButtons = Array.from(document.querySelectorAll<HTMLElement>('.lang-btn'));
  for (const btn of langButtons) {
    btn.addEventListener('click', () => {
      animate(btn, { scale: [1, 1.2, 1], transition: { type: 'spring', stiffness: 400, damping: 15 } });
    });
  }
};

// ============================================================
// Inicialización
// ============================================================

const init = () => {
  if (!ROOT.classList.contains('js')) return;
  revealHero();
  enableHeroTilt();
  setupScrollEffects();
  revealSections();
  animateCounters();
  setupExperienceTimeline();
  enableCardTilt();
  enableMagneticButtons();
  enableElasticToggle();
  if (fallbackTimer) clearTimeout(fallbackTimer);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
