import { site } from '../data/site';
import { revealDelay } from '../utils/reveal';
import { HeroArtwork } from './HeroArtwork';
import { ArrowDownIcon, ArrowUpRightIcon, GithubIcon } from './Icons';
import styles from './Hero.module.css';

export function Hero() {
  const { hero } = site;

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title" tabIndex={-1}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-reveal style={revealDelay(30)}>
            <span className={styles.pulseDot} aria-hidden="true" />
            {site.role}
          </p>

          <h1 id="hero-title" className={styles.title} data-reveal style={revealDelay(100)}>
            <span className={styles.titleLine}>{hero.title.lead}</span>
            <span className={styles.titleLine}>
              <span className={styles.accent}>{hero.title.accent}</span>
              {hero.title.tail}
            </span>
          </h1>

          <p className={styles.description} data-reveal style={revealDelay(190)}>
            {hero.description}
          </p>

          <div className={styles.actions} data-reveal style={revealDelay(270)}>
            <a href="#work" className={`${styles.btn} ${styles.primary}`}>
              <span>{hero.primaryCta}</span>
              <ArrowDownIcon size={17} />
            </a>
            <a
              href={site.github}
              className={`${styles.btn} ${styles.secondary}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={17} />
              <span>{hero.secondaryCta}</span>
              <ArrowUpRightIcon size={14} />
              <span className="sr-only">（{site.work.externalHint}）</span>
            </a>
          </div>

          <div className={styles.footline} data-reveal style={revealDelay(360)}>
            <ul className={styles.metaList} aria-label="关键词">
              {hero.meta.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <a
              href="#work"
              className={styles.scrollHint}
              aria-label={`${hero.scrollHint}：${site.work.title}`}
            >
              <span>{hero.scrollHint}</span>
              <span className={styles.scrollLine} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.artColumn} data-reveal style={revealDelay(220)}>
          <div className={styles.artFrame}>
            <HeroArtwork />
          </div>
        </div>
      </div>
    </section>
  );
}
