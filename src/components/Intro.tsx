import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { HeroArtwork } from './HeroArtwork';
import styles from './Intro.module.css';

const LOCK_CLASS = 'intro-lock';
const REVEAL_CLASS = 'intro-reveal';

/** Timeline, in ms from mount. Mirrors the delays inside Intro.module.css. */
const DOCK_AT = 1400;
const REVEAL_AT = 1980;
const END_AT = 2340;
const FAST_EXIT_MS = 220;

type Phase = 'play' | 'exit' | 'gone';

type BeadKind = 'dot' | 'dotSoft' | 'plus' | 'chip';

type Bead = {
  kind: BeadKind;
  /** Degrees clockwise from 12 o'clock. */
  angle: number;
  /** Distance from the stage centre, as a percentage of the stage width. */
  radius: number;
  /** Box size, as a percentage of the stage width. */
  size: number;
  /** Fly-in delay, in ms. */
  delay: number;
};

/** Small satellites that get pulled in around the dial, then absorbed. */
const BEADS: Bead[] = [
  { kind: 'dot', angle: 22, radius: 46, size: 2.3, delay: 170 },
  { kind: 'plus', angle: 64, radius: 41, size: 2.6, delay: 215 },
  { kind: 'chip', angle: 108, radius: 45, size: 3.8, delay: 260 },
  { kind: 'dotSoft', angle: 152, radius: 49, size: 1.5, delay: 305 },
  { kind: 'dot', angle: 198, radius: 43, size: 1.9, delay: 350 },
  { kind: 'plus', angle: 238, radius: 48, size: 2.4, delay: 395 },
  { kind: 'chip', angle: 286, radius: 44, size: 3.2, delay: 440 },
  { kind: 'dotSoft', angle: 334, radius: 47, size: 1.7, delay: 485 },
];

function shouldPlay(): boolean {
  if (typeof window === 'undefined') return false;
  // Every refresh replays the opening from the top; reduced-motion still skips it.
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Layout position of an element in the viewport, ignoring any CSS transform on
 * its ancestors. The hero is still translated by the intro-lock while docking,
 * so `getBoundingClientRect` would land the stage a few pixels off target.
 */
function measureLayout(element: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }
  return {
    left: left - window.scrollX,
    top: top - window.scrollY,
    width: element.offsetWidth,
    height: element.offsetHeight,
  };
}

/**
 * Opening overlay: the silver-blue dial pops in, small satellites fly onto its
 * orbit, everything snaps together and the stage docks onto the real hero
 * artwork before the header and hero copy stagger in. Purely decorative, skips
 * itself for reduced motion and deep links, and gets out of the way on the
 * first click, key press, wheel or scroll.
 */
export function Intro() {
  const [phase, setPhase] = useState<Phase>(() => (shouldPlay() ? 'play' : 'gone'));
  const willPlay = useRef(phase !== 'gone');
  const skipExit = useRef(false);
  const done = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Lock before the first paint so the header and hero copy never flash before
  // the opening overlay takes over. Also size the stage to the real artwork so
  // the two share one layout (and therefore one type scale) and line up when
  // the overlay docks.
  useLayoutEffect(() => {
    if (!willPlay.current) return;
    const root = document.documentElement;
    root.classList.add(LOCK_CLASS);
    // The browser may have tried to restore the previous scroll position
    // before React ran; always start the opening from the top.
    window.scrollTo(0, 0);

    const stage = stageRef.current;
    const target = document.querySelector<HTMLElement>('[data-hero-art]');
    if (stage && target) {
      const rect = measureLayout(target);
      if (rect.width >= 8) {
        const rootFont = parseFloat(getComputedStyle(root).fontSize) || 16;
        const vmin = Math.min(window.innerWidth, window.innerHeight);
        const visual = Math.min(vmin * 0.62, rootFont * 19.5);
        const start = Math.min(Math.max(visual / rect.width, 0.4), 1.25);
        stage.style.setProperty('--w', `${rect.width}px`);
        stage.style.setProperty('--s0', start.toFixed(4));
      }
    }

    return () => root.classList.remove(LOCK_CLASS);
  }, []);

  useEffect(() => {
    if (!willPlay.current) return;

    const root = document.documentElement;
    // Keep the browser from restoring the old scroll position mid-animation.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    let timers: number[] = [];

    const at = (ms: number, run: () => void) => {
      timers.push(window.setTimeout(run, ms));
    };

    /**
     * Hand scroll restoration back to the browser. If the page was opened
     * with a hash (e.g. refreshing while on #work), the hash was parked by
     * the inline script in index.html while the intro played; resume it now.
     */
    const settle = () => {
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
      const hash = root.dataset.introHash;
      if (!hash) return;
      delete root.dataset.introHash;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    };

    const dock = () => {
      const stage = stageRef.current;
      const target = document.querySelector<HTMLElement>('[data-hero-art]');
      if (!stage || !target) return;

      const rect = measureLayout(target);
      if (rect.width < 8 || rect.height < 8) return;

      const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
      const dy = rect.top + rect.height / 2 - window.innerHeight / 2;

      stage.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      stage.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      stage.style.setProperty('--s', '1');
    };

    const skip = () => {
      if (done.current) return;
      done.current = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
      root.classList.remove(LOCK_CLASS);
      skipExit.current = true;
      setPhase('exit');
      settle();
      at(FAST_EXIT_MS, () => setPhase('gone'));
    };

    at(DOCK_AT, dock);
    at(REVEAL_AT, () => {
      done.current = true;
      root.classList.remove(LOCK_CLASS);
      root.classList.add(REVEAL_CLASS);
      setPhase('exit');
    });
    at(END_AT, () => {
      root.classList.remove(REVEAL_CLASS);
      setPhase('gone');
      settle();
    });

    const skipEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'wheel',
      'touchmove',
      'scroll',
    ];
    skipEvents.forEach((name) => window.addEventListener(name, skip, { passive: true }));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      skipEvents.forEach((name) => window.removeEventListener(name, skip));
      root.classList.remove(LOCK_CLASS, REVEAL_CLASS);
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className={styles.overlay}
      aria-hidden="true"
      data-exit={phase === 'exit' ? (skipExit.current ? 'fast' : 'true') : undefined}
    >
      <div className={styles.stage} ref={stageRef}>
        <span className={styles.glow} />

        <HeroArtwork intro />

        <span className={styles.pulse} />

        <span className={styles.beads}>
          {BEADS.map((bead, index) => (
            <span
              key={index}
              className={`${styles.bead} ${styles[bead.kind]}`}
              style={
                {
                  '--a': `${bead.angle}deg`,
                  '--r': (bead.radius / bead.size).toFixed(2),
                  '--size': `${bead.size}%`,
                  '--delay': `${bead.delay}ms`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      </div>
    </div>
  );
}
