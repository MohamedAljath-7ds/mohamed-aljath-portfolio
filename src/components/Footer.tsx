import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-ink-800">
      <div className="section-shell flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-mist-faint">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="text-mist-faint transition-colors hover:text-accent"
          >
            <Mail size={17} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-mist-faint transition-colors hover:text-accent"
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-mist-faint transition-colors hover:text-accent"
          >
            <Linkedin size={17} />
          </a>
        </div>
        <p className="font-mono text-xs text-mist-faint">Designed & built with intent.</p>
      </div>
    </footer>
  );
}
