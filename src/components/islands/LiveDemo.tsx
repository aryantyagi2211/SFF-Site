import { useState } from 'react';
import { DEMO_CHIP_EXAMPLES, demoSearch } from '../../lib/demoSearch';
import { IconSvg } from '../IconSvg';

const typeStyles = {
  picture: {
    border: 'border-app-purple',
    badge: 'bg-app-purple text-on-tertiary',
    button: 'bg-app-purple text-on-tertiary',
    icon: 'image',
  },
  pdf: {
    border: 'border-app-blue',
    badge: 'bg-blue-text text-white',
    button: 'bg-app-blue text-white',
    icon: 'picture_as_pdf',
  },
  text: {
    border: 'border-app-green',
    badge: 'bg-app-green text-on-primary',
    button: 'bg-app-green text-on-primary',
    icon: 'description',
  },
} as const;

export default function LiveDemo() {
  const [query, setQuery] = useState('speech to text page');
  const [clickedId, setClickedId] = useState<string | null>(null);
  const response = demoSearch(query);

  function handleAction(id: string) {
    setClickedId(id);
    window.setTimeout(() => setClickedId(null), 600);
  }

  return (
    <div className="bg-surface border-4 border-outline p-5 sm:p-6 shadow-[inset_2px_2px_0_#FFFFFF,6px_6px_0_#1B1F3B] flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 bg-primary text-on-primary border-2 border-outline flex items-center justify-center">
            <IconSvg name="videogame_asset" className="text-body-lg" />
          </span>
          <h2 className="font-title text-title-lg text-on-surface">Try a search</h2>
        </div>
        <span className="px-2.5 py-1 bg-surface-container-high border-2 border-outline font-hud text-[10px] text-on-surface">
          DEMO CONSOLE
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <label htmlFor="live-demo-input" className="sr-only">
          Search sample files
        </label>
        <input
          id="live-demo-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type what you remember..."
          className="flex-1 min-h-[44px] px-4 py-2.5 bg-white text-on-surface border-4 border-outline font-body text-body-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
        />
        <button
          type="button"
          onClick={() => setQuery('')}
          className="min-h-[44px] px-4 py-2 bg-white text-on-surface border-4 border-outline shadow-[4px_4px_0_#1B1F3B] hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-transform duration-state-change font-label text-label-sm focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label text-label-sm text-on-surface-muted mr-1">Try asking:</span>
        {DEMO_CHIP_EXAMPLES.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setQuery(chip)}
            className={`min-h-[44px] px-3 py-1.5 border-2 border-outline font-label text-label-sm transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary ${
              query.toLowerCase() === chip.toLowerCase()
                ? 'bg-primary text-on-primary shadow-[2px_2px_0_#1B1F3B]'
                : 'bg-surface-container-low text-on-surface hover:bg-primary/30'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Simulated Dark App Popup */}
      <div className="bg-app-surface border-4 border-outline p-4 shadow-[4px_4px_0_#1B1F3B]">
        {response.status === 'empty' && (
          <p className="text-body-md text-app-muted py-4 text-center">
            Type a few words or pick an example above.
          </p>
        )}

        {response.status === 'none' && (
          <div className="py-5 text-center">
            <p className="font-title text-title-md text-app-on-surface mb-1">No good match found</p>
            <p className="text-body-md text-app-muted">Try another word or pick one of the example chips.</p>
          </div>
        )}

        {(response.status === 'one' || response.status === 'three') && (
          <div className="flex flex-col gap-3">
            {response.results.map((item, idx) => {
              const style = typeStyles[item.file.type];
              const isAnim = clickedId === item.file.id;
              return (
                <article
                  key={item.file.id}
                  className={`bg-app-card border-4 ${style.border} p-3.5 flex flex-col gap-2 transition-transform duration-state-change ${
                    isAnim ? '-translate-y-1' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`px-2 py-0.5 border border-outline font-hud text-[10px] ${style.badge}`}>
                        #{idx + 1}
                      </span>
                      <IconSvg name={style.icon} className="text-body-lg text-app-on-surface shrink-0" />
                      <h3 className="font-title text-title-sm text-app-on-surface truncate">
                        {item.file.name}
                      </h3>
                    </div>
                    <span className={`px-2 py-0.5 font-hud text-[11px] tabular-nums ${style.badge}`}>
                      {item.percent}% match
                    </span>
                  </div>
                  <p className="text-body-md text-app-muted">{item.file.reason}</p>
                  <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                    <span className="font-mono text-mono-sm text-app-muted">{item.file.folder}</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleAction(item.file.id)}
                        className={`min-h-[44px] px-4 py-1.5 border-2 border-outline font-label text-label-sm transition-transform duration-state-change hover:-translate-y-0.5 active:translate-y-0.5 ${style.button}`}
                      >
                        Open
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction(item.file.id)}
                        className="min-h-[44px] px-4 py-1.5 bg-app-card-high text-app-on-surface border-2 border-outline font-label text-label-sm transition-transform duration-state-change hover:-translate-y-0.5 active:translate-y-0.5"
                      >
                        Show
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-label-sm text-on-surface-muted text-center">
        Demo with sample files. The real app searches your own files.
      </p>
    </div>
  );
}
