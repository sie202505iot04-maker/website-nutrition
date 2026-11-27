import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Seo, breadcrumbLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { PageHero } from '@/components/ui/PageHero'
import { siteConfig } from '@/config/site'
import { products } from '@/data/products'
import { isEmail, isIndianMobile, submitForm } from '@/lib/forms'
import { Cta } from '@/components/ui/Cta'

const topics = [
  { id: 'order', label: 'Place an order' },
  { id: 'product', label: 'Product question' },
  { id: 'bulk', label: 'Bulk purchase' },
  { id: 'support', label: 'Order support' },
  { id: 'other', label: 'Something else' },
] as const

type Fields = { name: string; email: string; phone: string; topic: string; product: string; pincode: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

export default function ContactPage() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref)
  const [params] = useSearchParams()
  const initial = useMemo<Fields>(() => {
    const t = params.get('topic') ?? 'product'
    const prod = products.find((p) => p.slug === params.get('product'))
    return { name: '', email: '', phone: '', topic: topics.some((x) => x.id === t) ? t : 'product', product: prod?.slug ?? '', pincode: '', message: '' }
  }, [params])
  const [f, setF] = useState<Fields>(initial)
  useEffect(() => setF((s) => ({ ...s, topic: initial.topic, product: initial.product })), [initial])
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<{ kind: 'idle' | 'sending' | 'done' | 'error'; msg?: string }>({ kind: 'idle' })

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setF((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    if (f.name.trim().length < 2) e.name = 'Please tell us your name.'
    if (!isEmail(f.email)) e.email = 'Please enter a valid email address.'
    if (f.phone && !isIndianMobile(f.phone)) e.phone = 'Please enter a 10-digit Indian mobile number.'
    if (f.pincode && !/^[1-9]\d{5}$/.test(f.pincode)) e.pincode = 'Pincodes have 6 digits.'
    if ((f.topic === 'order' || f.topic === 'bulk') && !f.phone) e.phone = 'A mobile number helps us confirm your order.'
    if (f.message.trim().length < 10) e.message = 'Please add a few more details (at least 10 characters).'
    return e
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setStatus({ kind: 'sending' })
    const prod = products.find((p) => p.slug === f.product)
    const r = await submitForm('enquiry', {
      name: f.name.trim(),
      email: f.email.trim(),
      phone: f.phone.trim(),
      topic: topics.find((t) => t.id === f.topic)?.label ?? f.topic,
      product: prod?.name ?? '',
      pincode: f.pincode.trim(),
      message: f.message.trim(),
    })
    if (r.ok) setStatus({ kind: 'done', msg: r.via === 'api' ? 'Thank you. Your message has reached the Nowa team, and we will reply by email.' : 'Your email app has opened with your enquiry ready to send. Press send there and the team will reply.' })
    else setStatus({ kind: 'error', msg: r.error })
  }

  const err = (k: keyof Fields) => errors[k] && <p id={`e-${k}`} className="mt-2 text-sm text-red-700">{errors[k]}</p>
  const aria = (k: keyof Fields) => ({ id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined })

  return (
    <div ref={ref}>
      <Seo
        title="Contact"
        path="/contact"
        description="Talk to the Nowa team about orders, products or bulk purchases. Email support@nowastore.com, Monday to Saturday, 9 AM to 7 PM."
        jsonLd={[{ '@type': 'ContactPage', name: 'Contact Nowa', url: `${siteConfig.url}/contact` }, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])]}
      />
      <PageHero eyebrow="Contact" title="Talk to the | *brand* team." crumbs={[{ to: '/contact', label: 'Contact' }]} intro="Help with an order, a product recommendation or a bulk purchase enquiry. We’ll make it as smooth as everything else." />

      <section className="bg-paper pb-28 md:pb-40">
        <div className="frame grid gap-16 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4" data-stagger="">
            <div>
              <p className="eyebrow text-ink/50">Email</p>
              <a href={`mailto:${siteConfig.contact.email}`} className="link-underline mt-3 inline-block font-display text-2xl md:text-3xl" style={{ fontWeight: 350 }}>{siteConfig.contact.email}</a>
            </div>
            {siteConfig.contact.phoneVerified && (
              <div>
                <p className="eyebrow text-ink/50">Phone</p>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`} className="link-underline mt-3 inline-block font-display text-2xl" style={{ fontWeight: 350 }}>{siteConfig.contact.phone}</a>
              </div>
            )}
            <div>
              <p className="eyebrow text-ink/50">Hours</p>
              <p className="mt-3 text-lg">{siteConfig.contact.hours}</p>
            </div>
            <div className="border-t border-ink/10 pt-8 text-sm text-ink/60">
              <p>Minimum order ₹{siteConfig.commerce.minimumOrder}. Cash on Delivery +₹{siteConfig.commerce.codFee}. Orders are processed in {siteConfig.commerce.processing} and dispatched to serviceable pincodes.</p>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              {status.kind === 'done' ? (
                <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-ink p-10 text-bone md:p-14" role="status" aria-live="polite">
                  <p className="eyebrow text-honey">Enquiry ready</p>
                  <p className="mt-6 font-display text-3xl leading-tight md:text-4xl" style={{ fontWeight: 330 }}>{status.msg}</p>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Cta variant="light" onClick={() => { setF(initial); setStatus({ kind: 'idle' }) }}>Send another</Cta>
                    <Cta to="/collection" variant="text" className="text-bone">Back to the collection</Cta>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate className="space-y-10" initial={false} exit={{ opacity: 0 }} aria-label="Enquiry form">
                  <fieldset>
                    <legend className="eyebrow text-ink/50">What can we help with?</legend>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {topics.map((t) => (
                        <label key={t.id} className={`cursor-pointer rounded-full px-5 py-2.5 text-sm transition-colors duration-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-jaggery ${f.topic === t.id ? 'bg-ink text-bone' : 'ring-1 ring-inset ring-ink/15 hover:ring-ink/50'}`}>
                          <input type="radio" name="topic" value={t.id} checked={f.topic === t.id} onChange={set('topic')} className="sr-only" />
                          {t.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-10 md:grid-cols-2">
                    <div>
                      <label htmlFor="f-name" className="eyebrow text-ink/50">Full name *</label>
                      <input {...aria('name')} className="field" autoComplete="name" value={f.name} onChange={set('name')} placeholder="Your name" required />
                      {err('name')}
                    </div>
                    <div>
                      <label htmlFor="f-email" className="eyebrow text-ink/50">Email *</label>
                      <input {...aria('email')} type="email" inputMode="email" className="field" autoComplete="email" value={f.email} onChange={set('email')} placeholder="you@example.com" required />
                      {err('email')}
                    </div>
                    <div>
                      <label htmlFor="f-phone" className="eyebrow text-ink/50">Mobile {f.topic === 'order' || f.topic === 'bulk' ? '*' : '(optional)'}</label>
                      <input {...aria('phone')} type="tel" inputMode="tel" className="field" autoComplete="tel-national" value={f.phone} onChange={set('phone')} placeholder="10-digit mobile number" />
                      {err('phone')}
                    </div>
                    <div>
                      <label htmlFor="f-pincode" className="eyebrow text-ink/50">Pincode (optional)</label>
                      <input {...aria('pincode')} inputMode="numeric" maxLength={6} className="field" autoComplete="postal-code" value={f.pincode} onChange={set('pincode')} placeholder="6-digit pincode" />
                      {err('pincode')}
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="f-product" className="eyebrow text-ink/50">Product (optional)</label>
                      <select {...aria('product')} className="field cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M3 6l5 5 5-5%22 fill=%22none%22 stroke=%22%230F1512%22 stroke-width=%221.5%22/></svg>')] bg-[length:14px] bg-[right_4px_center] bg-no-repeat pr-8" value={f.product} onChange={set('product')}>
                        <option value="">No specific product</option>
                        {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="f-message" className="eyebrow text-ink/50">Message *</label>
                      <textarea {...aria('message')} rows={5} className="field resize-y" value={f.message} onChange={set('message')} placeholder={f.topic === 'order' ? 'Which products and quantities would you like?' : 'How can we help?'} required />
                      {err('message')}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-xs text-ink/50">
                      {siteConfig.formEndpoint ? 'Your details are used only to reply to this enquiry.' : `Sending opens your email app with this enquiry addressed to ${siteConfig.contact.email}.`}
                    </p>
                    <Cta type="submit" disabled={status.kind === 'sending'}>{status.kind === 'sending' ? 'Sending…' : 'Send enquiry'}</Cta>
                  </div>
                  <p role="alert" className="min-h-[1.25rem] text-sm text-red-700">{status.kind === 'error' ? status.msg : Object.keys(errors).some((k) => errors[k as keyof Fields]) ? 'Please check the highlighted fields.' : ''}</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  )
}
