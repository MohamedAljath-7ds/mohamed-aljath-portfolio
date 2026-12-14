import { useState, type FormEvent } from 'react';
import { Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { PROFILE } from '../data/profile';
import { supabase } from '../lib/supabase';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setState('error');
      setErrorMsg('Please fill in all fields.');
      return;
    }

    setState('sending');
    const { error } = await supabase.from('contact_messages').insert({ name, email, message });

    if (error) {
      setState('error');
      setErrorMsg('Something went wrong sending your message. Please try again.');
      return;
    }
    form.reset();
    setState('sent');
  }

  const inputClass =
    'w-full rounded-xl border border-ink-600 bg-ink-850 px-4 py-3 text-sm text-mist placeholder:text-mist-faint outline-none transition-colors focus:border-accent/60 focus:ring-1 focus:ring-accent/40';

  return (
    <section id="contact" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Have an interesting engineering opportunity?"
        intro="I'm open to backend engineering roles and interesting technical problems. The fastest way to reach me is email or LinkedIn."
      />

      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="card-surface group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
            >
              <Mail size={20} className="shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-mist">Email</p>
                <p className="text-sm text-mist-dim">{PROFILE.email}</p>
              </div>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
            >
              <Linkedin size={20} className="shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-mist">LinkedIn</p>
                <p className="text-sm text-mist-dim">Connect with me professionally</p>
              </div>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
            >
              <Github size={20} className="shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-mist">GitHub</p>
                <p className="text-sm text-mist-dim">See my code and contributions</p>
              </div>
            </a>
            <a
              href="/resume.pdf"
              download
              className="card-surface group flex items-center gap-4 p-5 transition-colors hover:border-accent/40"
            >
              <Download size={20} className="shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-mist">Resume</p>
                <p className="text-sm text-mist-dim">Download a PDF copy</p>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={1} className="md:col-span-3">
          <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-7" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm text-mist-dim">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm text-mist-dim">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm text-mist-dim">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                placeholder="Tell me about the opportunity..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {state === 'error' && (
              <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                {errorMsg}
              </p>
            )}
            {state === 'sent' && (
              <p role="status" className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm text-accent">
                Message sent — thank you. I&apos;ll get back to you soon.
              </p>
            )}

            <button
              type="submit"
              disabled={state === 'sending'}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Send size={15} />
              {state === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
