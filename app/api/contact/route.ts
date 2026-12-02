import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Honeypot field helps filter basic automated submissions.
    if (body.website) return NextResponse.json({ ok: true });
    const { name, email, phone, organization, type, subject, message } = body;
    if (![name,email,phone,type,subject,message].every(v => typeof v === 'string' && v.trim())) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }
    if (name.length > 100 || email.length > 150 || phone.length > 20 || subject.length > 180 || message.length > 5000) {
      return NextResponse.json({ error: 'One or more fields exceed the allowed length.' }, { status: 400 });
    }
    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, ADMIN_EMAIL } = process.env;
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !ADMIN_EMAIL) {
      return NextResponse.json({ error: 'The enquiry form is not fully configured yet. Please contact us using the official contact details.' }, { status: 503 });
    }
    const transporter = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_SECURE === 'true', auth: { user: SMTP_USER, pass: SMTP_PASSWORD } });
    await transporter.sendMail({
      from: SMTP_USER, to: ADMIN_EMAIL, replyTo: email,
      subject: `Website enquiry: ${subject}`,
      text: `New enquiry received from the TutorKhoj website.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nOrganization: ${organization || 'Not provided'}\nEnquiry type: ${type}\nSubject: ${subject}\n\nMessage:\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'We could not send your enquiry right now. Please try again later.' }, { status: 500 });
  }
}
