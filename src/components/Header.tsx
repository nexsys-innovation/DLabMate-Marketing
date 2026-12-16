'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/lib/site-config';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center shrink-0" aria-label="DLabMate Home">
          <Image
            src="/brand/dlabmate_logo.png"
            alt="DLabMate"
            width={200}
            height={200}
            className="object-cover object-center h-10 w-40"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`text-sm transition-colors ${
                isActive(link.href)
                  ? 'text-text-primary font-semibold'
                  : 'text-text-muted hover:text-text-primary font-medium'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a href={siteConfig.appUrl} className="text-sm font-medium text-text-muted hover:text-text-primary transition-colors">
            Log In
          </a>
          <Link
            href="/demo"
            className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-deep transition-colors"
          >
            Request a Demo
          </Link>
        </div>

        <button
          className="lg:hidden w-10 h-10 -mr-2 flex items-center justify-center rounded-lg text-text-primary hover:bg-surface-alt"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-ink/30 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
          <div className="fixed top-0 right-0 bottom-0 w-[min(320px,85vw)] bg-white z-50 lg:hidden border-l border-border animate-slide-in-right">
            <div className="p-5 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <Image
                  src="/brand/dlabmate_logo.png"
                  alt="DLabMate"
                  width={160}
                  height={160}
                  className="object-cover object-center h-10 w-40"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 -mr-2 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary"
                  aria-label="Close menu"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div className="flex-1">
              <nav className="flex flex-col divide-y divide-border border-y border-border" aria-label="Mobile navigation">
                {siteConfig.navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`py-3.5 text-base ${
                      isActive(link.href) ? 'font-semibold text-primary' : 'font-medium text-text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              </div>
              <div className="flex flex-col gap-3 pt-6">
                <Link
                  href="/demo"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 text-center text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-deep"
                >
                  Request a Demo
                </Link>
                <a
                  href={siteConfig.appUrl}
                  className="w-full py-3 text-center text-sm font-semibold text-text-primary border border-border rounded-lg"
                >
                  Log In
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
