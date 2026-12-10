'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import Button from '@/components/ui/Button';

interface HeaderProps {
  onOpenApply?: () => void;
}

export default function Header({
  onOpenApply,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Advantage', href: '/#advantage' },
    { label: 'Portfolio', href: '/#portfolio' },
    { label: 'Our Process', href: '/#process' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Founder', href: '/#founder' },
    { label: 'Blog', href: '/blog' },
  ];

  const openApply = () => {
    if (onOpenApply) {
      onOpenApply();
      return;
    }
    window.location.assign('/#apply');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-cv-page/90 backdrop-blur-xl border-b border-cv-border-subtle py-3 sm:py-3.5 shadow-[var(--cv-header-shadow)] dark:shadow-2xl dark:shadow-black/40'
          : 'bg-transparent py-3.5 sm:py-5 border-b border-cv-border-subtle/60'
      }`}
    >
      <div className="site-wrap flex items-center justify-between gap-2 sm:gap-3">
        <Link
          href="/"
          className="flex items-center shrink-0 group"
          aria-label="CodeVentures Home"
        >
          <Image
            src="/assets/logos/codeventures-wordmark.png"
            alt="CodeVentures — Proven Technical CoFounder"
            width={660}
            height={142}
            priority
            className="brand-logo h-7 sm:h-8 xl:h-10 w-auto transition-[filter] duration-300"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-cv-nav border border-cv-border-subtle rounded-full px-2 xl:px-3.5 py-1.5 backdrop-blur-md">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-xs xl:text-sm font-medium text-cv-fg-muted hover:text-cv-fg px-2 xl:px-3 py-1.5 rounded-full hover:bg-cv-border-subtle transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 xl:gap-3 shrink-0">
          <ThemeToggle className="hidden sm:inline-flex" />

          <div className="hidden sm:flex items-center shrink-0">
            <Button onClick={openApply} size="sm">
              Build With Us
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 -mr-1 text-cv-fg-muted hover:text-cv-fg focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full bg-cv-page/98 border-b border-cv-border-subtle backdrop-blur-2xl px-6 py-5 max-h-[calc(100svh-4.5rem)] overflow-y-auto transition-all duration-300 shadow-2xl">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between pb-3 border-b border-cv-border-subtle sm:hidden">
              <span className="text-sm font-medium text-cv-fg-muted">Theme</span>
              <ThemeToggle showLabel />
            </div>

            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-cv-fg-muted hover:text-emerald-500 py-2.5 border-b border-cv-border-subtle transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <Button
              className="mt-4 w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                openApply();
              }}
            >
              Build With Us
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
