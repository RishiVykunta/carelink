"use client";

import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SupportForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    support_type: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [autoResponse, setAutoResponse] = useState<string | null>(null);

  const supportTypes = [
    "General Medical Inquiry",
    "Mental Health Support",
    "Prescription Assistance",
    "Specialist Consultation",
    "Emergency Support",
    "Other"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAutoResponse(null);

    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      toast.success('Request submitted successfully!');
      setAutoResponse(data.autoResponse);
      setFormData({ name: '', email: '', phone: '', support_type: '', message: '' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="support" className="relative pt-24 pb-4 md:pt-32 md:pb-8 overflow-hidden border-t border-border">
      {/* Soft Blue Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_0%,#eff6ff_50%,#fdfaf4_100%)]"></div>

      {/* Decorative blurred blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-main tracking-tight mb-4">
              Get in Touch
            </h2>
            <p className="text-text-muted text-lg max-w-lg mx-auto font-medium">
              Fill out the details below securely and our team will get back to you as soon as possible.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-[2rem] border border-border p-8 md:p-12 shadow-sm relative overflow-hidden">
            {/* Top decorative stripe */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-primary"></div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-text-main mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-surface-border bg-surface text-text-main placeholder:text-text-muted/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-text-main mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-surface-border bg-surface text-text-main placeholder:text-text-muted/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-text-main mb-2">
                    Phone Number <span className="text-text-muted font-normal ml-1">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder=""
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-surface-border bg-surface text-text-main placeholder:text-text-muted/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="support_type" className="block text-sm font-bold text-text-main mb-2">
                    Support Category <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      id="support_type"
                      name="support_type"
                      value={formData.support_type}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-surface-border bg-surface text-text-main text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium cursor-pointer"
                    >
                      <option value="" disabled>Select the type of help needed</option>
                      {supportTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-text-main mb-2">
                  Detailed Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your medical situation or how we can assist you..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl border border-surface-border bg-surface text-text-main placeholder:text-text-muted/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-medium"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-primary-hover shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Processing safely...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Submit Secure Request
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Smart Auto-Response */}
            {autoResponse && (
              <div className="mt-8 p-6 rounded-2xl bg-accent-light border border-accent/20 animate-slide-down">
                <div className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main text-lg mb-1">Request Successfully Lodged</h4>
                    <p className="text-sm font-medium text-text-muted leading-relaxed mb-3">
                      {autoResponse}
                    </p>
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider bg-white px-3 py-1.5 rounded-md border border-accent/10">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                      </span>
                      Response pending
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="text-center mt-6">
            <p className="text-xs font-semibold text-text-muted">
              🔒 256-bit encryption. Your data is kept strictly confidential.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
