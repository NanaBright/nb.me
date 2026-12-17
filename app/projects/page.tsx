import Link from 'next/link'
import { host, Section } from '@/components/portfolio'
import { projects } from '@/lib/portfolio'
import rawCatalogue from '@/lib/project-catalogue.json'

export const metadata = {
  title: 'Projects',
  description: 'Projects by Bright Yanchirah: APIs, business software, web platforms, mobile apps, and developer tools.',
  alternates: { canonical: '/projects' },
}

type CatalogueProject = { slug: string; name: string; descriptor?: string; stack: string; status: string; url: string | null }
const catalogue = rawCatalogue as CatalogueProject[]
// Catalogue entries with a write-up, and the page each one links to.
const writeups = new Map(projects.map(p => [p.slug === 'flowstock' ? 'flowstock-pro' : p.slug, p.slug]))

const groups = [
  { title: 'Products and platforms', slugs: ['flowstock-pro', 'slatetrends', 'flowstock-v2', 'flowstock', 'taxflow', 'chekbuk', 'mhub'] },
  { title: 'APIs and backend systems', slugs: ['ghana-api-hub', 'microservices', 'privyvpn', 'sankofa'] },
  { title: 'Commerce and websites', slugs: ['lippty', '1957autozone', 'graceland'] },
  { title: 'Mobile', slugs: ['driveprofit', 'revu', 'fare-estimator'] },
  { title: 'Other web apps', slugs: ['tryst', 'eldo', 'weatherwave', 'linkshort', 'pymap', 'games', 'ludwig-dashboard'] },
  { title: 'Open source and libraries', slugs: ['ludwig', 'conductor', 'laravel-auth', 'contact-crud', 'contact-service'] },
]

function shortStatus(status: string) {
  const first = status.split(/(?<=\.)\s/)[0]
  return first.length > 90 ? first.slice(0, 87).trimEnd() + '…' : first
}

export default function Projects() {
  return <main id="main-content">
    <section className="hero compact">
      <h1>Projects</h1>
      <p className="lead">Things I’ve built at work and on my own, from production systems to experiments. The ones with a write-up are linked by name.</p>
    </section>
    {groups.map(group => <Section key={group.title} id={group.slugs[0] + '-group'} title={group.title}>
      <div className="index">
        {group.slugs.map(slug => catalogue.find(p => p.slug === slug)).filter((p): p is CatalogueProject => Boolean(p)).map(p => <article key={p.slug}>
          <h3>{writeups.has(p.slug) ? <Link href={'/projects/' + writeups.get(p.slug)}>{p.name}</Link> : p.name}</h3>
          <div>
            {p.descriptor && <p>{p.descriptor}</p>}
            <p className="small muted">{shortStatus(p.status)}{p.url && <> <a href={p.url}>{host(p.url)}</a></>}</p>
            <p className="mono">{p.stack.split(',').slice(0, 3).map(s => s.trim()).join(', ')}</p>
          </div>
        </article>)}
      </div>
    </Section>)}
  </main>
}
