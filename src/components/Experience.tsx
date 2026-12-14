import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { EXPERIENCE } from '../data/experience';
import { experienceTime, joinedLabel } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Professional Experience"
        title="Where I've Worked"
        intro="Real enterprise engineering work — backend development, security, and production systems in healthcare software."
      />

      <Reveal>
        <div className="card-surface overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-ink-700/60 bg-ink-850/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-ink-600 bg-ink-800 p-3 text-accent">
                <Building2 size={22} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-mist">
                  {EXPERIENCE.role}
                </h3>
                <p className="mt-0.5 text-sm text-mist-dim">
                  {EXPERIENCE.company} · {EXPERIENCE.domain}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3 pl-14 sm:pl-0">
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                {joinedLabel()} — Present
              </span>
              <span className="font-mono text-xs text-mist-faint">{experienceTime()}</span>
            </div>
          </div>

          <p className="border-b border-ink-700/60 p-6 text-mist-dim sm:p-8">
            {EXPERIENCE.summary}
          </p>

          <ol className="relative space-y-0 p-6 sm:p-8">
            {EXPERIENCE.contributions.map((c, i) => (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="relative flex gap-5 pb-8 last:pb-0"
              >
                {/* timeline spine */}
                <div className="relative flex w-4 shrink-0 justify-center">
                  {i < EXPERIENCE.contributions.length - 1 && (
                    <span className="absolute top-5 h-full w-px bg-ink-700" aria-hidden="true" />
                  )}
                  <span
                    className="relative z-10 mt-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-ink-950"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-medium text-mist">{c.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-mist-dim">{c.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-ink-800 px-2 py-0.5 font-mono text-[11px] text-mist-faint"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="border-t border-ink-700/60 p-6 sm:p-8">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-mist-faint">
              Technical Environment
            </p>
            <div className="flex flex-wrap gap-2">
              {EXPERIENCE.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-ink-600 px-3 py-1 text-xs text-mist-dim transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
