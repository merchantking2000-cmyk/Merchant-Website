import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SITE, SOCIAL, FANS_OF, PRESS_OUTLETS, MARKETS } from '@/data/site'
import { RELEASES } from '@/data/releases'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: SITE.fullName,
  description: SITE.description,
  openGraph: { url: '/', images: [{ url: '/og-home.jpg', width: 1200, height: 630 }] },
}

export default function HomePage() {
  const latestRelease = RELEASES[0]

  return (
    <>
      {/* ── HERO ────────────────────────────────────────── */}
      <section className="hero" aria-label="Hero — latest release">
        <div className="hero-bg" aria-hidden="true">
          <Image
            src="/assets/photos/hero-portmore-wall.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-inner">
          <div className="hero-content">
            <span className="eyebrow eyebrow-gold">Out now · Single {latestRelease.num} of 09</span>
            <h1 className="h-display-1 hero-title">
              Twenty-two years in.<br />Arriving on time.
            </h1>
            <p className="lead" style={{ maxWidth: '52ch', marginTop: 20 }}>
            Nine singles. One LP. A twenty-two year catalog reaching the international market
            for the first time. Not a debut. A reckoning.
          </p>
            <div className="hero-actions">
              <a
                href={latestRelease.onerpm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Listen now
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" width={11} height={11}><path d="M2.5 6h7M6.5 3l3 3-3 3"/></svg>
              </a>
              <Link href="/music" className="btn btn-ghost">
                Full discography
              </Link>
            </div>
          </div>

          {/* Artwork */}
          <div className="hero-artwork-wrap" aria-hidden="true">
            <Image
              src={latestRelease.artwork}
              alt={`Merchant — ${latestRelease.title} cover artwork`}
              width={420}
              height={420}
              priority
              className="hero-artwork"
            />
          </div>
        </div>
      </section>

      {/* ── PRESS LOGOS ─────────────────────────────────── */}
      <section className="press-strip" aria-label="Press and broadcast coverage">
        <div className="press-strip-inner">
          <span className="eyebrow">As covered &amp; broadcast across</span>
          <div className="press-strip-logos">
            {PRESS_OUTLETS.map((outlet) => (
              <span key={outlet} className="press-outlet">
                {outlet}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELEASE CALENDAR ────────────────────────────── */}
      <section className="sec" aria-labelledby="releases-title">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">The 2026 chapter</span>
              <h2 className="h-display-3" id="releases-title">
                Nine singles. One album. Calendared.
              </h2>
            </div>
            <Link href="/music" className="btn btn-ghost">
              Full discography
            </Link>
          </div>

          <div className="release-grid">
            {RELEASES.map((r) => (
              <Link href={`/music/${r.slug}`} key={r.slug} className="release-card">
                <div className="release-card-art">
                  <Image
                    src={r.artwork}
                    alt={`${r.title} cover`}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 600px) 50vw, 25vw"
                  />
                  <div className="release-card-overlay" />
                  {r.status === 'out' && (
                    <span className="release-card-badge">Out now</span>
                  )}
                </div>
                <div className="release-card-info">
                  <span className="eyebrow">{r.theme.split(' · ')[0]}</span>
                  <span className="release-card-title">
                    {r.title}
                    {r.feat && <em className="release-card-feat"> feat. {r.feat}</em>}
                  </span>
                  <span className="release-card-date">{r.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARTIST STATEMENT ────────────────────────────── */}
      <section className="sec sec-bg" aria-label="Artist statement">
        <div className="sec-inner statement-inner">
          <div className="statement-text">
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
              The chapter
            </span>
            <p className="h-display-3" style={{ margin: 0 }}>
              A Jamaican voice the international market is late to recognise. He does not need
              to be invented. He needs to be amplified.
            </p>
            <div className="statement-stats">
              {[
                ['22', 'Years on the scene'],
                ['40+', 'Released singles'],
                ['09', 'Singles in 2026'],
                ['01', 'LP — Aug 2026'],
              ].map(([num, label]) => (
                <div key={label} className="statement-stat">
                  <span className="statement-num wordmark">{num}</span>
                  <span className="statement-label">{label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 32 }}>
              <Link href="/bio" className="btn btn-ghost">Read the bio</Link>
              <Link href="/press" className="btn btn-ghost">Press &amp; EPK</Link>
            </div>
          </div>
          <div className="statement-image" aria-hidden="true">
            <Image
              src="/assets/photos/editorial-wordmark.jpg"
              alt="Merchant — editorial portrait"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

            {/* ── VERIFIED PRESS QUOTES ─────────────────────────── */}
      <section style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }} aria-label="Press citations and artist statement">

        <div style={{ borderBottom: '1px solid var(--rule)', padding: 'clamp(48px,7vw,88px) var(--gutter)' }}>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>Verified · DancehallReggaeWorld · Artist Feature</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 144,'SOFT' 20,'wght' 300", fontSize: 'clamp(26px,4.2vw,58px)', lineHeight: 1.08, letterSpacing: '-0.025em', color: 'var(--paper)', fontStyle: 'normal' }}>
              &ldquo;A dancehall and reggae artist with the lyrical penmanship to turn personal devastation into public testimony.&rdquo;
            </blockquote>
          </div>
        </div>

        <div style={{ borderBottom: '1px solid var(--rule)', padding: 'clamp(48px,7vw,88px) var(--gutter)', background: 'var(--bg-raised)' }}>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>Verified · Jamaica Star · January 2013</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(18px,2.6vw,36px)', lineHeight: 1.28, letterSpacing: '-0.018em', color: 'var(--fg)', fontStyle: 'italic' }}>
              &ldquo;Merchant — fast becoming a household name with the popular single Move Out Mi Tings — is in heavy rotation on local stations including CVM HD, TVJ, Hype TV, Links TV and Swag TV.&rdquo;
            </blockquote>
          </div>
        </div>

        <div style={{ padding: 'clamp(48px,7vw,88px) var(--gutter)' }}>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>From the artist · 2026</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 50,'wght' 400", fontSize: 'clamp(16px,2.2vw,30px)', lineHeight: 1.45, letterSpacing: '-0.014em', color: 'var(--fg-muted)', fontStyle: 'italic', maxWidth: '64ch' }}>
              &ldquo;I came up in Portmore when every youth on the block thought he was the next big thing. Some made it fast. Some made it slow. Some never made it. Me — I kept writing, kept recording, kept watching. What you hear now is not a new artist. It&apos;s the same youth from Waterford, just older and clearer.&rdquo;
            </blockquote>
            <cite style={{ display: 'block', marginTop: 20, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontStyle: 'normal' }}>
              Merchant · Ricardo Renford Nicholson · Portmore / Nassau · 2026
            </cite>
          </div>
        </div>

      </section>

      {/* ── LABEL STATEMENT ─────────────────────────────── */}
      <section style={{ background: 'var(--crimson)', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: 'clamp(48px,6vw,80px) var(--gutter)' }} aria-label="Label statement">
        <div style={{ maxWidth: 'var(--inner)', margin: '0 auto' }}>
          <span className="eyebrow" style={{ color: 'rgba(242,234,214,0.45)', display: 'block', marginBottom: 24 }}>Anthera Music · Label Statement · 2026</span>
          <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(18px,2.4vw,34px)', lineHeight: 1.38, letterSpacing: '-0.016em', color: 'var(--paper)', fontStyle: 'italic', maxWidth: '72ch' }}>
            &ldquo;What drew us to Merchant is exactly what makes him difficult to manufacture: a real catalog, real scene credibility, and the kind of grown-man clarity that audiences — and brands — respond to right now. We are not introducing him. We are making sure the rest of the world catches up.&rdquo;
          </blockquote>
        </div>
      </section>

            {/* ── FOR FANS OF ─────────────────────────────────── */}
      <section className="sec" aria-label="For fans of">
        <div className="sec-inner">
          <div className="fans-layout">
            <div className="fans-meta">
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
                For listeners of
              </span>
              <h2 className="h-display-3" style={{ margin: 0 }}>
                Conscious without lecture. Melodic without compromise.
              </h2>
              <p className="lead" style={{ maxWidth: '36ch', marginTop: 16 }}>
                Roots-conscious reggae and dancehall in the working tradition.
                Veteran lineage with current motion.
              </p>
            </div>
            <div className="fans-list">
              {FANS_OF.map((name) => (
                <span key={name} className="fans-name">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SPOTIFY EMBED ───────────────────────────────── */}
      <section className="sec sec-bg" aria-label="Listen on Spotify">
        <div className="sec-inner" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
            Listen · Spotify
          </span>
          <div className="spotify-wrap">
            <iframe
              src={`https://open.spotify.com/embed/artist/${SITE.spotifyArtistId}?utm_source=generator&theme=0`}
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Merchant on Spotify"
              style={{ border: 'none', borderRadius: 12 }}
            />
          </div>
          <div className="streaming-all">
            {[
              ['Spotify', SOCIAL.spotify],
              ['Apple Music', SOCIAL.apple],
              ['YouTube Music', SOCIAL.youtube],
              ['Tidal', SOCIAL.tidal],
              ['Audiomack', SOCIAL.audiomack],
              ['Amazon Music', SOCIAL.amazon],
              ['SoundCloud', SOCIAL.soundcloud],
            ].map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="streaming-chip"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARKETS STRIP ───────────────────────────────── */}
      <section className="markets-sec" aria-label="Markets">
        <div className="markets-inner">
          <span className="eyebrow" style={{ flexShrink: 0 }}>Touring &amp; streaming corridors</span>
          <div className="markets-list">
            {MARKETS.map((city) => (
              <span key={city} className="market-city">{city}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ──────────────────────────────────── */}
      <section className="signup-sec" aria-label="Newsletter signup">
        <div className="signup-bg" aria-hidden="true">
          <Image
            src="/assets/photos/hero-portmore-wall.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%', filter: 'brightness(0.4)' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,4,3,0.6) 0%, rgba(5,4,3,0.9) 100%)' }} />
        </div>
        <div className="signup-content">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
            Sign up
          </span>
          <h2 className="h-display-2" style={{ margin: '0 0 14px', color: 'var(--paper)' }}>
            Hear it first.
          </h2>
          <p className="lead" style={{ marginBottom: 28, maxWidth: '52ch' }}>
            Subscribe for first listens, tour announcements, and occasional notes from the studio.
            No spam.
          </p>
          <NewsletterForm id="home" />
        </div>
      </section>

      
    </>
  )
}
