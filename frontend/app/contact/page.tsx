'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { school } from '@/lib/schoolData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message. The school office will respond soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-4xl">
      <SectionHeader
        eyebrow="Contact page"
        title="Contact the school"
        description="Parents can send admissions, fees, event, and general messages to the office."
      />

      <div className="grid gap-8 md:grid-cols-2">
        <section className="space-y-5">
          <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-primary-dark">Location</h2>
            <p className="mt-3 leading-7 text-gray-600">{school.address}</p>
          </div>

          <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-primary-dark">Contact Details</h2>
            <p className="mt-3 text-gray-600"><strong>Phone:</strong> {school.phone}</p>
            <p className="mt-2 text-gray-600"><strong>Email:</strong> {school.email}</p>
            <p className="mt-2 text-gray-600"><strong>Website:</strong> {school.website}</p>
          </div>

          <div className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-primary-dark">School Information</h2>
            <p className="mt-3 text-gray-600"><strong>NPO Number:</strong> {school.npoNumber}</p>
            <p className="mt-2 text-gray-600"><strong>Registration Number:</strong> {school.registrationNumber}</p>
          </div>
        </section>

        <section className="rounded-lg border border-emerald-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-950">Send a Message</h2>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="form-label">Name</span>
              <input name="name" value={formData.name} onChange={handleChange} required className="form-input" />
            </label>

            <label className="block">
              <span className="form-label">Email</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
            </label>

            <label className="block">
              <span className="form-label">Phone</span>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" />
            </label>

            <label className="block">
              <span className="form-label">Subject</span>
              <select name="subject" value={formData.subject} onChange={handleChange} required className="form-input">
                <option value="">Select subject</option>
                <option value="admission">Admission inquiry</option>
                <option value="fees">Fees and payments</option>
                <option value="event">Event information</option>
                <option value="documents">Documents</option>
                <option value="general">General inquiry</option>
              </select>
            </label>

            <label className="block">
              <span className="form-label">Message</span>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className="form-input" />
            </label>

            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </section>
      </div>
    </div>
  );
}

