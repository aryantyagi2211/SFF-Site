import { useState } from 'react';
import { IconSvg } from '../IconSvg';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

interface Props {
  items: AccordionItem[];
  defaultOpenId?: string;
}

export default function Accordion({ items, defaultOpenId }: Props) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            id={item.id}
            className="bg-surface border-4 border-outline shadow-[inset_2px_2px_0_#FFFFFF,4px_4px_0_#1B1F3B]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              onClick={() => toggle(item.id)}
              className="w-full min-h-[44px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-surface-container-low focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className={`w-9 h-9 border-2 border-outline flex items-center justify-center shrink-0 ${
                    isOpen ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface'
                  }`}
                >
                  <IconSvg name="inventory_2" className="text-body-md" />
                </span>
                <span className="font-title text-title-md text-on-surface">{item.question}</span>
              </span>
              <span
                aria-hidden="true"
                className={`font-hud text-hud-sm text-on-surface shrink-0 transition-transform duration-state-change ${
                  isOpen ? 'rotate-180' : ''
                }`}
              >
                ▼
              </span>
            </button>
            {isOpen && (
              <div
                id={`${item.id}-panel`}
                className="px-5 pb-5 pt-3 border-t-4 border-outline-subtle bg-surface-container-low"
              >
                <p className="text-body-md text-on-surface-muted leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
