import React, { useState } from 'react';
import { DEMO_CHIP_EXAMPLES, demoSearch } from '../../lib/demoSearch';
import { IconSvg } from '../IconSvg';

export const LiveDemo: React.FC = () => {
  const [query, setQuery] = useState('speech to text page');
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const response = demoSearch(query);

  const triggerDemoAction = (verb: 'Opened' | 'Showed in folder', fileName: string) => {
    setActionMsg(`${verb} "${fileName}" (demo only)`);
    window.setTimeout(() => setActionMsg(null), 2200);
  };

  const accentBorder = (type: 'picture' | 'pdf' | 'text') => {
    if (type === 'picture') return 'border-app-purple/60';
    if (type === 'pdf') return 'border-app-blue/60';
    return 'border-app-green/60';
  };

  const accentBar = (type: 'picture' | 'pdf' | 'text') => {
    if (type === 'picture') return 'bg-app-purple';
    if (type === 'pdf') return 'bg-app-blue';
    return 'bg-app-green';
  };

  return (
    <section
      aria-label="Interactive search demo"
      className="rounded-lg bg-surface-container/85 border border-surface-container shadow-[0_14px_32px_-12px_rgba(15,23,42,0.1)] p-6 lg:p-8 mb-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Try searching sample files</h2>
          <p className="text-label-sm text-on-surface-muted mt-0.5">
            Demo with sample files. The real app searches your own files.
          </p>
        </div>
        {actionMsg && (
          <span
            role="status"
            className="px-3 py-1 rounded-full bg-green-tint text-green-text font-label text-label-sm animate-pulse"
          >
            {actionMsg}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {DEMO_CHIP_EXAMPLES.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setQuery(chip)}
            className={`min-h-[44px] px-3.5 py-1.5 rounded-full border font-label text-label-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              query === chip
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-high text-on-surface border-outline hover:bg-surface-container'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="relative mb-5">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
          <IconSvg name="search" className="text-title-md" />
        </span>
        <input
          type="search"
          aria-label="Search sample files"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type what you remember..."
          className="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-full bg-app-card text-app-on-surface border border-app-blue/50 placeholder:text-app-muted focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {response.status === 'none' && (
        <div className="rounded-md bg-app-card p-5 border border-outline/40 text-center text-app-muted">
          No good match found
        </div>
      )}

      {response.status === 'empty' && (
        <div className="rounded-md bg-app-card p-5 border border-outline/40 text-center text-app-muted">
          Type a few words or click an example above.
        </div>
      )}

      {response.results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {response.results.map((item, idx) => (
            <article
              key={item.file.id}
              className={`rounded-md bg-app-card p-4 border ${accentBorder(item.file.type)} shadow-md flex flex-col justify-between gap-2 transition-transform duration-state-change hover:-translate-y-0.5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-app-card-high text-app-on-surface font-label text-label-sm flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="font-label text-label-sm text-app-on-surface truncate">
                      {item.file.name}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-app-card-high text-app-on-surface font-label text-label-sm tabular-nums shrink-0">
                    {item.percent}% match
                  </span>
                </div>
                <div className="w-full h-1 rounded-full bg-app-card-high my-2">
                  <div
                    className={`h-full rounded-full ${accentBar(item.file.type)}`}
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
                <p className="text-label-sm text-app-muted">{item.file.reason}</p>
              </div>
              <div className="flex items-center justify-between pt-2 text-label-sm">
                <span className="text-app-muted truncate">{item.file.folder}</span>
                <span className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => triggerDemoAction('Opened', item.file.name)}
                    className="px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm active:scale-95 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerDemoAction('Showed in folder', item.file.name)}
                    className="px-3 py-1 rounded-full bg-app-card-high text-app-on-surface font-label text-label-sm active:scale-95 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    Show
                  </button>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
