import Image from "next/image";
import { projects, services, skills, timeline } from "@/app/data/portfolio";

export function Stats() {
  return (
    <section className="stats section-shell" aria-label="Portfolio highlights">
      <div><strong>8+</strong><span>Technologies</span></div>
      <div><strong>2</strong><span>Featured projects</span></div>
      <div><strong>100%</strong><span>Learning mindset</span></div>
    </section>
  );
}

export function About() {
  return (
    <section className="about section-shell" id="about">
      <div className="section-label"><span>01</span><p>About me</p></div>
      <div className="about-grid">
        <h2>I turn ideas into <em>working products.</em></h2>
        <p>
          I am an aspiring full-stack developer focused on creating useful,
          thoughtful experiences across the web and mobile. I enjoy turning
          complex problems into clean interfaces and learning new tools
          throughout the process.
        </p>
      </div>
    </section>
  );
}

export function Toolkit() {
  return (
    <section className="skills section-shell" id="skills">
      <div className="section-label"><span>02</span><p>My toolkit</p></div>
      <div className="skills-card">
        {skills.map((skill, index) => (
          <div className="skill" key={skill.name}>
            <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
            <div className="skill-main">
              <div className="skill-icon">
                <Image
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}.svg`}
                  alt={`${skill.name} icon`}
                  width={38}
                  height={38}
                />
              </div>
              <strong>{skill.name}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="services section-shell" id="services">
      <div className="section-label"><span>03</span><p>What I do</p></div>
      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span>{service.number}</span>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
            <b aria-hidden="true">↗</b>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Project() {
  return (
    <section className="projects section-shell" id="projects">
      <div className="section-label"><span>04</span><p>Featured project</p></div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className={`project-preview project-preview-${index + 1}`}>
              <div className="preview-window">
                <div className="preview-top"><span /><span /><span /></div>
                <div className="preview-content">
                  <div className="preview-logo">{project.shortName}</div>
                  <div className="preview-lines"><span /><span /></div>
                  <div className="preview-play">▶</div>
                </div>
              </div>
            </div>
            <div className="project-info">
              <p className="project-type">{project.category}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <a
                className="project-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="journey section-shell" id="journey">
      <div className="section-label"><span>05</span><p>My journey</p></div>
      <div className="timeline">
        {timeline.map((item) => (
          <article key={item.year}>
            <span>{item.year}</span>
            <div><h2>{item.title}</h2><p>{item.text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

