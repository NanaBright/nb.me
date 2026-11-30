import { profile } from '@/lib/portfolio'

export const metadata = {
  title: 'CV',
  description: 'CV of Bright Yanchirah, full-stack software engineer in Accra, Ghana. View online or download as PDF.',
  alternates: { canonical: '/cv' },
}

export default function CV() {
  return <main id="main-content">
    <section className="intro">
      <h1>CV</h1>
      <p className="meta">{profile.name} · Full-stack software engineer · {profile.location}</p>
      <p className="cv-actions"><a className="btn" href={profile.cv} download>Download PDF</a><a className="btn secondary" href={profile.cv} target="_blank" rel="noopener">Open in new tab</a></p>
      <p className="small muted">Contact: <a href={'mailto:' + profile.email}>{profile.email}</a> · <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.github}>GitHub</a></p>
    </section>
    <object className="cv-frame" data={profile.cv + '#toolbar=0&navpanes=0&view=FitH'} type="application/pdf" aria-label={profile.name + ' CV (PDF)'}>
      <p className="cv-fallback">Your browser can’t show the PDF here. <a href={profile.cv} target="_blank" rel="noopener">Open the CV</a> or <a href={profile.cv} download>download it</a>.</p>
    </object>
  </main>
}
