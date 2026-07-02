import SectionHeader from '@/components/SectionHeader';
import { fees, uniforms } from '@/lib/schoolData';

export default function FeesPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Uniform and fee information"
        title="Fees, uniforms, and payment options"
        description="Parents can review expected costs here, then upload proof of payment through registration or the parent portal."
      />

      <div className="grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="border-b-2 border-primary pb-2 text-2xl font-bold text-gray-950">School Fees</h2>
          <div className="mt-5 space-y-4">
            {fees.map((fee) => (
              <div key={fee.id} className="flex items-center justify-between rounded-lg border border-emerald-100 bg-white p-4 shadow-sm">
                <div>
                  <p className="font-semibold text-gray-950">{fee.item}</p>
                  <p className="text-sm text-gray-500">{fee.period}</p>
                </div>
                <p className="text-lg font-bold text-primary-dark">{fee.amount}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b-2 border-primary pb-2 text-2xl font-bold text-gray-950">Uniform Prices</h2>
          <div className="mt-5 space-y-4">
            {uniforms.map((uniform) => (
              <div key={uniform.id} className="flex items-center justify-between rounded-lg border border-emerald-100 bg-white p-4 shadow-sm">
                <div>
                  <p className="font-semibold text-gray-950">{uniform.item}</p>
                  <p className="text-sm text-gray-500">{uniform.size}</p>
                </div>
                <p className="text-lg font-bold text-primary-dark">{uniform.price}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-950">Payment Gateway Plan</h2>
        <p className="mt-3 text-gray-600">
          The system is prepared for online payments through Ozow, PayFast, or Peach Payments. Until a gateway is connected,
          parents can upload proof of payment for admin verification.
        </p>
      </section>
    </div>
  );
}
