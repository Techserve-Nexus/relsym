'use client';
import { useState } from 'react';
import { AREAS, SITE } from '@/lib/site';

export default function ContactForm() {
  const [state, setState] = useState({ status: 'idle', msg: '' });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: 'sending', msg: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      form.reset();
      setState({ status: 'ok', msg: 'Thank you — your message has been sent to the RelSym team. We will reply by email.' });
    } catch (err) {
      setState({ status: 'error', msg: `${err.message} You can also write to ${SITE.email}.` });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false}>
      <label>Name<input required type="text" maxLength={160} name="name" autoComplete="name" /></label>
      <label>Company<input required type="text" maxLength={160} name="company" autoComplete="organization" /></label>
      <label>Email<input required type="email" maxLength={160} name="email" autoComplete="email" /></label>
      <label>
        Area of interest
        <select name="interest" required defaultValue="">
          <option value="" disabled>Select an area</option>
          {AREAS.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>
      <label>Short message<textarea name="message" required rows={5} maxLength={1500} /></label>
      <div className="hp" aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="button" type="submit" disabled={state.status === 'sending'}>
        {state.status === 'sending' ? 'Sending…' : 'Send message ↗'}
      </button>
      <p role="status" aria-live="polite" className={`formstatus ${state.status}`}>{state.msg}</p>
    </form>
  );
}
