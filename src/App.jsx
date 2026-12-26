import { useState } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, CircuitBoard,
  Code2, Cpu, Download, ExternalLink, Github, Linkedin, Mail, Menu,
  Radio, Wrench, X, Zap
} from "lucide-react";
import { profile, projects, experience, publications, skillGroups } from "./data";

const iconMap = {
  "Embedded & firmware": Cpu,
  "Mechanical & prototyping": Wrench,
  "Electronics": CircuitBoard,
  "Systems & tools": Code2,
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <button className={`project-card ${project.accent}`} onClick={() => onOpen(project)} aria-label={`View ${project.name} project`}>
      <div className="project-card-top">
        <span className="project-number">{project.number} / 06</span>
        {project.status && <span className="project-status">{project.status}</span>}
        <ArrowUpRight size={19} className="card-arrow" />
      </div>
      <div className="project-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-core"><CircuitBoard size={38} strokeWidth={1.15} /></div>
        <span className="art-label">{project.type.toUpperCase()}</span>
      </div>
      <div className="project-card-copy">
        <span className="project-type">{project.type}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
    </button>
  );
}

function ProjectDialog({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className={`modal-art ${project.accent}`}>
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
          <span className="eyebrow">{project.number} — {project.type}</span>
          <CircuitBoard size={66} strokeWidth={1} />
          <span className="modal-art-caption">ENGINEERING / BUILD LOG</span>
        </div>
        <div className="modal-content">
          <h2 id="modal-title">{project.name}</h2>
          <p className="modal-summary">{project.summary}</p>
          <div className="modal-block">
            <h3>Overview</h3>
            <p>{project.overview}</p>
          </div>
          <div className="modal-block">
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
          </div>
          <div className="modal-block">
            <h3>Technical highlights</h3>
            <ul>{project.details.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <p className="editor-note"><strong>Portfolio editing note:</strong> {project.note}</p>
          <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
      </article>
    </div>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><Radio size={17} /></span>
          <span>VR<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["Projects", "#projects"], ["Experience", "#experience"], ["Research", "#research"], ["About", "#about"]].map(([label, href]) =>
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> {profile.availability}</div>
            <p className="hero-kicker">HELLO, I'M {profile.name.toUpperCase()}</p>
            <h1>Making hardware<br /> <span>think & move.</span></h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-quiet" href={profile.resume} target="_blank" rel="noreferrer"><Download size={16} /> Download CV</a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              <span className="social-divider" />
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract technical illustration">
            <div className="visual-topline"><span>FIELD NOTES / 001</span><span>ROBOTICS + SYSTEMS</span></div>
            <div className="visual-crosshair crosshair-a" />
            <div className="visual-crosshair crosshair-b" />
            <div className="visual-circle circle-large" />
            <div className="visual-circle circle-small" />
            <div className="visual-axis axis-x" />
            <div className="visual-axis axis-y" />
            <div className="visual-center">
              <div className="center-ring"><Cpu size={64} strokeWidth={0.9} /></div>
              <span>HARDWARE</span><span className="center-plus">+</span><span>SOFTWARE</span>
            </div>
            <div className="visual-coordinate coordinate-a">13°04' N<br />80°14' E</div>
            <div className="visual-coordinate coordinate-b">FIG 01. / SYSTEMS IN MOTION</div>
            <div className="visual-index">01 — 04</div>
          </div>
          <div className="hero-bottomline"><span>ROBOTICS</span><span>EMBEDDED SYSTEMS</span><span>MECHATRONICS</span><span>HARDWARE–SOFTWARE CO-DESIGN</span></div>
        </section>

        <section className="projects-section section-wrap section-pad" id="projects">
          <SectionHeading eyebrow="SELECTED WORK / 2024—26" title="Built, tested, iterated." description="A selection of hardware and research projects. Open a project to explore its engineering details." />
          <div className="projects-grid">
            {projects.map(project => <ProjectCard key={project.number} project={project} onOpen={setActiveProject} />)}
          </div>
        </section>

        <section className="about-section section-wrap section-pad" id="about">
          <div className="about-main">
            <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious about the space where bits meet bolts." />
            <p className="about-text">I’m an Electronic Systems student at IIT Madras, interested in building complete interactive systems — from the mechanical structure and sensing electronics to the firmware that makes everything work together.</p>
            <p className="about-text muted">I enjoy hands-on engineering: prototyping, debugging, measuring what a system actually does, and refining it until the physical behaviour matches the design intent.</p>
            <a className="text-link" href="#contact">Get in touch <ArrowRight size={16} /></a>
          </div>
          <div className="about-aside">
            <div className="stat-block"><span className="stat-label">01 / FOCUS</span><strong>Robotics<br />& mechatronics</strong><span>Physical systems, motion and interaction</span></div>
            <div className="stat-block"><span className="stat-label">02 / APPROACH</span><strong>Build.<br />Measure. Refine.</strong><span>Practical, iterative engineering</span></div>
            <div className="stat-block"><span className="stat-label">03 / INTEREST</span><strong>Reliable<br />embedded systems</strong><span>Real-time behaviour and hardware integration</span></div>
          </div>
        </section>

        <section className="skills-section section-wrap section-pad">
          <SectionHeading eyebrow="TOOLS & METHODS" title="My engineering toolkit." description="A working set of tools across firmware, electronics, mechanical design and prototyping." />
          <div className="skills-grid">
            {skillGroups.map(group => {
              const Icon = iconMap[group.title] || Zap;
              return <div className="skill-card" key={group.title}><div className="skill-card-heading"><Icon size={19} /><h3>{group.title}</h3></div><div className="skill-pills">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>;
            })}
          </div>
        </section>

        <section className="experience-section section-wrap section-pad" id="experience">
          <SectionHeading eyebrow="WHERE I'VE CONTRIBUTED" title="Experience & community." />
          <div className="timeline">
            {experience.map((item, index) => <article className="timeline-item" key={item.role}>
              <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
              <div className="timeline-date">{item.period}</div>
              <div className="timeline-copy"><h3>{item.role}</h3><p className="timeline-org">{item.org}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div>
            </article>)}
          </div>
        </section>

        <section className="research-section section-wrap section-pad" id="research">
          <SectionHeading eyebrow="RESEARCH & PUBLICATIONS" title="Engineering with people in mind." description="Selected research and publication work. Please verify final titles, author lists and links against the published proceedings." />
          <div className="publication-list">
            {publications.map((paper, index) => <article className="publication" key={paper.title}>
              <span className="publication-index">0{index + 1}</span>
              <div><h3>{paper.title}</h3><span className="publication-venue">{paper.venue}</span><p>{paper.description}</p></div>
              {paper.url ? <a href={paper.url} target="_blank" rel="noreferrer" aria-label="Open publication"><ExternalLink size={18} /></a> : <span className="link-pending">ADD LINK</span>}
            </article>)}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-inner">
            <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
            <h2>Let’s build<br /><span>something real.</span></h2>
            <p>Interested in robotics, embedded systems, research opportunities or engineering collaborations? I’d be glad to hear from you.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17} /> Email me <ArrowUpRight size={15} /></a>
              <button className="button button-outline" onClick={copyEmail}>{copied ? <Check size={16} /> : <Mail size={16} />}{copied ? "Copied" : "Copy email"}</button>
            </div>
            <div className="contact-foot"><span>{profile.location}</span><span>DESIGNED & BUILT WITH CURIOSITY <Zap size={13} /></span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark"><Radio size={16} /></span><span>VR<span className="brand-dot">.</span></span></a>
        <span>© {new Date().getFullYear()} {profile.name}. Built with React.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}

export default App;