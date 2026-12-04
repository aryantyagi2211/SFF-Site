import React, { useState } from 'react';
import { IconSvg } from '../IconSvg';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older/restricted contexts
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container border border-outline hover:bg-surface-container-high font-label text-label-sm text-on-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      <IconSvg name={copied ? 'check_circle' : 'content_copy'} className="text-body-md text-primary" />
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
};
