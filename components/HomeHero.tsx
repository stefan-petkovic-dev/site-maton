'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';

export default function HomeHero() {
  const reduce = useReducedMotion();
  const mk = (delay: number) =>
    reduce
      ? { initial: false }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
        };

  return (
    <section className="hero hero--editorial">
      <div className="hero-video-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline>
          <source src="/videos/video-1-hero-ambient-background-loop.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-inner">
        <motion.span className="hero-eyebrow" {...mk(0)}>
          AI Workflow Automation
        </motion.span>
        <motion.h1 className="hero-title" {...mk(0.08)}>
          Most automation tools <em>add</em> AI. We built around it.
        </motion.h1>
        <motion.p className="hero-subtitle" {...mk(0.16)}>
          Maton is an AI-first platform designed from the ground up for agents — connect your apps in clicks, describe your workflow in plain language, and let the AI handle the rest.
        </motion.p>
        <motion.ul className="hero-bullets" {...mk(0.24)}>
          <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Agent-native from day one, not retrofitted</li>
          <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> No code, no API keys, no developer required</li>
          <li><span className="icon-check"><Check size={12} aria-hidden="true" /></span> Start free as an individual, scale to a team workspace</li>
        </motion.ul>
        <motion.div className="hero-cta-row" {...mk(0.32)}>
          <motion.div whileHover={reduce ? undefined : { y: -3 }} whileTap={reduce ? undefined : { scale: 0.98 }}>
            <Link href="/#products" className="btn btn-primary btn-lg">
              Start Automating Free <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>
          <motion.div whileHover={reduce ? undefined : { y: -3 }} whileTap={reduce ? undefined : { scale: 0.98 }}>
            <Link href="/#features" className="btn btn-secondary btn-lg">
              See It in Action
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
