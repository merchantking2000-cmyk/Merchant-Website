'use client'

import Link from 'next/link'
import { SOCIAL, SITE, NAV_LINKS } from '@/data/site'
import NewsletterForm from './NewsletterForm'

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">

        {/* Top row */}
        <div className="footer-top">
          <div className="footer-brand">
            <span className="wordmark footer-wordmark">Merchant</span>
            <p className="footer-tagline">
              Twenty-two years in. Arriving on time.
            </p>
            <div className="footer-socials">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>
              </a>
              <a href={SOCIAL.tiktok} target="_blank" rel="noopener" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 8.5a6.5 6.5 0 0 1-3.8-1.2v7.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.5a3.1 3.1 0 1 0 2.2 3v-12h2.5a4 4 0 0 0 3.8 3.5z"/></svg>
              </a>
              <a href={SOCIAL.youtube} target="_blank" rel="noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 7.5a3 3 0 0 0-2.1-2.1C18.6 5 12 5 12 5s-6.6 0-8.4.4A3 3 0 0 0 1.5 7.5C1.1 9.3 1.1 12 1.1 12s0 2.7.4 4.5a3 3 0 0 0 2.1 2.1C5.4 19 12 19 12 19s6.6 0 8.4-.4a3 3 0 0 0 2.1-2.1c.4-1.8.4-4.5.4-4.5s0-2.7-.4-4.5zM10 15.5v-7l5.5 3.5z"/></svg>
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h2.7l.4-3.1H13V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6a23.3 23.3 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7v3.1h2.6V22z"/></svg>
              </a>
              <a href={SOCIAL.spotify} target="_blank" rel="noopener" aria-label="Spotify">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.44c-.19.3-.6.39-.89.2-2.44-1.49-5.52-1.83-9.14-1-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.96-.9 7.36-.52 10.11 1.14.29.18.39.59.21.89zm1.23-2.73c-.23.38-.73.49-1.11.26-2.8-1.72-7.06-2.22-10.37-1.21-.41.12-.85-.11-.97-.52-.12-.41.11-.85.52-.97 3.78-1.15 8.48-.59 11.67 1.38.38.23.49.73.26 1.06zm.1-2.84c-3.36-2-8.9-2.18-12.1-1.21-.51.15-1.05-.14-1.2-.65-.15-.51.14-1.05.65-1.2 3.68-1.12 9.8-.9 13.67 1.4.46.27.61.86.34 1.32-.27.46-.86.6-1.36.34z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-nav">
            <div className="footer-col">
              <div className="footer-col-title">Navigate</div>
              <nav aria-label="Footer navigation">
                {NAV_LINKS.map(({ href, label }) => (
                  <Link key={href} href={href} className="footer-link">
                    {label}
                  </Link>
                ))}
                <Link href="/news" className="footer-link">News</Link>
              </nav>
            </div>

            <div className="footer-col">
              <div className="footer-col-title">Connect</div>
              <Link href="/support" className="footer-link">Fan Club</Link>
              <Link href="/signup" className="footer-link">Subscribe</Link>
              <a href={SOCIAL.ko_fi} target="_blank" rel="noopener" className="footer-link">Ko-fi</a>
              <a href={SOCIAL.patreon} target="_blank" rel="noopener" className="footer-link">Patreon</a>
              <a href={SOCIAL.discord} target="_blank" rel="noopener" className="footer-link">Discord</a>
            </div>

            <div className="footer-col">
              <div className="footer-col-title">Newsletter &amp; Booking</div>
              <p className="footer-muted">
                First listens. Tour announcements. Occasional notes from the studio.
              </p>
              <NewsletterForm id="footer" />
              <p className="footer-muted" style={{ marginTop: '16px', fontSize: '12px' }}>
                Booking · Press · Sync<br />
                <a href={`mailto:${SITE.email.primary}`} style={{ color: 'var(--accent)' }}>
                  {SITE.email.primary}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="footer-bottom">
          <p>
            © 2026 Merchant · Anthera Music · Distributed by ONErpm · ASCAP
          </p>
          <div className="footer-legal">
            <Link href="/terms">Terms of Use</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--ink-deep);
          border-top: 1px solid var(--rule);
        }
        .footer-inner {
          max-width: var(--max);
          margin: 0 auto;
          padding: clamp(56px, 8vw, 96px) var(--gutter) clamp(32px, 4vw, 48px);
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(40px, 6vw, 64px);
          margin-bottom: clamp(40px, 5vw, 64px);
          border-bottom: 1px solid var(--rule);
          padding-bottom: clamp(40px, 5vw, 64px);
        }
        @media (min-width: 900px) {
          .footer-top { grid-template-columns: 260px 1fr; }
        }

        .footer-brand { display: flex; flex-direction: column; gap: 16px; }
        .footer-wordmark { font-size: 28px; color: var(--paper); letter-spacing: 0.01em; }
        .footer-tagline {
          font-size: 13px;
          color: var(--fg-faint);
          letter-spacing: 0.06em;
          margin: 0;
          max-width: 24ch;
        }

        .footer-socials {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .footer-socials a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          color: var(--fg-muted);
          border: 1px solid var(--rule);
          border-radius: 8px;
          transition: all 0.2s;
        }
        .footer-socials a:hover { color: var(--fg); border-color: var(--fg-muted); }
        .footer-socials svg { width: 16px; height: 16px; }

        .footer-nav {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        @media (min-width: 600px) {
          .footer-nav { grid-template-columns: repeat(3, 1fr); }
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .footer-col-title {
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 8px;
        }
        .footer-link {
          font-size: 13.5px;
          color: var(--fg-muted);
          transition: color 0.15s;
          display: block;
          padding: 3px 0;
        }
        .footer-link:hover { color: var(--fg); }
        .footer-muted {
          font-size: 13px;
          color: var(--fg-faint);
          line-height: 1.55;
          margin: 0 0 12px;
        }

        .footer-bottom {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .footer-bottom p {
          font-size: 12px;
          color: var(--fg-faint);
          letter-spacing: 0.04em;
          margin: 0;
        }
        .footer-legal {
          display: flex;
          gap: 24px;
        }
        .footer-legal a {
          font-size: 12px;
          color: var(--fg-faint);
          letter-spacing: 0.04em;
          transition: color 0.15s;
        }
        .footer-legal a:hover { color: var(--fg-muted); }
      `}</style>
    </footer>
  )
}
