import type { Metadata } from 'next'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Merchant official shop — opens with the Strange Philosophy LP campaign in August 2026. Vinyl, merchandise, signed editions. Subscribe for first access.',
  openGraph: { url: '/shop', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

export default function ShopPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Shop · Opens August 2026</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Shop.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: '56ch' }}>
            The official Merchant shop launches alongside the Strange Philosophy LP in August 2026.
            Vinyl pressings, signed editions, and a small considered range of merch.
            No fast-fashion. No filler.
          </p>
        </div>
      </div>

      {/* What's coming */}
      <section className="sec sec-bg" aria-label="Shop launch lineup">
        <div className="sec-inner">
          <div className="sec-head" style={{ marginBottom: 'clamp(28px,4vw,40px)' }}>
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">August 2026 · LP launch</span>
              <h2 className="h-display-3">What&apos;s in the first drop.</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { tier: 'Tier 01 · Anchor', name: 'Strange Philosophy LP — vinyl', desc: 'Limited gatefold pressing on heavyweight vinyl. Numbered. Includes printed lyric insert.' },
              { tier: 'Tier 01 · Anchor', name: 'Strange Philosophy LP — signed', desc: 'Hand-signed by Merchant. Quantity capped. First-come from the subscriber list.' },
              { tier: 'Tier 02 · Apparel', name: 'Tour tee — Strange Philosophy', desc: 'Heavy cotton, screen-printed, made in collaboration with a Caribbean garment workshop.' },
              { tier: 'Tier 02 · Apparel', name: 'Cap — wordmark', desc: 'Low-profile cap. Embroidered Merchant wordmark. Single colourway for the LP cycle.' },
              { tier: 'Tier 03 · Print', name: 'Lyric poster — Repatriation', desc: 'Letterpress poster on heavyweight stock. Lyrics from the second 2026 single. Numbered edition.' },
              { tier: 'Tier 03 · Digital', name: 'Hi-fi LP download — FLAC + WAV', desc: 'Lossless studio masters. Two formats. Direct from Anthera Music.' },
            ].map(({ tier, name, desc }) => (
              <div key={name} style={{ padding: 22, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="eyebrow eyebrow-gold">{tier}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 18, letterSpacing: '-0.01em' }}>{name}</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe band */}
      <section className="sec" aria-label="Shop early access">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(32px,5vw,56px)', alignItems: 'start' }}>

            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Be first in</span>
              <h2 className="h-display-3" style={{ margin: '0 0 16px' }}>Subscriber early access.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, marginBottom: 28, maxWidth: '52ch' }}>
                Subscribers get pre-order links 48 hours before public launch and first access to the
                signed and numbered editions, which will be capped. Add your email and you&apos;re on the list.
              </p>
              <NewsletterForm id="shop" buttonLabel="Notify me" />
            </div>

            <div style={{ padding: 28, background: 'var(--bg-raised)', border: '1px solid var(--rule)', borderRadius: 12 }}>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>While you wait</span>
              <h3 style={{ margin: '0 0 20px', fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'wght' 500", fontSize: 22, letterSpacing: '-0.012em' }}>The 2026 catalog is open.</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>
                Four singles already streaming worldwide. Five more coming through November.
                The full nine-single sequence anchors the August LP.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/music" className="btn btn-primary">View releases →</Link>
                <Link href="/news" className="btn btn-ghost">Read latest</Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Sourcing & ethics */}
      <section className="sec sec-bg" aria-label="Sourcing standards">
        <div className="sec-inner">
          <div style={{ maxWidth: 720 }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Sourcing</span>
            <h2 className="h-display-3" style={{ margin: '0 0 20px' }}>How the merchandise gets made.</h2>
            <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.7, margin: '0 0 14px' }}>
              The shop is run lean and on principle. Apparel comes through Caribbean garment partners
              where possible. Vinyl is pressed in small runs to limit waste. Print work is letterpress on heavyweight stock.
            </p>
            <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              No drop-shipped tat. No oversized SKU lists. A short, considered range built to age well.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
