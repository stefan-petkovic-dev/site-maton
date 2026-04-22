'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', href: '/' },
  { name: 'Work', href: '/#work' },
  { name: 'Products', href: '/#products' },
  { name: 'Pricing', href: '/#pricing' },
  { name: 'Services', href: '/#services' },
  { name: 'Features', href: '/#features' },
  { name: 'Docs', href: '/#docs' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  const drawer = (
    <>
      <div
        className="nav-drawer-backdrop"
        data-open={open ? 'true' : 'false'}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-nav-drawer"
        className="nav-drawer"
        data-open={open ? 'true' : 'false'}
        aria-label="Mobile navigation"
        aria-hidden={open ? 'false' : 'true'}
      >
        <button
          type="button"
          className="nav-drawer-close"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        >
          <X size={20} aria-hidden="true" />
        </button>
        {NAV_ITEMS.map(item => (
          <Link
            key={item.name}
            href={item.href}
            className="nav-drawer-link"
            onClick={() => setOpen(false)}
          >
            {item.name}
          </Link>
        ))}
        <Link
          href="/#products"
          className="btn btn-primary nav-drawer-cta"
          onClick={() => setOpen(false)}
        >
          Start Free
        </Link>
      </aside>
    </>
  );

  return (
    <div className="nav-wrap">
      <div className="nav-inner">
        <span className="nav-logo" data-logo-tint="unknown">
          <Link href="/" aria-label="Maton home">
            <img src="/images/logo/001_zprabfp7xkhnnh5ntrjcbw4fpc.png" alt="Maton" />
          </Link>
        </span>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map(item => (
            <Link key={item.name} href={item.href} className="nav-link">
              {item.name}
            </Link>
          ))}
        </nav>

        <Link href="/#products" className="btn btn-primary nav-cta">
          Start Free
        </Link>

        <button
          type="button"
          className="nav-hamburger"
          aria-label="Open navigation"
          aria-controls="mobile-nav-drawer"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
      {mounted ? createPortal(drawer, document.body) : null}
    </div>
  );
}
