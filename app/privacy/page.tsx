import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Maton collects, uses, and protects the information you share with our AI workflow automation platform.',
};

export default function PrivacyPage() {
  return (
    <article className="section">
      <div className="container">
        <div className="prose">
          <h1>Privacy Policy</h1>
          <p><em>Last updated: April 22, 2026</em></p>

          <p>
            This privacy policy explains how Maton (&ldquo;Maton&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and protects information
            when you use our AI workflow automation platform at <a href="https://www.maton.ai">www.maton.ai</a>.
          </p>

          <h2>Information we collect</h2>
          <p>We collect the minimum information needed to operate Maton:</p>
          <ul>
            <li><strong>Account information</strong> — email address and the credentials you use to sign in.</li>
            <li><strong>Workflow data</strong> — the app connections, workflow descriptions, and configurations you create.</li>
            <li><strong>Execution data</strong> — the payloads your workflows pass through Maton in order to perform their configured actions.</li>
            <li><strong>Usage data</strong> — basic product analytics (pages viewed, actions taken) to help us improve the service.</li>
          </ul>

          <h2>How we use your data</h2>
          <p>
            Your data passes through Maton only to execute your automations. It is never sold or shared with third parties.
            Specifically, we use it to:
          </p>
          <ul>
            <li>Run the workflows you build across your connected apps.</li>
            <li>Provide account support and answer questions you send us.</li>
            <li>Improve product reliability and detect abuse.</li>
          </ul>

          <h2>Third-party integrations</h2>
          <p>
            When you connect an app (Gmail, Slack, Notion, HubSpot, etc.), we rely on the app&apos;s authentication
            and use only the scopes you grant. You can disconnect any integration at any time from your account settings.
          </p>

          <h2>Data retention</h2>
          <p>
            We retain account and workflow data for as long as your account is active. You can delete your account at any time,
            which removes your workflow configurations and connected app credentials from our systems.
          </p>

          <h2>Security</h2>
          <p>
            We use industry-standard encryption for data in transit and at rest and restrict production access to the
            engineers who need it to operate the service.
          </p>

          <h2>Your rights</h2>
          <p>
            You can request access to, correction of, or deletion of your personal data at any time by emailing
            <a href="mailto:support@maton.ai"> support@maton.ai</a>.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy? Email <a href="mailto:support@maton.ai">support@maton.ai</a>.
          </p>
        </div>
        <div style={{marginTop:'2rem'}}>
          <a href="/" className="btn btn-primary" style={{display:'inline-block',padding:'0.75rem 1.5rem',background:'var(--color-primary,#6366f1)',color:'#fff',borderRadius:'0.5rem',textDecoration:'none',fontWeight:600}}>Back to Home</a>
        </div>
      </div>
    </article>
  );
}
