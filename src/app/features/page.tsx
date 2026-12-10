import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import FeatureCard from '@/components/FeatureCard';
import ScanViewerDemo from '@/components/ScanViewerDemo';
import { icons } from '@/components/icons';
import Link from 'next/link';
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
  accent: string;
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
    description: 'Give each person their own login: Owner, Manager, Front Desk or Technician. Technicians update stages; only the owner sees billing and the team.',
    accent: '#0E7C86',
    icon: icons.team,
  },
  {
    title: 'One Login, Several Labs',
    description: 'People who work in more than one lab choose a lab after logging in and use Switch Lab. Each lab sees only its own cases.',
    accent: '#7FC8B8',
    icon: icons.switch,
  },
  {
    title: 'Who Did What',
    description: 'Each case records who created it and who last changed it, visible to your lab only.',
    accent: '#F0B860',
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
        accent: '#0E7C86',
        icon: icons.send,
      },
      {
        title: 'Case Discussion & Updates',
        description: 'Comment on any case and attach up to 5 files per comment: photos, PDF, Word, STL, PLY, ZIP or text. The other side is notified.',
        accent: '#E8846B',
        icon: icons.message,
      },
      {
        title: 'Clinic Portal',
        description: 'Partner clinics log in to see their cases, production stage and delivery status, and to print or export their own case list. Free for clinics.',
        accent: '#7FC8B8',
        icon: icons.eye,
      },
      {
        title: 'Temporary Clinics',
        description: 'Enter cases for clinics not on DLabMate yet. When the clinic registers, link it and its earlier cases appear in its portal.',
        accent: '#0A5F67',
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
        accent: '#0E7C86',
        icon: icons.cube,
      },
      {
        title: 'In-Browser 3D Viewer',
        description: 'Rotate, zoom and view upper, lower and bite together. Show or hide each file, switch to wireframe, or download the original.',
        accent: '#1E40AF',
        icon: icons.eye,
      },
      {
        title: 'Storage Included in Your Plan',
        description: 'Each plan includes file storage. The Subscription page shows how much is used, including what clinics sent.',
        accent: '#F0B860',
        icon: icons.dashboard,
      },
    ],
    extra: (
      <div className="mt-10 max-w-4xl mx-auto">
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
        accent: '#0E7C86',
        icon: icons.clipboard,
      },
      {
        title: 'Your Own Materials and Work Types',
        description: 'Keep your lab\'s own lists. Add a new material or work type while entering a case, and rename or archive old ones in Settings.',
        accent: '#0A5F67',
        icon: icons.sliders,
      },
      {
        title: 'Repeat & Remake Cases',
        description: 'Create a repeat from the original case with a reason (shade, fit, broken crown and more). It gets the original number with -R1, -R2. The first 3 repeats of a case are free.',
        accent: '#E8846B',
        icon: icons.repeat,
      },
      {
        title: 'Surgical Guide Cases',
        description: 'A dedicated form and workflow for CBCT, impression, implant planning, surgical guide, printing and sleeves, with implant sites on the tooth chart.',
        accent: '#7FC8B8',
        icon: icons.shield,
      },
      {
        title: 'QR Code Stickers',
        description: 'Print a sticker for each case with its number, clinic, patient, work, shade and due date. Scan it to open the case after logging in.',
        accent: '#1E40AF',
        icon: icons.qr,
      },
      {
        title: 'Edit and Undo Safely',
        description: 'Edit any case detail as work progresses. Delete a case within 10 minutes of creating it and its case credit comes back.',
        accent: '#F0B860',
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
        description: 'Follow cases through Entered, Poured, Scanned, Designed, Milled, Printed, Finishing, Packed and Delivered.',
        accent: '#0A5F67',
        icon: icons.workflow,
      },
      {
        title: 'Quick Status Page',
        description: 'Change a case\'s stage or delivery status from one list with search and quick filters. It saves at once and the clinic is notified.',
        accent: '#0E7C86',
        icon: icons.sliders,
      },
      {
        title: 'Delivery Tracking',
        description: 'Production and delivery are tracked separately, so you know which cases are ready and which have been handed over.',
        accent: '#7FC8B8',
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
        accent: '#F0B860',
        icon: icons.dashboard,
      },
      {
        title: 'Print, PDF and CSV',
        description: 'Choose your columns, tick cases across pages and filters, then print, save as PDF or export to CSV, either the current page or only the cases you selected.',
        accent: '#0E7C86',
        icon: icons.printer,
      },
      {
        title: 'Nepali Dates',
        description: 'Bikram Sambat dates for arrival and delivery, and register numbers built from the BS date.',
        accent: '#E8846B',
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
        accent: '#0E7C86',
        icon: icons.bell,
      },
      {
        title: 'Overdue Case Emails',
        description: 'Switch on a daily email listing overdue cases. Free for clinics; labs need an active paid plan.',
        accent: '#E8846B',
        icon: icons.clock,
      },
      {
        title: 'Plan and Credit Reminders',
        description: 'Labs are reminded 7 days and 1 day before a plan or free trial ends, and when 80% and 100% of the month\'s cases are used.',
        accent: '#F0B860',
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
        accent: '#1E40AF',
        icon: icons.sparkles,
      },
      {
        title: 'Ask About Your Cases',
        description: 'Ask in plain English, such as "Which cases are overdue?" or "Summarise Dr. Sharma\'s pending crowns", and get answers from your own data.',
        accent: '#0E7C86',
        icon: icons.message,
      },
      {
        title: 'Drafts and How-To Help',
        description: 'Draft polite messages to doctors (margin clarifications, re-scan requests) and get step-by-step help with any DLabMate screen.',
        accent: '#7FC8B8',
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
        accent: '#0A5F67',
        icon: icons.lock,
      },
      {
        title: 'Pay by Khalti or Bank Transfer',
        description: 'Monthly or yearly plans. Pay with Khalti, or by bank transfer with a receipt upload. Upgrades are credited for unused time.',
        accent: '#0E7C86',
        icon: icons.card,
      },
      {
        title: 'Invoices',
        description: 'View and print an invoice for every payment from the Subscription page.',
        accent: '#E8846B',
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
      <main className="pt-28 pb-20">
        {/* Hero */}
        <section className="pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow={page?.title || 'Features'}
              title={sections.headline || 'Everything Your Dental Lab Needs'}
              description={
                sections.body ||
                'Case intake, clinic case requests, 3D scans, production tracking, surgical guides and clinic coordination, all in one place.'
              }
            />
            <nav aria-label="Feature categories" className="flex flex-wrap justify-center gap-2 -mt-4">
              {allFeatures.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="px-3.5 py-1.5 text-xs font-bold rounded-full border border-border bg-white text-text-primary hover:border-primary/30 hover:text-primary transition-colors"
                >
                  {c.category}
                  {c.isNew && <span className="ml-1.5 text-primary">New</span>}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Feature categories */}
        {allFeatures.map((category) => (
          <section key={category.id} id={category.id} className="py-12 sm:py-16 even:bg-white scroll-mt-24">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="mb-8 max-w-3xl">
                <h3 className="text-2xl font-extrabold text-text-primary flex items-center gap-3">
                  {category.category}
                  {category.isNew && (
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                </h3>
                {category.intro && <p className="mt-2 text-text-muted leading-relaxed">{category.intro}</p>}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((feature) => (
                  <FeatureCard key={feature.title} {...feature} />
                ))}
              </div>
              {category.extra}
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-4">
              Ready to See These Features in Action?
            </h2>
            <p className="text-text-muted mb-8 max-w-lg mx-auto">
              Request a personalized demo and explore how DLabMate fits your lab&apos;s workflow.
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
