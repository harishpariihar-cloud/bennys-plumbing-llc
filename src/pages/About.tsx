import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, CallBanner, SectionHeading } from '@/components/Sections';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { Phone, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <>
      <Seo
        title={`About Us | ${SITE.name} — ${SITE.baseCity}, AZ Plumber`}
        description={`Learn about ${SITE.name}, a plumbing company based in ${SITE.baseCity}, AZ serving the ${SITE.region}. Call ${SITE.phoneDisplay}.`}
        path="/about"
      />
      <JsonLd
        type="about"
        crumbs={[
          { name: 'About Us', path: '/about' },
        ]}
      />

      <PageHero
        eyebrow="About Us"
        title={`A ${SITE.baseCity} Plumbing Company Built on Straight Answers`}
        description={`${SITE.name} provides professional residential and commercial plumbing services across the ${SITE.region}.`}
        image="https://images.pexels.com/photos/8486928/pexels-photo-8486928.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Professional plumber holding a wrench on a job site"
        crumbs={[{ name: 'About Us', path: '/about' }]}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Who We Are"
                title="Plumbing Done the Way It Should Be"
                align="left"
              />
              <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-charcoal-700">
                <p>
                  {SITE.name} is a plumbing company based in {SITE.baseCity}, Arizona. We work with homeowners and
                  businesses across the West Valley — from the established neighborhoods of Glendale, Peoria, and Sun
                  City to the fast-growing communities of Surprise and Goodyear.
                </p>
                <p>
                  We believe good plumbing service starts with listening. When you call, you talk to people who know
                  the trade — not a call center. We diagnose the actual problem, explain it clearly, and lay out your
                  options with honest pricing before any work begins.
                </p>
                <p>
                  Arizona's hard water, desert heat, and slab-home construction create plumbing challenges you won't
                  find in other parts of the country. Our work reflects that experience: water heaters sized for real
                  household demand, leak repairs that address the cause, and drain work that clears the line — not
                  just the symptom.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-card-lg">
              <img
                src="https://images.pexels.com/photos/39885416/pexels-photo-39885416.jpeg?auto=compress&cs=tinysrgb&w=960"
                alt="Plumber working with copper pipe on an Arizona plumbing installation"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-50 py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Verified Plumbing Services"
            description="These are the services we provide every day across our Arizona service area."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-card">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-aqua-500" />
                <span className="font-semibold text-navy-900">{s.name}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-2.5 rounded-xl bg-aqua-500 px-8 py-4 text-base font-bold text-white shadow-card transition-all hover:bg-aqua-600"
            >
              <Phone className="h-5 w-5" />
              Speak With Our Plumbing Team
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Work With Every Customer"
          />
          <ol className="mt-10 space-y-6">
            {[
              {
                title: 'Listen first',
                desc: 'Your call starts with your description of the problem — what you\'re seeing, when it started, and what it\'s costing you.',
              },
              {
                title: 'Diagnose honestly',
                desc: 'We find the real cause before we quote anything. If the fix is simple, we say so. If it\'s bigger, we show you why.',
              },
              {
                title: 'Do the work right',
                desc: 'Repairs and installations are completed to code, tested under working conditions, and cleaned up after.',
              },
              {
                title: 'Leave you confident',
                desc: 'You know what was done, why, and what to watch for in the future — before we leave your property.',
              },
            ].map((step, i) => (
              <li key={step.title} className="flex gap-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-problue-100 font-display font-extrabold text-problue-600">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-charcoal-600">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallBanner
        title="Talk Directly With Our Plumbing Team"
        description={`Call ${SITE.name} at ${SITE.phoneDisplay} and tell us what you need.`}
      />
    </>
  );
}
