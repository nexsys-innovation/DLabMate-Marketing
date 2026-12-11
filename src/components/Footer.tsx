import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/site-config';
import { fetchPublicSiteSettings } from '@/lib/marketing-api';
import { icons, WhatsAppIcon } from './icons';

const linkGroups = [
  { title: 'Product', links: siteConfig.footerLinks.product },
  { title: 'Company', links: siteConfig.footerLinks.company },
  { title: 'Legal', links: siteConfig.footerLinks.legal },
];

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const siteSettings = await fetchPublicSiteSettings();
  const email = siteSettings?.infoEmail || siteConfig.contact.generalEmail;
  const phone = siteSettings?.phone || siteConfig.contact.phone;
  const whatsapp = (siteSettings?.whatsappNumber || '9779709074008').replace(/\s+/g, '');

  return (
    <footer className="bg-ink text-white/70 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-10 grid gap-12 lg:grid-cols-[2fr_3fr]">
        <div>
          <Link href="/" className="inline-flex" aria-label="DLabMate Home">
            <Image
              src="/brand/dlabmate_logo.png"
              alt="DLabMate"
              width={200}
              height={200}
              className="object-cover object-center h-10 w-40 brightness-0 invert"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed max-w-sm">
            Case management for dental labs, and a free case portal for the clinics they work with.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm [&_svg]:w-4 [&_svg]:h-4">
            <li>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                {icons.mail}
                {email}
              </a>
            </li>
            <li>
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                {icons.phone}
                {phone}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-white mb-4">{group.title}</h2>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Get Started</h2>
            <ul className="space-y-2.5">
              <li>
                <Link href="/demo" className="text-sm hover:text-white transition-colors">
                  Request a Demo
                </Link>
              </li>
              <li>
                <a href={`${siteConfig.appUrl}/register`} className="text-sm hover:text-white transition-colors">
                  Create Account
                </a>
              </li>
              <li>
                <a href={siteConfig.appUrl} className="text-sm hover:text-white transition-colors">
                  Log In
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/50">
          <p>© {currentYear} DLabMate. All rights reserved.</p>
          <p>Built in Nepal for Nepal&apos;s dental labs and clinics.</p>
        </div>
      </div>
    </footer>
  );
}
