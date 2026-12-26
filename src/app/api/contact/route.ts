import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { CONTACT_EMAIL } from '@/lib/site-facts'

// Shown to the visitor whenever sending fails. Provider error details go to the server log only.
const GENERIC_ERROR = `We couldn't send your request right now. Please try again, or email us at ${CONTACT_EMAIL}.`

const MAX_LENGTH = { fullName: 120, email: 254, phone: 40, company: 160, message: 5000 } as const
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    const parsed: unknown = await request.json()
    if (!parsed || typeof parsed !== 'object') throw new Error('not an object')
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Spam trap: the "hp_check" field is hidden from people (and named so autofill leaves it alone). If it is filled in, pretend it worked.
  if (text(body.hp_check)) {
    return NextResponse.json({ success: true })
  }

  const fullName = text(body.fullName)
  const email = text(body.email)
  const phone = text(body.phone)
  const company = text(body.company)
  const message = text(body.message)

  if (!fullName || !email || !message) {
    return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
  }
  // Length first: the email pattern can backtrack heavily on long crafted input,
  // so it only ever runs on at most 254 characters
  if (
    fullName.length > MAX_LENGTH.fullName ||
    email.length > MAX_LENGTH.email ||
    phone.length > MAX_LENGTH.phone ||
    company.length > MAX_LENGTH.company ||
    message.length > MAX_LENGTH.message
  ) {
    return NextResponse.json({ error: 'One of the fields is too long. Please shorten it and try again.' }, { status: 400 })
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  // Created per request, so the site still builds and runs when the key is missing (e.g. locally)
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('contact form: RESEND_API_KEY is not set, request not sent')
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 503 })
  }

  const safeName = escapeHtml(fullName)
  const safeEmail = escapeHtml(email)
  const safePhone = escapeHtml(phone || 'Not provided')
  const safeCompany = escapeHtml(company || 'Not provided')
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>')
  const subjectName = fullName.replace(/[\r\n]+/g, ' ')

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: 'GenosAI Contact Form <hello@genosai.tech>',
      to: 'rohan@genosai.tech',
      replyTo: email,
      subject: `New Discovery Call Request from ${subjectName}`,
      html: `
        <h2>New Discovery Call Request</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr><td style="padding:8px 12px;font-weight:bold;color:#555;">Name</td><td style="padding:8px 12px;">${safeName}</td></tr>
          <tr style="background:#f9f9f9;"><td style="padding:8px 12px;font-weight:bold;color:#555;">Email</td><td style="padding:8px 12px;">${safeEmail}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:bold;color:#555;">Phone</td><td style="padding:8px 12px;">${safePhone}</td></tr>
          <tr style="background:#f9f9f9;"><td style="padding:8px 12px;font-weight:bold;color:#555;">Company</td><td style="padding:8px 12px;">${safeCompany}</td></tr>
        </table>
        <h3 style="margin-top:20px;">Message</h3>
        <p style="background:#f5f5f5;padding:16px;border-radius:8px;line-height:1.6;">${safeMessage}</p>
      `,
    })

    if (error) {
      console.error('contact form: Resend rejected the email', error)
      return NextResponse.json({ error: GENERIC_ERROR }, { status: 502 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('contact form: sending failed', err)
    return NextResponse.json({ error: GENERIC_ERROR }, { status: 500 })
  }
}
