import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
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

export default async function ForLabsPage() {
  const page = await fetchPublicPageBySlug('for-labs');
  const sections = page?.sections || {};

  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        {/* Hero */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-primary mb-3 px-3 py-1 bg-primary-soft rounded-full">
                {page?.title || 'For Dental Labs'}
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-text-primary leading-tight mb-5">
                {sections.headline || 'Your Daily Lab Workflow, Organized'}
              </h1>
              <p className="text-lg text-text-muted leading-relaxed mb-8">
                {sections.body || 'DLabMate gives your dental lab a single workspace to take case requests from clinics, keep case details, scans and comments together, follow production stages and track deadlines — replacing scattered records and repeated status calls.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-bold rounded-xl shadow-[0_6px_20px_rgba(14,124,134,0.35)] hover:bg-primary-deep transition-all hover:-translate-y-0.5"
                >
                  Request a Demo
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </Link>
                <Link href="/features" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-text-primary font-bold rounded-xl border border-border hover:border-primary/20 hover:bg-primary-soft/50 transition-all">
                  See All Features
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits grid */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow="Lab Benefits"
              title="Built for How Labs Actually Work"
              description="From the morning inbox to end-of-day delivery, DLabMate supports each part of your routine."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {labBenefits.map((b) => (
                <div key={b.title} className="group bg-background rounded-2xl border border-border p-7 hover:border-primary/15 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center text-primary mb-5 group-hover:scale-110 transition-transform">
                    {b.icon}
                  </div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">{b.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* A day with DLabMate */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow="Daily Workflow"
              title="A Day with DLabMate"
              description="Here's how DLabMate fits into your lab's daily routine."
            />
            <div className="max-w-3xl mx-auto space-y-6">
              {[
                { time: 'Morning', action: 'Check your dashboard for due-today cases and accept new case requests from clinics', icon: '☀️' },
                { time: 'New Cases', action: 'Enter walk-in cases on the tooth chart, attach scans and print a QR sticker for the box', icon: '📋' },
                { time: 'Production', action: 'Update case stages as work progresses through your pipeline', icon: '⚙️' },
                { time: 'Clinic Updates', action: 'Clinics see each stage in their portal and ask questions on the case itself', icon: '🏥' },
                { time: 'End of Day', action: 'Review overdue items and plan tomorrow\'s priorities', icon: '📊' },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-5 bg-white rounded-xl border border-border p-5 hover:shadow-card transition-shadow">
                  <span className="text-2xl flex-shrink-0">{step.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-primary mb-1">{step.time}</p>
                    <p className="text-sm text-text-muted">{step.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-4">
              Ready to Organize Your Lab?
            </h2>
            <p className="text-text-muted mb-8 max-w-lg mx-auto">
              See DLabMate in action with a personalized demo tailored to your lab&apos;s workflow.
            </p>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-bold rounded-xl shadow-[0_6px_20px_rgba(14,124,134,0.35)] hover:bg-primary-deep transition-all hover:-translate-y-0.5"
            >
              Request a Demo
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
