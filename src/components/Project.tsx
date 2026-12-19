import { ArrowDown, ArrowUpRight } from "lucide-react";
import { content, projectInfo, type Lang, type ProjectId } from "@/content";
import { ProjectDialog } from "./ProjectDialog";
import { ProjectArt } from "./ProjectArt";

export function Project({ id, lang }: { id: ProjectId; lang: Lang }) {
  const t = content[lang];
  const project = t.projects[id];
  const { name, stack, url } = projectInfo[id];
  const website = (
    <a className="project-site" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${t.visit}: ${name}`}>
      {t.visit}<ArrowUpRight aria-hidden size={18} />
    </a>
  );

  return (
    <article className="project" aria-labelledby={`product-${id}`}>
      <ProjectArt id={id} lang={lang} />
      <div className="project-heading">
        <h3 id={`product-${id}`} lang="en">{name}</h3>
        <span>{project.status}</span>
      </div>
      <p>{project.summary}</p>
      <p className="stack"><bdi dir="ltr">{stack.join("  ·  ")}</bdi></p>
      <div className="project-actions">
        <ProjectDialog id={id} name={name} status={project.status} label={t.details} close={t.close}>
          <h2 id={`dialog-${id}`} lang="en">{name}</h2>
          {website}
          {project.work.map(item => <p key={item}>{item}</p>)}
          <figure>
            <figcaption>{t.diagram}</figcaption>
            {project.layers.map((layer, index) => (
              <div key={t.layers[index]}>
                {index > 0 && <ArrowDown aria-hidden size={17} />}
                <h4>{t.layers[index]}</h4>
                <ul>{layer.map(node => <li key={node}><bdi>{node}</bdi></li>)}</ul>
              </div>
            ))}
          </figure>
          {project.scope && <p>{project.scope}</p>}
        </ProjectDialog>
        {website}
      </div>
    </article>
  );
}
