import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: "The page you're looking for doesn't exist or has moved.",
};

export default function NotFound() {
  return (
    <section className="notfound">
      <div>
        <div className="notfound-code">404</div>
        <h1>This page doesn&apos;t exist</h1>
        <p style={{ color: 'var(--color-neutral-700)', maxWidth: 480, margin: '0 auto 24px' }}>
          The page you&apos;re looking for may have moved, or never existed in the first place.
        </p>
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>
      </div>
    </section>
  );
}
