import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { PageHero, CallBanner } from '@/components/Sections';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { ArrowRight, Phone } from 'lucide-react';

export default function Services() {
  return (
    <>
      <Seo
        title={`Plumbing Services in ${SITE.baseCity}, AZ | ${SITE.name}`}
        description={`Explore all plumbing services from ${SITE.name}: repairs, drain cleaning, water heaters, leak detection, pipe repair, sewer lines, and more in ${SITE.baseCity}, AZ. Call ${SITE.phoneDisplay}.`}
        path="/services"
      />
      <JsonLd type="services" crumbs={[{ name: 'Services', path: '/services' }]} />

      <PageHero
        eyebrow="Plumbing Services"
        title="Complete Plumbing Services for Arizona Homes and Businesses"
        description={`From stubborn clogs to full water heater installations, ${SITE.name} delivers professional plumbing work across ${SITE.baseCity} and the ${SITE.region}.`}
        image="https://images.pexels.com/photos/16509869/pexels-photo-16509869.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Plumber fixing pipes with professional tools"
        crumbs={[{ name: 'Services', path: '/services' }]}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7.5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((s) => (
              <article
                key={s.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg sm:flex-row"
              >
                <div className="sm:w-2/5 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold text-navy-900">{s.name}</h2>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-charcoal-600">{s.tagline}</p>
                  <Link
                    to={`/${s.slug}-${SITE.baseCity.toLowerCase()}-az`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-problue-600 hover:text-problue-700"
                  >
                    {s.name} in {SITE.baseCity}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-navy-50 p-8 text-center md:p-10">
            <h2 className="font-display text-2xl font-extrabold text-navy-900">
              Not Sure Which Service You Need?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-charcoal-600">
              Describe the problem to our team and we'll point you in the right direction — no obligation.
            </p>
            <a
              href={SITE.phoneTel}
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-aqua-500 px-8 py-4 text-base font-bold text-white shadow-card transition-all hover:bg-aqua-600"
            >
              <Phone className="h-5 w-5" />
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <CallBanner />
    </>
  );
}
