import FeatureList from '@/components/FeatureList';
import SectionHeader from '@/components/SectionHeader';
import { buildPhases, futureFeatures, parentActions, school } from '@/lib/schoolData';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-lg bg-primary-dark text-white">
        <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-100">Green and white academic platform</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{school.name}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-emerald-50">{school.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/register" className="rounded-md bg-white px-4 py-2 font-semibold text-primary-dark transition hover:bg-emerald-50">
                Register a Child
              </a>
              <a href="/parent-portal" className="rounded-md border border-white px-4 py-2 font-semibold text-white transition hover:bg-white hover:text-primary-dark">
                Parent Portal
              </a>
              <a href="/student-portal" className="rounded-md border border-white px-4 py-2 font-semibold text-white transition hover:bg-white hover:text-primary-dark">
                Student Portal
              </a>
            </div>
          </div>
          <div className="rounded-lg bg-white/10 p-6 ring-1 ring-white/20">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-100">Built around the real workflow</p>
            <div className="mt-4 space-y-4">
              {parentActions.slice(0, 4).map((item) => (
                <div key={item} className="rounded-md bg-white/10 p-4">
                  <p className="font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          { href: '/about', label: 'About the School', text: 'Mission, values, NPO and registration details.' },
          { href: '/admissions', label: 'Admissions', text: 'Application steps and online registration.' },
          { href: '/events', label: 'Events & Posters', text: 'Upcoming activities and school notices.' },
          { href: '/admin', label: 'Admin System', text: 'Dashboard scaffold for school operations.' },
        ].map((item) => (
          <a key={item.href} href={item.href} className="rounded-lg border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <h2 className="font-bold text-primary-dark">{item.label}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
          </a>
        ))}
      </section>

      <section>
        <SectionHeader
          eyebrow="Build plan"
          title="The four phases are now represented in the app"
          description="The current codebase now has clear surfaces for the website, registration, payments, and the school management dashboard."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {buildPhases.map((phase) => (
            <div key={phase.phase} className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-primary-dark">{phase.phase}</p>
                  <h3 className="mt-1 text-xl font-bold text-gray-950">{phase.title}</h3>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-primary-dark">{phase.status}</span>
              </div>
              <div className="mt-5">
                <FeatureList items={phase.items} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
        <SectionHeader
          eyebrow="Future-ready"
          title="Features to add after the core system is stable"
          description="These are captured as roadmap items so the platform can grow into a reusable school management product."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {futureFeatures.map((feature) => (
            <div key={feature} className="rounded-md bg-gray-50 px-4 py-3 text-sm font-medium text-gray-700">
              {feature}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
