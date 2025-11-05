"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/Section';
import { useState } from 'react';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Danyar Academy for questions about courses and enrollment.'
};

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message')
        })
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setMessage('Thanks! We received your message and will reply soon.');
      form.reset();
    } catch (err) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  }

  return (
    <main>
      <Header />
      <Section title="Contact Us" subtitle="We'd love to hear from you.">
        <form onSubmit={onSubmit} className="card p-6 grid gap-4 max-w-xl" aria-label="Contact form">
          <label className="grid gap-1">
            <span className="text-sm font-medium">Name</span>
            <input name="name" required className="rounded-md border-slate-300 focus:border-primary focus:ring-primary" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm font-medium">Email</span>
            <input type="email" name="email" required className="rounded-md border-slate-300 focus:border-primary focus:ring-primary" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm font-medium">Subject</span>
            <input name="subject" required className="rounded-md border-slate-300 focus:border-primary focus:ring-primary" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm font-medium">Message</span>
            <textarea name="message" required rows={5} className="rounded-md border-slate-300 focus:border-primary focus:ring-primary" />
          </label>
          <button className="btn btn-primary" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending?' : 'Send Message'}
          </button>
          {message && (
            <div role="status" className={`text-sm ${status === 'success' ? 'text-emerald-700' : 'text-rose-700'}`}>{message}</div>
          )}
        </form>
      </Section>
      <Footer />
    </main>
  );
}
