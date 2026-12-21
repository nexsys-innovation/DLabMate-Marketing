import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScanViewerDemo from '@/components/ScanViewerDemo';
import { icons } from '@/components/icons';
import { PageHero, Container, ButtonLink, FeatureList, CtaBand } from '@/components/ui';
import { fetchPublicPageBySlug } from '@/lib/marketing-api';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Explore DLabMate features: case requests from clinics, 3D scan files with an in-browser viewer, case comments, QR stickers, repeat cases, production tracking, surgical guides, Milo AI, Nepali dates and exports.',
};

interface Feature {
  title: string;
  description: string;
  icon: ReactNode;
}

interface Category {
  id: string;
  category: string;
  intro?: string;
  isNew?: boolean;
  items: Feature[];
  extra?: ReactNode;
}

const teamFeatures: Feature[] = [
  {
    title: 'Staff Logins and Roles',
    description: 'Give each person their own login: Owner, Manager, Front Desk or Lab Staff. Lab staff update stages; only the owner sees billing and the team.',
    icon: icons.team,
  },
  {
    title: 'One Login, Several Labs',
    description: 'People who work in more than one lab choose a lab after logging in and use Switch Lab. Each lab sees only its own cases.',
    icon: icons.switch,
  },
  {
    title: 'Who Did What',
    description: 'Each case records who created it and who last changed it, visible to your lab only.',
    icon: icons.eye,
  },
];

const allFeatures: Category[] = [
  {
    id: 'clinic-lab',
    category: 'Clinics and Labs, Connected',
    isNew: true,
    intro: 'Clinics send cases straight to their lab, and both sides talk on the case itself instead of over the phone.',
    items: [
      {
        title: 'Case Requests from Clinics',
        description: 'Verified clinics send a case with patient, teeth, work type, material, shade, notes and scans. The lab accepts it as a new case or declines with a reason.',
        icon: icons.send,
      },
      {
        title: 'Case Discussion & Updates',
        description: 'Comment on any case and attach up to 5 files per comment: photos, PDF, Word, STL, PLY, ZIP or text. The other side is notified.',
        icon: icons.message,
      },
      {
        title: 'Clinic Portal',
        description: 'Partner clinics log in to see their cases, production stage and delivery status, and to print or export their own case list. Free for clinics.',
        icon: icons.eye,
      },
      {
        title: 'Temporary Clinics',
        description: 'Enter cases for clinics not on DLabMate yet. When the clinic registers, link it and its earlier cases appear in its portal.',
        icon: icons.link,
      },
    ],
  },
  {
    id: '3d-scans',
    category: '3D Scan Files',
    isNew: true,
    intro: 'Keep the scans with the case. Open them in 3D in the browser, with no extra software.',
    items: [
      {
        title: 'STL, PLY and OBJ on Every Case',
        description: 'Attach up to 10 scans per case, 200 MB each, and mark them upper, lower or bite. Clinics can attach scans when they send a case.',
        icon: icons.cube,
      },
      {
        title: 'In-Browser 3D Viewer',
        description: 'Rotate, zoom and view upper, lower and bite together. Show or hide each file, switch to wireframe, or download the original.',
        icon: icons.eye,
      },
      {
        title: 'Storage Included in Your Plan',
        description: 'Each plan includes file storage. The Subscription page shows how much is used, including what clinics sent.',
        icon: icons.dashboard,
      },
    ],
    extra: (
      <div className="mt-10">
        <ScanViewerDemo />
      </div>
    ),
  },
  {
    id: 'cases',
    category: 'Case Management',
    items: [
      {
        title: 'Case Intake with Tooth Chart',
        description: 'Record clinic, doctor, patient, impression type, teeth, work type, material, shade and dates. Use one prescription for all teeth or a per-tooth breakdown.',
        icon: icons.clipboard,
      },
      {
        title: 'Your Own Materials and Work Types',
        description: 'Keep your lab\'s own lists. Add a new material or work type while entering a case, and rename or archive old ones in Settings.',
        icon: icons.sliders,
      },
      {
        title: 'Repeat & Remake Cases',
        description: 'Create a repeat from the original case with a reason (shade, fit, broken crown and more). It gets the original number with -R1, -R2. The first 3 repeats of a case are free.',
        icon: icons.repeat,
      },
      {
        title: 'Surgical Guide Cases',
        description: 'A dedicated form and workflow for CBCT, impression, implant planning, surgical guide, printing and sleeves, with implant sites on the tooth chart.',
        icon: icons.shield,
      },
      {
        title: 'QR Code Stickers',
        description: 'Print a sticker for each case with its number, clinic, patient, work, shade and due date. Scan it to open the case after logging in.',
        icon: icons.qr,
      },
      {
        title: 'Edit and Undo Safely',
        description: 'Edit any case detail as work progresses. Delete a case within 10 minutes of creating it and its case credit comes back.',
        icon: icons.clock,
      },
    ],
  },
  {
    id: 'production',
    category: 'Production Tracking',
    items: [
      {
        title: 'Workflow Stages',
        description: 'Follow every material through the same 7 stages: Entered, Model Prepared, Designed, Fabricated, Finished, QC / Packed and Delivered.',
        icon: icons.workflow,
      },
      {
        title: 'Quick Status Page',
        description: 'Change a case\'s stage or delivery status from one list with search and quick filters. It saves at once and the clinic is notified.',
        icon: icons.sliders,
      },
      {
        title: 'Delivery Tracking',
        description: 'Production and delivery are tracked separately, so you know which cases are ready and which have been handed over.',
        icon: icons.truck,
      },
    ],
  },
  {
    id: 'dashboards',
    category: 'Dashboards, Printing & Exports',
    items: [
      {
        title: 'Lab Dashboard',
        description: 'Due today, upcoming, overdue and delivered today at a glance, plus your plan and remaining case credits.',
        icon: icons.dashboard,
      },
      {
        title: 'Print, PDF and CSV',
        description: 'Choose your columns, tick cases across pages and filters, then print, save as PDF or export to CSV, either the current page or only the cases you selected.',
        icon: icons.printer,
      },
      {
        title: 'Nepali Dates',
        description: 'Bikram Sambat dates for arrival and delivery, and register numbers built from the BS date.',
        icon: icons.calendar,
      },
    ],
  },
  {
    id: 'notifications',
    category: 'Notifications & Reminders',
    items: [
      {
        title: 'In-App and Push Notifications',
        description: 'Case updates, new requests, comments and payment updates in the app and as browser push notifications.',
        icon: icons.bell,
      },
      {
        title: 'Overdue Case Emails',
        description: 'Switch on a daily email listing overdue cases. Free for clinics; labs need an active paid plan.',
        icon: icons.clock,
      },
      {
        title: 'Plan and Credit Reminders',
        description: 'Labs are reminded 7 days and 1 day before a plan or free trial ends, and when 80% and 100% of the month\'s cases are used.',
        icon: icons.calendar,
      },
    ],
  },
  {
    id: 'milo',
    category: 'Milo AI Assistant',
    items: [
      {
        title: 'One-Click Case Guidance',
        description: 'An instant summary of a case: FDI tooth numbers, materials and shades, with flags for tight deadlines or remake reasons.',
        icon: icons.sparkles,
      },
      {
        title: 'Ask About Your Cases',
        description: 'Ask in plain English, such as "Which cases are overdue?" or "Summarise Dr. Sharma\'s pending crowns", and get answers from your own data.',
        icon: icons.message,
      },
      {
        title: 'Drafts and How-To Help',
        description: 'Draft polite messages to doctors (margin clarifications, re-scan requests) and get step-by-step help with any DLabMate screen.',
        icon: icons.clipboard,
      },
    ],
  },
  {
    id: 'account',
    category: siteConfig.teamAccountsLive ? 'Team, Security & Billing' : 'Security & Billing',
    isNew: siteConfig.teamAccountsLive,
    items: [
      ...(siteConfig.teamAccountsLive ? teamFeatures : []),
      {
        title: 'Two-Factor Login',
        description: 'Turn on a login code sent to your email for extra protection. Every lab and clinic is also reviewed by our team before full access.',
        icon: icons.lock,
      },
      {
        title: 'Pay by Khalti or Bank Transfer',
        description: 'Monthly or yearly plans. Pay with Khalti, or by bank transfer with a receipt upload. Upgrades are credited for unused time.',
        icon: icons.card,
      },
      {
        title: 'Invoices',
        description: 'View and print an invoice for every payment from the Subscription page.',
        icon: icons.printer,
      },
    ],
  },
];

export default async function FeaturesPage() {
  const page = await fetchPublicPageBySlug('features');
  const sections = page?.sections || {};

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={page?.title || 'Features'}
          title={sections.headline || 'Everything Your Dental Lab Needs'}
          body={
            sections.body ||
            'Case intake, clinic case requests, 3D scans, production tracking, surgical guides and clinic coordination, all in one place.'
          }
        />

        <Container className="py-16 sm:py-20 grid lg:grid-cols-[220px_1fr] gap-10 lg:gap-16">
          {/* Category index */}
          <nav aria-label="Feature categories" className="lg:sticky lg:top-28 self-start">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">On this page</p>
            <ul className="flex flex-wrap lg:flex-col gap-x-5 gap-y-2 lg:border-l lg:border-border">
              {allFeatures.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="text-sm text-text-muted hover:text-primary lg:block lg:pl-4 lg:-ml-px lg:border-l lg:border-transparent lg:hover:border-primary transition-colors"
                  >
                    {c.category}
                    {c.isNew && <span className="ml-1.5 text-xs font-semibold text-primary">New</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="divide-y divide-border">
            {allFeatures.map((category) => (
              <section key={category.id} id={category.id} className="py-12 first:pt-0 scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
                  {category.category}
                  {category.isNew && <span className="ml-3 align-middle text-xs font-semibold text-primary">New</span>}
                </h2>
                {category.intro && <p className="mt-3 text-text-muted leading-relaxed max-w-2xl">{category.intro}</p>}
                <div className="mt-8">
                  <FeatureList items={category.items} />
                </div>
                {category.extra}
              </section>
            ))}
          </div>
        </Container>

        <CtaBand
          title="Ready to see these features in action?"
          body="Request a personalized demo and explore how DLabMate fits your lab’s workflow."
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
