import React, { useState } from 'react';

interface ContactFormIslandProps {
  contactEmail: string;
  githubUrl: string;
}

export const ContactFormIsland: React.FC<ContactFormIslandProps> = ({
  contactEmail,
  githubUrl,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState('bug');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMailtoHref(null);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a message.');
      return;
    }

    const subject = encodeURIComponent(`[Smart File Finder - ${type}] Feedback from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nType: ${type}\n\n${message.trim()}`,
    );
    const href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setMailtoHref(href);
    window.location.href = href;
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg bg-surface-container/90 border border-surface-container p-6 lg:p-8 shadow-sm flex flex-col gap-4"
    >
      <h2 className="font-headline text-headline-md text-on-surface">Send feedback</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="min-h-[44px] rounded-DEFAULT bg-surface-container-low border border-outline px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-h-[44px] rounded-DEFAULT bg-surface-container-low border border-outline px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-on-surface">Type</span>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="min-h-[44px] rounded-DEFAULT bg-surface-container-low border border-outline px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="bug">Bug</option>
          <option value="idea">Idea</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-lg text-on-surface">Message</span>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what happened or what you would like to see..."
          className="rounded-DEFAULT bg-surface-container-low border border-outline px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </label>

      {error && (
        <p role="alert" className="text-label-lg text-error font-label">
          {error}
        </p>
      )}

      {mailtoHref && (
        <div role="status" className="rounded-DEFAULT bg-green-tint/70 border border-accent-green/40 p-4 text-body-md text-on-surface">
          Your email app should open with your message. Nothing is stored on this website.{' '}
          <a href={mailtoHref} className="text-primary underline font-label">
            Click here if it did not open
          </a>
          .
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          className="min-h-[44px] w-fit px-7 py-3 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple text-on-primary font-label text-label-lg shadow-sm hover:-translate-y-0.5 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          Send feedback
        </button>
        <a
          href={githubUrl.startsWith('http') ? `${githubUrl}/issues/new` : githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full bg-surface-container border border-outline font-label text-label-lg text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          Open an issue on GitHub
        </a>
      </div>
    </form>
  );
};
