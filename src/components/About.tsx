import { site } from '../data/site';
import { revealDelay } from '../utils/reveal';
import styles from './About.module.css';

export function About() {
  const { about } = site;

  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title" tabIndex={-1}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.aside} data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__index">02</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            {about.eyebrow}
          </p>

          <h2 id="about-title" className={styles.title}>
            {about.title}
          </h2>

          <p className={styles.note}>{about.asideNote}</p>

          <dl className={styles.facts}>
            {about.facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.content}>
          <p className={styles.lead} data-reveal>
            {about.lead}
          </p>

          <p className={styles.body} data-reveal style={revealDelay(90)}>
            {about.body}
          </p>

          <div className={styles.focus} data-reveal style={revealDelay(160)}>
            <h3 className={styles.focusTitle}>{about.focusTitle}</h3>

            <ol className={styles.focusList}>
              {about.focusAreas.map((area, index) => (
                <li key={area.title} className={styles.focusItem}>
                  <span className={styles.focusIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className={styles.focusText}>
                    <h4 className={styles.focusName}>{area.title}</h4>
                    <p className={styles.focusDesc}>{area.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
