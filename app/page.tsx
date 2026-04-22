import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Zap, Plug, Users, Workflow, Layers, Sparkles } from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import FaqAccordion from '../components/FaqAccordion';
import LogoMarquee from '../components/LogoMarquee';
import HomeHero from '../components/HomeHero';
import MotionCard from '../components/MotionCard';

export const metadata: Metadata = {
  title: 'AI Workflow Automation — Connect Any App | Maton',
  description:
    'Connect your apps to AI in minutes and automate the work slowing your team down. Flexible plans for individuals and growing teams. Start free.',
};

const FAQ_ITEMS = [
  {
    question: 'Do I need to know how to code to use Maton?',
    answer:
      "No. Maton is designed for non-developers. You connect apps through a guided setup and describe what you want to automate in plain language — the AI handles the logic. Custom configurations are available if you want them, but they're never required.",
  },
  {
    question: 'Which apps does Maton support?',
    answer:
      "Maton connects AI agents to a growing library of SaaS tools. Visit the Integrations page to browse what's available and find the apps your team uses most.",
  },
  {
    question: 'What happens to my data when it passes through Maton?',
    answer:
      'Your data passes through Maton only to execute your automations. It is never sold or shared with third parties.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes. You can get started and build your first automations without a credit card. Plans scale as your workflows grow in complexity — visit the pricing page for a full breakdown.',
  },
  {
    question: 'How is Maton different from other automation tools?',
    answer:
      "Most automation tools are built for humans configuring a static workflow through a UI. Maton is built for AI agents as the actor — the AI itself decides when and how to invoke actions across your apps. That means your automations can respond to context instead of just following a fixed sequence of steps. It's a fundamentally different architecture.",
  },
  {
    question: 'Can I use Maton across my whole team?',
    answer:
      "Yes. Team plans include multi-user workspaces so you can collaborate on workflows, share automations, and control who has access to what. Start as an individual and add your team when you're ready.",
  },
  {
    question: 'What if an automation breaks — do I have to fix it manually?',
    answer:
      "Maton surfaces errors when they happen so you can see exactly what went wrong and address it quickly. You're not left guessing why something stopped working or digging through logs to find out.",
  },
];

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Maton',
  url: 'https://www.maton.ai/',
  email: 'support@maton.ai',
  description:
    'AI workflow automation platform built for AI agents. Connect your SaaS apps in a few clicks and automate complex workflows without writing code.',
  sameAs: ['https://github.com/maton-ai'],
};

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Maton',
  url: 'https://www.maton.ai/',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'AI-first workflow automation platform that connects AI agents to SaaS apps. Build no-code automations in plain language — no developer required.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description:
      'Free plan available. Paid plans for individuals and teams scale with workflow complexity.',
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <HomeHero />

      {/* SECTION 2 — Trust bar */}
      <MotionReveal as="section" className="trust-bar" id="work">
        <div className="container">
          <div className="trust-bar-head">
            <h2>The app automation platform built for AI agents</h2>
          </div>
          <div className="trust-badges">
            <div className="trust-badge"><span className="icon-chip icon-chip--accent"><Check size={18} aria-hidden="true" /></span>No code required</div>
            <div className="trust-badge"><span className="icon-chip icon-chip--accent"><Sparkles size={18} aria-hidden="true" /></span>Agent-native from day one</div>
            <div className="trust-badge"><span className="icon-chip icon-chip--accent"><Zap size={18} aria-hidden="true" /></span>Free plan to start</div>
            <div className="trust-badge"><span className="icon-chip icon-chip--accent"><Users size={18} aria-hidden="true" /></span>Works for individuals and teams</div>
          </div>
          <div style={{ marginTop: 48, overflow: 'hidden' }}>
            <LogoMarquee ariaLabel="Apps Maton connects to" pauseOnHover>
              <div className="logo-marquee-item"><span className="logo-marquee-item-text">Gmail</span></div>
              <div className="logo-marquee-item"><span className="logo-marquee-item-text">Slack</span></div>
              <div className="logo-marquee-item"><span className="logo-marquee-item-text">Notion</span></div>
              <div className="logo-marquee-item"><span className="logo-marquee-item-text">HubSpot</span></div>
              <div className="logo-marquee-item"><span className="logo-marquee-item-text">Google Sheets</span></div>
              <div className="logo-marquee-item"><span className="logo-marquee-item-text">Salesforce</span></div>
            </LogoMarquee>
          </div>
        </div>
      </MotionReveal>

      {/* SECTION 3 — Core value proposition (3 pillars) */}
      <MotionReveal as="section" className="section section--overlay-glow" id="products">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Why It Matters</span>
            <h2>Stop switching apps. Start automating workflows that actually work.</h2>
            <p>
              Maton is an AI-first automation platform that connects your apps in clicks, not code. You describe what you want to automate. The AI handles the rest.
            </p>
          </div>
          <div className="pillars-grid">
            <MotionCard className="pillar-card">
              <span className="icon-chip icon-chip--lg icon-chip--accent pillar-card-icon"><Plug size={28} aria-hidden="true" /></span>
              <h3>Connect</h3>
              <p>One-click access to the apps your team already uses. Everything you need is already here.</p>
            </MotionCard>
            <MotionCard className="pillar-card">
              <div className="pillar-card-media">
                <video autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1}>
                  <source src="/videos/video-2-workflow-automation-pulse.mp4" type="video/mp4" />
                </video>
              </div>
              <span className="icon-chip icon-chip--lg icon-chip--accent pillar-card-icon"><Workflow size={28} aria-hidden="true" /></span>
              <h3>Automate</h3>
              <p>Describe the workflow in plain language. AI configures the logic and builds it with you — no diagramming, no guesswork.</p>
            </MotionCard>
            <MotionCard className="pillar-card">
              <span className="icon-chip icon-chip--lg icon-chip--accent pillar-card-icon"><Layers size={28} aria-hidden="true" /></span>
              <h3>Scale</h3>
              <p>Start free as an individual. Move into a team plan when you're ready to collaborate — no migration, no starting over.</p>
            </MotionCard>
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link href="/#pricing" className="btn btn-primary">
              Start Automating Free <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </MotionReveal>

      {/* SECTION 4 — Features overview */}
      <MotionReveal as="section" className="section" id="features" style={{ background: 'var(--color-neutral-50)' }}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">What Maton Does</span>
            <h2>Automation that grows with you — from solo to team</h2>
          </div>
          <div className="features-grid">
            <MotionCard className="feature-card">
              <span className="icon-chip icon-chip--accent"><Sparkles size={20} aria-hidden="true" /></span>
              <h3>AI Workflow Builder</h3>
              <p>Tell the AI what you want to happen, in plain language. It builds the workflow logic for you. No code, no confusion, no developer in the loop.</p>
              <Link href="/#products" className="feature-card-link">Start building <ArrowRight size={14} aria-hidden="true" /></Link>
            </MotionCard>
            <MotionCard className="feature-card">
              <div className="feature-card-media">
                <video autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1}>
                  <source src="/videos/video-3-app-integrations-connect.mp4" type="video/mp4" />
                </video>
              </div>
              <span className="icon-chip icon-chip--accent"><Plug size={20} aria-hidden="true" /></span>
              <h3>App Integrations</h3>
              <p>Connect the tools your team already relies on. Maton's integration library lets you start automating without rebuilding your stack or learning new platforms.</p>
              <Link href="/#products" className="feature-card-link">Browse integrations <ArrowRight size={14} aria-hidden="true" /></Link>
            </MotionCard>
            <MotionCard className="feature-card">
              <span className="icon-chip icon-chip--accent"><Users size={20} aria-hidden="true" /></span>
              <h3>Flexible Plans for Every Scale</h3>
              <p>Start free as an individual. Upgrade to a team workspace when you need to collaborate, share workflows, or bring the rest of your team in.</p>
              <Link href="/#pricing" className="feature-card-link">View pricing <ArrowRight size={14} aria-hidden="true" /></Link>
            </MotionCard>
          </div>
        </div>
      </MotionReveal>

      {/* SECTION 5 — How it works */}
      <MotionReveal as="section" className="section section--overlay-grid" id="services">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">How It Works</span>
            <h2>Set up your first automation in 3 steps</h2>
            <p>
              Most automation tools front-load the complexity. Maton puts AI in front so you get a working workflow first — then you can go as deep as you want from there.
            </p>
          </div>
          <div className="steps-rail">
            <MotionReveal as="div" className="step-item" delay={0}>
              <div className="step-number">1</div>
              <h3>Connect</h3>
              <p>Choose the apps you want to automate across. One-click authentication — no API keys, no documentation rabbit holes, no developer handoff required.</p>
            </MotionReveal>
            <MotionReveal as="div" className="step-item" delay={0.1}>
              <div className="step-number">2</div>
              <h3>Describe</h3>
              <p>Tell the AI what you want to happen, in plain language. It suggests the workflow, builds the logic, and shows you exactly what it will do before you activate it.</p>
              <div className="step-media">
                <video autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1}>
                  <source src="/videos/video-4-describe-step-natural-language-input.mp4" type="video/mp4" />
                </video>
              </div>
            </MotionReveal>
            <MotionReveal as="div" className="step-item" delay={0.2}>
              <div className="step-number">3</div>
              <h3>Run</h3>
              <p>Activate the automation and let it work in the background. Come back to review, adjust, or add new workflows whenever you need to.</p>
              <div className="step-media">
                <video autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1}>
                  <source src="/videos/video-5-automation-running-in-background.mp4" type="video/mp4" />
                </video>
              </div>
            </MotionReveal>
          </div>
          <div style={{ textAlign: 'center', marginTop: 64 }}>
            <Link href="/#products" className="btn btn-primary">
              Start Automating Free <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </MotionReveal>

      {/* SECTION 6 — Why Maton */}
      <MotionReveal as="section" className="section" id="pricing" style={{ background: 'var(--color-neutral-50)' }}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">How We're Different</span>
            <h2>Why teams choose Maton over every other automation tool</h2>
          </div>
          <div>
            <MotionReveal as="div" className="diff-part" delay={0}>
              <div>
                <h3>You've tried automation tools before. They were too complicated.</h3>
                <p>Other platforms were built for developers first. Getting started meant reading documentation for an hour, filing an IT ticket, or hiring a consultant to build what you actually wanted.</p>
                <p><strong>Maton is designed for the person who wants the outcome</strong> — not the engineer who builds the pipeline.</p>
              </div>
              <ul>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Set up in minutes, not weeks</li>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> AI guides you through workflow creation — describe it, don't diagram it</li>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> No API keys or developer handoffs required</li>
              </ul>
            </MotionReveal>

            <MotionReveal as="div" className="diff-part" delay={0.08}>
              <div>
                <h3>You need automation that saves real time — not just moves work around.</h3>
                <p>Automations that create new maintenance overhead aren't solving the problem. Maton runs in the background reliably and surfaces errors before they cascade into bigger ones.</p>
              </div>
              <ul>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Workflows run automatically without constant monitoring</li>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> See exactly what happened on every automation run</li>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Fix issues quickly without digging through logs</li>
              </ul>
            </MotionReveal>

            <MotionReveal as="div" className="diff-part" delay={0.16}>
              <div>
                <h3>You need a platform that grows as your workflows get more complex.</h3>
                <p>Individual plans that can't grow into team plans force you to start over the moment your needs change. Maton is built to scale from your first automation to your hundredth — across one person or an entire team.</p>
              </div>
              <ul>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Solo plans that upgrade seamlessly to team workspaces</li>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Role-based controls so the right people manage the right automations</li>
                <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> AI capabilities that deepen as your workflow library grows</li>
              </ul>
            </MotionReveal>
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link href="/#products" className="btn btn-primary">
              Start Automating Free <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </MotionReveal>

      {/* SECTION 7 — FAQ */}
      <MotionReveal as="section" className="section section--overlay-orb" id="docs">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="section-eyebrow">Common Questions</span>
            <h2>Straight answers to the questions we hear most</h2>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
          <p style={{ textAlign: 'center', marginTop: 40, color: 'var(--color-neutral-700)' }}>
            Have a question we didn't answer?{' '}
            <a href="mailto:support@maton.ai" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Email us at support@maton.ai</a>
            {' '}— we'll get back to you fast.
          </p>
        </div>
      </MotionReveal>

      {/* SECTION 8 — Final CTA */}
      <MotionReveal as="section" className="final-cta">
        <div className="final-cta-video-bg" aria-hidden="true">
          <video autoPlay muted loop playsInline tabIndex={-1}>
            <source src="/videos/video-6-final-cta-section-background-pulse.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="final-cta-inner">
          <span className="section-eyebrow">Get Started</span>
          <h2>Your first automation is 5 minutes away</h2>
          <p>Create a free account, connect your first app, and build your first workflow — no credit card required.</p>
          <ol className="final-cta-list">
            <li><span className="final-cta-number">1</span> Create your free Maton account</li>
            <li><span className="final-cta-number">2</span> Connect your first app in about 60 seconds</li>
            <li><span className="final-cta-number">3</span> Describe what you want to automate — AI builds the workflow with you</li>
          </ol>
          <Link href="/#products" className="btn btn-on-dark btn-lg">
            Start Automating Free <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <p className="final-cta-trust">No credit card required. Cancel anytime. Your data is never sold or shared.</p>
        </div>
      </MotionReveal>

      {/* Secondary CTA */}
      <MotionReveal as="section" className="secondary-cta">
        <div className="container">
          <span className="section-eyebrow">Not ready yet?</span>
          <h2>See it before you commit</h2>
          <p>Watch how Maton handles AI workflow automation from connection to execution — no signup required.</p>
          <Link href="/#features" className="btn btn-secondary btn-lg">
            See It in Action <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </MotionReveal>
    </>
  );
}