import type { Metadata } from 'next';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ClientEnhancements from '../components/ClientEnhancements';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.maton.ai'),
  title: {
    default: 'AI Workflow Automation — Connect Any App | Maton',
    template: '%s | Maton',
  },
  description:
    'Connect your apps to AI in minutes and automate the work slowing your team down. Flexible plans for individuals and growing teams. Start free.',
  openGraph: {
    title: 'AI Workflow Automation — Connect Any App | Maton',
    description:
      'Connect your apps to AI in minutes and automate the work slowing your team down. Flexible plans for individuals and growing teams. Start free.',
    url: 'https://www.maton.ai',
    siteName: 'Maton',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Workflow Automation — Connect Any App | Maton',
    description:
      'Connect your apps to AI in minutes and automate the work slowing your team down. Flexible plans for individuals and growing teams. Start free.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header>
          <Nav />
        </header>
        <main id="main">{children}</main>
        <Footer />
        <ClientEnhancements />
      </body>
    </html>
  );
}
