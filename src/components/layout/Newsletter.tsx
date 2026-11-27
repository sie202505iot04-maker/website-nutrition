import { useState, type FormEvent } from 'react'
import { isEmail, submitForm } from '@/lib/forms'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<{ kind: 'idle' | 'error' | 'done' | 'sending'; msg?: string }>({ kind: 'idle' })
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!isEmail(email)) return setState({ kind: 'error', msg: 'Please enter a valid email address.' })
    setState({ kind: 'sending' })
    const r = await submitForm('newsletter', { email })
    if (r.ok) setState({ kind: 'done', msg: r.via === 'api' ? 'You are on the list. Welcome to Nowa.' : 'Your email app has opened with the sign-up ready to send.' })
    else setState({ kind: 'error', msg: r.error })
  }
  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md" aria-describedby="nl-msg">
      <label htmlFor="nl-email" className="eyebrow text-bone/50">Email address</label>
      <div className="mt-2 flex items-center border-b border-bone/25 focus-within:border-honey">
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state.kind === 'error') setState({ kind: 'idle' }) }}
          aria-invalid={state.kind === 'error'}
          placeholder="you@domain.com"
          className="w-full bg-transparent py-3 text-lg text-bone outline-none placeholder:text-bone/30"
        />
        <button type="submit" disabled={state.kind === 'sending'} className="shrink-0 py-3 pl-4 text-sm font-semibold text-honey transition-opacity hover:opacity-70 disabled:opacity-40">
          {state.kind === 'sending' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      <p id="nl-msg" role="status" aria-live="polite" className={`mt-3 min-h-[1.25rem] text-sm ${state.kind === 'error' ? 'text-red-300' : 'text-bone/60'}`}>
        {state.msg}
      </p>
    </form>
  )
}
