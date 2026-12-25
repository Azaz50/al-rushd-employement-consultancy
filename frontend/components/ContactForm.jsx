// ContactForm.jsx — accessible inquiry form. Since the site is static
// (no backend), the form composes a prefilled WhatsApp message to the
// agency's official WhatsApp number — no data leaves the page unencrypted,
// and candidates keep a chat history. Labels are explicit (WCAG).

import { useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { siteData } from '../data/site';

const initial = { name: '', phone: '', role: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initial);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      'Hello Al Rushd Employment & Consultancy,',
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Interested role: ${form.role}`,
      `Message: ${form.message}`,
    ].join('\n');
    const url = `https://wa.me/918697511676?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  };

  const inputCls =
    'w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-navy-300 transition-colors focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40';

  return (
    <form onSubmit={handleSubmit} className="glass-light rounded-2xl p-6 sm:p-8" noValidate={false}>
      <h3 className="font-display text-xl font-bold text-navy-950">
        Send an enquiry
      </h3>
      <p className="mt-1.5 text-sm text-navy-800/70">
        Fill this in and it will open WhatsApp with your message ready to send —
        the fastest way to reach our team.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-bold text-navy-900">
            Full name <span className="text-teal-600">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Rahul Das"
            value={form.name}
            onChange={update('name')}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-bold text-navy-900">
            Phone / WhatsApp number <span className="text-teal-600">*</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="e.g. +91 98XXXXXX21"
            value={form.phone}
            onChange={update('phone')}
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-role" className="mb-1.5 block text-sm font-bold text-navy-900">
            Role / trade you are interested in
          </label>
          <input
            id="cf-role"
            type="text"
            placeholder="e.g. Room Attendant, Salesperson, Security Guard"
            value={form.role}
            onChange={update('role')}
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="mb-1.5 block text-sm font-bold text-navy-900">
            Message <span className="text-teal-600">*</span>
          </label>
          <textarea
            id="cf-message"
            required
            rows={4}
            placeholder="Tell us briefly about your experience, passport status (ECR / ECNR), and preferred country…"
            value={form.message}
            onChange={update('message')}
            className={`${inputCls} resize-y`}
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        <Icon name="whatsapp" className="h-5 w-5" />
        Send via WhatsApp
      </button>

      <p className="mt-4 text-xs leading-relaxed text-navy-700/70">
        Prefer to call? Reach us on{' '}
        <a href={`tel:${siteData.phones[0].tel}`} className="font-bold text-teal-700 underline underline-offset-2">
          {siteData.phones[0].number}
        </a>{' '}
        or{' '}
        <a href={`tel:${siteData.phones[1].tel}`} className="font-bold text-teal-700 underline underline-offset-2">
          {siteData.phones[1].number}
        </a>
        . See our{' '}
        <Link href="/privacy" className="font-bold text-teal-700 underline underline-offset-2">
          Privacy Policy
        </Link>{' '}
        for how we handle your details.
      </p>
    </form>
  );
}
