import SectionHeader from '@/components/SectionHeader';
import { school } from '@/lib/schoolData';

export default function NpoRegistrationPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="NPO and registration details"
        title="Official school information"
        description="This page centralizes the public trust details families often look for before applying."
      />

      <section className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
        <dl className="grid gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-primary-dark">School Name</dt>
            <dd className="mt-2 text-lg font-bold text-gray-950">{school.name}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-primary-dark">NPO Number</dt>
            <dd className="mt-2 text-lg font-bold text-gray-950">{school.npoNumber}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Registration Number</dt>
            <dd className="mt-2 text-lg font-bold text-gray-950">{school.registrationNumber}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Contact Email</dt>
            <dd className="mt-2 text-lg font-bold text-gray-950">{school.email}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
