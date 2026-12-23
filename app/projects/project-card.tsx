import type { Project } from './data';
import ProjectMedia from './media';

function Credits({ credits }: { credits: NonNullable<Project['credits']> }) {
  return (
    <details className="credits">
      <summary>Team &amp; credits</summary>
      <h4>My teammates</h4>
      <dl>
        {Object.entries(credits.team).map(([name, role]) => (
          <div key={name}><dt>{name}</dt><dd>{role}</dd></div>
        ))}
      </dl>
      <h4>Original models on MakerWorld</h4>
      <dl>
        {Object.entries(credits.models).map(([name, model]) => (
          <div key={name}><dt>{name}</dt><dd>{model}</dd></div>
        ))}
      </dl>
      <h4>Music</h4>
      {credits.music.map(({ title, url, artist, licence }) => (
        <p key={url}>
          <a href={url}>{title}</a> by {artist}
          {licence && <> (<a href={licence}>CC BY 4.0</a>)</>}
        </p>
      ))}
    </details>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { id, title, category, year, lede, description, build, tags, challenge, learning, credits } = project;

  return (
    <article id={id} className="project-card" aria-labelledby={`${id}-title`} data-pip-note={project.pipNote ?? ''}>
      <header>
        <p className="project-meta"><span>{category} project</span> {year}</p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="project-lede">{lede}</p>
      </header>

      <ProjectMedia project={project} />

      <div className="project-copy">
        <p>{description}</p>
        <ul className="tags" aria-label="Tools and skills">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {build && (
          <details>
            <summary>{build.title}</summary>
            {build.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </details>
        )}
        <details>
          <summary>The challenge</summary>
          <p>{challenge}</p>
        </details>
        <details>
          <summary>What I learned</summary>
          <p>{learning}</p>
        </details>
        {credits && <Credits credits={credits} />}
      </div>
    </article>
  );
}
