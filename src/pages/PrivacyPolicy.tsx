import Seo from '@/components/Seo';
import { PageHero } from '@/components/Sections';
import { SITE } from '@/data/site';

const sections = [
  {
    h: 'Information We Collect',
    p: `${SITE.name} is a phone-first plumbing business. This website does not contain contact forms, booking forms, or any other data-entry forms, and we do not collect personal information through this website. We do not use tracking cookies or analytics cookies on this site.`,
  },
  {
    h: 'Phone Calls',
    p: `When you call us at ${SITE.phoneDisplay}, we collect the information you choose to share with us by phone — such as your name, phone number, and details about your plumbing needs — solely to provide plumbing services and communicate with you about them.`,
  },
  {
    h: 'Third-Party Links',
    p: 'This website contains links to third-party services, such as Google Maps. We are not responsible for the privacy practices of those third parties, and we encourage you to review their privacy policies.',
  },
  {
    h: 'Children\'s Privacy',
    p: 'This website is not directed at children under 13, and we do not knowingly collect personal information from children through this site.',
  },
  {
    h: 'Your Rights',
    p: 'Because we do not collect information through this website, there is nothing for you to access, correct, or delete from the site itself. For any questions about information you have shared with us by phone, call us at the number above.',
  },
  {
    h: 'Changes to This Policy',
    p: 'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.',
  },
  {
    h: 'Contact',
    p: `For questions about this Privacy Policy, call ${SITE.name} at ${SITE.phoneDisplay}.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title={`Privacy Policy | ${SITE.name}`}
        description={`Privacy Policy for ${SITE.name}, a plumbing company in ${SITE.baseCity}, AZ. This website collects no data and uses no forms.`}
        path="/privacy-policy"
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How information is handled in connection with this website."
        crumbs={[{ name: 'Privacy Policy', path: '/privacy-policy' }]}
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-charcoal-500">
            Effective date: January 1, 2026
          </p>
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-xl font-bold text-navy-900">{s.h}</h2>
              <p className="mt-3 leading-relaxed text-charcoal-700">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
