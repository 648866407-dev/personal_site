import type { Project } from '../data/projects';
import { site } from '../data/site';
import { ProjectLinks } from './ProjectLinks';
import { ProjectPreview } from './ProjectPreview';
import styles from './FeaturedProject.module.css';

interface FeaturedProjectProps {
  project: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const titleId = `${project.id}-title`;

  return (
    <article className={styles.card} data-reveal aria-labelledby={titleId}>
      <div className={styles.pane}>
        <div className={styles.paneLabel} aria-hidden="true">
          <span className={styles.paneIndex}>{project.index}</span>
          <span className={styles.paneRule} />
          <span>{site.work.featuredLabel}</span>
        </div>
        <ProjectPreview variant={project.preview} />
      </div>

      <div className={styles.body}>
        <p className={styles.kicker}>
          <span className={styles.dot} aria-hidden="true" />
          <span>{site.work.featuredLabel}</span>
          <span className={styles.kickerSep} aria-hidden="true">
            /
          </span>
          <span>{project.category}</span>
        </p>

        <h3 id={titleId} className={styles.title}>
          {project.title}
        </h3>

        {project.summary ? <p className={styles.summary}>{project.summary}</p> : null}
        {project.description ? (
          <p className={styles.description}>{project.description}</p>
        ) : null}

        <ul className={styles.tags} aria-label={site.work.tagsAriaLabel}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className={styles.links}>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
