import { site } from '../data/site';
import styles from './HeroArtwork.module.css';

type HeroArtworkProps = {
  /** Plays the short entrance choreography used by the opening overlay. */
  intro?: boolean;
};

/**
 * Abstract, CSS-only hero sculpture: a brushed silver-blue dial, a floating
 * glass card and a barely-there orbit. Purely decorative, so it is hidden from
 * assistive technology and every motion stops under prefers-reduced-motion.
 */
export function HeroArtwork({ intro = false }: HeroArtworkProps) {
  const { art } = site.hero;

  return (
    <div className={`${styles.stage} ${intro ? styles.intro : ''}`} aria-hidden="true">
      <div className={styles.aura} />

      <div className={styles.orbit}>
        <span className={styles.orbitDot} />
        <span className={styles.orbitDotSmall} />
      </div>

      <div className={styles.disc}>
        <div className={styles.ring} />
        <div className={styles.ringHairline} />
        <div className={styles.sphere}>
          <span className={styles.specular} />
          <span className={styles.horizon} />
        </div>
      </div>

      <div className={styles.glass}>
        <div className={styles.glassTop}>
          <span className={styles.glassWord}>{art.wordmark}</span>
          <span className={styles.glassTag}>{art.tag}</span>
        </div>
        <div className={styles.glassRule} />
        <div className={styles.glassMeta}>
          <span>{art.caption}</span>
          <span className={styles.glassDots}>
            <span />
            <span />
            <span />
          </span>
        </div>
        <div className={styles.glassNote}>{art.note}</div>
      </div>

      <span className={`${styles.plus} ${styles.plusA}`}>+</span>
      <span className={`${styles.plus} ${styles.plusB}`}>+</span>
    </div>
  );
}
