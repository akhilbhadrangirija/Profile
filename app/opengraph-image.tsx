import { ImageResponse } from 'next/og'
import { identity } from '@/lib/data'

export const alt = `${identity.name} — Frontend Engineer & Product Builder`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          backgroundColor: '#0b0f19',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 24, color: '#a3adc2' }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: '#2563eb',
              display: 'flex',
            }}
          />
          Trivandrum, India · Open to remote
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            color: '#ffffff',
            display: 'flex',
          }}
        >
          Frontend Engineer
          <br />
          <span style={{ color: '#93c5fd' }}>&amp; Product Builder.</span>
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            color: '#a3adc2',
            display: 'flex',
          }}
        >
          I build fast, beautiful, high-performance web experiences. Shipped
          FoundersAreHiring &amp; StoryBee on Product Hunt.
        </div>
      </div>
    ),
    size
  )
}
