import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand" data-logo-tint="unknown">
              <img src="/images/logo/001_zprabfp7xkhnnh5ntrjcbw4fpc.png" alt="Maton" />
            </div>
            <p className="footer-tagline">
              AI-first workflow automation. Connect your apps in clicks, describe
              workflows in plain language, and let the AI handle the rest.
            </p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><Link href="/#features" className="footer-link">Features</Link></li>
              <li><Link href="/#products" className="footer-link">Products</Link></li>
              <li><Link href="/#pricing" className="footer-link">Pricing</Link></li>
              <li><Link href="/#services" className="footer-link">Services</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/#work" className="footer-link">Work</Link></li>
              <li><Link href="/#docs" className="footer-link">Docs</Link></li>
              <li><a href="mailto:support@maton.ai" className="footer-link">support@maton.ai</a></li>
              <li><a href="https://github.com/maton-ai" className="footer-link" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><Link href="/privacy" className="footer-link">Privacy</Link></li>
              <li><Link href="/terms" className="footer-link">Terms</Link></li>
              <li><Link href="/sitemap-page" className="footer-link">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Maton. All rights reserved.</p>
          <div className="footer-legal">
            <Link href="/privacy" className="footer-link">Privacy</Link>
            <Link href="/terms" className="footer-link">Terms</Link>
            <Link href="/sitemap-page" className="footer-link">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
