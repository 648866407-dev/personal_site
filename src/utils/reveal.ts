import type { CSSProperties } from 'react';

/** Sets the reveal delay for a `[data-reveal]` element. */
export function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties;
}
