// Fallback FAQs, shown only when the CMS (backend) returns none. The CMS list is the source of truth;
// keep this in step with backend/library/marketingFaqs.js.
import { siteConfig } from '@/lib/site-config';

export interface DefaultFaq {
  question: string;
  answer: string;
}

const builtIn: (DefaultFaq & { team?: boolean })[] = [
  {
    question: 'What does DLabMate help a dental lab manage?',
    answer:
      'Everything about a case from intake to delivery: doctor, patient, teeth, work type, material, shade and dates; production stages and delivery status; case requests from clinics; 3D scan files; comments with the clinic; repeats; and due and overdue cases. You can print case lists, save them as PDF or export them to CSV.',
  },
  {
    question: 'Can clinics send cases to their lab?',
    answer:
      'Yes. A verified clinic uses Send Case to choose its lab, enter the patient, teeth, work type, material and shade, add notes and 3D scans, and send it. The lab accepts it (it becomes a case with the lab\'s own register number) or declines with a reason. Requests not answered within 7 days expire. Sending cases is free for clinics.',
  },
  {
    question: 'Can clinics see the progress of their own cases?',
    answer:
      'Yes. Clinics have their own free login to see the production stage and delivery status of each case, open its 3D scans, comment on it, and print or export their case list, without calling the lab.',
  },
  {
    question: 'Can I attach and view 3D scan files?',
    answer:
      'Yes. Labs and clinics can attach STL, PLY and OBJ files to a case (up to 10 files, 200 MB each), mark them upper, lower or bite, and open them in 3D in the browser. Files use the storage included in the lab\'s plan.',
  },
  {
    question: 'Can the lab and clinic discuss a case?',
    answer:
      'Yes. Every case has a discussion where the lab and clinic post messages, for example a shade question or a re-scan request, with up to 5 attachments each (photos, PDF, Word, STL, PLY, ZIP or text). The other side is notified.',
  },
  {
    question: 'Does it support regular and surgical guide cases?',
    answer:
      'Yes. DLabMate has separate workflows for regular prosthetic cases and surgical guide cases. Surgical guide tracking covers CBCT, impression, implant planning, surgical guide, printing and sleeves.',
  },
  {
    question: 'Can I track production and delivery separately?',
    answer:
      'Yes. DLabMate separates production status (the stage a case is in: Entered, Model Prepared, Designed, Fabricated, Finished or QC / Packed) from delivery status (whether the case has been packed and delivered to the clinic).',
  },
  {
    question: 'How do repeat and remake cases work?',
    answer:
      'Open the original case, click Repeat, choose a reason (such as a shade mismatch or a fit issue) and adjust the prescription. The repeat gets the original case number with -R1, -R2 and so on. The first 3 repeats of a case are free; from the 4th, each uses 1 case credit.',
  },
  {
    question: 'How do registration and document verification work?',
    answer:
      'You register your lab or clinic with basic details, then submit verification documents (such as PAN/VAT or Business License). An administrator reviews and approves your account before full platform features are unlocked.',
  },
  {
    question: 'What can an account do before verification?',
    answer:
      'An unverified lab can enter up to 10 cases to try DLabMate. When its documents are approved, the free trial starts automatically and plans can be bought. Clinics can send case requests once they are verified.',
  },
  {
    question: 'Can I use Nepali dates and export case records?',
    answer:
      'Yes. Case dates use the Nepali (Bikram Sambat) calendar, and register numbers are built from the BS date. You can print case lists or save them as PDF, export them to CSV, and print a QR sticker for each case.',
  },
  {
    question: 'How do browser notifications work?',
    answer:
      'DLabMate notifies you in the app and, if you allow notifications in your browser, with push notifications for case updates, new requests and comments. You can also switch on a daily email of overdue cases in Settings (free for clinics; labs need an active paid plan).',
  },
  {
    question: 'How much does DLabMate cost?',
    answer:
      'Labs choose a monthly or yearly plan by case volume; current prices are on the Pricing page. Every verified lab starts with a free trial. Plans include file storage for 3D scans, and you can pay with Khalti or bank transfer. Clinics use DLabMate for free.',
  },
  {
    question: 'Can my staff have their own logins?',
    answer:
      'Yes. The lab owner invites each person by email with a role: Manager, Front Desk or Lab Staff. Each plan includes a number of staff logins besides the owner. Only the owner sees billing and manages the team.',
    team: true,
  },
  {
    question: 'How do I contact support?',
    answer:
      'You can reach our support team at support@dlabmate.com, call us at +977 9709074008, or message us on WhatsApp. For demo requests and general enquiries, use info@dlabmate.com.',
  },
];

export const defaultFaqs: DefaultFaq[] = builtIn
  .filter((faq) => siteConfig.teamAccountsLive || !faq.team)
  .map(({ question, answer }) => ({ question, answer }));
