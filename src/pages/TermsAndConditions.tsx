import Seo from '@/components/Seo';
import { PageHero } from '@/components/Sections';
import { SITE } from '@/data/site';

const sections = [
  {
    h: 'Services',
    p: `${SITE.name} provides residential and commercial plumbing services in ${SITE.baseCity}, Arizona and surrounding communities within our stated service area. The scope, availability, and pricing of any service are confirmed directly by phone before work is scheduled or performed.`,
  },
  {
    h: 'Website Content',
    p: 'The content on this website is provided for general information about our company and services. It does not constitute professional plumbing advice, and it should not be relied upon as a substitute for an on-site diagnosis by a qualified plumber.',
  },
  {
    h: 'No Warranties',
    p: 'This website is provided "as is" without warranties of any kind, express or implied, regarding its accuracy, availability, or fitness for a particular purpose.',
  },
  {
    h: 'Limitation of Liability',
    p: `To the fullest extent permitted by law, ${SITE.name} shall not be liable for any indirect, incidental, or consequential damages arising from the use of, or inability to use, this website. Liability for plumbing services is governed by the terms agreed to directly with each customer.`,
  },
  {
    h: 'Intellectual Property',
    p: 'All content on this website — including text, design, graphics, and branding — is the property of ' + SITE.name + ' and may not be reproduced without written permission. Photographs used on this site are licensed stock images and remain the property of their respective owners.',
  },
  {
    h: 'External Links',
    p: 'This website may link to third-party sites, such as Google Maps. We do not control and are not responsible for the content or availability of external websites.',
  },
  {
    h: 'Governing Law',
    p: 'These Terms and Conditions are governed by the laws of the State of Arizona, United States.',
  },
  {
    h: 'Contact',
    p: `For questions about these Terms and Conditions, call ${SITE.name} at ${SITE.phoneDisplay}.`,
  },
];

export default function TermsAndConditions() {
  return (
    <>
      <Seo
        title={`Terms and Conditions | ${SITE.name}`}
        description={`Terms and Conditions for the ${SITE.name} website, a plumbing company based in ${SITE.baseCity}, AZ.`}
        path="/terms-and-conditions"
      />
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="The terms that apply to your use of this website."
        crumbs={[{ name: 'Terms and Conditions', path: '/terms-and-conditions' }]}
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
