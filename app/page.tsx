import Link from 'next/link'
import { experience, profile, selected, skills } from '@/lib/portfolio'
export const metadata = { alternates: { canonical: '/' } }
export default function Home() {
  return <main id="main-content">
    <section className="intro">
      <h1>Bright Yanchirah</h1>
      <p className="meta">Full-stack software engineer · {profile.location}</p>
      <p>I build APIs, backend services, and the web apps that sit on top of them. Most of my work is business software: inventory and POS, payments, tax calculation, directories, and internal tools. I mostly use TypeScript, Node.js, Laravel, and PostgreSQL.</p>
      <p>I’ve been doing this for 7+ years. For five of them I also managed operations at a retail business, which taught me a lot about what the people using business software actually need.</p>
      <p>I’m currently looking for full-stack or backend roles, remote or hybrid.</p>
      <p className="links"><a href={'mailto:' + profile.email}>{profile.email}</a> · <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a> · <Link href="/cv">CV</Link> (<a href={profile.cv} download>PDF</a>)</p>
    </section>

    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      {experience.map(job => <article className="entry" key={job.company}>
        <p className="when">{job.period}</p>
        <div><h3>{job.company} <span className="muted">— {job.role}</span></h3><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div>
      </article>)}
    </section>

    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      {selected.map(project => <article className="entry" key={project.name}>
        <p className="when">{project.stack}</p>
        <div><h3>{project.page ? <Link href={project.page}>{project.name}</Link> : project.url ? <a href={project.url}>{project.name}</a> : project.name}</h3><p>{project.text}</p>{project.url && <p className="small"><a href={project.url}>{project.url.replace(/^https:\/\//, '').replace(/\/$/, '')}</a></p>}</div>
      </article>)}
      <p className="more"><Link href="/projects">All projects →</Link></p>
    </section>

    <section id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl className="skills">{skills.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.items}</dd></div>)}</dl>
    </section>

    <section id="education" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <article className="entry"><p className="when">2013 – 2017</p><div><h3>BSc Mathematics <span className="muted">— University of Energy and Natural Resources</span></h3></div></article>
    </section>

    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>Email is best: <a href={'mailto:' + profile.email}>{profile.email}</a>. I’m on GMT and usually reply within a day.</p>
    </section>
  </main>
}
