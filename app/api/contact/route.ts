import { NextResponse } from 'next/server';
import { content } from '@/data/content';

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  companyWebsite?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Please check your message and try again.' },
      { status: 400 }
    );
  }

  // Honeypot spam check: silently accept bot payloads without dispatching notifications
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (!content.contact.form.topics.includes(topic as (typeof content.contact.form.topics)[number])) {
    return NextResponse.json({ error: 'Please choose a topic from the list.' }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: 'Please write a short message (at least 10 characters).' },
      { status: 400 }
    );
  }

  // Provider 1: Resend
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || content.contact.email;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${topic} from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Unable to send message right now. Please use the Email me button directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  // Provider 2: Formspree
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const res = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, topic, message }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Form service returned an error. Please use the Email me button directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  // Provider 3: Web3Forms
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3FormsKey) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `[Portfolio] ${topic} from ${name}`,
        from_name: name,
        name,
        email,
        topic,
        message,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Form service returned an error. Please use the Email me button directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  // Honest fallback when no provider key is set yet in environment variables
  return NextResponse.json(
    {
      error: `Form submission service is not connected yet. Set RESEND_API_KEY, FORMSPREE_ENDPOINT or WEB3FORMS_ACCESS_KEY in Vercel, or email ${content.contact.email} directly.`,
    },
    { status: 503 }
  );
}
