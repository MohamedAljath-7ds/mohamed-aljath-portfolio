import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Reveal, SectionHeading } from './ui';
import { CASE_STUDIES, type CaseStudy } from '../data/caseStudies';

function CaseStudyCard({ cs, index }: { cs: CaseStudy; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index}>
      <div className="card-surface overflow-hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-ink-850/60 sm:p-7"
        >
          <div className="flex items-center gap-5">
            <span className="font-mono text-sm text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-lg font-semibold text-mist sm:text-xl">
              {cs.title}
            </h3>
          </div>
          <ChevronDown
            size={20}
            className={`shrink-0 text-mist-faint transition-transform duration-300 ${
              open ? 'rotate-180 text-accent' : ''
            }`}
          />
        </button>

        <motion.div
          initial={false}
          animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="space-y-6 border-t border-ink-700/60 p-6 sm:p-7">
            <div>
              <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-faint">
                The Problem
              </p>
              <p className="text-sm leading-relaxed text-mist-dim">{cs.problem}</p>
            </div>
            <div>
              <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-faint">
                Why It Mattered
              </p>
              <p className="text-sm leading-relaxed text-mist-dim">{cs.whyItMattered}</p>
            </div>
            <div>
              <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-faint">
                My Contribution
              </p>
              <p className="text-sm leading-relaxed text-mist-dim">{cs.contribution}</p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-faint">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {cs.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-ink-800 px-2 py-0.5 font-mono text-[11px] text-mist-faint"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border-l-2 border-accent bg-ink-850 p-4">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                Lesson Learned
              </p>
              <p className="text-sm italic leading-relaxed text-mist-dim">{cs.lesson}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Reveal>
  );
}

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Engineering Beyond Code"
        title="How I Think Through Problems"
        intro="Real technical work from enterprise engineering — the problem, the contribution, and what it taught me."
      />
      <div className="space-y-4">
        {CASE_STUDIES.map((cs, i) => (
          <CaseStudyCard key={cs.id} cs={cs} index={i} />
        ))}
      </div>
    </section>
  );
}
