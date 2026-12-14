import { Reveal, SectionHeading } from './ui';
import { SKILL_CATEGORIES, BEYOND_IDE } from '../data/skills';
import { PROFILE } from '../data/profile';
import { ArrowUpRight, Code2, Database, Layout, Terminal, BookOpen } from 'lucide-react';

const CATEGORY_ICONS = [Code2, Database, Layout, Terminal, BookOpen];

export function Skills() {
  return (
    <section id="skills" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Technical Skills"
        title="What I Work With"
        intro="Technologies I've used in production or studied deliberately — no percentage bars, just honest capability."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((cat, i) => {
          const Icon = CATEGORY_ICONS[i % CATEGORY_ICONS.length];
          return (
            <Reveal key={cat.title} delay={i} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <div className="card-surface h-full p-6 transition-colors duration-300 hover:border-accent/35">
                <div className="mb-4 flex items-center gap-3">
                  <Icon size={18} className="text-accent" />
                  <h3 className="font-medium text-mist">{cat.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-ink-600 px-3 py-1 text-xs text-mist-dim transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function BeyondIDE() {
  return (
    <section id="beyond" className="section-shell py-24 sm:py-32">
      <SectionHeading eyebrow="Beyond the IDE" title="Problem-Solving Practice" intro={BEYOND_IDE.intro} />
      <div className="grid gap-5 sm:grid-cols-2">
        {BEYOND_IDE.items.map((item, i) => {
          const href =
            item.hrefKey === 'leetcode'
              ? PROFILE.leetcode
              : item.hrefKey === 'codechef'
                ? PROFILE.codechef
                : item.hrefKey === 'github'
                  ? PROFILE.github
                  : null;
          return (
            <Reveal key={item.id} delay={i}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex h-full items-start justify-between gap-4 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-mist">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-mist-dim">{item.description}</p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-mist-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              ) : (
                <div className="card-surface flex h-full items-start gap-4 p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-mist">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-mist-dim">{item.description}</p>
                  </div>
                </div>
              )}
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={4}>
        <p className="mt-6 text-xs text-mist-faint">
          Profile links are placeholders until final usernames are connected. No fabricated stats —
          counts, ratings, and rankings will only appear once real data exists.
        </p>
      </Reveal>
    </section>
  );
}
