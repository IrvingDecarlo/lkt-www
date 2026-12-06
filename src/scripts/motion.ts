import { introScrollProgress } from '../lib/scrollProgress';

/** Time base for the Web Animations fallback. Scroll position, not this duration, drives progress. */
const INTRO_DURATION_MS = 1000;

/**
 * Fraction of the intro travel at which the wordmark and scroll cue are
 * fully gone. Matches the ranges in site.css. Phones meet the mission
 * sooner because the title sits low; wider screens meet it later.
 */
const NARROW_COPY_FADE = 0.28;
const DESKTOP_COPY_FADE = 0.4;

/**
 * Scroll intro and section entrances.
 *
 * Chrome and other browsers with CSS scroll-driven animations run the intro
 * from the stylesheet. Everyone else gets the same transform and opacity
 * changes through the Web Animations API, which does not write a style
 * attribute (style-src is 'self' only). Section entrances are a class toggle;
 * the 600ms transition lives in the stylesheet.
 */
export function initMotion(doc: Document = document, view: Window = window): void {
  const motion = view.matchMedia('(prefers-reduced-motion: reduce)');
  // The scroll driver and the stylesheet disagree if this preference flips
  // after load. Reload once so the page matches the current setting.
  motion.addEventListener('change', () => view.location.reload());

  const reveal = () => {
    const nodes = doc.querySelectorAll<HTMLElement>('[data-reveal]');
    if (motion.matches || !('IntersectionObserver' in view)) {
      nodes.forEach((node) => node.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    );
    nodes.forEach((node) => observer.observe(node));
  };

  try {
    reveal();
  } catch {
    doc.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node) => node.classList.add('is-in'));
  }

  const stage = doc.querySelector<HTMLElement>('[data-intro-stage]');
  const intro = doc.querySelector<HTMLElement>('[data-intro]');
  if (!stage || !intro) return;

  if (motion.matches) {
    watchIntroCrossfade(intro, view);
    return;
  }

  const css = (view as Window & { CSS?: { supports?: (query: string) => boolean } }).CSS;
  if (css?.supports?.('animation-timeline: view()')) return;

  doc.documentElement.classList.add('intro-enhanced');
  driveIntro(stage, intro, view);
}

/** Opacity-only crossfade once the intro is leaving. No translate. */
function watchIntroCrossfade(intro: HTMLElement, view: Window): void {
  if (!('IntersectionObserver' in view)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      const above = entry.boundingClientRect.top < 0;
      intro.classList.toggle('is-faded', above && entry.intersectionRatio < 0.6);
    },
    { threshold: [0, 0.25, 0.6, 0.85, 1] },
  );
  observer.observe(intro);
}

function driveIntro(stage: HTMLElement, intro: HTMLElement, view: Window): void {
  const copy = intro.querySelector<HTMLElement>('[data-intro-copy]');
  const cue = intro.querySelector<HTMLElement>('.scroll-cue');
  const moon = intro.querySelector<HTMLElement>('[data-moon]');
  const narrow = view.matchMedia('(max-width: 760px)').matches;
  const copyFade = narrow ? NARROW_COPY_FADE : DESKTOP_COPY_FADE;
  const animations: Animation[] = [
    intro.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: INTRO_DURATION_MS,
      fill: 'both',
      easing: 'linear',
    }),
  ];
  const early: Animation[] = [];
  if (copy) {
    animations.push(
      copy.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-30%)' }], {
        duration: INTRO_DURATION_MS,
        fill: 'both',
        easing: 'linear',
      }),
    );
    early.push(
      copy.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: INTRO_DURATION_MS,
        fill: 'both',
        easing: 'linear',
      }),
    );
  }
  if (cue) {
    early.push(
      cue.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: INTRO_DURATION_MS,
        fill: 'both',
        easing: 'linear',
      }),
    );
  }
  if (moon) {
    animations.push(
      moon.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-8%)' }], {
        duration: INTRO_DURATION_MS,
        fill: 'both',
        easing: 'linear',
      }),
    );
  }
  for (const animation of [...animations, ...early]) animation.pause();

  const apply = () => {
    const rect = stage.getBoundingClientRect();
    const progress = introScrollProgress(rect.top, stage.offsetHeight, view.innerHeight);
    const time = progress * INTRO_DURATION_MS;
    for (const animation of animations) animation.currentTime = time;
    const earlyTime = Math.min(progress / copyFade, 1) * INTRO_DURATION_MS;
    for (const animation of early) animation.currentTime = earlyTime;
  };

  let frame = 0;
  const request = () => {
    if (frame !== 0) return;
    frame = view.requestAnimationFrame(() => {
      frame = 0;
      apply();
    });
  };

  view.addEventListener('scroll', request, { passive: true });
  view.addEventListener('resize', request, { passive: true });
  apply();
}
