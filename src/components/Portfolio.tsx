import Image from "next/image";
import {
  ArrowUp, ArrowUpRight, Award, BookOpen, BrainCircuit, BriefcaseBusiness,
  ChevronDown, CodeXml, Download, Github, Linkedin, MapPin,
} from "lucide-react";
import { contactLinks as links, content, jobs, mentionedRepos, projects, type Lang } from "@/content";
import { Masthead } from "./Masthead";
import { Project } from "./Project";

const skillIcons = [BrainCircuit, CodeXml, BriefcaseBusiness];

export function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
  const { name, nav, skip, menu, cv } = t;
  const [ai, engineering] = t.headline.split(" | ");
  return (
    <>
      <Masthead {...{ lang, name, nav, skip, menu, cv }} />
      <main id="main" tabIndex={-1}>
        <section className="shell hero" id="cover" aria-labelledby="name">
          <div>
            <p className="location"><MapPin size={17} aria-hidden />{t.location}</p>
            <h1 id="name">{name}</h1>
            <p className="headline">{ai}<span> | </span><span>{engineering}</span></p>
            <p className="intro">{t.intro}</p>
            <div className="hero-actions">
              <a href="#contact" className="button primary">{t.contact}<ArrowUpRight aria-hidden size={19} /></a>
              <a href={links.linkedin} aria-label="LinkedIn"><Linkedin size={22} aria-hidden /></a>
              <a href={links.github} aria-label="GitHub"><Github size={22} aria-hidden /></a>
            </div>
          </div>
          <Image className="skyline" src="/riyadh.webp" alt="" width={1680} height={1149} unoptimized priority />
        </section>

        <section className="shell block" id="products" aria-labelledby="projects-title" tabIndex={-1}>
          <h2 id="projects-title">{t.selected}</h2>
          <div className="projects">
            {projects.map(id => <Project key={id} id={id} lang={lang} />)}
          </div>
          <div className="mentions">
            <h3>{t.mentionsTitle}</h3>
            <ul>
              {mentionedRepos.map(repo => {
                const mention = t.mentions[repo];
                return (
                  <li key={repo}>
                    <a href={`${links.github}/${repo}`} target="_blank" rel="noopener noreferrer"
                      aria-label={`${mention.name} – GitHub`}>
                      {mention.name}<ArrowUpRight size={16} aria-hidden />
                    </a>
                    <span>{mention.description}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="shell block split" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
          <h2 id="experience-title">{nav.experience}</h2>
          <div className="timeline">
            {jobs.map(id => {
              const job = t.jobs[id];
              return (
                <article key={id} id={`exp-${id}`}>
                  <p className="period">{job.period}</p>
                  <h3><bdi>{job.org}</bdi></h3>
                  <p className="role">{job.role}</p>
                  {job.work.map(item => <p key={item}>{item}</p>)}
                </article>
              );
            })}
          </div>
        </section>

        <section className="shell block" id="expertise" aria-labelledby="skills-title" tabIndex={-1}>
          <h2 id="skills-title">{nav.expertise}</h2>
          <div className="skills">
            {t.skills.map(({ title, body }, index) => {
              const Icon = skillIcons[index];
              return <article key={title}><Icon size={30} aria-hidden /><h3>{title}</h3><p>{body}</p></article>;
            })}
          </div>
        </section>

        <section className="shell block split" id="credentials" aria-labelledby="qualifications-title" tabIndex={-1}>
          <h2 id="qualifications-title">{nav.credentials}</h2>
          <div>
            {t.qualifications.map(({ name, period, org, detail }, index) => (
              <article className="qualification" key={name}>
                {index === 0 ? <Award aria-hidden /> : <BookOpen aria-hidden />}
                <div>
                  <h3>{name}</h3>
                  <p className="role"><bdi>{org}</bdi>{period && <> · <span>{period}</span></>}</p>
                  {detail && <p>{detail}</p>}
                </div>
              </article>
            ))}
            <details>
              <summary>{t.more}<ChevronDown size={20} aria-hidden /></summary>
              <ul>{t.other.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
            <p className="languages">{t.languages}</p>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="shell">
            <h2 id="contact-title">{t.contact}</h2>
            <a className="email" dir="ltr" href={`mailto:${links.email}`}>{links.email} <ArrowUpRight aria-hidden /></a>
            <div className="contact-links">
              <a dir="ltr" href={`tel:${links.phone.replaceAll(" ", "")}`}>{links.phone}</a>
              <a href={links.whatsapp}>{lang === "ar" ? "واتساب" : "WhatsApp"}</a>
              <a href={links.linkedin}>LinkedIn</a>
              <a href={links.github}>GitHub</a>
              <a href={links.cv} download>{cv}<Download size={17} aria-hidden /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="shell">
        <span>© {name}</span>
        <a href="#cover">{t.top}<ArrowUp size={16} aria-hidden /></a>
      </footer>
    </>
  );
}
