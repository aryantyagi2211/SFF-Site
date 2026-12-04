import React, { useState } from 'react';
import { IconSvg } from '../IconSvg';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, defaultOpenId }) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `panel-${item.id}`;
        const btnId = `btn-${item.id}`;
        return (
          <div
            key={item.id}
            id={item.id}
            className="rounded-lg p-[1.5px] bg-gradient-to-b from-outline/60 via-outline-subtle/30 to-transparent"
          >
            <div className="rounded-[16.5px] bg-surface-container/90 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] overflow-hidden">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full min-h-[44px] p-5 sm:p-6 flex items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="font-title text-title-md text-on-surface">{item.question}</span>
                <IconSvg
                  name="expand_more"
                  className={`text-title-lg text-on-surface-muted transition-transform duration-state-change ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div id={panelId} role="region" aria-labelledby={btnId} className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <p className="text-body-lg text-on-surface-muted">{item.answer}</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
