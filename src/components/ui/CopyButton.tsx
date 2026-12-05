import { useState } from 'react';

interface Props {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export default function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  className = '',
}: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <span className="relative inline-flex items-center">
      {copied && (
        <span
          aria-hidden="true"
          className="coin-pop pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-primary text-on-primary border-2 border-outline font-hud text-[10px]"
        >
          +1
        </span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className={`min-h-[44px] px-4 py-2 border-4 border-outline font-label text-label-sm inline-flex items-center gap-2 transition-transform duration-state-change hover:-translate-y-1 active:translate-y-1 active:shadow-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary ${
          copied
            ? 'bg-accent-green text-white shadow-[4px_4px_0_#1B1F3B]'
            : 'bg-white text-on-surface shadow-[inset_2px_2px_0_#FFFFFF,4px_4px_0_#1B1F3B]'
        } ${className}`}
      >
        <span>{copied ? copiedLabel : label}</span>
      </button>
    </span>
  );
}
