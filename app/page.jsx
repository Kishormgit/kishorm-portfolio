import Image from "next/image";
import { Reveal } from "../components/motion";
import { ProjectConsole, ReadingProgress } from "../components/showcase";
import { additionalSkills, aiTools, profile, projects, skills } from "../data/portfolio";

const links = [
  { label: "GitHub", url: profile.github },
  { label: "LinkedIn", url: profile.linkedin },
];

function Header() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="wordmark" href="#top" aria-label={profile.name + ", home"}><span aria-hidden="true">KM</span><strong className="brand-name">{profile.name}</strong></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function ProjectArt({ project, eager = false }) {
  const image = project.image || "/projects/" + project.id + ".svg";
  return (
    <figure className={"art art-" + project.theme}>
      <Image src={image} alt={project.image ? project.name + " screenshot" : project.name + " interface illustration"} width={720} height={420} priority={eager} />
      <figcaption>{project.image ? "Project screenshot" : "Interface illustration"}</figcaption>
    </figure>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article id={project.id} className={"project " + (featured ? "featured" : "")} aria-labelledby={project.id + "-title"}>
      <ProjectArt project={project} />
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3 id={project.id + "-title"}>{project.name}</h3>
        <p>{project.intro}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <details>
          <summary>View case study</summary>
          <dl>
            <dt>The goal</dt><dd>{project.goal}</dd>
            <dt>What I built</dt><dd>{project.built}</dd>
            <dt>One problem I solved</dt><dd>{project.challenge}</dd>
          </dl>
        </details>
        {(project.demo || project.source) && <div className="project-links">
          {project.demo && <a href={project.demo}>Live demo<span className="sr-only">: {project.name}</span></a>}
          {project.source && <a href={project.source}>Source code<span className="sr-only">: {project.name}</span></a>}
        </div>}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <ReadingProgress />
      <Header />
      <main id="main">
        <section className="hero shell" aria-labelledby="intro">
          <Reveal hero className="hero-copy">
            <p className="eyebrow location"><span aria-hidden="true" /> {profile.role} · {profile.location}</p>
            <h1 id="intro">Kishor <span>M.</span></h1>
            <p className="role">Dashboards, tools, and storefronts.</p>
            <p className="hero-description">I build web apps with React, Next.js, and Django. My projects range from a spaceflight dashboard to a CRM workspace built with a team.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#work">Explore my work</a>
              {profile.resume ? <a className="btn btn-secondary" href={profile.resume} download>Download résumé</a> : <a className="btn btn-secondary" href={profile.github}>View GitHub</a>}
            </div>
          </Reveal>
          <Reveal hero delay={0.08} className="hero-visual"><ProjectConsole /></Reveal>
        </section>

        <div className="practice-band"><div className="shell practice-inner"><span>Frontend development</span><span>REST API integration</span><span>Responsive interfaces</span></div></div>

        <section id="work" className="shell section" aria-labelledby="work-title">
          <Reveal>
            <p className="eyebrow">Portfolio</p>
            <h2 id="work-title">Selected work.</h2>
            <p className="section-intro">Three projects, each with a different job to do. Open a case study to see how I built it and what I learned.</p>
          </Reveal>
          <Reveal className="featured-wrap"><ProjectCard project={projects[0]} featured /></Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.slice(1).map((project, index) => <Reveal delay={index * 0.06} key={project.id}><ProjectCard project={project} /></Reveal>)}
          </div>
        </section>

        <section id="skills" className="shell section skills-section" aria-labelledby="skills-title">
          <Reveal>
            <p className="eyebrow">Toolkit</p>
            <h2 id="skills-title">Skills.</h2>
            <p className="section-intro">I work mainly with React, Next.js, and Django. Here’s how the rest of my toolkit fits into the projects I build.</p>
          </Reveal>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <Reveal key={group.title} delay={(index % 2) * 0.06}>
                <article className="skill-panel">
                  <h3>{group.title}</h3>
                  <ul className="tags">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  <p>{group.evidence}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="ai-panel">
            <p className="eyebrow">AI-assisted development</p>
            <h3>AI tools I use.</h3>
            <p>I use AI to plan features, understand unfamiliar code, and investigate errors. I review suggestions and test changes before keeping them.</p>
            <ul className="ai-tools">
              {aiTools.map((tool) => <li key={tool.name}><strong>{tool.name}</strong><span>{tool.usage}</span></li>)}
            </ul>
          </Reveal>
          <Reveal className="skill-extras">
            {additionalSkills.map((item) => <p key={item.title}><strong>{item.title}:</strong> {item.detail}</p>)}
          </Reveal>
        </section>

        <section id="experience" className="shell section about" aria-labelledby="about-title">
          <Reveal>
            <p className="eyebrow">Background</p>
            <h2 id="about-title">Experience.</h2>
            <p>I’m a Computer Science graduate from Kannur. I enjoy building interfaces that help people browse, filter, and act on data.</p>
            <div className="timeline">
              <div className="education"><strong>Frontend Developer Intern · Upcode Software Labs</strong><span>Contributed to the CRM ticket frontend and connected it to REST endpoints. Built a separate React and Material UI admin project for managing products and categories.</span></div>
              <div className="education"><strong>BSc Computer Science</strong><span>Taliparamba Arts &amp; Science College · 2021–2024</span></div>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="shell section" aria-labelledby="contact-title">
          <Reveal className="contact">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s build something together.</h2>
            <p>I’m interested in frontend and Python full-stack roles.</p>
            <div className="actions">
              <a className="btn btn-primary" href={"mailto:" + profile.email}>Email me</a>
              {links.map(({ label, url }) => <a className="btn btn-secondary" key={label} href={url}>{label}</a>)}
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="shell footer"><p>{profile.name} · Software Developer</p><a href="#top">Back to top</a></footer>
    </div>
  );
}
