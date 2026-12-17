import Link from 'next/link'
import { profile, type Decision } from '@/lib/portfolio'

export function host(url: string) {
  return url.replace(/^https:\/\//, '').replace(/\/$/, '')
}

export function Header() {
  return <header className="site-header">
    <Link href="/" className="name">{profile.name}</Link>
    <nav aria-label="Main"><Link href="/projects">Projects</Link><Link href="/cv">CV</Link><a href={profile.github}>GitHub</a><a href={'mailto:' + profile.email}>Email</a></nav>
  </header>
}

export function Footer() {
  return <footer className="site-footer">
    <span>© {new Date().getFullYear()} {profile.name}</span>
    <span lang="ja" title="Build. Polish. Deliver.">創る。磨く。届ける。</span>
    <span><a href={'mailto:' + profile.email}>Email</a> <a href={profile.github}>GitHub</a> <a href={profile.linkedin}>LinkedIn</a></span>
  </footer>
}

// Page section: heading in the left column, content in the right.
export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="row" aria-labelledby={id + '-title'}>
    <h2 id={id + '-title'}>{title}</h2>
    <div className="col">{children}</div>
  </section>
}

export function DecisionList({ items }: { items: (Decision & { from?: { name: string; slug: string } })[] }) {
  return <div className="decisions">
    {items.map(d => <article key={d.title}>
      <h3>{d.title}</h3>
      <p>{d.choice}</p>
      <p className="cost"><span className="mono">Trade-off</span> {d.cost}</p>
      {d.from && <p className="small"><Link href={'/projects/' + d.from.slug}>From {d.from.name}</Link></p>}
    </article>)}
  </div>
}
