import Link from 'next/link';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import HomeFAQ from '@/components/HomeFAQ';
import ScanViewerDemo from '@/components/ScanViewerDemo';
import {
  CaseDetailsShot,
  IntakePreview,
  SurgicalGuidePreview,
  ClinicPortalPreview,
  StagePipeline,
} from '@/components/ProductPreviews';
import { Container, Eyebrow, ButtonLink, ArrowRight, CheckList, FeatureList, CtaBand } from '@/components/ui';
import { icons, WhatsAppIcon } from '@/components/icons';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicSiteSettings, fetchPublicFaqs } from '@/lib/marketing-api';

const facts = [
  { value: '9 stages', label: 'from Entered to Delivered' },
  { value: '10 scans', label: 'per case, up to 200 MB each' },
  { value: '3 repeats', label: 'free on every case' },
  { value: 'Free', label: 'for partner clinics' },
];

const coreWorkflows: {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  preview: ReactNode;
}[] = [
  {
    eyebrow: 'Case intake',
    title: 'Every case detail in one record, not spread across notebooks and chats',
    body: 'Record clinic, doctor, patient, teeth, work type, material, shade and dates on an FDI tooth chart. Use one prescription for all teeth or set each tooth separately, using your lab’s own material and work-type lists.',
    points: [
      'Per-tooth prescriptions on the tooth chart',
      'Register numbers built from the Nepali (BS) date',
      'A QR sticker for the case box, ready to print',
    ],
    preview: <IntakePreview />,
  },
  {
    eyebrow: 'Surgical guide tracking',
    title: 'Surgical guide cases get their own steps',
    body: 'CBCT, impression, implant planning, guide design, printing and sleeves are tracked as separate steps, with implant sites marked on the tooth chart. Anyone in the lab can see what the guide is waiting on.',
    points: [
      'A dedicated form for guide cases',
      'Printing and sleeve status tracked on their own',
      'Same case number, comments and scans as any other case',
    ],
    preview: <SurgicalGuidePreview />,
  },
  {
    eyebrow: 'Clinic portal',
    title: 'Give partner clinics live case visibility without constant WhatsApp follow-ups',
    body: 'Clinics log in to their own free portal. They send new cases with scans and notes, see each case’s current stage and due date, and ask questions on the case itself. Every stage change notifies them.',
    points: [
      'Clinics send cases; you accept or decline with a reason',
      'Stage, delivery status and due date, always current',
      'Questions and files stay on the case, not in a chat thread',
    ],
    preview: <ClinicPortalPreview />,
  },
];

const moreFeatures = [
  {
    icon: icons.send,
    title: 'Case requests from clinics',
    description: 'Clinics send new cases with teeth, shade, notes and scans. Accept each one as a case with your own register number, or decline with a reason.',
  },
  {
    icon: icons.message,
    title: 'Case discussion',
    description: 'Shade questions and re-scan requests go on the case, with photos, PDFs and scans attached, instead of getting lost in a chat.',
  },
  {
    icon: icons.repeat,
    title: 'Repeat and remake cases',
    description: 'Create a repeat from the original case with a reason. It is numbered -R1, -R2 automatically, and the first 3 repeats of every case are free.',
  },
  {
    icon: icons.qr,
    title: 'QR case stickers',
    description: 'Print a sticker for each case box. Scan it to open the case straight away.',
  },
  {
    icon: icons.printer,
    title: 'Print, PDF and CSV',
    description: 'Pick your columns, select cases across pages, then print, save as PDF or export to CSV.',
  },
  {
    icon: icons.dashboard,
    title: 'Dashboard',
    description: 'Cases due today, upcoming, overdue and delivered today on one screen, so a deadline is never a surprise.',
  },
  {
    icon: icons.bell,
    title: 'Notifications and reminders',
    description: 'In-app and push notifications, a daily overdue email, and reminders before your plan or monthly cases run out.',
  },
  {
    icon: icons.sparkles,
    title: 'Milo AI assistant',
    description: 'Case summaries, deadline risk flags, plain-English case lookups and drafts of messages to doctors.',
  },
];

const onboarding = [
  { step: '1', title: 'Register', desc: 'Create a lab or clinic account with your business name, contact details and address.' },
  { step: '2', title: 'Submit documents', desc: 'Upload your PAN/VAT and registration documents. Labs can enter up to 10 cases while they wait.' },
  { step: '3', title: 'Start working', desc: 'Once our team approves the account, your portal opens in full and labs start their free trial.' },
];

export default async function HomePage() {
  const [siteSettings, faqs] = await Promise.all([fetchPublicSiteSettings(), fetchPublicFaqs()]);
  const phone = siteSettings?.phone || siteConfig.contact.phone;
  const whatsapp = (siteSettings?.whatsappNumber || '9779709074008').replace(/\s+/g, '');

  const nepalPoints = [
    { icon: icons.calendar, title: 'Nepali dates', desc: 'Arrival and due dates in Bikram Sambat, and register numbers built from the BS date.' },
    { icon: icons.card, title: 'Khalti or bank transfer', desc: 'Pay for a plan with Khalti, or transfer and upload the receipt.' },
    { icon: icons.phone, title: 'Local support', desc: 'Talk to us by phone or WhatsApp on a Nepali number.' },
    { icon: icons.printer, title: 'Print-ready', desc: 'Case lists and QR stickers print on ordinary office printers.' },
  ];

  return (
    <>
      <Header />
      <main>
        {/* ── Hero ───────────────────────────────────── */}
        <section className="pt-32 pb-16 sm:pb-20 bg-white">
          <Container className="grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-center">
            <div>
              {siteSettings?.isBannerActive && siteSettings?.bannerNotice && (
                <p className="mb-6 text-sm text-text-primary border-l-2 border-primary pl-3">{siteSettings.bannerNotice}</p>
              )}
              <Eyebrow>Dental Lab Management Software · Nepal</Eyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-text-primary leading-[1.08]">
                {siteSettings?.heroHeadline || 'Keep Your Dental Lab Cases and Clinic Partners in Sync'}
              </h1>
              <p className="mt-6 text-lg text-text-muted leading-relaxed max-w-xl">
                {siteSettings?.heroSubheadline ||
                  'Organize case details, follow production stages, track delivery status, and give partner clinics a clearer view of their cases with DLabMate.'}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/demo" arrow>Request a Demo</ButtonLink>
                <ButtonLink href={`${siteConfig.appUrl}/register`} variant="secondary">Create an Account</ButtonLink>
              </div>
              <p className="mt-6 text-sm text-text-muted">
                Free trial for verified labs. Always free for clinics.
              </p>
            </div>
            <CaseDetailsShot />
          </Container>
        </section>

        {/* ── Facts ──────────────────────────────────── */}
        <section className="border-y border-border bg-background">
          <Container>
            <dl className="grid grid-cols-2 lg:grid-cols-4 divide-border lg:divide-x">
              {facts.map((f, i) => (
                <div key={f.value} className={`py-6 lg:px-8 ${i === 0 ? 'lg:pl-0' : ''} ${i < 2 ? 'border-b lg:border-b-0 border-border' : ''}`}>
                  <dt className="text-2xl font-bold text-text-primary font-[family-name:var(--font-display)]">{f.value}</dt>
                  <dd className="mt-1 text-sm text-text-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* ── Core workflows ─────────────────────────── */}
        <section className="py-20 sm:py-28 bg-white">
          <Container>
            <SectionHeading
              eyebrow="What it does"
              title="Built for Daily Lab & Clinic Operations"
              description="Three parts of the day that DLabMate takes off paper and out of the phone."
            />
            <div className="space-y-20 sm:space-y-28">
              {coreWorkflows.map((w, i) => (
                <div key={w.eyebrow} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <Eyebrow>{w.eyebrow}</Eyebrow>
                    <h3 className="text-2xl sm:text-[1.75rem] font-bold text-text-primary leading-snug">{w.title}</h3>
                    <p className="mt-4 text-text-muted leading-relaxed">{w.body}</p>
                    <CheckList items={w.points} className="mt-6" />
                  </div>
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>{w.preview}</div>
                </div>
              ))}
            </div>

            <div className="mt-24 pt-14 border-t border-border">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <h3 className="text-xl font-bold text-text-primary">Also in DLabMate</h3>
                <Link href="/features" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-deep">
                  All features <ArrowRight size={14} />
                </Link>
              </div>
              <FeatureList items={moreFeatures} />
            </div>
          </Container>
        </section>

        {/* ── 3D scans ───────────────────────────────── */}
        <section className="py-20 sm:py-28 bg-background border-t border-border">
          <Container className="grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-14 items-center">
            <div>
              <Eyebrow>3D scan files</Eyebrow>
              <h2 className="text-3xl sm:text-[2.5rem] font-bold text-text-primary leading-[1.15]">
                Open every scan in 3D, right in the browser
              </h2>
              <p className="mt-5 text-text-muted leading-relaxed">
                Keep the STL, PLY and OBJ files with the case they belong to. Labs and clinics open them in 3D with no extra software. Try it: drag the model.
              </p>
              <CheckList
                className="mt-6"
                items={[
                  'Up to 10 scans per case, 200 MB each',
                  'Mark each file upper, lower or bite and view them together',
                  'Clinics attach scans when they send a case',
                  'Download the original file any time',
                ]}
              />
            </div>
            <ScanViewerDemo />
          </Container>
        </section>

        {/* ── Production pipeline ────────────────────── */}
        <section className="py-20 sm:py-28 bg-white border-t border-border">
          <Container>
            <SectionHeading
              eyebrow="Production"
              title="Track every production stage"
              description="Each case moves through the stages that apply to its work type. Change a stage from the Status page and the clinic sees it at once."
            />
            <StagePipeline />
            <p className="mt-10 text-sm text-text-muted max-w-2xl">
              Not every case needs every step. Regular prosthetic cases, surgical guide cases and other work types each use their own stages. Production and delivery are tracked separately, so you know what is ready and what has been handed over.
            </p>
          </Container>
        </section>

        {/* ── Labs and clinics ───────────────────────── */}
        <section className="bg-background border-t border-border">
          <Container className="grid md:grid-cols-2 md:divide-x divide-border">
            {[
              {
                href: '/for-labs',
                icon: icons.lab,
                title: 'For dental labs',
                body: 'Take case requests from clinics, track every stage and deadline, and keep scans, comments and case details in one place.',
              },
              {
                href: '/for-clinics',
                icon: icons.clinic,
                title: 'For dental clinics',
                body: 'Send cases to your lab with scans and notes, follow production and delivery, and talk to the lab on each case. Free for clinics.',
              },
            ].map((a, i) => (
              <Link
                key={a.href}
                href={a.href}
                className={`group block py-14 ${i === 0 ? 'md:pr-12' : 'md:pl-12 border-t md:border-t-0 border-border'}`}
              >
                <span className="text-primary">{a.icon}</span>
                <h2 className="mt-4 text-2xl font-bold text-text-primary">{a.title}</h2>
                <p className="mt-3 text-text-muted leading-relaxed max-w-md">{a.body}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </Container>
        </section>

        {/* ── Made for Nepal ─────────────────────────── */}
        <section className="py-20 sm:py-28 bg-white border-t border-border">
          <Container className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <Eyebrow>Made for Nepal</Eyebrow>
              <h2 className="text-3xl sm:text-[2.5rem] font-bold text-text-primary leading-[1.15]">
                Built with Nepal’s dental industry in mind
              </h2>
              <p className="mt-5 text-text-muted leading-relaxed">
                DLabMate uses Nepali (Bikram Sambat) dates for cases and register numbers, takes payments by Khalti or bank transfer, and gives direct support through a local phone number and WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-lg text-sm font-semibold hover:bg-[#1fb855] transition-colors"
                >
                  <WhatsAppIcon size={18} />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-border rounded-lg text-sm font-semibold text-text-primary hover:border-text-primary/30 transition-colors [&_svg]:w-4 [&_svg]:h-4"
                >
                  {icons.phone}
                  {phone}
                </a>
              </div>
            </div>
            <ul className="divide-y divide-border border-y border-border self-start">
              {nepalPoints.map((p) => (
                <li key={p.title} className="flex gap-4 py-5">
                  <span className="text-primary shrink-0 mt-0.5 [&_svg]:w-5 [&_svg]:h-5">{p.icon}</span>
                  <div>
                    <h3 className="font-semibold text-text-primary">{p.title}</h3>
                    <p className="mt-1 text-[15px] text-text-muted leading-relaxed">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* ── Onboarding ─────────────────────────────── */}
        <section className="py-20 sm:py-28 bg-background border-t border-border">
          <Container>
            <SectionHeading
              eyebrow="Getting started"
              title="Account Verification & Onboarding"
              description="Every lab and clinic is checked by our team before full access, so you know who you are working with."
            />
            <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
              {onboarding.map((s) => (
                <li key={s.step} className="border-t-2 border-primary pt-5">
                  <p className="text-sm font-semibold text-primary tabular-nums">Step {s.step}</p>
                  <h3 className="mt-2 text-lg font-bold text-text-primary">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-text-muted leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-sm text-text-muted max-w-2xl">
              Verification is an administrative account review, not a clinical accreditation.{' '}
              <Link href="/how-it-works" className="font-semibold text-primary hover:text-primary-deep">
                How verification works
              </Link>
            </p>
          </Container>
        </section>

        {/* ── Pricing ────────────────────────────────── */}
        <section className="py-16 sm:py-20 bg-white border-t border-border">
          <Container className="grid lg:grid-cols-[3fr_2fr] gap-8 items-center">
            <div>
              <Eyebrow>Pricing</Eyebrow>
              <h2 className="text-3xl font-bold text-text-primary leading-tight">Plans by case volume, monthly or yearly</h2>
              <p className="mt-4 text-text-muted leading-relaxed max-w-xl">
                File storage for 3D scans is included in every plan. Every verified lab starts with a free trial, and clinics always use DLabMate for free.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href="/pricing" arrow>View Pricing</ButtonLink>
              <ButtonLink href="/demo" variant="secondary">Request a Demo</ButtonLink>
            </div>
          </Container>
        </section>

        {/* ── FAQ ────────────────────────────────────── */}
        <section className="py-20 sm:py-28 bg-background border-t border-border">
          <Container className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="text-3xl font-bold text-text-primary leading-tight">Common questions</h2>
              <p className="mt-4 text-text-muted leading-relaxed">About accounts, clinics, pricing and support.</p>
              <Link href="/faq" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-deep">
                All questions <ArrowRight size={14} />
              </Link>
            </div>
            <HomeFAQ initialFaqs={faqs} />
          </Container>
        </section>

        <CtaBand
          title="See how DLabMate fits your lab’s workflow"
          body="Request a personalized demo and see how DLabMate organizes your cases, takes requests from clinics, and keeps scans and conversations with each case."
        >
          <ButtonLink href="/demo" variant="inverse" arrow>Request a Demo</ButtonLink>
          <ButtonLink href={`${siteConfig.appUrl}/register`} variant="inverse-outline">Create an Account</ButtonLink>
        </CtaBand>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
