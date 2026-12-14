import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Subtle animated backdrop */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.05] blur-[120px]" />
      </motion.div>
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
        aria-hidden="true"
      />

      <div className="section-shell relative z-10 pt-24">
        <motion.div variants={container} initial="hidden" animate="visible" className="max-w-3xl">
          <motion.p variants={item} className="eyebrow mb-5">
            {PROFILE.title}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-semibold leading-[1.15] tracking-tight text-mist sm:text-5xl md:text-6xl"
          >
            Building Software.
            <br />
            Solving Problems.
            <br />
            <span className="text-accent">Understanding Systems.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-mist-dim">
            I&apos;m {PROFILE.name}, a Java Developer passionate about backend engineering, system
            design, and building software that solves real-world problems.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
            >
              View My Work
              <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-6 py-3 text-sm font-medium text-mist transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Download size={16} />
              Download Resume
            </a>
            <div className="flex items-center gap-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-full p-2.5 text-mist-dim transition-colors hover:bg-ink-800 hover:text-mist"
              >
                <Github size={20} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full p-2.5 text-mist-dim transition-colors hover:bg-ink-800 hover:text-mist"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Developer-inspired visual element */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="card-surface mt-16 hidden max-w-md p-5 font-mono text-[13px] leading-relaxed text-mist-dim md:block"
        >
          <div className="mb-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          </div>
          <p>
            <span className="text-accent">class</span> Engineer{' '}
            <span className="text-mist-faint">{'{'}</span>
          </p>
          <p className="pl-5">
            <span className="text-mist">focus</span> ={' '}
            <span className="text-accent">&quot;backend + system design&quot;</span>;
          </p>
          <p className="pl-5">
            <span className="text-mist">stack</span> ={' '}
            <span className="text-accent">&quot;Java · Spring Boot&quot;</span>;
          </p>
          <p className="pl-5">
            <span className="text-mist">learning</span> = <span className="text-accent">true</span>;
            <span className="text-mist-faint"> // always</span>
          </p>
          <p>
            <span className="text-mist-faint">{'}'}</span>
          </p>
        </motion.div>

        <motion.a
          href="#experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="group absolute bottom-8 right-8 hidden items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-mist-faint transition-colors hover:text-accent md:flex"
          aria-label="Scroll to experience"
        >
          Scroll
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </motion.a>
      </div>
    </section>
  );
}
