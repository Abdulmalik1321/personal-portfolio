import { ArrowDown, ArrowUpRight } from "lucide-react";
import { contactLinks, content, projectInfo, type Lang, type ProjectId } from "@/content";
import { ProjectDialog } from "./ProjectDialog";
import { ProjectArt } from "./ProjectArt";

export function Project({ id, lang }: { id: ProjectId; lang: Lang }) {
  const t = content[lang];
  const project = t.projects[id];
  const { name, stack } = projectInfo[id];

  return (
    <article className="project" aria-labelledby={`product-${id}`}>
      <ProjectArt id={id} lang={lang} />
      <div className="project-heading">
        <h3 id={`product-${id}`} lang="en">{name}</h3>
        <span>{project.status}</span>
      </div>
      <p>{project.summary}</p>
      <p className="stack"><bdi dir="ltr">{stack.join("  ·  ")}</bdi></p>
      <ProjectDialog id={id} name={name} label={t.details} close={t.close}>
        <p className="period">{project.status}</p>
        <h2 id={`dialog-${id}`} lang="en">{name}</h2>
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
        {id === "electronex" && (
          <a className="button primary" href={contactLinks.demo} target="_blank" rel="noopener noreferrer">
            {t.demo}<ArrowUpRight aria-hidden size={18} />
          </a>
        )}
      </ProjectDialog>
    </article>
  );
}
