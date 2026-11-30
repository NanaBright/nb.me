import Link from 'next/link'
import { profile } from '@/lib/portfolio'

export function Header() {
  return <header className="site-header"><Link href="/" className="name">{profile.name}</Link><nav aria-label="Main"><Link href="/projects">Projects</Link><Link href="/cv">CV</Link><a href={profile.github}>GitHub</a></nav></header>
}
export function Footer() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name}</span><span><a href={'mailto:' + profile.email}>Email</a> · <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></span></footer>
}
