import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { fetchPublicPageBySlug } from '@/lib/marketing-api';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'DLabMate privacy policy — how we collect, use, and protect your information.',
};

const DEFAULT_PRIVACY_MARKDOWN = `# Privacy Policy

_Last updated: 11 December 2026_

DLabMate is a case-management platform for dental laboratories and dental clinics, operated by NexSys Innovation Pvt. Ltd. ("we", "us"). This policy explains what information we collect, why we collect it, who we share it with, and the choices you have.

---

## 1. Who this policy covers

- **Labs and clinics** that create an account on DLabMate, and the staff who use those accounts.
- **Visitors** to our website who send us an enquiry.
- **Patients** whose details a lab or clinic enters into a case. We process patient details **on behalf of** that lab or clinic, which is responsible for having the patient's permission to record them.

---

## 2. Information we collect

**Account details**
- Organisation name, contact person, email address, phone number, address or location.
- PAN/VAT number and registration documents uploaded for account verification.
- Your password, which we store only as a one-way encrypted hash. We can never see it.

**Case information** (entered by labs and clinics)
- Patient name, doctor name, register number, tooth numbers, shade, materials, work type, notes, dates and production stage.
- Comments exchanged between a lab and a clinic on a case.

**Billing information**
- Plans purchased (and any credit packs bought earlier), invoices, and payment references.
- Bank-transfer receipts you upload as proof of payment.
- When you pay through Khalti, Khalti handles your payment details. We receive only the payment status, amount and transaction ID, never your wallet PIN or card details.

**Technical information**
- Browser push-notification tokens, if you turn notifications on.
- Login session data kept in your browser's local storage so you stay signed in.
- Security logs such as sign-in attempts, used to protect accounts.

**Website enquiries**
- The name, organisation, phone, email and message you send through our demo or contact forms.

We do **not** use advertising cookies or third-party tracking on our website or app.

---

## 3. How we use information

- To run the platform: create and track cases, connect labs with clinics, and show each account only its own data.
- To verify that labs and clinics are genuine businesses.
- To process payments, issue invoices and keep billing records.
- To send messages you need: verification codes, password resets, case updates, due and overdue reminders, and payment confirmations. You can turn off optional email alerts in Settings.
- To keep accounts secure, for example two-factor authentication and limits on repeated login attempts.
- To answer enquiries and provide support.

We do **not** sell your information, and we do not use patient information for marketing.

---

## 4. Milo AI assistant

Milo is an optional AI assistant inside DLabMate. When you ask it a question or request a case summary, the relevant details from your own account are sent to our AI provider, **Groq**, to generate the answer. Those details can include patient names, case notes and summary figures. Milo can only read data from the signed-in lab or clinic's own account. If you do not use Milo, no data is sent to it.

---

## 5. Service providers we share information with

We share information only with providers that help us run DLabMate, and only what each one needs:

| Provider | What it does |
|---|---|
| MongoDB Atlas | Stores the DLabMate database |
| Vercel | Hosts the website and app |
| Cloudflare R2 | Stores verification documents and payment receipts |
| Google Firebase | Delivers browser push notifications |
| Resend | Sends account and notification emails |
| Groq | Runs the Milo AI assistant (see section 4) |
| Khalti | Processes online payments, when you choose Khalti |

Some of these providers store or process data on servers outside Nepal. We may also disclose information when required by law or by a valid request from a Nepali authority.

---

## 6. How long we keep information

- **Account and case records:** kept while your account is active, so your case history stays available.
- **Deleted cases:** removed from your view straight away, and kept in our records for audit and billing accuracy.
- **Case files (3D scans and comment attachments):** kept for 4 years after the case is delivered, then deleted; the case record stays. If a lab has no active plan or trial for 90 days, its case files are deleted, after two email notices (at least 30 days and about 7 days before). 3D scans on a case you delete are removed straight away.
- **Billing records and invoices:** kept for as long as tax and accounting rules require.
- **Website enquiries:** kept while we follow up with you, and deleted on request.

You can ask us to close your account and delete your data. Records we must keep by law, such as invoices, are retained until that obligation ends.

---

## 7. Security

- All connections to DLabMate are encrypted (HTTPS).
- Passwords are hashed, and optional two-factor authentication is available for every account.
- Each lab or clinic can see only its own cases and records.
- Verification documents and receipts are private files, opened only through short-lived links by the account owner or our verification team.

No system is perfectly secure. If we learn of a breach that affects your information, we will tell you without undue delay.

---

## 8. Your choices and rights

Under the laws of Nepal, including the Privacy Act, 2075 (2018), you can:

- see the information we hold about you;
- ask us to correct it;
- ask us to delete it, subject to the records we must keep;
- turn off optional emails and push notifications at any time.

Patients who want to see or correct their details should contact the lab or clinic that treated them. We will help that lab or clinic respond.

---

## 9. Changes to this policy

We will update this page when our practices change and change the date at the top. For significant changes, we will also notify account holders by email or in the app.

---

## 10. Contact us

For privacy questions or requests:

- **Email:** [support@dlabmate.com](mailto:support@dlabmate.com)
- **Phone:** +977 9709074008`;

export default async function PrivacyPage() {
  const page = await fetchPublicPageBySlug('privacy');
  const markdownContent = page?.contentMarkdown || DEFAULT_PRIVACY_MARKDOWN;

  return (
    <>
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <MarkdownRenderer content={markdownContent} />
        </div>
      </main>
      <Footer />
    </>
  );
}
