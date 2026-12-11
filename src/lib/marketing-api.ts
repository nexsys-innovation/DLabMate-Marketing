import { siteConfig } from './site-config';

export interface PublicSiteSettings {
  supportEmail: string;
  infoEmail: string;
  phone: string;
  whatsappNumber: string;
  whatsappText: string;
  heroHeadline: string;
  heroSubheadline: string;
  bannerNotice: string;
  isBannerActive: boolean;
}

export interface PublicFaq {
  _id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5001';

export async function fetchPublicSiteSettings(): Promise<PublicSiteSettings> {
  try {
    const res = await fetch(`${API_BASE}/api/marketing/site`, {
      next: { revalidate: 60 },
    });
    const json = await res.json();
    if (res.ok && json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.warn('Could not fetch remote site settings, using defaults:', err);
  }

  return {
    supportEmail: siteConfig.contact.supportEmail,
    infoEmail: siteConfig.contact.generalEmail,
    phone: siteConfig.contact.phone,
    whatsappNumber: '9779709074008',
    whatsappText: 'Hello DLabMate, I would like to learn more about the platform.',
    heroHeadline: 'Keep your dental lab cases and clinic partners in sync.',
    heroSubheadline:
      'Organize case details, follow production stages, track delivery status, and give partner clinics a clearer view of their cases with DLabMate.',
    bannerNotice: '',
    isBannerActive: false,
  };
}

export async function fetchPublicFaqs(category?: string): Promise<PublicFaq[]> {
  try {
    const url = new URL(`${API_BASE}/api/marketing/faqs`);
    if (category) url.searchParams.set('category', category);

    const res = await fetch(url.toString(), {
      next: { revalidate: 60 },
    });
    const json = await res.json();
    if (res.ok && json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch (err) {
    console.warn('Could not fetch remote FAQs:', err);
  }
  return [];
}

export interface PublicPlan {
  planId: string;
  versionId: string;
  code: string;
  version?: number;
  name: string;
  description: string;
  monthlyPricePaisa: number;
  monthlyPriceNpr: number;
  monthlyIncludedCredits: number;
  isUnlimited?: boolean;
  includesAi?: boolean;
  storageLimitGb?: number | null;
  storageUnlimited?: boolean; // unlimited file storage (fair use)
  allowedAdditionalStaff?: number | null; // staff logins besides the owner (Lab Team Accounts)
  yearlyPricePaisa?: number;
  yearlyPriceNpr?: number;
  billingIntervalMonths: number;
  displayOrder: number;
}

export interface PublicCreditPack {
  _id?: string;
  code?: string;
  version: number;
  name: string;
  creditsPerPack: number;
  pricePaisa: number;
  priceNpr: number;
  currency: string;
}

export interface PublicCatalog {
  onboarding: { includedCredits: number } | null;
  trial: { durationMonths: number; monthlyIncludedCredits: number } | null;
  creditPack: PublicCreditPack | null;
  creditPacks?: PublicCreditPack[];
  plans: PublicPlan[];
}

// Returns null when the live catalog cannot be loaded. The pricing page then says so instead of
// showing built-in prices that may not match what DLabMate charges (issue Q-5).
export async function fetchPublicCatalog(): Promise<PublicCatalog | null> {
  const endpoints = [
    `${API_BASE}/api/billing/catalog`,
    `${API_BASE}/api/billing/public/catalog`,
  ];

  for (const url of endpoints) {
    try {
      const res = await fetch(url, { next: { revalidate: 60 } });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.catalog && Array.isArray(json.catalog.plans) && json.catalog.plans.length > 0) {
          return json.catalog;
        }
      }
    } catch (err) {
      console.warn(`Failed to fetch catalog from ${url}:`, err);
    }
  }

  return null;
}

export interface PublicPage {
  _id: string;
  slug: string;
  title: string;
  metaDescription: string;
  contentMarkdown?: string;
  sections: Record<string, string>;
}

export async function fetchPublicPageBySlug(slug: string): Promise<PublicPage | null> {
  try {
    const res = await fetch(`${API_BASE}/api/marketing/pages/${slug}`, {
      next: { revalidate: 60 },
    });
    const json = await res.json();
    if (res.ok && json.success && json.data) {
      return json.data;
    }
  } catch (err) {
    console.warn(`Could not fetch marketing page ${slug}:`, err);
  }
  return null;
}
