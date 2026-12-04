import React, { useEffect, useState } from 'react';
import { Accordion } from '../ui/Accordion';
import { filterFaq, type FaqEntry } from '../../lib/faqFilter';
import { IconSvg } from '../IconSvg';

interface FaqIslandProps {
  items: FaqEntry[];
}

export const FaqIsland: React.FC<FaqIslandProps> = ({ items }) => {
  const [query, setQuery] = useState('');
  const [defaultOpenId, setDefaultOpenId] = useState<string>(items[0]?.id || '');

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && items.some((i) => i.id === hash)) {
      setDefaultOpenId(hash);
      const target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [items]);

  const filtered = filterFaq(items, query);

  return (
    <div className="flex flex-col gap-6">
      <div className="relative max-w-2xl">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-muted pointer-events-none">
          <IconSvg name="search" className="text-title-md" />
        </span>
        <input
          type="search"
          aria-label="Search questions"
          placeholder="Search a question..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full min-h-[44px] pl-12 pr-4 py-3 rounded-full bg-surface-container border border-outline text-body-lg text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-body-lg text-on-surface-muted">No matching questions found.</p>
      ) : (
        <Accordion items={filtered} defaultOpenId={defaultOpenId} />
      )}
    </div>
  );
};
