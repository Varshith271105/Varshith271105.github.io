import { useState } from 'react'
import { person } from '../data/profile'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [msg, setMsg] = useState('')
  const [note, setNote] = useState('')
  const [bad, setBad] = useState(false)

  // Gmail runs in the browser, so it works on computers with no email app set up
  const send = (via: 'gmail' | 'app') => {
    if (!name.trim() || !msg.trim()) {
      setBad(true)
      setNote('Add your name and a message so I know who to reply to.')
      return
    }
    setBad(false)
    const body = encodeURIComponent(`${msg.trim()}\n\n${name.trim()}${from.trim() ? `\n${from.trim()}` : ''}`)
    const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`)
    // Gmail gets its own tab, so the portfolio and the typed message stay put
    if (via === 'gmail') window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${person.email}&su=${subject}&body=${body}`, '_blank', 'noopener')
    else window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
    setNote(via === 'gmail' ? 'Gmail is opening in a new tab with your message filled in.' : 'Your email app should have opened. If nothing happened, use Gmail or copy the address.')
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    send('gmail')
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={bad && !name.trim()} required />
      </label>
      <label>
        Your email (optional)
        <input type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
      </label>
      <label className="wide">
        Message
        <textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} aria-invalid={bad && !msg.trim()} required />
      </label>
      <div className="wide">
        <button className="btn" type="submit">Send with Gmail</button>{' '}
        <button className="btn ghost" type="button" onClick={() => send('app')}>Use my email app</button>
        <p className="note" aria-live="polite">{note || 'Your message opens filled in, and you press send. Nothing is sent from this page.'}</p>
      </div>
    </form>
  )
}
