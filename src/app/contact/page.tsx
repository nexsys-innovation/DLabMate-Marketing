import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LeadForm from '@/components/LeadForm';
import { Container, Eyebrow } from '@/components/ui';
import { icons, WhatsAppIcon } from '@/components/icons';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicSiteSettings } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact DLabMate for demo requests, pricing, support, or general enquiries. Reach us via email, phone, or WhatsApp.',
};

export default async function ContactPage() {
  const siteSettings = await fetchPublicSiteSettings();

  const generalEmail = siteSettings?.infoEmail || siteConfig.contact.generalEmail;
  const supportEmail = siteSettings?.supportEmail || siteConfig.contact.supportEmail;
  const phone = siteSettings?.phone || siteConfig.contact.phone;
  const phoneLink = `tel:${phone.replace(/\s+/g, '')}`;
  const whatsappNumber = siteSettings?.whatsappNumber || '9779709074008';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\s+/g, '')}`;

  const contactMethods = [
    {
      icon: icons.mail,
      title: 'General enquiries',
      value: generalEmail,
      href: `mailto:${generalEmail}`,
      description: 'For demos, partnerships, and general questions',
    },
    {
      icon: icons.mail,
      title: 'Support',
      value: supportEmail,
      href: `mailto:${supportEmail}`,
      description: 'For technical support and account issues',
    },
    {
      icon: icons.phone,
      title: 'Phone',
      value: phone,
      href: phoneLink,
      description: 'Call us directly',
    },
    {
      icon: <WhatsAppIcon size={20} />,
      title: 'WhatsApp',
      value: phone,
      href: whatsappLink,
      description: 'Message us on WhatsApp',
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-32 pb-20">
        <Container className="grid lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-[1.1]">Get in touch</h1>
            <p className="mt-5 text-text-muted leading-relaxed">
              Have a question about DLabMate? Want to request a demo or discuss pricing? Reach out through any of our contact channels, or use the form to send us a message.
            </p>

            <ul className="mt-10 divide-y divide-border border-y border-border">
              {contactMethods.map((method) => (
                <li key={method.title}>
                  <a
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 py-5 group"
                  >
                    <span className="text-primary shrink-0 mt-0.5 [&_svg]:w-5 [&_svg]:h-5">{method.icon}</span>
                    <span>
                      <span className="block text-sm text-text-muted">{method.title}</span>
                      <span className="block font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {method.value}
                      </span>
                      <span className="block mt-0.5 text-sm text-text-muted">{method.description}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="bg-white rounded-xl border border-border p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="text-xl font-bold text-text-primary">Send us a message</h2>
              <p className="mt-1 text-sm text-text-muted mb-6">We&apos;ll get back to you as soon as possible.</p>
              <LeadForm formType="contact" />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
