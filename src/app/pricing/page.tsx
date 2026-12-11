import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicCatalog } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'Pricing & Plans',
  description: 'Monthly and yearly subscription plans for dental labs in Nepal.',
};

export default async function PricingPage() {
  const catalog = await fetchPublicCatalog();
  const plans = catalog?.plans || [];

  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <section className="pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading
              eyebrow="Pricing & Plans"
              title="Transparent Plans Built for Nepal's Dental Labs"
              description="Choose a monthly or yearly plan that fits your case volume. Every verified lab starts with a free trial."
            />

            {/* Trial Banner */}
            {catalog?.trial && (
              <div className="max-w-4xl mx-auto mb-12 p-6 bg-gradient-to-r from-primary/10 via-mint/20 to-primary/10 border border-primary/20 rounded-2xl text-center">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-primary bg-white px-3 py-1 rounded-full shadow-sm mb-2">
                  Special Launch Offer
                </span>
                <h3 className="text-xl font-bold text-text-primary mb-1">
                  {catalog.trial.durationMonths}-Month Free Trial Included
                </h3>
                <p className="text-sm text-text-muted">
                  Every verified dental lab gets {catalog.trial.monthlyIncludedCredits} free cases per month for {catalog.trial.durationMonths} full months!
                </p>
              </div>
            )}

            {/* Live prices could not be loaded: never show guessed prices (issue Q-5). */}
            {!catalog && (
              <div className="max-w-2xl mx-auto mb-16 p-8 rounded-2xl border border-border bg-white text-center">
                <h3 className="text-xl font-bold text-text-primary mb-2">Prices are not available right now</h3>
                <p className="text-sm text-text-muted mb-5">
                  We could not load the latest plans. Please refresh the page in a minute, or contact us and we will share current pricing.
                </p>
                <a href="/contact" className="inline-block px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-deep transition-all shadow-md">
                  Contact us
                </a>
              </div>
            )}

            {/* Plans Grid */}
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
              {plans.map((plan) => (
                <div
                  key={plan.code}
                  className={`relative rounded-2xl border bg-white p-8 flex flex-col justify-between transition-all hover:shadow-card-hover ${
                    plan.code === 'growth' ? 'border-primary shadow-lg ring-2 ring-primary/20' : 'border-border'
                  }`}
                >
                  {plan.code === 'growth' && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-extrabold rounded-full shadow-md">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-text-primary mb-1">{plan.name}</h3>
                    <p className="text-sm text-text-muted mb-6">{plan.description}</p>

                    <div className="mb-6 pb-6 border-b border-border">
                      <span className="text-4xl font-extrabold text-text-primary">
                        NPR {plan.monthlyPriceNpr.toLocaleString()}
                      </span>
                      <span className="text-sm text-text-muted ml-1">/ month</span>
                      <div className="mt-2 text-xs font-bold text-primary">
                        Includes {plan.isUnlimited ? "Unlimited" : plan.monthlyIncludedCredits} Cases / Month
                      </div>
                      {plan.yearlyPriceNpr ? (
                        <div className="mt-1 text-xs text-text-muted">
                          or NPR {plan.yearlyPriceNpr.toLocaleString()} / year
                          {plan.yearlyPriceNpr < plan.monthlyPriceNpr * 12
                            ? ` (save NPR ${(plan.monthlyPriceNpr * 12 - plan.yearlyPriceNpr).toLocaleString()})`
                            : ''}
                        </div>
                      ) : null}
                    </div>

                    <ul className="space-y-3 mb-8">
                      <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        {plan.isUnlimited ? "Unlimited" : plan.monthlyIncludedCredits} Included Cases Monthly
                      </li>
                      {plan.storageUnlimited || plan.storageLimitGb ? (
                        <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          {plan.storageUnlimited ? "Unlimited storage for 3D scan files (fair use)" : `${plan.storageLimitGb} GB storage for 3D scan files`}
                        </li>
                      ) : null}
                      {plan.includesAi ? (
                        <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          Milo AI assistant included
                        </li>
                      ) : null}
                      {siteConfig.teamAccountsLive && plan.allowedAdditionalStaff ? (
                        <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          {plan.allowedAdditionalStaff} staff {plan.allowedAdditionalStaff === 1 ? 'login' : 'logins'} besides the owner
                        </li>
                      ) : null}
                      <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        Full 9-Stage Workflow Pipeline
                      </li>
                      <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        Surgical Guide Tracking Suite
                      </li>
                      <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        Clinic Case Requests &amp; 3D Scan Viewer
                      </li>
                      <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        First 3 Repeats per Case Free
                      </li>
                      <li className="flex items-center gap-2.5 text-sm text-text-primary/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        Free Access for Partner Clinics
                      </li>
                    </ul>
                  </div>

                  <a
                    href={`${siteConfig.appUrl}/register`}
                    className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all shadow-md ${
                      plan.code === 'growth'
                        ? 'bg-primary text-white hover:bg-primary-deep shadow-primary/30'
                        : 'bg-primary-soft text-primary hover:bg-primary/10'
                    }`}
                  >
                    Select {plan.name}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-12 max-w-3xl mx-auto grid sm:grid-cols-3 gap-4 text-center">
              {[
                { title: 'Khalti or Bank Transfer', desc: 'Pay online with Khalti, or transfer and upload your receipt.' },
                { title: 'Upgrade Any Time', desc: 'The unused part of your current plan is taken off the price.' },
                { title: 'Invoices Included', desc: 'View and print an invoice for every payment.' },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-border p-5">
                  <h3 className="text-sm font-bold text-text-primary mb-1">{item.title}</h3>
                  <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
