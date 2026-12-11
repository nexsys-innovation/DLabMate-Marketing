import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { PageHero, Container, ButtonLink, FeatureList, CtaBand } from '@/components/ui';
import { icons } from '@/components/icons';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicPageBySlug } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'For Dental Labs',
  description:
    'See how DLabMate helps dental labs take case requests from clinics, keep 3D scans and comments with each case, track production stages and meet deadlines.',
};

const labBenefits = [
  {
    icon: icons.send,
    title: 'Take Case Requests',
    description: 'Clinics send new cases with teeth, shade, notes and scans. Accept them as cases with your own register number, or decline with a reason.',
  },
  {
    icon: icons.clipboard,
    title: 'Organize Every Case',
    description: 'Doctor, patient, teeth, work type, material, shade, dates and notes, structured and searchable. Per-tooth prescriptions and your own material lists.',
  },
  {
    icon: icons.cube,
    title: '3D Scans on the Case',
    description: 'STL, PLY and OBJ files stay with the case they belong to. Open upper, lower and bite together in the browser.',
  },
  {
    icon: icons.workflow,
    title: 'Track Production',
    description: 'Follow each case from Entered to Delivered and change stages from one Status page. The clinic is notified on every change.',
  },
  {
    icon: icons.clock,
    title: 'Meet Deadlines',
    description: 'The dashboard shows due today, upcoming and overdue cases, and a daily email can list what is overdue.',
  },
  {
    icon: icons.message,
    title: 'Talk on the Case',
    description: 'Shade questions and re-scan requests go into the case discussion, with photos and files attached, not lost in chats.',
  },
  {
    icon: icons.repeat,
    title: 'Repeats Without Paperwork',
    description: 'Create a repeat from the original case with a reason. Numbering (-R1, -R2) is automatic and the first 3 repeats are free.',
  },
  {
    icon: icons.shield,
    title: 'Surgical Guide Cases',
    description: 'A dedicated workflow for CBCT, impression, implant planning, surgical guide, printing and sleeves.',
  },
  siteConfig.teamAccountsLive
    ? {
        icon: icons.team,
        title: 'Your Team, Your Roles',
        description: 'Give managers, front desk staff and technicians their own logins. Technicians update stages; only you see billing.',
      }
    : {
        icon: icons.qr,
        title: 'Stickers, Print & Export',
        description: 'Print a QR sticker for each case box, and print, save as PDF or export to CSV the cases you choose.',
      },
];

const dayInTheLab = [
  { time: 'Morning', action: 'Check your dashboard for due-today cases and accept new case requests from clinics.' },
  { time: 'New cases', action: 'Enter walk-in cases on the tooth chart, attach scans and print a QR sticker for the box.' },
  { time: 'Production', action: 'Update case stages as work moves through your pipeline.' },
  { time: 'Clinic updates', action: 'Clinics see each stage in their portal and ask questions on the case itself.' },
  { time: 'End of day', action: 'Review overdue items and plan tomorrow’s priorities.' },
];

export default async function ForLabsPage() {
  const page = await fetchPublicPageBySlug('for-labs');
  const sections = page?.sections || {};

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={page?.title || 'For Dental Labs'}
          title={sections.headline || 'Your Daily Lab Workflow, Organized'}
          body={
            sections.body ||
            'DLabMate gives your dental lab a single workspace to take case requests from clinics, keep case details, scans and comments together, follow production stages and track deadlines — replacing scattered records and repeated status calls.'
          }
          actions={
            <>
              <ButtonLink href="/demo" arrow>Request a Demo</ButtonLink>
              <ButtonLink href="/features" variant="secondary">See All Features</ButtonLink>
            </>
          }
        />

        <section className="py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="Lab benefits"
              title="Built for how labs actually work"
              description="From the morning inbox to end-of-day delivery, DLabMate supports each part of your routine."
            />
            <FeatureList items={labBenefits} columns={3} />
          </Container>
        </section>

        <section className="py-20 sm:py-24 bg-white border-t border-border">
          <Container className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
            <SectionHeading
              eyebrow="Daily workflow"
              title="A day with DLabMate"
              description="Here’s how DLabMate fits into your lab’s daily routine."
              className="mb-0!"
            />
            <ol className="divide-y divide-border border-y border-border">
              {dayInTheLab.map((step) => (
                <li key={step.time} className="grid sm:grid-cols-[140px_1fr] gap-1 sm:gap-6 py-5">
                  <span className="text-sm font-semibold text-primary">{step.time}</span>
                  <span className="text-[15px] text-text-primary/85 leading-relaxed">{step.action}</span>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <CtaBand
          title="Ready to organize your lab?"
          body="See DLabMate in action with a personalized demo tailored to your lab’s workflow."
        >
          <ButtonLink href="/demo" variant="inverse" arrow>Request a Demo</ButtonLink>
          <ButtonLink href="/pricing" variant="inverse-outline">View Pricing</ButtonLink>
        </CtaBand>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
