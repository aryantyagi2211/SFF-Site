import { useEffect, useState } from 'react';
import Accordion from '../ui/Accordion';
import { filterFaq, type FaqEntry } from '../../lib/faqFilter';

interface Props {
  items: FaqEntry[];
}

export default function FaqIsland({ items }: Props) {
  const [query, setQuery] = useState('');
  const [defaultOpenId, setDefaultOpenId] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && items.some((i) => i.id === hash)) {
      setDefaultOpenId(hash);
    }
  }, [items]);

  const filtered = filterFaq(items, query);

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface border-4 border-outline p-5 shadow-[inset_2px_2px_0_#FFFFFF,4px_4px_0_#1B1F3B]">
        <label htmlFor="faq-search" className="block font-title text-title-md text-on-surface mb-2">
          Search the chests
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a question or word (offline, voice, GPU, uninstall...)"
            className="flex-1 min-h-[44px] px-4 py-2.5 bg-white text-on-surface border-4 border-outline font-body text-body-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-h-[44px] px-4 py-2 bg-white text-on-surface border-4 border-outline shadow-[4px_4px_0_#1B1F3B] font-label text-label-sm"
            >
              Clear
            </button>
          )}
        </div>
        <p className="text-label-sm text-on-surface-muted mt-2">
          Showing {filtered.length} of {items.length} questions
        </p>
      </div>

      {filtered.length > 0 ? (
        <Accordion items={filtered} defaultOpenId={defaultOpenId} />
      ) : (
        <div className="bg-surface border-4 border-outline p-6 text-center shadow-[4px_4px_0_#1B1F3B]">
          <p className="font-title text-title-md text-on-surface">No matching questions found.</p>
        </div>
      )}
    </div>
  );
}
