import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/portfolio'
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  return { title: project?.name ?? 'Project not found', description: project?.summary, alternates: { canonical: '/projects/' + slug } }
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  const host = project.url.replace(/^https:\/\//, '').replace(/\/$/, '')
  return <main id="main-content">
    <p className="small"><Link href="/projects">← All projects</Link></p>
    <section className="intro">
      <h1>{project.name}</h1>
      <p>{project.summary}</p>
      <dl className="facts"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div><div><dt>Stack</dt><dd>{project.stack.join(', ')}</dd></div><div><dt>Link</dt><dd><a href={project.url}>{host}</a></dd></div></dl>
    </section>
    {project.image && <Image className="shot" src={project.image} alt={project.imageAlt ?? ''} width={1440} height={1000} sizes="(max-width: 760px) 100vw, 720px" priority />}
    <section><h2>Context</h2><p>{project.context}</p></section>
    <section><h2>What I built</h2><ul>{project.work.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section><h2>Where it is now</h2><p>{project.outcome}</p></section>
  </main>
}
