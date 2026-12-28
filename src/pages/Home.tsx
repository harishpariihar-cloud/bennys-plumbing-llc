import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { TrustStrip, SectionHeading, CallBanner, FaqList } from '@/components/Sections';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { Phone, ShieldCheck, Wrench, MapPin, ArrowRight, Star } from 'lucide-react';

const heroImg =
  'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1600';

const homeFaqs = [
  {
    q: 'What areas does Benny\'s Plumbing LLC serve?',
    a: `We are based in ${SITE.baseCity}, AZ and serve the ${SITE.region} — including Phoenix, Peoria, Surprise, Sun City, Goodyear, Avondale, El Mirage, Youngtown, and Scottsdale. See our full list of service areas for details.`,
  },
  {
    q: 'How do I request plumbing service?',
    a: `Everything starts with a phone call. Call ${SITE.phoneDisplay}, describe your plumbing issue, and we\'ll discuss the available services and your next steps directly.`,
  },
  {
    q: 'Do you work on both homes and commercial properties?',
    a: 'Yes. We provide residential plumbing services and commercial plumbing work across our Arizona service area.',
  },
  {
    q: 'What plumbing services do you offer?',
    a: 'Our core services include general plumbing, plumbing repair, drain cleaning, water heater repair and installation, leak detection, pipe repair, sewer line repair, toilet repair, and garbage disposal repair. Each service has its own page with details.',
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title={`Plumber in ${SITE.baseCity}, AZ | ${SITE.name}`}
        description={`Professional plumbing services in ${SITE.baseCity}, AZ and the ${SITE.region}. Residential and commercial plumbing, repairs, drains, and water heaters. Call ${SITE.phoneDisplay}.`}
        path="/"
      />
      <JsonLd type="home" />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900">
        <img
          src={heroImg}
          alt="Professional plumber installing plumbing pipes inside a home"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/50" />
        <div className="relative mx-auto max-w-7.5xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-navy-800/80 px-4 py-1.5 text-sm font-semibold text-aqua-300 ring-1 ring-aqua-500/30">
              <Star className="h-4 w-4 fill-aqua-400 text-aqua-400" />
              {SITE.rating.value} Google rating · {SITE.rating.count} reviews
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] text-white md:text-[3.4rem]">
              Professional Plumbing Services in {SITE.baseCity}, AZ
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-navy-100 md:text-xl">
              Need professional plumbing assistance? Contact {SITE.name} to discuss your plumbing needs and available
              services.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SITE.phoneTel}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-aqua-500 px-8 py-4 text-lg font-bold text-white shadow-card-lg transition-all duration-200 hover:bg-aqua-600 hover:scale-[1.02]"
              >
                <Phone className="h-5 w-5" />
                Call {SITE.phoneDisplay}
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-400/60 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-aqua-400 hover:text-aqua-300"
              >
                Explore Our Plumbing Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Services */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Plumbing Services You Can Call On"
            description={`From emergency repairs to planned installations, ${SITE.name} handles the full range of residential and commercial plumbing work.`}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-navy-900">{s.name}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-charcoal-600">{s.tagline}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4">
                    <Link
                      to={`/${s.slug}-${SITE.baseCity.toLowerCase()}-az`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-problue-600 transition-colors hover:text-problue-700"
                    >
                      {s.name} in {SITE.baseCity}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <a
                    href={SITE.phoneTel}
                    className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-navy-50 px-4 py-2.5 text-sm font-bold text-problue-600 transition-colors hover:bg-aqua-500 hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={`Why Homeowners Choose ${SITE.name}`}
            description="We keep our promises simple: show up, diagnose honestly, and do the work right."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Wrench,
                title: 'Professional Workmanship',
                desc: 'Every job is done to code and tested before we leave — from a running toilet to a full water heater installation.',
              },
              {
                icon: ShieldCheck,
                title: 'Honest, Straightforward Service',
                desc: 'We diagnose the real problem and explain your options in plain English. No upselling, no pressure.',
              },
              {
                icon: MapPin,
                title: `Local ${SITE.region} Team`,
                desc: `Based in ${SITE.baseCity}, we work in the same neighborhoods we live in — and we answer to our neighbors.`,
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-problue-100">
                  <Icon className="h-6 w-6 text-problue-600" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-charcoal-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Service Areas"
                title={`Plumbing Service Across the ${SITE.region}`}
                align="left"
                description={`Our home base is ${SITE.baseCity}, Arizona — and from there we serve communities across the West Valley.`}
              />
              <div className="mt-8 flex flex-wrap gap-2.5">
                {areas.map((a) => (
                  <Link
                    key={a.slug}
                    to={`/${a.slug}`}
                    className="rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-card transition-all duration-200 hover:border-aqua-400 hover:text-problue-600"
                  >
                    {a.name}, AZ
                  </Link>
                ))}
              </div>
              <Link
                to="/service-areas"
                className="mt-8 inline-flex items-center gap-2 font-bold text-problue-600 hover:text-problue-700"
              >
                View All Service Areas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/8486928/pexels-photo-8486928.jpeg?auto=compress&cs=tinysrgb&w=640"
                alt="Plumber working on pipes inside an Arizona home"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-card-lg"
              />
              <img
                src="https://images.pexels.com/photos/39885416/pexels-photo-39885416.jpeg?auto=compress&cs=tinysrgb&w=640"
                alt="Plumber bending copper pipe on a job site"
                loading="lazy"
                className="aspect-[4/5] mt-8 w-full rounded-2xl object-cover shadow-card-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Getting Help Is One Phone Call Away"
            description="No forms, no waiting for a callback. Talk directly to a plumber who can help."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { n: '1', title: `Call ${SITE.name}`, desc: `Dial ${SITE.phoneDisplay} and reach our plumbing team directly.` },
              { n: '2', title: 'Explain the Issue', desc: 'Describe what\'s happening — we\'ll tell you what to do while you\'re on the phone.' },
              { n: '3', title: 'Discuss Services', desc: 'We go over the plumbing services that fit your situation and answer your questions.' },
              { n: '4', title: 'Confirm Next Steps', desc: 'Everything is confirmed by phone — timing, pricing, and what happens next.' },
            ].map((s) => (
              <li key={s.n} className="relative rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-aqua-500 font-display text-lg font-extrabold text-white">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal-600">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
          <div className="mt-10">
            <FaqList faqs={homeFaqs} />
          </div>
        </div>
      </section>

      <CallBanner />
    </>
  );
}
