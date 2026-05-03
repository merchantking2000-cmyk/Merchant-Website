'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useCallback } from 'react'
import { NAV_LINKS } from '@/data/site'

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const close = useCallback(() => {
    setOpen(false)
    document.body.style.overflow = ''
  }, [])

  const toggle = () => {
    if (open) {
      close()
    } else {
      setOpen(true)
      document.body.style.overflow = 'hidden'
    }
  }

  // Close on route change
  useEffect(() => {
    close()
  }, [pathname, close])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [close])

  return (
    <>
      <header className="topbar" role="banner">
        <Link href="/" className="topbar-logo" aria-label="Merchant — home">
          <span className="wordmark topbar-wordmark">Merchant</span>
        </Link>

        <nav className="topbar-nav" aria-label="Primary navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`topbar-link ${pathname === href ? 'topbar-link-active' : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link href="/signup" className="topbar-signup">
            Sign Up
          </Link>
        </nav>

        <button
          className="topbar-hamburger"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={toggle}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Contact line — visible in topbar on desktop */}
        <p className="topbar-contact">
          Booking · press · sync&nbsp;
          <a href="mailto:merchantking2000@gmail.com">
            merchantking2000@gmail.com
          </a>
        </p>
      </header>

      {/* Mobile nav overlay */}
      {open && (
        <div
          className="mobile-overlay"
          aria-hidden="true"
          onClick={close}
        />
      )}

      {/* Mobile nav sheet */}
      <nav
        id="mobile-nav"
        className={`mobile-nav ${open ? 'mobile-nav-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobile-nav-inner">
          <button
            className="mobile-nav-close"
            aria-label="Close navigation"
            onClick={close}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              width={20}
              height={20}
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <ul className="mobile-nav-list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`mobile-nav-link ${pathname === href ? 'mobile-nav-link-active' : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/signup" className="mobile-nav-link mobile-nav-signup">
                Sign Up
              </Link>
            </li>
          </ul>

          <div className="mobile-nav-footer">
            <p style={{ color: 'var(--fg-muted)', fontSize: '13px' }}>
              Booking · press · sync
              <br />
              <a
                href="mailto:merchantking2000@gmail.com"
                style={{ color: 'var(--accent)' }}
              >
                merchantking2000@gmail.com
              </a>
            </p>
          </div>
        </div>
      </nav>

      <style jsx>{`
        /* ── TOPBAR ── */
        .topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 30;
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 0 var(--gutter);
          height: 64px;
          background: rgba(5, 4, 3, 0.92);
          backdrop-filter: blur(20px) saturate(1.4);
          -webkit-backdrop-filter: blur(20px) saturate(1.4);
          border-bottom: 1px solid var(--rule);
        }

        .topbar-logo { flex-shrink: 0; }

        .topbar-wordmark {
          font-size: 22px;
          color: var(--paper);
          letter-spacing: 0.01em;
        }

        .topbar-nav {
          display: none;
          align-items: center;
          gap: 28px;
          margin-left: auto;
        }
        @media (min-width: 900px) {
          .topbar-nav { display: flex; }
        }

        .topbar-link {
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--fg-muted);
          transition: color 0.2s;
        }
        .topbar-link:hover,
        .topbar-link-active {
          color: var(--fg);
        }

        .topbar-signup {
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent);
          border: 1px solid var(--accent);
          padding: 8px 16px;
          border-radius: 100px;
          transition: all 0.2s;
        }
        .topbar-signup:hover {
          background: var(--accent);
          color: var(--ink);
        }

        .topbar-contact {
          display: none;
          font-size: 11px;
          color: var(--fg-faint);
          letter-spacing: 0.04em;
          flex-shrink: 0;
          margin: 0;
          margin-left: auto;
        }
        @media (min-width: 1200px) {
          .topbar-contact { display: block; }
          .topbar-nav { margin-left: 0; }
        }

        .topbar-hamburger {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--fg);
          border-radius: 8px;
          transition: background 0.15s;
          margin-left: auto;
        }
        .topbar-hamburger:hover { background: var(--bg-raised); }
        .topbar-hamburger svg { width: 22px; height: 22px; }
        @media (min-width: 900px) {
          .topbar-hamburger { display: none; }
        }

        /* ── MOBILE OVERLAY ── */
        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 39;
          background: rgba(5, 4, 3, 0.7);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }

        /* ── MOBILE NAV SHEET ── */
        .mobile-nav {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 40;
          width: min(360px, 100vw);
          background: var(--ink-raised);
          border-left: 1px solid var(--rule-strong);
          transform: translateX(100%);
          transition: transform 0.3s var(--ease-out);
          overflow-y: auto;
        }
        .mobile-nav-open {
          transform: translateX(0);
        }

        .mobile-nav-inner {
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: 24px;
        }

        .mobile-nav-close {
          align-self: flex-end;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          color: var(--fg-muted);
          transition: color 0.2s, background 0.2s;
          margin-bottom: 32px;
        }
        .mobile-nav-close:hover {
          color: var(--fg);
          background: rgba(255, 255, 255, 0.05);
        }

        .mobile-nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .mobile-nav-link {
          display: block;
          padding: 14px 16px;
          font-size: 15px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--fg-muted);
          border-radius: 10px;
          transition: all 0.15s;
        }
        .mobile-nav-link:hover,
        .mobile-nav-link-active {
          color: var(--fg);
          background: rgba(242, 234, 214, 0.06);
        }

        .mobile-nav-signup {
          color: var(--accent) !important;
          border: 1px solid rgba(212, 162, 76, 0.3);
          margin-top: 8px;
        }
        .mobile-nav-signup:hover {
          background: var(--gold-tint-strong) !important;
        }

        .mobile-nav-footer {
          padding-top: 24px;
          border-top: 1px solid var(--rule);
          margin-top: 24px;
        }
      `}</style>
    </>
  )
}
