import { fetchPublicSiteSettings } from '@/lib/marketing-api';
import { WhatsAppIcon } from './icons';

export default async function WhatsAppButton() {
  const siteSettings = await fetchPublicSiteSettings();
  const waNumber = siteSettings?.whatsappNumber || '9779709074008';
  const waText = siteSettings?.whatsappText ? encodeURIComponent(siteSettings.whatsappText) : 'Hello%20DLabMate%2C%20I%20would%20like%20a%20demo.';
  const href = `https://wa.me/${waNumber.replace(/\s+/g, '')}?text=${waText}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-frame hover:bg-[#1fb855] transition-colors"
      aria-label="Chat with DLabMate on WhatsApp"
      title="Chat on WhatsApp"
    >
      <WhatsAppIcon size={24} />
    </a>
  );
}
