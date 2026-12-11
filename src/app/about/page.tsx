import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PageHero, Container, Eyebrow, ButtonLink, Check, CtaBand } from '@/components/ui';
import { icons } from '@/components/icons';
import { fetchPublicPageBySlug } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'DLabMate is dental lab case management software built for Nepal\'s dental industry. Learn about our mission and the people we serve.',
};

const audiences = [
  {
    icon: icons.lab,
    title: 'Dental labs',
    body: 'Lab owners and operations teams who manage daily case intake, production workflows, clinic relationships, and delivery scheduling. DLabMate is their primary workspace for organizing everything.',
  },
  {
    icon: icons.clinic,
    title: 'Dental clinics',
    body: 'Dentists and clinic teams who coordinate cases with lab partners. DLabMate gives them a portal to check case progress and delivery status without needing to call.',
  },
];

const isList = [
  'Dental lab case management software',
  'Lab–clinic coordination platform',
  'Production workflow tracker',
  'Case records organizer',
  'Deadline visibility tool',
];

const isNotList = [
  'A hospital management system',
  'An electronic medical record',
  'A dental appointment system',
  'An AI diagnosis tool',
  'A CAD design platform',
];

export default async function AboutPage() {
  const page = await fetchPublicPageBySlug('about');
  const sections = page?.sections || {};

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={page?.title || 'About DLabMate'}
          title={sections.headline || 'Organizing Dental Lab Work for Nepal'}
          body={
            sections.body ||
            'DLabMate is dental lab case management and lab–clinic coordination software. We help dental labs organize their case records, track production stages, meet deadlines, and give partner clinics clear visibility into their case progress.'
          }
        />

        {/* Mission */}
        <section className="py-20 sm:py-24">
          <Container className="grid lg:grid-cols-[1fr_3fr] gap-6 lg:gap-16">
            <Eyebrow className="lg:pt-2">Our mission</Eyebrow>
            <blockquote className="text-2xl sm:text-3xl font-semibold text-text-primary leading-snug font-[family-name:var(--font-display)] tracking-tight">
              {sections.mission ||
                'To help dental labs in Nepal move from scattered case records and repeated status calls to organized workflows and coordinated partnerships — enabling them to focus on producing quality dental work.'}
            </blockquote>
          </Container>
        </section>

        {/* Who we serve */}
        <section className="py-20 sm:py-24 bg-white border-t border-border">
          <Container className="grid lg:grid-cols-[1fr_3fr] gap-6 lg:gap-16">
            <Eyebrow className="lg:pt-2">Who we serve</Eyebrow>
            <div className="grid sm:grid-cols-2 gap-10">
              {audiences.map((a) => (
                <div key={a.title}>
                  <span className="text-primary">{a.icon}</span>
                  <h2 className="mt-3 text-xl font-bold text-text-primary">{a.title}</h2>
                  <p className="mt-2 text-[15px] text-text-muted leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* What it is and isn't */}
        <section className="py-20 sm:py-24 border-t border-border">
          <Container className="grid lg:grid-cols-[1fr_3fr] gap-6 lg:gap-16">
            <Eyebrow className="lg:pt-2">What DLabMate is</Eyebrow>
            <div className="grid sm:grid-cols-2 gap-10">
              <div>
                <h2 className="text-lg font-bold text-text-primary mb-4">DLabMate is</h2>
                <ul className="space-y-2.5 text-[15px] text-text-primary/85">
                  {isList.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-bold text-text-primary mb-4">DLabMate is not</h2>
                <ul className="space-y-2.5 text-[15px] text-text-muted">
                  {isNotList.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-[11px] w-2.5 h-px bg-text-muted shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Where we are */}
        <section className="py-14 bg-white border-t border-border">
          <Container className="grid lg:grid-cols-[1fr_3fr] gap-6 lg:gap-16">
            <Eyebrow className="lg:pt-1">Where we are</Eyebrow>
            <p className="text-lg text-text-primary leading-relaxed max-w-2xl">
              DLabMate is built in Nepal for Nepal’s dental labs and clinics, and supported by a local team you can reach by phone or WhatsApp.
            </p>
          </Container>
        </section>

        <CtaBand
          title="Want to learn more?"
          body="Request a demo to see how DLabMate fits your dental lab or clinic workflow."
        >
          <ButtonLink href="/demo" variant="inverse" arrow>Request a Demo</ButtonLink>
          <ButtonLink href="/contact" variant="inverse-outline">Contact Us</ButtonLink>
        </CtaBand>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
