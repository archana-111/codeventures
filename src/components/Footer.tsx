import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const SOCIAL_LINKS = [
  {
    label: 'CodeVentures on X',
    href: 'https://x.com/code_ventures',
    icon: XLogo,
  },
  {
    label: 'CodeVentures on Facebook',
    href: 'https://www.facebook.com/codeventures',
    icon: FacebookLogo,
  },
  {
    label: 'CodeVentures on Instagram',
    href: 'https://www.instagram.com/codeventures_forstartup',
    icon: InstagramLogo,
  },
  {
    label: 'CodeVentures on LinkedIn',
    href: 'https://www.linkedin.com/company/codeventurescom',
    icon: LinkedInLogo,
  },
];

const LEGAL_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Investors', href: '/#founder' },
  { label: 'Terms', href: '/#faq' },
  { label: 'Privacy', href: '/#faq' },
];

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.724-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07C2 17.1 5.66 21.24 10.44 22v-6.99H7.9v-2.94h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.94h-2.34V22C18.34 21.24 22 17.1 22 12.07z" />
    </svg>
  );
}

function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-0 overflow-hidden">
      <div className="footer-check-bg" aria-hidden="true" />
      <div className="footer-contact-band relative border-t border-cv-border-subtle">
        <div className="site-wrap py-12 sm:py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-16">
            <div className="flex flex-col items-center lg:items-start gap-6">
              <Link href="/" aria-label="CodeVentures Home">
                <Image
                  src="/assets/logos/codeventures-wordmark.png"
                  alt="CodeVentures — Proven Technical CoFounder"
                  width={660}
                  height={142}
                  className="brand-logo h-8 sm:h-9 lg:h-10 w-auto max-w-[min(100%,16rem)] transition-[filter,opacity] duration-300 hover:opacity-80"
                />
              </Link>
              <ul className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="footer-social-btn border-cv-fg text-cv-fg hover:bg-cv-fg hover:text-cv-elevated"
                    >
                      <Icon className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 text-center lg:text-left text-sm sm:text-[15px] leading-relaxed text-cv-fg-muted lg:flex-1 lg:max-w-3xl">
              <p>
                1020 Milwaukee Ave, #245
                <br />
                Deerfield, IL – 60015
              </p>
              <p>
                <a
                  href="mailto:hello@codeventures.com"
                  className="hover:text-cv-fg transition-colors"
                >
                  hello@codeventures.com
                </a>
              </p>
              <p>
                <a href="tel:3124236728" className="hover:text-cv-fg transition-colors">
                  (312) 423-6728
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-legal-bar relative border-t border-cv-border">
        <div className="site-wrap py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-cv-fg-muted">
            © Copyright <span className="font-semibold text-cv-fg">CodeVentures</span>
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="footer-legal-link text-cv-fg hover:opacity-70">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
