'use client';

import { useState } from 'react';
import { PublicFaq } from '@/lib/marketing-api';
import { defaultFaqs } from '@/lib/default-faqs';

interface FAQAccordionProps {
  initialFaqs?: PublicFaq[];
  /** Show only the first N questions (the home page shows 6). */
  limit?: number;
}

export default function FAQAccordion({ initialFaqs, limit }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const all = initialFaqs && initialFaqs.length > 0 ? initialFaqs : defaultFaqs;
  const activeFaqs = limit ? all.slice(0, limit) : all;

  return (
    <div className="divide-y divide-border border-y border-border">
      {activeFaqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              className="w-full flex items-start justify-between gap-6 py-5 text-left group"
              aria-expanded={open}
            >
              <span className={`text-base font-semibold transition-colors ${open ? 'text-primary' : 'text-text-primary group-hover:text-primary'}`}>
                {faq.question}
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                className="shrink-0 mt-1 text-text-muted"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                {!open && <line x1="12" y1="5" x2="12" y2="19" />}
              </svg>
            </button>
            {open && <p className="pb-6 -mt-1 pr-10 text-[15px] text-text-muted leading-relaxed">{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
