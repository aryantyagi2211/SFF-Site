import React, { useState } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  ariaLabel: string;
  defaultTabId?: string;
}

export const Tabs: React.FC<TabsProps> = ({ items, ariaLabel, defaultTabId }) => {
  const [activeId, setActiveId] = useState(defaultTabId || items[0]?.id);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveId(items[(idx + 1) % items.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveId(items[(idx - 1 + items.length) % items.length].id);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-surface-container-high border border-outline w-fit"
      >
        {items.map((tab, idx) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`tabpanel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-[44px] px-4 py-2 rounded-full font-label text-label-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                selected ? 'bg-surface-container text-primary shadow-sm' : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {items.map((tab) => (
        <div
          key={tab.id}
          id={`tabpanel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={tab.id !== activeId}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
};
