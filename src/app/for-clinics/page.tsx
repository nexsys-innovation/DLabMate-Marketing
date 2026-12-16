import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { PageHero, Container, ButtonLink, FeatureList, CtaBand } from '@/components/ui';
import { ClinicPortalPreview } from '@/components/ProductPreviews';
import { icons } from '@/components/icons';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicPageBySlug } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'For Dental Clinics',
  description:
    'Clinics send cases to their dental lab, follow production and delivery, discuss each case and view 3D scans, free of charge.',
};

const clinicBenefits = [
  {
    icon: icons.send,
    title: 'Send Cases to Your Lab',
    description: 'Choose your lab, enter the patient, teeth, work type, material and shade, add notes and 3D scans, and send. The lab accepts or tells you why not.',
  },
  {
    icon: icons.eye,
    title: 'Track Production Status',
    description: 'See which stage each case is in, from entry through production to delivery, without calling the lab.',
  },
  {
    icon: icons.message,
    title: 'Discuss Each Case',
    description: 'Ask about a shade or send a re-scan on the case itself, with photos, PDFs and scans attached. The lab is notified.',
  },
  {
    icon: icons.cube,
    title: 'Scans in 3D',
    description: 'Attach STL, PLY and OBJ files, and open the scans on your cases in 3D in the browser.',
  },
  {
    icon: icons.bell,
    title: 'Notifications',
    description: 'Get notified when a stage changes, a request is answered or the lab comments. Turn on a daily email of overdue cases.',
  },
  {
    icon: icons.gift,
    title: 'Free for Clinics',
    description: 'Viewing cases, sending case requests and printing or exporting your case list cost nothing. The lab pays for its plan.',
  },
];

const clinicSteps = [
  { step: '1', title: 'Register', desc: 'Create your clinic account and provide basic details.' },
  { step: '2', title: 'Get verified', desc: 'Submit documents and wait for admin approval.' },
  { step: '3', title: 'Send & track', desc: 'Send cases to your lab and follow each one to delivery.' },
];

export default async function ForClinicsPage() {
  const page = await fetchPublicPageBySlug('for-clinics');
  const sections = page?.sections || {};

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={page?.title || 'For Dental Clinics'}
          title={sections.headline || 'Stay Connected With Your Lab Partner'}
          body={
            sections.body ||
            'DLabMate gives clinics their own free portal: send cases to your lab with scans and notes, follow production and delivery, and discuss each case with the lab.'
          }
          actions={
            <>
              <ButtonLink href={`${siteConfig.appUrl}/register`} arrow>Create an Account</ButtonLink>
              <ButtonLink href="/demo" variant="secondary">Request a Demo</ButtonLink>
            </>
          }
          aside={<ClinicPortalPreview />}
        />

        <section className="py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="Clinic benefits"
              title="Your cases, without calling the lab"
              description="Everything a clinic needs to stay informed about its lab work."
            />
            <FeatureList items={clinicBenefits} columns={3} />
          </Container>
        </section>

        <section className="py-20 sm:py-24 bg-white border-t border-border">
          <Container>
            <SectionHeading eyebrow="How it works" title="Getting started as a clinic" />
            <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
              {clinicSteps.map((s) => (
                <li key={s.step} className="border-t-2 border-primary pt-5">
                  <p className="text-sm font-semibold text-primary tabular-nums">Step {s.step}</p>
                  <h3 className="mt-2 text-lg font-bold text-text-primary">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-text-muted leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <CtaBand
          title="Connect with your lab on DLabMate"
          body="Register your clinic, get verified, then find your lab by its email or phone number and send your first case."
        >
          <ButtonLink href={`${siteConfig.appUrl}/register`} variant="inverse" arrow>Create Your Account</ButtonLink>
        </CtaBand>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
