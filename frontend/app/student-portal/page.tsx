'use client';

import { useState } from 'react';
import { demoStudent, studentActions } from '@/lib/schoolData';

export default function StudentPortalPage() {
  const [studentId, setStudentId] = useState('');
  const [studentData, setStudentData] = useState<typeof demoStudent | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setStudentData({ ...demoStudent, id: studentId || demoStudent.id });
      setLoading(false);
    }, 400);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Student features</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-950">Student Portal</h1>
        <p className="mt-3 text-gray-600">Students can use an ID number and password to view profile details, notices, reports, and payment history.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Search by Student ID</h2>
          <form onSubmit={handleSearch} className="mt-5 space-y-4">
            <label className="block">
              <span className="form-label">Student ID Number</span>
              <input
                type="text"
                placeholder="Example: HCA-2026-001"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="form-input"
                required
              />
            </label>
            <label className="block">
              <span className="form-label">Password</span>
              <input type="password" className="form-input" placeholder="Student password" />
            </label>
            <button type="submit" className="btn-primary w-full">View Student Profile</button>
          </form>

          <div className="mt-6 rounded-md bg-emerald-50 p-4">
            <h3 className="font-semibold text-primary-dark">Available Features</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {studentActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          {loading && <p className="rounded-lg bg-white p-6 text-center text-primary-dark shadow-sm">Loading student information...</p>}

          {studentData && (
            <div className="space-y-6">
              <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-950">Student Profile</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {[
                    ['Name', studentData.name],
                    ['Student ID', studentData.id],
                    ['Grade', studentData.grade],
                    ['Date of Birth', studentData.dateOfBirth],
                    ['Guardian', studentData.guardian],
                    ['Phone', studentData.phone],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-sm text-gray-500">{label}</p>
                      <p className="font-semibold text-gray-950">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-semibold text-gray-950">{studentData.address}</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-950">Notices</h3>
                  <ul className="mt-4 space-y-3 text-sm text-gray-700">
                    {studentData.notices.map((notice) => (
                      <li key={notice} className="rounded-md bg-gray-50 p-3">{notice}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-950">Reports</h3>
                  <ul className="mt-4 space-y-3 text-sm text-gray-700">
                    {studentData.reports.map((report) => (
                      <li key={report} className="flex items-center justify-between rounded-md bg-gray-50 p-3">
                        <span>{report}</span>
                        <button className="text-sm font-semibold text-primary-dark">Download</button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-950">Payment History</h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="bg-emerald-50 text-primary-dark">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Description</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentData.paymentHistory.map((payment) => (
                        <tr key={`${payment.date}-${payment.description}`} className="border-b border-gray-100">
                          <td className="px-4 py-3">{payment.date}</td>
                          <td className="px-4 py-3">{payment.description}</td>
                          <td className="px-4 py-3 font-semibold">{payment.amount}</td>
                          <td className="px-4 py-3 text-primary-dark">{payment.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

