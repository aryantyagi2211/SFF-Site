import { useState, type FormEvent } from 'react';

interface Props {
  contactEmail: string;
  githubUrl: string;
}

export default function ContactFormIsland({ contactEmail, githubUrl }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please write a short message.');
      return;
    }

    const subject = encodeURIComponent(`Smart File Finder message from ${name.trim()}`);
    const body = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
    const href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setMailtoHref(href);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface border-4 border-outline p-6 shadow-[inset_2px_2px_0_#FFFFFF,6px_6px_0_#1B1F3B] flex flex-col gap-4"
    >
      <h2 className="font-headline text-headline-md text-on-surface">Send a message</h2>
      <p className="text-body-md text-on-surface-muted">
        This page stores nothing. Sending opens your email app.
      </p>

      <div>
        <label htmlFor="contact-name" className="block font-label text-label-lg text-on-surface mb-1">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full min-h-[44px] px-4 py-2 bg-white text-on-surface border-4 border-outline font-body text-body-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block font-label text-label-lg text-on-surface mb-1">
          Your email
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full min-h-[44px] px-4 py-2 bg-white text-on-surface border-4 border-outline font-body text-body-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-label text-label-lg text-on-surface mb-1">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-2 bg-white text-on-surface border-4 border-outline font-body text-body-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
        />
      </div>

      {error && (
        <div role="alert" className="px-4 py-3 bg-error text-on-error border-4 border-outline font-label text-label-sm">
          {error}
        </div>
      )}

      {mailtoHref && (
        <div role="status" className="px-4 py-3 bg-green-tint text-on-surface border-4 border-outline flex flex-col gap-2">
          <p className="font-label text-label-lg">Ready to send in your email app.</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="min-h-[44px] px-4 py-2 bg-primary text-on-primary border-4 border-outline font-label text-label-sm inline-flex items-center"
            >
              Open email app
            </a>
            <a
              href={githubUrl}
              className="min-h-[44px] px-4 py-2 bg-white text-on-surface border-4 border-outline font-label text-label-sm inline-flex items-center"
            >
              Open an issue on GitHub
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          className="min-h-[44px] px-6 py-3 bg-primary text-on-primary border-4 border-outline shadow-[inset_2px_2px_0_rgba(255,255,255,0.75),4px_4px_0_#1B1F3B] hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-transform duration-state-change font-label text-label-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
        >
          Prepare email
        </button>
        <a
          href={githubUrl}
          className="min-h-[44px] px-6 py-3 bg-white text-on-surface border-4 border-outline shadow-[4px_4px_0_#1B1F3B] hover:-translate-y-1 transition-transform duration-state-change font-label text-label-lg inline-flex items-center"
        >
          Open an issue on GitHub
        </a>
      </div>
    </form>
  );
}
