import Image from 'next/image'
import Link from 'next/link'
import { DecisionList, host, Section } from '@/components/portfolio'
import { Sequence } from '@/components/sequence'
import { experience, featured, more, profile, projects, skills } from '@/lib/portfolio'

export const metadata = { alternates: { canonical: '/' } }

// Decisions shown on the homepage, picked from the project write-ups.
const picks = [['slatetrends', 0], ['flowstock', 0], ['flowstock', 1], ['ludwig', 1]] as const
const decisions = picks.flatMap(([slug, index]) => {
  const project = projects.find(p => p.slug === slug)
  const decision = project?.decisions?.[index]
  return project && decision ? [{ ...decision, from: { name: project.name, slug } }] : []
})
const flow = projects.find(p => p.slug === 'flowstock')?.flow

export default function Home() {
  return <main id="main-content">
    <section className="hero">
      <h1>I build the systems behind the counter.</h1>
      <p className="lead">Stock, tills, payments, tax, and search. I’m Bright Yanchirah, a full-stack software engineer in Accra with 7+ years in TypeScript, Node.js, Laravel, and PostgreSQL. For five of those years I also ran operations at a retail business, so I’ve been the person using the software as well as the one writing it.</p>
      <p>Open to conversations about full-stack and backend roles, remote or hybrid.</p>
      <p className="actions"><a className="btn" href={'mailto:' + profile.email}>Email me</a><Link className="btn secondary" href="/cv">Read my CV</Link><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></p>
    </section>

    {flow && <section className="feature" aria-labelledby="flow-title">
      <div className="feature-head">
        <h2 id="flow-title">{flow.title}</h2>
        <p>{flow.intro} This is how I solved it in <Link href="/projects/flowstock">FlowStock Pro</Link>.</p>
      </div>
      <Sequence flow={flow} />
    </section>}

    <Section id="projects" title="Projects">
      {featured.map(project => <article className="work" key={project.slug}>
        <div>
          <h3><Link href={'/projects/' + project.slug}>{project.name}</Link></h3>
          <p>{project.summary}</p>
          <p className="mono">{project.stack.slice(0, 4).join(', ')}</p>
          <p className="mono">{project.status}</p>
        </div>
        {project.image && <Image src={project.image} alt={project.imageAlt ?? ''} width={1440} height={900} sizes="(max-width: 760px) 100vw, 300px" />}
      </article>)}
      <div className="more-list">
        {more.map(item => <article key={item.name}>
          <h3>{item.url ? <a href={item.url}>{item.name}</a> : item.name}</h3>
          <p>{item.text}</p>
          <p className="mono">{item.stack}</p>
        </article>)}
      </div>
      <p><Link href="/projects">See all projects</Link></p>
    </Section>

    <Section id="decisions" title="Decisions">
      <p className="section-intro">Choices I made in my own products, and what each one cost.</p>
      <DecisionList items={decisions} />
    </Section>

    <Section id="experience" title="Experience">
      {experience.map(job => <article className="job" key={job.company}>
        <h3>{job.company}</h3>
        <p className="job-role">{job.role}</p>
        <p className="mono">{job.period}, {job.location}</p>
        <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
      </article>)}
    </Section>

    <Section id="skills" title="Skills">
      <dl className="skills">{skills.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.items}</dd></div>)}</dl>
    </Section>

    <Section id="education" title="Education">
      <h3>BSc Mathematics</h3>
      <p>University of Energy and Natural Resources, Ghana</p>
      <p className="mono">2013 – 2017</p>
    </Section>

    <Section id="contact" title="Contact">
      <p className="contact-mail"><a href={'mailto:' + profile.email}>{profile.email}</a></p>
      <p>I’m on GMT and usually reply within a day. You can also find me on <a href={profile.linkedin}>{host(profile.linkedin).split('/')[0].replace('www.', '')}</a>.</p>
    </Section>
  </main>
}
