import { useState } from 'react';

interface Props {
  label: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function Toggle({ label, defaultChecked = false, onChange }: Props) {
  const [checked, setChecked] = useState(defaultChecked);

  function toggle() {
    const next = !checked;
    setChecked(next);
    onChange?.(next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={toggle}
      className={`min-w-[56px] min-h-[44px] inline-flex items-center gap-2 focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary`}
    >
      <span
        className={`w-14 h-8 border-4 border-outline p-0.5 flex items-center transition-colors duration-state-change ${
          checked ? 'bg-accent-green justify-end' : 'bg-surface-container-highest justify-start'
        }`}
      >
        <span
          className={`w-5 h-5 border-2 border-outline ${
            checked ? 'bg-white' : 'bg-on-surface-muted'
          }`}
        />
      </span>
      <span className="font-label text-label-sm text-on-surface">{checked ? 'On' : 'Off'}</span>
    </button>
  );
}
