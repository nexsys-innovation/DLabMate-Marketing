import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LeadForm from '@/components/LeadForm';
import { Container, Eyebrow, CheckList } from '@/components/ui';
import { icons, WhatsAppIcon } from '@/components/icons';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicSiteSettings } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'Request a Demo',
  description:
    'Request a personalized DLabMate demo to see how it helps organize dental lab cases, track production, and coordinate with partner clinics.',
};

export default async function DemoPage() {
  const siteSettings = await fetchPublicSiteSettings();
  const phone = siteSettings?.phone || siteConfig.contact.phone;
  const whatsappNumber = siteSettings?.whatsappNumber || '9779709074008';
  const whatsappText = siteSettings?.whatsappText ? encodeURIComponent(siteSettings.whatsappText) : 'Hello%20DLabMate%2C%20I%20would%20like%20a%20demo.';
  const whatsappDemoLink = `https://wa.me/${whatsappNumber.replace(/\s+/g, '')}?text=${whatsappText}`;

  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        <Container className="grid lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16">
          <div>
            <Eyebrow>Demo</Eyebrow>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-[1.1]">See DLabMate in action</h1>
            <p className="mt-5 text-text-muted leading-relaxed">
              Request a personalized walkthrough and learn how DLabMate can help your dental lab organize cases, track production, and keep clinic partners informed.
            </p>

            <h2 className="mt-10 mb-4 font-semibold text-text-primary">In the demo, you&apos;ll see</h2>
            <CheckList
              items={[
                'Case intake and detail management',
                'Production workflow stage tracking',
                'Lab and clinic dashboards',
                'Surgical guide case workflow',
                'Nepali date support and CSV exports',
                'Notification system overview',
              ]}
            />

            <div className="mt-10 pt-8 border-t border-border">
              <h2 className="font-semibold text-text-primary">Prefer a quick chat?</h2>
              <p className="mt-1.5 text-[15px] text-text-muted">
                Reach us directly through WhatsApp or phone for a quick conversation about DLabMate.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappDemoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#1fb855] transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp
                </a>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-border text-text-primary text-sm font-semibold rounded-lg hover:border-text-primary/30 transition-colors [&_svg]:w-4 [&_svg]:h-4"
                >
                  {icons.phone}
                  {phone}
                </a>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl border border-border p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="text-xl font-bold text-text-primary">Request your demo</h2>
              <p className="mt-1 text-sm text-text-muted mb-6">Fill in your details and we&apos;ll get back to you.</p>
              <LeadForm formType="demo" />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
