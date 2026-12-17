import { ImageResponse } from 'next/og'
import { host } from '@/components/portfolio'
import { profile } from '@/lib/portfolio'

export const alt = 'Bright Yanchirah, Full-Stack Software Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<div style={{ background: '#ffffff', color: '#16181d', width: '100%', height: '100%', padding: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: '-2px', lineHeight: 1.05, maxWidth: 900 }}>I build the systems behind the counter.</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid #e3e6ea', paddingTop: 36 }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ fontSize: 36, fontWeight: 700 }}>{profile.name}</div><div style={{ fontSize: 28, color: '#59606b', marginTop: 6 }}>Full-stack software engineer, Accra</div></div>
      <div style={{ fontSize: 28, color: '#0b57d0' }}>{host(profile.site).replace('www.', '')}</div>
    </div>
  </div>, { ...size })
}
