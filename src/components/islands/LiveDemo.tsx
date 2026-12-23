import { useEffect, useState } from 'react';
import { DEMO_AUTOMATION_STEPS, DEMO_CHIP_EXAMPLES, demoSearch } from '../../lib/demoSearch';
import { IconSvg } from '../IconSvg';

const AUTO_DEMO_STEP_HOLD_MS = 2200;
const AUTO_DEMO_CHARACTER_DELAY_MS = 55;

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
  const [query, setQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAutoDemo, setIsAutoDemo] = useState(true);
  const [clickedId, setClickedId] = useState<string | null>(null);
  const response = demoSearch(searchQuery);

  useEffect(() => {
    if (!isAutoDemo) return;

    let timeoutId = 0;
    let stepIndex = 0;
    let characterIndex = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const schedule = (callback: () => void, delay: number) => {
      timeoutId = window.setTimeout(callback, delay);
    };

    const advanceStep = () => {
      stepIndex = (stepIndex + 1) % DEMO_AUTOMATION_STEPS.length;
      characterIndex = 0;
      setQuery('');
      setSearchQuery('');
      schedule(writeStep, 450);
    };

    const writeStep = () => {
      const phrase = DEMO_AUTOMATION_STEPS[stepIndex];

      if (reduceMotion) {
        setQuery(phrase);
        setSearchQuery(phrase);
        schedule(advanceStep, AUTO_DEMO_STEP_HOLD_MS);
        return;
      }

      const writeCharacter = () => {
        characterIndex += 1;
        setQuery(phrase.slice(0, characterIndex));

        if (characterIndex === phrase.length) {
          setSearchQuery(phrase);
          schedule(advanceStep, AUTO_DEMO_STEP_HOLD_MS);
        } else {
          schedule(writeCharacter, AUTO_DEMO_CHARACTER_DELAY_MS);
        }
      };

      writeCharacter();
    };

    schedule(writeStep, 350);
    return () => window.clearTimeout(timeoutId);
  }, [isAutoDemo]);

  function stopAutoDemo() {
    setIsAutoDemo(false);
  }

  function handleAction(id: string) {
    setClickedId(id);
    window.setTimeout(() => setClickedId(null), 600);
  }

  return (
    <div className="alu-plate p-6 lg:p-8 flex flex-col">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-wider">INTERACTIVE CONSOLE</p>
        <span className="hardware-led" aria-hidden="true"></span>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div>
          <h2 id="demo-heading" className="font-title text-[32px] leading-[38px] text-on-surface mb-4">
            Try a search
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="live-demo-input" className="sr-only">
              Search sample files
            </label>
            <input
              id="live-demo-input"
              type="text"
              value={query}
              onFocus={() => {
                stopAutoDemo();
                setSearchQuery(query);
              }}
              onChange={(e) => {
                stopAutoDemo();
                setQuery(e.target.value);
                setSearchQuery(e.target.value);
              }}
              placeholder="Type what you remember..."
              className="flex-1 min-h-[52px] px-4 py-3 bg-[#1F2124] text-[#F4F2ED] border border-[#111214] rounded-[8px] font-mono text-[15px] shadow-[inset_0_3px_8px_rgba(0,0,0,.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A00]"
            />
            <button
              type="button"
              onClick={() => {
                stopAutoDemo();
                setQuery('');
                setSearchQuery('');
              }}
              className="hardware-metal min-h-[44px] px-5 py-2 font-mono text-[12px]"
            >
              Clear
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm text-on-surface-muted mr-1">Try asking:</span>
            {DEMO_CHIP_EXAMPLES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  stopAutoDemo();
                  setQuery(chip);
                  setSearchQuery(chip);
                }}
                className={`min-h-[36px] px-3 py-1.5 border border-[#A4A29A] rounded-full font-mono text-[11px] transition-transform ${
                  query.toLowerCase() === chip.toLowerCase()
                    ? 'alu-recessed text-on-surface ring-1 ring-[#1A1D21]'
                    : 'hardware-metal text-on-surface'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          {/* Simulated Dark App Popup */}
          <div className="graphite-screen p-4 sm:p-5 flex flex-col flex-1">
        {response.status === 'empty' && (
          <p className="text-body-md text-app-muted py-4 text-center flex-1 grid place-items-center">
            {isAutoDemo ? 'Searching sample files...' : 'Type a few words or pick an example above.'}
          </p>
        )}

        {response.status === 'none' && (
          <div className="py-5 text-center">
            <p className="font-title text-title-md text-app-on-surface mb-1">No good match found</p>
            <p className="text-body-md text-app-muted">Try another word or pick one of the example chips.</p>
          </div>
        )}

        {(response.status === 'one' || response.status === 'three') && (
          <div className="flex flex-col gap-3 flex-1">
            {response.results.map((item, idx) => {
              const style = typeStyles[item.file.type];
              const isAnim = clickedId === item.file.id;
              return (
                <article
                  key={item.file.id}
                  className={`bg-[#1C1F24] border border-[#2E333B] rounded-[8px] p-3.5 flex flex-col flex-1 justify-between gap-2 ${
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

          <p className="text-label-sm text-on-surface-muted text-center mt-3">
            Demo with sample files. The real app searches your own files.
          </p>
        </div>
      </div>
    </div>
  );
}
