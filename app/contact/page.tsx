import type { Metadata } from 'next'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Merchant and Anthera Music — booking, press, sync licensing, management, fan mail. Segmented by intent so your message routes to the right inbox.',
  openGraph: { url: '/contact', title: 'Contact — Merchant', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const CONTACTS = [
  {
    intent: 'Booking',
    icon: '◇',
    desc: 'Festival main stages, Caribbean headline, diaspora touring, brand and corporate events. Technical rider and stage plot available.',
    email: SITE.email.primary,
    subject: 'Booking · Merchant',
    respond: '24–48 hours',
  },
  {
    intent: 'Press & Editorial',
    icon: '◇',
    desc: 'Interview requests, editorial features, reviews, podcast bookings, cover stories, Wikipedia editorial updates.',
    email: SITE.email.primary,
    subject: 'Press · Merchant',
    respond: '48 hours',
  },
  {
    intent: 'Sync Licensing',
    icon: '◇',
    desc: 'Film, TV, advertising, documentary, brand. One-stop clearance via Anthera Music. Stems on request. Supervisor brief turnaround: 48 hours.',
    email: SITE.email.label,
    subject: 'Sync · Merchant',
    respond: '48 hours',
  },
  {
    intent: 'Label / A&R',
    icon: '◇',
    desc: 'Distribution upgrade, label partnership, publishing administration, co-release structures, streaming strategy.',
    email: SITE.email.label,
    subject: 'A&R · Merchant',
    respond: 'Business days',
  },
  {
    intent: 'Management',
    icon: '◇',
    desc: 'Brand partnerships, touring representation, strategic conversations, co-management structures.',
    email: SITE.email.label,
    subject: 'Management · Merchant',
    respond: 'Business days',
  },
  {
    intent: 'Fan Mail',
    icon: '◇',
    desc: 'Personal messages. Read by Merchant.',
    email: SITE.email.primary,
    subject: 'Fan Mail · Merchant',
    respond: 'When possible',
  },
]

export default function ContactPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Contact</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Contact.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: '56ch' }}>
            Route your message to the right inbox. Booking, press, and sync requests
            receive 48-hour responses.
          </p>
        </div>
      </div>

      <section className="sec" aria-labelledby="contact-options-h">
        <div className="sec-inner">
          <h2 id="contact-options-h" className="sr-only">Contact options</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
            {CONTACTS.map(({ intent, desc, email, subject, respond }) => (
              <a
                key={intent}
                href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
                className="reveal contact-card-link"
              >
                <div>
                  <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 10 }}>{intent}</span>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--fg-muted)', lineHeight: 1.6, flex: 1 }}>{desc}</p>
                </div>
                <div style={{ paddingTop: 12, borderTop: '1px solid var(--rule)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--accent)' }}>{email}</span>
                  <span style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fg-faint)' }}>{respond}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Anthera Music details */}
      <section className="sec sec-bg" aria-label="Label contact">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(24px, 4vw, 40px)' }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>Anthera Music</span>
              <h2 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500", fontSize: 'clamp(20px, 2.4vw, 28px)', letterSpacing: '-0.014em', margin: '0 0 14px', lineHeight: 1.15 }}>Label and management.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.7, margin: '0 0 16px' }}>
                Anthera Music handles label services, distribution coordination, sync clearance,
                brand partnerships, and booking representation. Regional touring representation
                is open for the 2026/2027 cycle.
              </p>
              <p style={{ margin: 0 }}>
                <a href={`mailto:${SITE.email.label}`} style={{ color: 'var(--accent)', fontSize: 14 }}>{SITE.email.label}</a>
              </p>
            </div>
            <div style={{ borderLeft: '1px solid var(--rule)', paddingLeft: 40, paddingTop: 'clamp(0px, 4vw, 0px)' }} className="contact-second-col">
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>Merchant · direct</span>
              <h2 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500", fontSize: 'clamp(20px, 2.4vw, 28px)', letterSpacing: '-0.014em', margin: '0 0 14px', lineHeight: 1.15 }}>Personal correspondence.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.7, margin: '0 0 16px' }}>
                Fan mail and direct personal correspondence.
              </p>
              <p style={{ margin: 0 }}>
                <a href={`mailto:${SITE.email.primary}`} style={{ color: 'var(--accent)', fontSize: 14 }}>{SITE.email.primary}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
