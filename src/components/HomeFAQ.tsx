'use client';

import { useState } from 'react';
import { PublicFaq } from '@/lib/marketing-api';
import { defaultFaqs } from '@/lib/default-faqs';


interface HomeFAQProps {
  initialFaqs?: PublicFaq[];
}

export default function HomeFAQ({ initialFaqs }: HomeFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const activeFaqs = (initialFaqs && initialFaqs.length > 0 ? initialFaqs : defaultFaqs).slice(0, 6);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {activeFaqs.map((faq, i) => (
        <div
          key={i}
          className={`border rounded-xl transition-all duration-200 ${
            openIndex === i ? 'border-primary/20 bg-primary-soft/30 shadow-sm' : 'border-border bg-white'
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            aria-expanded={openIndex === i}
          >
            <span className="text-sm sm:text-base font-bold text-text-primary">{faq.question}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={`flex-shrink-0 text-text-muted transition-transform duration-200 ${
                openIndex === i ? 'rotate-180' : ''
              }`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {openIndex === i && (
            <div className="px-6 pb-5">
              <p className="text-sm text-text-muted leading-relaxed">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export { defaultFaqs as faqs };
