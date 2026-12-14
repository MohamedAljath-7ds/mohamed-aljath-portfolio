import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Layers, Sparkles, X } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { PROJECTS, type Project } from '../data/projects';

function StatusBadge({ project }: { project: Project }) {
  const wip = project.statusTone === 'wip';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
        wip
          ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
          : 'border-accent/30 bg-accent/10 text-accent'
      }`}
    >
      {wip ? <Clock size={12} /> : <CheckCircle2 size={12} />}
      {project.status}
    </span>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink-950/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} details`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-ink-700 bg-ink-900 p-6 sm:rounded-3xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-mist">{project.name}</h3>
            <p className="mt-1 text-sm text-mist-faint">{project.category}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="rounded-full border border-ink-600 p-2 text-mist-dim transition-colors hover:border-accent/40 hover:text-accent"
          >
            <X size={18} />
          </button>
        </div>

        <StatusBadge project={project} />

        <p className="mt-5 leading-relaxed text-mist-dim">{project.description}</p>

        <div className="mt-8">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-mist-faint">
            Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-ink-600 px-3 py-1 text-xs text-mist-dim"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-mist-faint">
            {project.statusTone === 'wip' ? 'Planned Capabilities' : 'Features'}
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-mist-dim">
                {project.statusTone === 'wip' ? (
                  <Clock size={15} className="mt-0.5 shrink-0 text-amber-400/70" />
                ) : (
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" />
                )}
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 rounded-xl border border-ink-700 bg-ink-850 p-4">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-mist-dim">
            <Sparkles size={15} className="mt-0.5 shrink-0 text-accent" />
            <span>
              <span className="font-medium text-mist">What this shows: </span>
              {project.highlight}
            </span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Things I've Built"
        intro="Projects where I designed the system, wrote the code, and shipped the result."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i}>
            <button
              onClick={() => setSelected(p)}
              className="card-surface group flex h-full w-full flex-col p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <StatusBadge project={p} />
                <Layers size={18} className="text-mist-faint transition-colors group-hover:text-accent" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-mist">{p.name}</h3>
              <p className="mt-1 text-sm text-mist-faint">{p.category}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-mist-dim">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-ink-800 px-2 py-0.5 font-mono text-[11px] text-mist-faint"
                  >
                    {t}
                  </span>
                ))}
                {p.tech.length > 4 && (
                  <span className="rounded-md bg-ink-800 px-2 py-0.5 font-mono text-[11px] text-mist-faint">
                    +{p.tech.length - 4}
                  </span>
                )}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                View case study
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
