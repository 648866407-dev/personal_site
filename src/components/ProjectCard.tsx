import type { Project } from '../data/projects';
import { site } from '../data/site';
import { revealDelay } from '../utils/reveal';
import { ProjectLinks } from './ProjectLinks';
import { ProjectPreview } from './ProjectPreview';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const titleId = `${project.id}-title`;

  return (
    <article
      className={styles.card}
      data-reveal
      style={revealDelay(delay)}
      aria-labelledby={titleId}
    >
      <div className={styles.preview}>
        <ProjectPreview variant={project.preview} />
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.index}>{project.index}</span>
          <span className={styles.category}>{project.category}</span>
        </div>

        <h3 id={titleId} className={styles.title}>
          {project.title}
        </h3>
        <p className={styles.summary}>{project.summary}</p>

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
