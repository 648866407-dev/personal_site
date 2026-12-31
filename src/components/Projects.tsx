import { featuredProject, projects } from '../data/projects';
import { site } from '../data/site';
import { FeaturedProject } from './FeaturedProject';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <section id="work" className={`section ${styles.work}`} aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <header className={styles.head} data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__index">01</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            {site.work.eyebrow}
          </p>

          <div className={styles.headRow}>
            <h2 id="work-title" className={styles.title}>
              {site.work.title}
            </h2>
            <p className={styles.intro}>{site.work.intro}</p>
          </div>
        </header>

        <FeaturedProject project={featuredProject} />

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
