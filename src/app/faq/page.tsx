import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import FAQAccordion from '@/components/FAQAccordion';
import { Container, Eyebrow, buttonClass } from '@/components/ui';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicFaqs, fetchPublicSiteSettings } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about DLabMate: case management, clinic access, surgical guides, verification, notifications, pricing, and support.',
};

export default async function FAQPage() {
  const [faqs, siteSettings] = await Promise.all([fetchPublicFaqs(), fetchPublicSiteSettings()]);
  const email = siteSettings?.infoEmail || siteConfig.contact.generalEmail;
  const whatsapp = (siteSettings?.whatsappNumber || '9779709074008').replace(/\s+/g, '');

  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        <Container className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
          <div className="lg:sticky lg:top-28 self-start">
            <Eyebrow>FAQ</Eyebrow>
            <h1 className="text-4xl font-bold text-text-primary leading-[1.1]">Frequently asked questions</h1>
            <p className="mt-4 text-text-muted leading-relaxed">
              Find answers to common questions about DLabMate and how it works.
            </p>

            <div className="mt-10 pt-8 border-t border-border">
              <h2 className="font-semibold text-text-primary">Still have questions?</h2>
              <p className="mt-1.5 text-[15px] text-text-muted">Reach out to us directly and we&apos;ll be happy to help.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`mailto:${email}`} className={buttonClass('primary')}>
                  Email Us
                </a>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass('secondary')}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <FAQAccordion initialFaqs={faqs} />
        </Container>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
