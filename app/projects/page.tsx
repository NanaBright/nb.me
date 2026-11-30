import Link from 'next/link'
import { projects } from '@/lib/portfolio'
import rawCatalogue from '@/lib/project-catalogue.json'

export const metadata = {
  title: 'Projects',
  description: 'Projects by Bright Yanchirah: APIs, business software, web platforms, mobile apps, and developer tools.',
  alternates: { canonical: '/projects' },
}

type CatalogueProject = { slug: string; name: string; descriptor?: string; stack: string; status: string; url: string | null }
const catalogue = rawCatalogue as CatalogueProject[]
const writeups = new Set(projects.map(p => p.slug))

const groups = [
  { title: 'Products and platforms', slugs: ['slatetrends', 'flowstock', 'flowstock-pro', 'flowstock-v2', 'taxflow', 'chekbuk', 'mhub'] },
  { title: 'APIs and backend systems', slugs: ['ghana-api-hub', 'microservices', 'privyvpn', 'sankofa'] },
  { title: 'Commerce and websites', slugs: ['lippty', '1957autozone', 'graceland'] },
  { title: 'Mobile', slugs: ['driveprofit', 'revu', 'fare-estimator'] },
  { title: 'Other web apps', slugs: ['tryst', 'eldo', 'weatherwave', 'linkshort', 'pymap', 'games', 'ludwig-dashboard'] },
  { title: 'Open source and libraries', slugs: ['ludwig', 'laravel-auth', 'contact-crud', 'contact-service'] },
]

function shortStatus(status: string) {
  const first = status.split(/(?<=\.)\s/)[0]
  return first.length > 90 ? first.slice(0, 87).trimEnd() + '…' : first
}

export default function Projects() {
  return <main id="main-content">
    <section className="intro">
      <h1>Projects</h1>
      <p>Things I’ve built at work and on my own, from production systems to experiments. Projects with a write-up are linked by name.</p>
    </section>
    {groups.map(group => <section key={group.title} aria-labelledby={'g-' + group.title}>
      <h2 id={'g-' + group.title}>{group.title}</h2>
      {group.slugs.map(slug => catalogue.find(p => p.slug === slug)).filter((p): p is CatalogueProject => Boolean(p)).map(p => <article className="entry" key={p.slug}>
        <p className="when">{p.stack.split(',').slice(0, 3).map(s => s.trim()).join(', ')}</p>
        <div>
          <h3>{writeups.has(p.slug) ? <Link href={'/projects/' + p.slug}>{p.name}</Link> : p.name}{p.descriptor && <span className="muted"> — {p.descriptor}</span>}</h3>
          <p className="small muted">{shortStatus(p.status)}{p.url && <> · <a href={p.url}>{p.url.replace(/^https:\/\//, '').replace(/\/$/, '')}</a></>}</p>
        </div>
      </article>)}
    </section>)}
  </main>
}
