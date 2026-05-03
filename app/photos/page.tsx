import type { Metadata } from 'next'
import { SITE } from '@/data/site'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Photos · EPK Photography',
  description: 'Press-quality editorial photography from Merchant — chiaroscuro portraiture, documentary stillness, Portmore architecture. 16 cleared editorial plates. Hi-res available on request.',
  openGraph: {
    url: '/photos',
    title: 'Photos · EPK — Merchant',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Merchant — EPK Photography',
  description: "Press-cleared editorial photography from Merchant. Single-subject portraiture, dramatic natural lighting, documentary stillness. 16 plates available for press use.",
  url: '/photos',
}

// Plates organised per Premium Press Kit §32 (16 cleared editorial plates)
const SECTIONS = [
  {
    label: 'Editorial · Direct',
    desc: 'Single-subject portraiture. Eye contact or framed contemplative. Dramatic natural light. Documentary stillness.',
    plates: [
      { src: '/assets/photos/editorial-wordmark.jpg', alt: 'Merchant — editorial portrait with wordmark', plate: 'PLATE 01 · DIRECT GAZE · CLOSE', featured: true },
      { src: '/assets/photos/editorial-color.jpg', alt: 'Merchant — editorial color portrait', plate: 'PLATE 02 · EDITORIAL PORTRAIT' },
      { src: '/assets/photos/half-face.jpg', alt: 'Merchant — half face monochrome', plate: 'PLATE 03 · HALF-FACE · MONOCHROME' },
      { src: '/assets/photos/closeup-skin.jpg', alt: 'Merchant — close-up portrait', plate: 'PLATE 04 · STARE · ULTRA-CLOSE' },
    ],
  },
  {
    label: 'Editorial · Atmosphere',
    desc: 'Contemplative side-profiles, golden-hour, environmental portraiture.',
    plates: [
      { src: '/assets/photos/chiaroscuro.jpg', alt: 'Merchant — chiaroscuro lighting', plate: 'PLATE 05 · CONTEMPLATIVE' },
      { src: '/assets/photos/golden-hour.jpg', alt: 'Merchant — golden hour portrait', plate: 'PLATE 06 · GOLDEN HOUR · COLOUR' },
      { src: '/assets/photos/prayer-beanie.jpg', alt: 'Merchant — prayer beanie', plate: 'PLATE 07 · PRAYER · MONOCHROME' },
      { src: '/assets/photos/editorial-frame.jpg', alt: 'Merchant — editorial frame', plate: 'PLATE 08 · EDITORIAL · COMPOSED' },
    ],
  },
  {
    label: 'Environment · Place',
    desc: 'Portmore architecture, concrete interiors. Urban textures framed with reverence — scripture, not poverty tourism.',
    plates: [
      { src: '/assets/photos/hero-portmore-wall.jpg', alt: 'Merchant — Portmore wall', plate: 'PLATE 09 · PORTMORE WALL', featured: true },
      { src: '/assets/photos/concrete-walls.jpg', alt: 'Merchant — concrete walls', plate: 'PLATE 10 · CONCRETE INTERIOR' },
      { src: '/assets/photos/brown-jacket.jpg', alt: 'Merchant — brown jacket', plate: 'PLATE 11 · LIFESTYLE · EDITORIAL' },
      { src: '/assets/photos/editorial-day.jpg', alt: 'Merchant — editorial day', plate: 'PLATE 12 · COLOUR · DIRECT' },
    ],
  },
  {
    label: 'Working · Studio & Stage',
    desc: 'Behind the work — vocal booth, songwriting, live delivery.',
    plates: [
      { src: '/assets/photos/in-studio.jpg', alt: 'Merchant in studio', plate: 'PLATE 13 · VOCAL BOOTH · WORKING' },
      { src: '/assets/photos/playing-guitar.jpg', alt: 'Merchant playing guitar', plate: 'PLATE 14 · GUITAR · SONGWRITING' },
      { src: '/assets/photos/studio-direct.jpg', alt: 'Merchant studio direct', plate: 'PLATE 15 · STUDIO · CONTEMPLATIVE' },
      { src: '/assets/photos/studio-seated.jpg', alt: 'Merchant studio seated', plate: 'PLATE 16 · EDITORIAL · FASHION REGISTER' },
      { src: '/assets/photos/working-portrait.jpg', alt: 'Merchant working portrait', plate: 'PLATE 17 · WORKING · CANDID' },
      { src: '/assets/photos/live-stage.jpg', alt: 'Merchant live on stage', plate: 'PLATE 18 · CINEMATIC · STAGE LIGHT' },
    ],
  },
]

export default function PhotosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="page-header">
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Photography · EPK · 17 plates</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Photos.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: '60ch' }}>
            Press-cleared editorial photography. Single-subject portraiture. Dramatic
            natural light. Chiaroscuro and Rembrandt registers. Documentary stillness.
            All plates cleared for editorial use — hi-res 300 DPI bundles via the press page.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <a href="/press" className="btn btn-primary">Request hi-res bundle →</a>
            <a href="mailto:antheramusichq@gmail.com?subject=Photo%20Request%20%C2%B7%20Merchant" className="btn btn-ghost">Photographer credits</a>
          </div>
        </div>
      </div>

      {/* Visual brand standards */}
      <section style={{ background: 'var(--bg-raised)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', padding: 'clamp(36px,5vw,56px) var(--gutter)' }} aria-label="Photography standards">
        <div style={{ maxWidth: 'var(--inner)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
          {[
            { label: 'Aesthetic', desc: 'Dignity over decoration. Black-and-white portraiture. Documentary stillness.' },
            { label: 'Lighting', desc: 'Dramatic natural light. Chiaroscuro or Rembrandt registers. No smoke machines.' },
            { label: 'Environment', desc: 'Portmore architecture and concrete interiors framed with reverence — never poverty tourism.' },
            { label: 'Forbidden', desc: 'No flag treatments, chrome dancehall tropes, smoke effects, or artificial luxury flexing.' },
          ].map(({ label, desc }) => (
            <div key={label}>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 8 }}>{label}</span>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Galleries by section */}
      {SECTIONS.map((section, sectionIndex) => (
        <section
          key={section.label}
          className={sectionIndex % 2 === 0 ? 'sec' : 'sec sec-bg'}
          aria-label={`Photography section: ${section.label}`}
        >
          <div className="sec-inner">
            <div className="sec-head" style={{ marginBottom: 'clamp(28px,4vw,40px)' }}>
              <div className="label-stack">
                <span className="eyebrow eyebrow-gold">{section.label}</span>
                <h2 className="h-display-3" style={{ margin: 0 }}>
                  {sectionIndex === 0 && 'Direct gaze.'}
                  {sectionIndex === 1 && 'Atmosphere and register.'}
                  {sectionIndex === 2 && 'Place as portrait.'}
                  {sectionIndex === 3 && 'Inside the work.'}
                </h2>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--fg-muted)', maxWidth: '60ch', lineHeight: 1.6 }}>{section.desc}</p>
              </div>
            </div>
            <div className="photo-grid">
              {section.plates.map((p) => (
                <figure
                  key={p.src}
                  className={`photo-card${'featured' in p && p.featured ? ' photo-card-featured' : ''}`}
                  style={{ margin: 0 }}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                  <figcaption style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '20px 16px 12px',
                    background: 'linear-gradient(to top, rgba(5,4,3,0.85) 0%, rgba(5,4,3,0) 100%)',
                    fontSize: 9,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--paper)',
                    fontWeight: 700,
                    pointerEvents: 'none',
                  }}>{p.plate}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Closing — usage & request */}
      <section className="sec" aria-label="Photo usage and requests">
        <div className="sec-inner" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>Usage cleared</span>
              <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 'clamp(18px,2vw,24px)', letterSpacing: '-0.01em', margin: '0 0 14px' }}>For press, editorial, and DSP submission.</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: 0 }}>
                All 17 plates cleared for editorial press use, DSP submission, festival programming,
                and broadcast B-roll. Commercial use, brand campaigns, and merchandising require
                separate licensing.
              </p>
            </div>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>Hi-res files</span>
              <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 'clamp(18px,2vw,24px)', letterSpacing: '-0.01em', margin: '0 0 14px' }}>RAW, RGB, CMYK · 300 DPI print-ready.</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: '0 0 16px' }}>
                Full-resolution bundles available within 24 hours of request. Includes alternate
                crops, print-ready CMYK conversions, and unlocked RAW files for art-direction work.
              </p>
              <a href="mailto:antheramusichq@gmail.com?subject=Hi-Res%20Photo%20Bundle%20%C2%B7%20Merchant" className="btn btn-primary" style={{ fontSize: 11, padding: '10px 18px' }}>Request bundle →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
