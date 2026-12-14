import { Reveal, SectionHeading } from './ui';

export default function About() {
  return (
    <section id="about" className="section-shell py-24 sm:py-32">
      <SectionHeading eyebrow="About Me" title="The Engineer Behind the Code" />
      <Reveal>
        <div className="card-surface relative overflow-hidden p-8 sm:p-12">
          <span
            className="font-display absolute -right-2 -top-6 select-none text-[140px] font-bold leading-none text-ink-800/70"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <div className="relative space-y-5 text-lg leading-relaxed text-mist-dim">
            <p>
              I&apos;m a Java Developer who enjoys understanding how software works beneath the
              surface. My interests extend beyond writing code to backend architecture, application
              security, system design, and problem-solving.
            </p>
            <p>
              Through my enterprise experience and personal projects, I&apos;m continuously improving
              my ability to design, develop, debug, and understand real-world software systems.
            </p>
            <p className="font-medium text-mist">
              I believe strong engineers don&apos;t just write code — they understand the problems
              they&apos;re solving.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
