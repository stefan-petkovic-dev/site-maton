import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'A full index of the pages and sections on maton.ai.',
};

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/#work' },
  { label: 'Products', href: '/#products' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Services', href: '/#services' },
  { label: 'Features', href: '/#features' },
  { label: 'Docs', href: '/#docs' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export default function SitemapPage() {
  return (
    <article className="section">
      <div className="container">
        <div className="section-head section-head--left">
          <span className="section-eyebrow">Sitemap</span>
          <h1>All pages on maton.ai</h1>
          <p>A full index of the pages and key sections on this site.</p>
        </div>
        <ul className="sitemap-list">
          {LINKS.map(link => (
            <li key={link.href}>
              <Link href={link.href} aria-label={link.label}>
                <span>{link.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
