import { ImageResponse } from 'next/og'
export const alt = 'Bright Yanchirah — Full-Stack Software Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(<div style={{ background: '#ffffff', color: '#111111', width: '100%', height: '100%', padding: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><div style={{ fontSize: 72, fontWeight: 700, letterSpacing: '-2px' }}>Bright Yanchirah</div><div style={{ fontSize: 34, color: '#555555', marginTop: 18 }}>Full-stack software engineer · Accra, Ghana</div><div style={{ fontSize: 26, color: '#555555', marginTop: 48, fontFamily: 'monospace' }}>TypeScript · Node.js · Laravel · PostgreSQL · Docker</div></div>, { ...size })
}
