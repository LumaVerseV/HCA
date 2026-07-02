import SectionHeader from '@/components/SectionHeader';
import { grades } from '@/lib/schoolData';

export default function AdmissionsPage() {
  const steps = [
    'Create or use a parent account',
    'Register each child online',
    'Upload required documents and proof of payment',
    'Wait for admin review and approval',
    'Download confirmation documents from the parent portal',
  ];

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Admissions"
        title="Online applications for new and returning learners"
        description="The admissions flow is designed for parent accounts, learner registration, document uploads, and admin approval."
      />

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Grades Covered</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {grades.map((grade) => (
              <div key={grade} className="rounded-md bg-emerald-50 px-4 py-3 text-sm font-semibold text-primary-dark">
                {grade}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Application Steps</h2>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
                <span className="pt-1 text-gray-700">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/register" className="btn-primary">Start Registration</a>
            <a href="/parent-portal" className="btn-secondary">Go to Parent Portal</a>
          </div>
        </div>
      </section>
    </div>
  );
}

