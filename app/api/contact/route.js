import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const AREAS = ['Fab / Foundry / IDM', 'Fabless / Chip Design', 'DTCO', 'EDA / Ecosystem Partner', 'Investor', 'Careers', 'Other'];
const hits = new Map(); // best-effort, per-instance rate limit

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const line = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field; pretend success.
  if (body.website) return NextResponse.json({ ok: true });

  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  const name = line(body.name, 160);
  const company = line(body.company, 160);
  const email = line(body.email, 160);
  const interest = AREAS.includes(body.interest) ? body.interest : 'Other';
  const message = String(body.message ?? '').trim().slice(0, 1500);

  if (!name || !company || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please complete all fields with a valid email address.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'The contact service is not configured yet.' }, { status: 500 });
  }

  const to = process.env.CONTACT_TO_EMAIL || 'support@relsym.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'RELSYM Website <onboarding@resend.dev>';

  const text = `New enquiry from the RELSYM website\n\nName: ${name}\nCompany: ${company}\nEmail: ${email}\nArea of interest: ${interest}\n\nMessage:\n${message}\n`;
  const html = `<h2>New enquiry from the RELSYM website</h2>
<p><b>Name:</b> ${esc(name)}<br/><b>Company:</b> ${esc(company)}<br/><b>Email:</b> ${esc(email)}<br/><b>Area of interest:</b> ${esc(interest)}</p>
<p><b>Message:</b></p><p>${esc(message).replace(/\n/g, '<br/>')}</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `[RELSYM website] ${interest} — ${name}, ${company}`, text, html }),
    });
    if (!res.ok) {
      console.error('Resend error', res.status, await res.text());
      return NextResponse.json({ error: 'The message could not be sent.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact send failed', err);
    return NextResponse.json({ error: 'The message could not be sent.' }, { status: 502 });
  }
}
