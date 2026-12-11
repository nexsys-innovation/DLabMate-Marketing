import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PageHero, Container, ButtonLink, CheckList, CtaBand } from '@/components/ui';
import { icons } from '@/components/icons';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'Learn how to get started with DLabMate: register, submit verification documents, get approved, and start managing your dental lab cases.',
};

const steps = [
  {
    number: '01',
    title: 'Register Your Account',
    description: 'Choose whether you are a dental lab or a clinic. Fill in your details — lab name, contact information, and business type. Registration is quick and straightforward.',
    details: [
      'Lab owners register their dental lab',
      'Clinics register as partner practices',
      'Basic details: name, email, phone, address',
    ],
  },
  {
    number: '02',
    title: 'Submit Verification Documents',
    description: 'Upload your verification documents for administrative review. This step ensures the integrity of the platform for all users.',
    details: [
      'PAN/VAT number, company registration certificate and PAN/VAT document',
      'Check your submission status anytime',
      'Labs can enter up to 10 cases while they wait',
    ],
  },
  {
    number: '03',
    title: 'Admin Review & Approval',
    description: 'Our team reviews your submitted documents. Once approved, your account is fully activated, and labs start their free trial automatically.',
    details: [
      'Administrative verification review',
      'Account activation upon approval',
      'If something is missing, you see why and can resubmit',
    ],
  },
  {
    number: '04',
    title: 'Start Using Your Portal',
    description: 'Access your dedicated lab or clinic portal. Clinics send cases to their lab; labs accept them, track production and keep scans and comments with each case.',
    details: [
      'Labs: case requests, case management, 3D scans, production tracking, QR stickers',
      'Clinics: send cases, track status and delivery, view scans, all for free',
      'Both: case discussion, notifications, two-factor login, print and export',
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="How It Works"
          title="From Registration to Case Management"
          body="Getting started with DLabMate is a straightforward process. Here’s what to expect."
        />

        <section className="py-16 sm:py-20">
          <Container>
            <ol className="max-w-4xl">
              {steps.map((step, i) => (
                <li key={step.number} className="relative grid grid-cols-[48px_1fr] sm:grid-cols-[64px_1fr] gap-4 sm:gap-6">
                  <div className="flex flex-col items-center">
                    <span className="w-10 h-10 rounded-full border border-primary/40 bg-white text-primary flex items-center justify-center text-sm font-semibold tabular-nums">
                      {step.number}
                    </span>
                    {i < steps.length - 1 && <span className="w-px flex-1 bg-border my-2" aria-hidden="true" />}
                  </div>
                  <div className={i < steps.length - 1 ? 'pb-12' : ''}>
                    <h2 className="text-xl sm:text-2xl font-bold text-text-primary mt-1.5">{step.title}</h2>
                    <p className="mt-3 text-text-muted leading-relaxed">{step.description}</p>
                    <CheckList items={step.details} className="mt-5" />
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="pb-20">
          <Container>
            <aside className="max-w-4xl flex gap-4 border-l-2 border-amber bg-white py-5 px-6">
              <span className="text-[#9a6a1a] shrink-0 mt-0.5 [&_svg]:w-5 [&_svg]:h-5">{icons.info}</span>
              <div>
                <h2 className="font-semibold text-text-primary">About account verification</h2>
                <p className="mt-1.5 text-[15px] text-text-muted leading-relaxed">
                  Verification is an administrative account review to ensure the integrity of the platform. It is not a clinical accreditation or certification. Account access is restricted until the verification review is completed.
                </p>
              </div>
            </aside>
          </Container>
        </section>

        <CtaBand
          title="Ready to get started?"
          body="Register your lab or clinic today and take the first step toward organized case management."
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
