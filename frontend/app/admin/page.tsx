import FeatureList from '@/components/FeatureList';
import SectionHeader from '@/components/SectionHeader';
import { adminActions, adminSummary } from '@/lib/schoolData';

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Admin system"
        title="School management dashboard scaffold"
        description="Admins can manage students, grades, announcements, reports, payments, registrations, and role-based financial access."
      />

      <section className="grid gap-4 md:grid-cols-4">
        {adminSummary.stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border border-emerald-100 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-primary-dark">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Admin Capabilities</h2>
          <div className="mt-5">
            <FeatureList items={adminActions} />
          </div>
        </div>

        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold text-gray-950">Students by Grade</h2>
            <button className="btn-primary">Add Student</button>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="bg-emerald-50 text-primary-dark">
                <tr>
                  <th className="px-4 py-3">Student ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Grade</th>
                  <th className="px-4 py-3">Account</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {adminSummary.students.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100">
                    <td className="px-4 py-3 font-semibold">{student.id}</td>
                    <td className="px-4 py-3">{student.name}</td>
                    <td className="px-4 py-3">{student.grade}</td>
                    <td className="px-4 py-3">{student.account}</td>
                    <td className="px-4 py-3">
                      <button className="font-semibold text-primary-dark">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Registrations', text: 'Approve parent submissions, verify documents, and assign student IDs.' },
          { title: 'Payments', text: 'Review proof uploads, update balances, and protect finance pages by role.' },
          { title: 'Reports', text: 'Upload term reports for student and parent download.' },
        ].map((item) => (
          <div key={item.title} className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-950">{item.title}</h2>
            <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-950">Role Restrictions</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {adminSummary.roles.map((role) => (
            <div key={role.role} className="rounded-md bg-gray-50 p-4">
              <p className="font-semibold text-gray-950">{role.role}</p>
              <p className="mt-1 text-sm text-gray-600">{role.access}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
