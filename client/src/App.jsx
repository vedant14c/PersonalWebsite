import { useState } from "react";
import { profile } from "./config/profile";
import data from "./api/portfolio-data.json";

const assetRoot = "";
const nav = [["projects","Projects"],["skills","Skills"],["about","About"],["education","Education"],["certifications","Certifications"],["contact","Contact"]];
const featured = data.projects.find(p => p.is_featured);
const projectCount = String(data.projects.length).padStart(2, "0");
const otherProjects = data.projects.filter(p => !p.is_featured).sort((a,b) => a.display_order-b.display_order);
const skills = Object.entries(data.skills.reduce((groups, item) => {
    (groups[item.category] ??= []).push(item);
    return groups;
}, {}));

const Arrow = () => <span aria-hidden="true">↗</span>;
const SectionHeading = ({index, eyebrow, title, text}) => <div className="section-heading">
    <div><div className="eyebrow"><span className="section-num">{index}</span>{eyebrow}</div><h2>{title}</h2></div>
    {text && <p>{text}</p>}
</div>;
const Tags = ({items}) => <div className="tags">{items.map(x => <span key={x}>{x}</span>)}</div>;
const ProjectGlyph = ({id}) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {id === 5 ? <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 10 2.5 2.5L16 7M8 17h8"/></> : id === 6 ? <><path d="M5 8h14l2 12H3L5 8ZM8 10V6a4 4 0 0 1 8 0v4"/></> : <><path d="m9 6-6 6 6 6m6-12 6 6-6 6m-2-12-2 12"/></>}
</svg>;
const ProjectLink = ({project}) => <div className="project-links">
    {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer">View source <Arrow/></a>}
    {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer">View live <Arrow/></a>}
</div>;

export default function App() {
    const [open, setOpen] = useState(false);
    const [contactNotice,setContactNotice] = useState(false);
    return <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header"><div className="shell header-inner">
        <a className="brand" href="#top" aria-label="Vedant Chaudhari home"><span className="brand-mark">V<span>.</span></span><span className="brand-name">Vedant<span>.</span></span></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav">{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "≡"}</span></button>
        <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label="Main navigation">
          {nav.map(([id,label]) => <a key={id} href={"#"+id} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a href="#contact" className="header-cta">Let's talk <Arrow/></a>
      </div></header>
      <main id="main">
      <section id="top" className="hero shell">
        <div className="hero-left">
          <div className="hero-kicker"><span className="status-mark"></span> DEVELOPER PORTFOLIO <span className="kicker-divider"></span> 2026</div>
          <h1>Vedant<br/><span>Chaudhari<span className="accent-dot">.</span></span></h1>
          <div className="hero-role">Software Developer <span className="role-separator">/</span> Full-stack</div>
          <p className="hero-intro">I build practical web and mobile applications with thoughtful interfaces, reliable backend architecture, and clean, maintainable code.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Arrow/></a><a className="button button-outline" href={profile.resume} target="_blank" rel="noreferrer">View resume <Arrow/></a></div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a><a href={"mailto:"+profile.email}>Email <Arrow/></a></div>
        </div>
        <div className="hero-panel">
          <div className="hero-panel-top"><div className="panel-label"><span className="panel-dot"></span> PROJECT SPOTLIGHT</div><span className="panel-index">01 / {projectCount}</span></div>
          <div className="hero-panel-body">
            <div className="visual-copy"><div className="visual-serial">01 — FULL STACK</div><strong>SpaceHub<span>.</span></strong><p>Rental management system</p><div className="visual-stack"><span>React</span><span>Spring Boot</span><span>TiDB</span></div></div>
            <div className="phone"><div className="phone-notch"></div><img src={assetRoot+"/projects/spacehubMobile.webp"} alt="SpaceHub rental platform on mobile"/></div>
            <div className="visual-cross one">+</div><div className="visual-cross two">+</div>
          </div>
          <a className="hero-panel-bottom" href="#projects"><span>WEB · ANDROID · BACKEND</span><span>Explore project <Arrow/></span></a>
        </div>
      </section>
      <div className="shell proof-strip"><div className="proof-item"><strong>{projectCount}</strong><span>Featured & selected<br/>projects</span></div><div className="proof-item"><strong>18</strong><span>Technical<br/>skills</span></div><div className="proof-item"><strong>02</strong><span>Academic<br/>qualifications</span></div><div className="proof-item proof-text"><span className="status-mark"></span><span>Web · Backend · Mobile</span></div></div>

      <section id="projects" className="section shell">
        <SectionHeading index="01" eyebrow="SELECTED WORK" title="Built with purpose." text="A collection of practical applications, from end-to-end rental platforms to web-based systems."/>
        <article className="featured-project">
          <div className="feature-image"><div className="frame-top"><span className="window-dots"><i></i><i></i><i></i></span><span>SPACEHUB / WEB PLATFORM</span><span>01</span></div><img src={assetRoot+"/projects/spacehub.webp"} alt="SpaceHub web application dashboard" loading="lazy"/></div>
          <div className="feature-info"><div className="feature-kicker"><span className="status-mark"></span> FEATURED PROJECT</div><h3>{featured.title}</h3><p>{featured.description}</p><Tags items={featured.tech_stack}/><ProjectLink project={featured}/></div>
        </article>
        <div className="project-grid">{otherProjects.map(p => <article className="project-card" key={p.id}>
          <div className="project-card-top"><span className="project-number">{String(p.display_order).padStart(2,"0")}</span><span className="card-type">{p.live_url ? "LIVE WEB PROJECT" : "ACADEMIC PROJECT"}</span><span className="card-glyph" aria-hidden="true"><ProjectGlyph id={p.id}/></span></div>
          <h3>{p.title}</h3><p>{p.description}</p><Tags items={p.tech_stack}/><ProjectLink project={p}/>
        </article>)}</div>
      </section>

      <section id="skills" className="band section"><div className="shell">
        <SectionHeading index="02" eyebrow="TECHNICAL TOOLKIT" title="What I work with." text="From user-facing interfaces to API integration and databases, my tools span the full application stack."/>
        <div className="skill-grid">{skills.map(([category,items],i)=><article key={category} className="skill-card"><div className="skill-card-top"><span className="small-mono">0{i+1} / {String(items.length).padStart(2,"0")}</span><span className="skill-icon" aria-hidden="true">{["{ }","▦","⇄","▤","▯","⌘"][i%6]}</span></div><h3>{category}</h3><Tags items={items.map(s=>s.name)}/></article>)}</div>
      </div></section>

      <section id="about" className="section shell">
        <SectionHeading index="03" eyebrow="ABOUT ME" title="Curious by nature. Builder by choice."/>
        <div className="about-grid"><div className="about-visual"><img src={assetRoot+"/assets/about-workspace.webp"} alt="Developer workspace with code and technology" loading="lazy"/><div className="about-image-label"><span className="status-mark"></span> THE DEVELOPER'S WORKSPACE</div></div>
        <div className="about-text"><p>I'm Vedant, a software developer focused on building reliable full-stack applications. I work across the entire stack, designing databases and REST APIs with Java and Spring Boot and building responsive interfaces with React.</p><div className="about-list"><div><span>01</span><div><strong>Full-stack development</strong><small>Responsive interfaces and reliable APIs.</small></div></div><div><span>02</span><div><strong>Backend & databases</strong><small>Structured logic and relational data.</small></div></div><div><span>03</span><div><strong>Mobile development</strong><small>Practical Android applications.</small></div></div></div></div></div>
      </section>

      <section id="education" className="band section"><div className="shell">
        <SectionHeading index="04" eyebrow="ACADEMIC JOURNEY" title="Education." text="A foundation in computer applications and software development."/>
        <div className="education-grid">{data.education.map(item=><article key={item.id} className="education-card"><div className="education-meta"><span>{item.start_date.slice(0,4)} — {item.end_date.slice(0,4)}</span><span className="grade">{item.percentage}%</span></div><span className="education-degree">{item.degree}</span><h3>{item.institution}</h3><p>{item.description}</p></article>)}</div>
        <div id="certifications" className="cert-area"><div className="eyebrow"><span className="section-num">05</span>CERTIFICATIONS</div><h2>Credentials.</h2><div className="cert-list">{data.certifications.map(cert=><article key={cert.id} className="cert-card"><span className="cert-check">✓</span><div><h3>{cert.name}</h3>{(cert.issuer||cert.issue_date)&&<p>{cert.issuer}{cert.issuer&&cert.issue_date?" · ":""}{cert.issue_date?.slice(0,4)}</p>}</div>{cert.credential_url&&<a href={cert.credential_url} target="_blank" rel="noreferrer">View credential <Arrow/></a>}</article>)}</div></div>
      </div></section>

      <section id="contact" className="contact shell section">
        <div className="contact-card"><div className="contact-copy"><div className="eyebrow"><span className="section-num">06</span>GET IN TOUCH</div><h2>Let's build<br/>something<span>.</span></h2><p>Have a project, opportunity, or just want to say hello? I'd love to hear from you.</p><a className="contact-email" href={"mailto:"+profile.email}>{profile.email} <Arrow/></a><a className="button contact-resume" href={profile.resume} target="_blank" rel="noreferrer">View my resume <Arrow/></a></div>
        <form className="contact-form" onSubmit={e=>{e.preventDefault();const form=new FormData(e.currentTarget);const subject=encodeURIComponent(String(form.get("subject")||""));const body=encodeURIComponent("Name: "+form.get("name")+"\nEmail: "+form.get("email")+"\n\n"+form.get("message"));window.location.href="mailto:"+profile.email+"?subject="+subject+"&body="+body;setContactNotice(true)}}><label>Your name<input required name="name" autoComplete="name" placeholder="Name"/></label><label>Your email<input required type="email" name="email" autoComplete="email" placeholder="Email address"/></label><label>Subject<input required name="subject" placeholder="What's on your mind?"/></label><label>Message<textarea required name="message" rows="3" placeholder="Tell me a little about it"/></label><p className="preview-notice">This form opens your email app. No message is stored on this website.</p><button type="submit" className="button button-light">Open email draft <Arrow/></button>{contactNotice&&<p role="status" className="preview-notice">Your email app should open with the draft. Review it and send it there; the website does not store messages.</p>}</form></div>
      </section>
      </main>
      <footer className="shell footer"><div><a className="brand" href="#top"><span className="brand-mark">V<span>.</span></span><span className="brand-name">Vedant<span>.</span></span></a><p>Software developer · Full-stack solutions</p></div><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a><a href={"mailto:"+profile.email}>Email <Arrow/></a></div><small>© 2026 Vedant Chaudhari</small></footer>
    </>;
}
