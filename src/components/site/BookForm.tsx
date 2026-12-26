'use client'

import { useState, type FormEvent } from 'react'
import { CONTACT_EMAIL } from '@/lib/site-facts'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FALLBACK = `We couldn't send your request right now. Please try again, or email us at ${CONTACT_EMAIL}.`

/**
 * The booking form, used on the home page and the booking page. Posts to /api/contact, which
 * validates again on the server; the hidden "hp_check" field is the spam trap that endpoint expects (named so that no browser
 * autofill or password manager fills it in for a real visitor).
 */
export function BookForm({ withPhone = false }: { withPhone?: boolean }) {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [firstName, setFirstName] = useState('')
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (!data.fullName?.trim() || !data.message?.trim()) return setError('Please add your name and a line about the problem.')
    if (!EMAIL.test(data.email ?? '')) return setError('Please enter a valid email address.')
    setError('')
    setStatus('sending')
    // Only a message the server wrote for the visitor is shown; anything else (no connection,
    // an unreadable reply) gets the same friendly fallback.
    let failure = ''
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null
        failure = body?.error || FALLBACK
      }
    } catch {
      failure = FALLBACK
    }
    if (failure) {
      setError(failure)
      setStatus('error')
      return
    }
    setFirstName(data.fullName.trim().split(' ')[0])
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <div className="c3-form-done" role="status">
        <p className="c3-form-done-title">Thank you{firstName ? `, ${firstName}` : ''}.</p>
        <p>We will reach out within 24 hours to schedule your free discovery call.</p>
        {bookingUrl && (
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="c3-btn c3-mono">
            Pick a time now
          </a>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Book a discovery call">
      <div className="c3-field-row">
        <label>
          <span className="c3-mono">Name</span>
          <input name="fullName" type="text" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          <span className="c3-mono">Work email</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <div className={withPhone ? 'c3-field-row' : undefined}>
        <label>
          <span className="c3-mono">
            Company <i>optional</i>
          </span>
          <input name="company" type="text" autoComplete="organization" maxLength={160} />
        </label>
        {withPhone && (
          <label>
            <span className="c3-mono">
              Phone <i>optional</i>
            </span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
          </label>
        )}
      </div>
      <label>
        <span className="c3-mono">What should the system solve?</span>
        <textarea name="message" rows={4} maxLength={5000} required placeholder="e.g. 400 enquiries a week, first reply takes a day" />
      </label>
      {/* Spam trap: hidden from people, tempting to bots */}
      <div className="c3-trap" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="hp_check" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error && (
        <p className="c3-form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="c3-btn c3-mono" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Book my discovery call'}
      </button>
      <p className="c3-form-fine">
        Free, no commitment. We use your details only to reply. See the <a href="/privacy">privacy policy</a>.
      </p>
    </form>
  )
}
