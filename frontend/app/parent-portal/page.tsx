'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { parentActions, parentSummary } from '@/lib/schoolData';

export default function ParentPortalPage() {
  const [message, setMessage] = useState('');

  const handleProofUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileName = event.target.files?.[0]?.name;
    if (fileName) {
      alert(`Proof of payment selected: ${fileName}`);
    }
  };

  const handleMessageSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    alert('Message queued for the school office.');
    setMessage('');
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Parent portal"
        title="A working surface for parents"
        description="Parents can register learners, upload proof of payment, track balances, download documents, and communicate with the school."
      />

      <section className="grid gap-4 md:grid-cols-3">
        {parentActions.map((action) => (
          <div key={action} className="rounded-lg border border-emerald-100 bg-white p-5 shadow-sm">
            <p className="font-semibold text-gray-950">{action}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold text-gray-950">Children and Balances</h2>
            <a href="/register" className="btn-primary">Register Another Child</a>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-emerald-50 text-primary-dark">
                <tr>
                  <th className="px-4 py-3">Student ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Grade</th>
                  <th className="px-4 py-3">Balance</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {parentSummary.children.map((child) => (
                  <tr key={child.id} className="border-b border-gray-100">
                    <td className="px-4 py-3 font-semibold">{child.id}</td>
                    <td className="px-4 py-3">{child.name}</td>
                    <td className="px-4 py-3">{child.grade}</td>
                    <td className="px-4 py-3 font-semibold">{child.balance}</td>
                    <td className="px-4 py-3 text-primary-dark">{child.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-950">Upload Proof of Payment</h2>
            <label className="mt-4 block">
              <span className="form-label">Receipt or EFT proof</span>
              <input type="file" onChange={handleProofUpload} accept=".pdf,.jpg,.jpeg,.png" className="form-input" />
            </label>
          </div>

          <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-950">Documents</h2>
            <ul className="mt-4 space-y-3">
              {parentSummary.documents.map((document) => (
                <li key={document} className="flex items-center justify-between rounded-md bg-gray-50 p-3 text-sm">
                  <span>{document}</span>
                  <button className="font-semibold text-primary-dark">Download</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Messages</h2>
          <div className="mt-4 space-y-3">
            {parentSummary.messages.map((item) => (
              <div key={`${item.from}-${item.subject}`} className="rounded-md bg-gray-50 p-4">
                <p className="font-semibold text-gray-950">{item.subject}</p>
                <p className="mt-1 text-sm text-gray-600">{item.from} - {item.date}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleMessageSubmit} className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Communicate with the School</h2>
          <label className="mt-4 block">
            <span className="form-label">Message</span>
            <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={5} required className="form-input" />
          </label>
          <button type="submit" className="btn-primary mt-4 w-full">Send Message</button>
        </form>
      </section>
    </div>
  );
}

