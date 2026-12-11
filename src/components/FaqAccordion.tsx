import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TutorialFaq } from '../types/content';

interface FaqAccordionProps {
  items: TutorialFaq[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="divide-y divide-[#DCEBE1] dark:divide-[#1F3129] border-t border-b border-[#DCEBE1] dark:border-[#1F3129]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-trigger-${index}`;

        return (
          <div key={item.question} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#1F2937] dark:text-[#ECF5F0] hover:text-[#15803D] dark:hover:text-[#A7F3D0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#059669] dark:text-[#A7F3D0] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 pr-8 text-[15px] leading-relaxed text-[#4B5563] dark:text-[#B4C9BE]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
