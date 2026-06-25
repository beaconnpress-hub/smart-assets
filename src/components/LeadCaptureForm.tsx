'use client';

import { useState } from 'react';

export function LeadCaptureForm({ assetId, assetTitle }: { assetId: string; assetTitle: string }) {
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('Submitting...');

    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        assetId,
        assetTitle,
      }),
    });

    if (response.ok) {
      setStatus('Thanks! Your interest has been captured.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } else {
      setStatus('Something went wrong. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4">
      <h2 className="text-lg font-semibold text-white">Request more info</h2>
      <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none" />
      <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email address" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none" />
      <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone number" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none" />
      <textarea required value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell us what you need" rows={3} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none" />
      <button type="submit" className="w-full rounded-full bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
        Capture my interest
      </button>
      {status ? <p className="text-sm text-cyan-200">{status}</p> : null}
    </form>
  );
}
