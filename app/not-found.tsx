import Link from 'next/link'
export default function NotFound() {
  return <main id="main-content"><section className="hero compact"><h1>Page not found</h1><p>That page doesn’t exist. Try the <Link href="/">homepage</Link> or the <Link href="/projects">project list</Link>.</p></section></main>
}
