import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, description }) => {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer min-h-[44px]">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
          checked ? 'bg-primary border-primary' : 'bg-surface-container-highest border-outline'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-on-primary shadow-sm transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      <span className="flex flex-col">
        <span className="font-label text-label-lg text-on-surface">{label}</span>
        {description && <span className="text-label-sm text-on-surface-muted">{description}</span>}
      </span>
    </label>
  );
};
