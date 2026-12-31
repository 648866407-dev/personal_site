import { site } from '../data/site';
import { ArrowUpIcon, ArrowUpRightIcon, GithubIcon } from './Icons';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <a href="#top" className={styles.brand} aria-label={`${site.name}，返回页面顶部`}>
              <span className={styles.brandMark} aria-hidden="true" />
              <span>{site.name}</span>
            </a>
            <p className={styles.tagline}>{site.footer.tagline}</p>
          </div>

          <nav aria-label="页脚导航">
            <ul className={styles.links}>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a className={styles.link} href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className={styles.link}
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={15} />
                  GitHub
                  <ArrowUpRightIcon size={13} />
                  <span className="sr-only">（{site.work.externalHint}）</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.meta}>
          <p className={styles.copyright}>
            © {year} {site.name}
          </p>
          <p className={styles.built}>{site.footer.builtWith}</p>
          <a className={styles.backTop} href="#top">
            <span>{site.footer.backToTop}</span>
            <ArrowUpIcon size={14} />
          </a>
        </div>

        <div className={styles.wordmark} aria-hidden="true">
          {site.footer.wordmark}
        </div>
      </div>
    </footer>
  );
}
