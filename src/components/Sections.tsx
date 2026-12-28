import { Link } from 'react-router-dom';
import { SITE } from '@/data/site';
import { Phone, Star, ChevronRight, MapPin } from 'lucide-react';

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  crumbs?: { name: string; path: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt ?? ''}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/80 to-navy-900/60" />
        </>
      )}
      <div className="relative mx-auto max-w-7.5xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-navy-200">
            {crumbs.map((c, i) => (
              <span key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-navy-400" />}
                {i === crumbs.length - 1 ? (
                  <span className="text-aqua-300">{c.name}</span>
                ) : (
                  <Link to={c.path} className="hover:text-white">{c.name}</Link>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-aqua-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.15] text-white md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={SITE.phoneTel}
            className="inline-flex items-center gap-2 rounded-xl bg-aqua-500 px-7 py-4 text-base font-bold text-white shadow-card-lg transition-all duration-200 hover:bg-aqua-600"
          >
            <Phone className="h-5 w-5" />
            Call {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-problue-500">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.2] text-navy-900 md:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-charcoal-600">{description}</p>}
    </div>
  );
}

export function CallBanner({ title, description }: { title?: string; description?: string }) {
  return (
    <section className="bg-navy-900">
      <div className="mx-auto max-w-7.5xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-display text-3xl font-extrabold text-white md:text-4xl">
          {title ?? 'Need Professional Plumbing Assistance?'}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-navy-100">
          {description ?? `Speak directly with ${SITE.name} about your plumbing needs.`}
        </p>
        <a
          href={SITE.phoneTel}
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-aqua-500 px-9 py-5 text-lg font-bold text-white shadow-card-lg transition-all duration-200 hover:bg-aqua-600 hover:scale-[1.02]"
        >
          <Phone className="h-6 w-6" />
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [
    { icon: Phone, label: 'Speak with a real plumber', desc: 'Every call reaches our team directly' },
    { icon: Star, label: `${SITE.rating.value} Google rating`, desc: `${SITE.rating.count} verified Google reviews` },
    { icon: MapPin, label: `Based in ${SITE.baseCity}, AZ`, desc: `Serving the ${SITE.region}` },
  ];
  return (
    <div className="border-b border-navy-100 bg-navy-50">
      <div className="mx-auto grid max-w-7.5xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
        {items.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-card">
              <Icon className="h-6 w-6 text-problue-500" />
            </span>
            <div>
              <p className="font-display font-bold text-navy-900">{label}</p>
              <p className="text-sm text-charcoal-500">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white shadow-card">
      {faqs.map((f, i) => (
        <details key={i} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-display font-bold text-navy-900">
            {f.q}
            <ChevronRight className="h-5 w-5 shrink-0 text-problue-500 transition-transform duration-200 group-open:rotate-90" />
          </summary>
          <p className="mt-3 leading-relaxed text-charcoal-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function LinkCardGrid({
  title,
  links,
}: {
  title: string;
  links: { to: string; label: string; desc?: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-xl font-bold text-navy-900">{title}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-problue-300 hover:shadow-card-lg"
          >
            <span className="flex items-center justify-between gap-3 font-semibold text-navy-900 group-hover:text-problue-600">
              {l.label}
              <ChevronRight className="h-4 w-4 text-problue-400 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
            {l.desc && <span className="mt-1 block text-sm text-charcoal-500">{l.desc}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
