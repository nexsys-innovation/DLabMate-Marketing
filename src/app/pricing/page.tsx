import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PageHero, Container, Check, buttonClass } from '@/components/ui';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicCatalog } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'Pricing & Plans',
  description: 'Monthly and yearly subscription plans for dental labs in Nepal.',
};

const paymentNotes = [
  { title: 'Khalti or bank transfer', desc: 'Pay online with Khalti, or transfer and upload your receipt.' },
  { title: 'Upgrade any time', desc: 'The unused part of your current plan is taken off the price.' },
  { title: 'Invoices included', desc: 'View and print an invoice for every payment.' },
];

export default async function PricingPage() {
  const catalog = await fetchPublicCatalog();
  const plans = catalog?.plans || [];

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Pricing & Plans"
          title="Transparent Plans Built for Nepal's Dental Labs"
          body="Choose a monthly or yearly plan that fits your case volume. Every verified lab starts with a free trial."
        />

        <section className="py-16 sm:py-20">
          <Container>
            {catalog?.trial && (
              <div className="mb-12 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 border-l-2 border-primary bg-white px-6 py-5">
                <p className="font-semibold text-text-primary">
                  {catalog.trial.durationMonths}-month free trial included
                </p>
                <p className="text-[15px] text-text-muted">
                  Every verified dental lab gets {catalog.trial.monthlyIncludedCredits} free cases per month for {catalog.trial.durationMonths} full months.
                </p>
              </div>
            )}

            {/* Live prices could not be loaded: never show guessed prices (issue Q-5). */}
            {!catalog && (
              <div className="mb-16 max-w-2xl border border-border bg-white rounded-xl p-8">
                <h2 className="text-xl font-bold text-text-primary mb-2">Prices are not available right now</h2>
                <p className="text-[15px] text-text-muted mb-5">
                  We could not load the latest plans. Please refresh the page in a minute, or contact us and we will share current pricing.
                </p>
                <a href="/contact" className={buttonClass('primary')}>
                  Contact us
                </a>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan) => {
                const featured = plan.code === 'growth';
                const caseCount = plan.isUnlimited ? 'Unlimited' : plan.monthlyIncludedCredits;
                const included = [
                  `${caseCount} included cases monthly`,
                  plan.storageUnlimited || plan.storageLimitGb
                    ? plan.storageUnlimited
                      ? 'Unlimited storage for 3D scan files (fair use)'
                      : `${plan.storageLimitGb} GB storage for 3D scan files`
                    : null,
                  plan.includesAi ? 'Milo AI assistant included' : null,
                  siteConfig.teamAccountsLive && plan.allowedAdditionalStaff
                    ? `${plan.allowedAdditionalStaff} staff ${plan.allowedAdditionalStaff === 1 ? 'login' : 'logins'} besides the owner`
                    : null,
                  'Full 9-stage workflow pipeline',
                  'Surgical guide tracking',
                  'Clinic case requests and 3D scan viewer',
                  'First 3 repeats per case free',
                  'Free access for partner clinics',
                ].filter((x): x is string => Boolean(x));

                return (
                  <div
                    key={plan.code}
                    className={`rounded-xl bg-white p-7 flex flex-col ${
                      featured ? 'border border-primary ring-1 ring-primary' : 'border border-border'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="text-xl font-bold text-text-primary">{plan.name}</h2>
                      {featured && <span className="text-xs font-semibold text-primary">Most popular</span>}
                    </div>
                    <p className="mt-1 text-sm text-text-muted min-h-[2.5rem]">{plan.description}</p>

                    <div className="mt-6 pb-6 border-b border-border">
                      <p>
                        <span className="text-4xl font-bold text-text-primary tabular-nums font-[family-name:var(--font-display)]">
                          NPR {plan.monthlyPriceNpr.toLocaleString()}
                        </span>
                        <span className="text-sm text-text-muted ml-1">/ month</span>
                      </p>
                      <p className="mt-2 text-sm font-semibold text-primary">Includes {caseCount} cases / month</p>
                      {plan.yearlyPriceNpr ? (
                        <p className="mt-1 text-sm text-text-muted">
                          or NPR {plan.yearlyPriceNpr.toLocaleString()} / year
                          {plan.yearlyPriceNpr < plan.monthlyPriceNpr * 12
                            ? ` (save NPR ${(plan.monthlyPriceNpr * 12 - plan.yearlyPriceNpr).toLocaleString()})`
                            : ''}
                        </p>
                      ) : null}
                    </div>

                    <ul className="mt-6 mb-8 space-y-2.5 text-sm text-text-primary/85 flex-1">
                      {included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={`${siteConfig.appUrl}/register`}
                      className={buttonClass(featured ? 'primary' : 'secondary', 'w-full')}
                    >
                      Select {plan.name}
                    </a>
                  </div>
                );
              })}
            </div>

            <dl className="mt-16 grid sm:grid-cols-3 border-t border-border sm:divide-x divide-border">
              {paymentNotes.map((item, i) => (
                <div key={item.title} className={`pt-6 pb-2 ${i > 0 ? 'sm:pl-8' : ''} ${i < 2 ? 'sm:pr-8' : ''}`}>
                  <dt className="font-semibold text-text-primary">{item.title}</dt>
                  <dd className="mt-1.5 text-[15px] text-text-muted leading-relaxed">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
