import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DecisionList, host, Section } from '@/components/portfolio'
import { Sequence } from '@/components/sequence'
import { projects } from '@/lib/portfolio'

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  return { title: project?.name ?? 'Project not found', description: project?.summary, alternates: { canonical: '/projects/' + slug } }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex(item => item.slug === slug)
  const project = projects[index]
  if (!project) notFound()
  const next = projects[(index + 1) % projects.length]

  return <main id="main-content">
    <section className="hero compact">
      <p className="small"><Link href="/projects">All projects</Link></p>
      <h1>{project.name}</h1>
      <p className="lead">{project.summary}</p>
      <dl className="facts">
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Status</dt><dd>{project.status}</dd></div>
        <div><dt>Stack</dt><dd>{project.stack.join(', ')}</dd></div>
        {project.url && <div><dt>Link</dt><dd><a href={project.url}>{host(project.url)}</a></dd></div>}
      </dl>
    </section>

    {project.image && <Image className="shot" src={project.image} alt={project.imageAlt ?? ''} width={1440} height={project.slug === 'flowstock' ? 900 : 1000} sizes="(max-width: 1080px) 100vw, 1040px" priority />}

    <Section id="context" title="Context"><p>{project.context}</p></Section>

    {project.code && <Section id="example" title="Example">
      <figure className="code"><pre tabIndex={0}><code>{project.code.source}</code></pre><figcaption className="mono">{project.code.caption}</figcaption></figure>
    </Section>}

    {project.flow && <section className="feature" aria-labelledby="flow-title">
      <div className="feature-head"><h2 id="flow-title">{project.flow.title}</h2><p>{project.flow.intro}</p></div>
      <Sequence flow={project.flow} />
    </section>}

    {project.decisions && <Section id="decisions" title="Decisions"><DecisionList items={project.decisions} /></Section>}

    <Section id="work" title="What I built"><ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul></Section>
    <Section id="now" title="Where it is now"><p>{project.outcome}</p></Section>
    <p className="next-project"><span className="muted">Next project</span> <Link href={'/projects/' + next.slug}>{next.name}</Link></p>
  </main>
}
