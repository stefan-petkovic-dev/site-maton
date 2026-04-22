import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of Maton, the AI-first workflow automation platform.',
};

export default function TermsPage() {
  return (
    <article className="section">
      <div className="container">
        <div className="prose">
          <h1>Terms of Service</h1>
          <p><em>Last updated: April 22, 2026</em></p>

          <p>
            These terms govern your use of Maton (&ldquo;Maton&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, the &ldquo;Service&rdquo;),
            accessible at <a href="https://www.maton.ai">www.maton.ai</a>. By creating an account or using the Service you agree to these terms.
          </p>

          <h2>1. Using the Service</h2>
          <p>
            You&apos;re responsible for the workflows you create, the third-party apps you connect, and the content that
            passes through them. Don&apos;t use Maton to break the law or to violate another service&apos;s terms.
          </p>

          <h2>2. Accounts</h2>
          <p>
            You need an account to use most of Maton. Keep your credentials secure — you&apos;re responsible for activity
            performed under your account.
          </p>

          <h2>3. Plans and billing</h2>
          <p>
            Maton offers a free plan and paid plans for individuals and teams. Paid plans renew automatically at the end
            of each billing period unless cancelled. Cancel anytime from your account settings.
          </p>

          <h2>4. Acceptable use</h2>
          <ul>
            <li>Don&apos;t abuse integrations or use Maton to send spam.</li>
            <li>Don&apos;t try to reverse-engineer or disrupt the Service.</li>
            <li>Don&apos;t upload malware or use Maton to transmit it to third parties.</li>
          </ul>

          <h2>5. Intellectual property</h2>
          <p>
            Maton&apos;s software, interface, and documentation are our property. Your workflows and the data that passes
            through them remain yours.
          </p>

          <h2>6. Warranty and liability</h2>
          <p>
            Maton is provided &ldquo;as is&rdquo;. To the extent permitted by law, we disclaim implied warranties and are not
            liable for indirect damages. Our aggregate liability for any claim is limited to the amount you paid us in the
            12 months preceding the claim.
          </p>

          <h2>7. Termination</h2>
          <p>
            You can stop using Maton at any time. We may suspend or terminate accounts that violate these terms.
          </p>

          <h2>8. Changes</h2>
          <p>
            We may update these terms from time to time. We&apos;ll notify users of material changes by email or in-product.
          </p>

          <h2>9. Contact</h2>
          <p>
            Questions? Email <a href="mailto:support@maton.ai">support@maton.ai</a>.
          </p>
        </div>
        <div style={{marginTop: '2rem'}}>
          <a href="/" className="btn btn-primary" style={{display: 'inline-block'}}>Back to Home</a>
        </div>
      </div>
    </article>
  );
}
