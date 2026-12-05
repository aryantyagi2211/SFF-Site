import { useId } from 'react';

export interface SegmentOption {
  id: string;
  label: string;
}

interface Props {
  label: string;
  options: SegmentOption[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export default function SegmentedControl({
  label,
  options,
  value,
  onChange,
  className = '',
}: Props) {
  const groupId = useId();

  return (
    <div
      id={groupId}
      role="tablist"
      aria-label={label}
      className={`inline-flex flex-wrap border-4 border-outline bg-surface-container-high p-1 gap-1 shadow-[4px_4px_0_#1B1F3B] ${className}`}
    >
      {options.map((opt) => {
        const selected = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.id)}
            className={`min-h-[44px] px-5 py-2 font-label text-label-lg inline-flex items-center gap-2 transition-transform duration-state-change focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary ${
              selected
                ? 'bg-primary text-on-primary border-2 border-outline shadow-[inset_2px_2px_0_rgba(255,255,255,0.75)]'
                : 'bg-transparent text-on-surface hover:bg-surface border-2 border-transparent'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-3 h-3 border-2 border-outline inline-block ${
                selected ? 'bg-accent-green' : 'bg-surface-container-highest'
              }`}
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
