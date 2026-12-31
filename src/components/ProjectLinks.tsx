import type { Project } from '../data/projects';
import { site } from '../data/site';
import { ArrowUpRightIcon } from './Icons';
import styles from './ProjectLinks.module.css';

interface ProjectLinksProps {
  project: Project;
}

/**
 * Renders only links that have a real, non-empty href. When a project has no
 * links yet, a clearly-marked placeholder is shown instead — never a fake URL.
 */
export function ProjectLinks({ project }: ProjectLinksProps) {
  const links = project.links.filter((link) => link.href.trim().length > 0);

  if (links.length === 0) {
    return (
      <p className={styles.pending}>
        <span className={styles.pendingDot} aria-hidden="true" />
        {site.work.linkPlaceholder}
      </p>
    );
  }

  return (
    <ul className={styles.list} aria-label={`${project.title} 相关链接`}>
      {links.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <a
            className={styles.link}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
            <ArrowUpRightIcon size={15} />
            <span className="sr-only">（{site.work.externalHint}）</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
