import { NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';

const CONTACT_ADDRESS = 'davidcarmonaarrabal@davidca.es';
const LIMITS = { name: 100, email: 200, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function field(body: Record<string, unknown>, key: keyof typeof LIMITS) {
  const value = body[key];
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.length <= LIMITS[key] ? trimmed : null;
}

export async function POST(request: Request) {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    console.error('SENDGRID_API_KEY is not set');
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (typeof parsed !== 'object' || parsed === null) throw new Error('Invalid body');
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Honeypot: real visitors never see this field. Pretend success so bots don't retry.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ message: 'OK' }, { status: 200 });
  }

  const name = field(body, 'name');
  const email = field(body, 'email');
  const message = field(body, 'message');

  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });
  }

  const safeSubjectName = name.replace(/[\r\n]+/g, ' ');

  try {
    sgMail.setApiKey(apiKey);
    await sgMail.send({
      to: CONTACT_ADDRESS,
      from: CONTACT_ADDRESS,
      replyTo: email,
      subject: `Nuevo mensaje de contacto de ${safeSubjectName}`,
      text: `Nombre: ${name}\nEmail: ${email}\nMensaje:\n${message}`,
      html: `<p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Mensaje:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>`,
    });

    return NextResponse.json({ message: 'Email enviado correctamente' }, { status: 200 });
  } catch (error) {
    console.error('Error enviando email:', error);
    return NextResponse.json({ error: 'Error enviando email' }, { status: 500 });
  }
}
