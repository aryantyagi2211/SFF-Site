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
      <div className="alu-plate p-5 sm:p-6">
        <label htmlFor="faq-search" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface mb-3">
          SEARCH ▸ Help index
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a question or word (offline, voice, GPU, uninstall...)"
            className="flex-1 min-h-[52px] px-4 py-3 bg-[#1F2124] text-[#F4F2ED] border border-[#111214] rounded-[8px] font-mono text-[15px] shadow-[inset_0_3px_8px_rgba(0,0,0,.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A00]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="hardware-metal min-h-[44px] px-4 py-2 font-mono text-[12px]"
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
