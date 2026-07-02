import FeatureList from '@/components/FeatureList';
import SectionHeader from '@/components/SectionHeader';
import { school } from '@/lib/schoolData';

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="About the school"
        title="A Christian primary school with a practical digital foundation"
        description="Harrison Christian Academy combines academic development, Christian values, family communication, and structured school administration."
      />

      <section className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Our Focus</h2>
          <p className="mt-4 leading-7 text-gray-600">
            The school supports learners from early primary grades through Grade 7 with a clean academic structure, visible parent communication,
            and practical systems for registrations, payments, documents, and student records.
          </p>
          <div className="mt-6">
            <FeatureList items={['Faith-based education', 'Academic excellence', 'Parent partnership', 'Mobile-first communication']} />
          </div>
        </div>

        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Official Details</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-gray-950">NPO Number</dt>
              <dd className="text-gray-600">{school.npoNumber}</dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-950">Registration Number</dt>
              <dd className="text-gray-600">{school.registrationNumber}</dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-950">Primary UI Colors</dt>
              <dd className="text-gray-600">{school.colors}</dd>
            </div>
          </dl>
          <a href="/npo-registration" className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 font-semibold text-white transition hover:bg-primary-dark">
            View NPO Details
          </a>
        </div>
      </section>
    </div>
  );
}

