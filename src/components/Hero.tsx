import { site } from '../data/site';
import { revealDelay } from '../utils/reveal';
import { HeroArtwork } from './HeroArtwork';
import { ArrowDownIcon, ArrowUpRightIcon, GithubIcon } from './Icons';
import styles from './Hero.module.css';

/** Wraps every occurrence of the site name in the intro in a script highlight. */
function highlightName(text: string, name: string) {
  const parts = text.split(name);
  if (parts.length === 1) return text;

  return parts.flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <span key={`name-${index}`} className={styles.name}>
            {name}
          </span>,
          part,
        ],
  );
}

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
            {hero.title.lines.map((line, lineIndex) => (
              <span key={lineIndex} className={styles.titleLine}>
                {line.map((segment) =>
                  segment.accent ? (
                    <span key={segment.text} className={styles.accent}>
                      {segment.text}
                    </span>
                  ) : (
                    segment.text
                  ),
                )}
              </span>
            ))}
          </h1>

          <div className={styles.description} data-reveal style={revealDelay(190)}>
            {hero.description.map((paragraph) => (
              <p key={paragraph}>{highlightName(paragraph, site.name)}</p>
            ))}
          </div>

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

        <div className={styles.artColumn} data-reveal data-hero-art-col style={revealDelay(40)}>
          <div className={styles.artFrame} data-hero-art>
            <HeroArtwork />
          </div>
        </div>
      </div>
    </section>
  );
}
