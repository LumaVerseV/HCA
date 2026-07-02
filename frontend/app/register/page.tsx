'use client';

import { useState } from 'react';
import { grades } from '@/lib/schoolData';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    password: '',
    studentName: '',
    studentIdNumber: '',
    grade: '',
    notes: '',
    paymentProof: null as File | null,
    documents: null as File | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files?.[0]) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
    alert('Registration submitted for admin review. Backend connection is scaffolded for the next phase.');
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-dark">Parent registration system</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-950">Register a Child Online</h1>
        <p className="mt-3 text-gray-600">
          Capture parent account details, learner information, supporting documents, and proof of payment in one flow.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
        <section>
          <h2 className="text-lg font-bold text-gray-950">Parent Account</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="form-label">Parent or Guardian Name</span>
              <input name="parentName" value={formData.parentName} onChange={handleChange} required className="form-input" />
            </label>
            <label className="block">
              <span className="form-label">Email</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
            </label>
            <label className="block">
              <span className="form-label">Phone Number</span>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="form-input" />
            </label>
            <label className="block">
              <span className="form-label">Parent Password</span>
              <input type="password" name="password" value={formData.password} onChange={handleChange} required className="form-input" />
            </label>
          </div>
        </section>

        <section className="border-t border-gray-100 pt-6">
          <h2 className="text-lg font-bold text-gray-950">Student Information</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="form-label">Student Full Name</span>
              <input name="studentName" value={formData.studentName} onChange={handleChange} required className="form-input" />
            </label>
            <label className="block">
              <span className="form-label">Student ID Number</span>
              <input name="studentIdNumber" value={formData.studentIdNumber} onChange={handleChange} required className="form-input" />
            </label>
            <label className="block">
              <span className="form-label">Grade Applying For</span>
              <select name="grade" value={formData.grade} onChange={handleChange} required className="form-input">
                <option value="">Select grade</option>
                {grades.map((grade) => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="form-label">Supporting Documents</span>
              <input name="documents" type="file" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" className="form-input" />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="form-label">Notes for Admissions</span>
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows={4} className="form-input" />
          </label>
        </section>

        <section className="border-t border-gray-100 pt-6">
          <h2 className="text-lg font-bold text-gray-950">Payment Proof</h2>
          <label className="mt-4 block">
            <span className="form-label">Upload Proof of Payment</span>
            <input name="paymentProof" type="file" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" required className="form-input" />
          </label>
          <p className="mt-2 text-sm text-gray-500">Accepted formats: PDF, JPG, PNG. Payment gateway support can later connect to Ozow, PayFast, or Peach Payments.</p>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" className="btn-primary flex-1">Submit Registration</button>
          <button type="reset" className="btn-secondary flex-1">Clear Form</button>
        </div>
      </form>
    </div>
  );
}

