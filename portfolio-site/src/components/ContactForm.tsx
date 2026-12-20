import { useState } from 'react'
import { supabase } from '../lib/supabase'

const field =
  'mono w-full rounded-lg border border-[var(--panel-text)]/20 bg-white/40 px-3 py-2 text-sm text-[var(--panel-text)] outline-none focus:border-[var(--blue)]'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [err, setErr] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (honeypot) return
    if (!supabase) { setErr('form not configured'); setStatus('error'); return }

    setStatus('sending')
    setErr('')
    const { error } = await supabase.from('contact_messages').insert({ name, email, message })
    if (error) {
      setErr(error.message)
      setStatus('error')
      return
    }
    setName('')
    setEmail('')
    setMessage('')
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <div id="form" className="rounded-xl border border-[var(--panel-text)]/15 bg-[var(--panel-text)]/5 p-6 text-center">
        <p className="title-serif text-2xl">message sent!</p>
        <p className="mono mt-2 text-sm text-[var(--panel-text)]/70">thanks for reaching out — i'll get back to you soon.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mono mt-4 text-sm text-[var(--blue)] hover:underline">
          send another
        </button>
      </div>
    )
  }

  return (
    <form id="form" onSubmit={submit} className="space-y-4 rounded-xl border border-[var(--panel-text)]/15 bg-[var(--panel-text)]/5 p-6">
      <h2 className="title-serif text-2xl">contact form</h2>
      <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <input required placeholder="your name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      <input required type="email" placeholder="your email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
      <textarea required placeholder="your message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
      {err && <p className="mono text-sm text-[var(--red)]">{err}</p>}
      <button type="submit" disabled={status === 'sending'} className="btn-glow mono rounded-full bg-[var(--blue)] px-6 py-2 text-sm text-[var(--cream)] disabled:opacity-50">
        {status === 'sending' ? 'sending…' : 'send message →'}
      </button>
    </form>
  )
}
