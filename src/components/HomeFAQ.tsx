import { PublicFaq } from '@/lib/marketing-api';
import { defaultFaqs } from '@/lib/default-faqs';
import FAQAccordion from './FAQAccordion';

export default function HomeFAQ({ initialFaqs }: { initialFaqs?: PublicFaq[] }) {
  return <FAQAccordion initialFaqs={initialFaqs} limit={6} />;
}

export { defaultFaqs as faqs };
