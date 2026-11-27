import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'
import { Wordmark } from '@/components/brand/Wordmark'
import { Newsletter } from './Newsletter'
import { products } from '@/data/products'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink text-bone grain">
      <div className="frame relative grid gap-16 pb-10 pt-24 md:pt-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-honey">The Nowa letter</p>
          <h2 className="display-md mt-5 max-w-xl">New launches, honest nutrition notes and the occasional offer.</h2>
          <div className="mt-10"><Newsletter /></div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:pl-10">
          <FooterCol title="Collection" links={products.filter((p) => p.featured).map((p) => ({ to: `/collection/${p.slug}`, label: p.name })).concat([{ to: '/collection', label: 'View all' }])} />
          <FooterCol title="Nowa" links={[{ to: '/story', label: 'Our story' }, { to: '/ingredients', label: 'Ingredients' }, { to: '/journal', label: 'Journal' }, { to: '/faq', label: 'FAQ' }, { to: '/contact', label: 'Contact' }]} />
          <FooterCol title="Policies" links={[{ to: '/policies/shipping', label: 'Shipping' }, { to: '/policies/returns', label: 'Returns & cancellation' }, { to: '/policies/privacy', label: 'Privacy' }, { to: '/policies/terms', label: 'Terms' }, { to: '/policies/cookies', label: 'Cookies' }]} />
        </div>
      </div>

      <div className="frame relative grid gap-6 border-t border-bone/10 py-8 text-sm text-bone/60 md:grid-cols-3">
        <div>
          <p className="eyebrow text-bone/40">Write to us</p>
          <a href={`mailto:${siteConfig.contact.email}`} className="link-underline mt-2 inline-block text-bone">{siteConfig.contact.email}</a>
        </div>
        <div>
          <p className="eyebrow text-bone/40">Hours</p>
          <p className="mt-2">{siteConfig.contact.hours}</p>
        </div>
        <div>
          <p className="eyebrow text-bone/40">Orders</p>
          <p className="mt-2">Dispatched in {siteConfig.commerce.processing} · Minimum order ₹{siteConfig.commerce.minimumOrder}</p>
        </div>
      </div>

      <div className="relative select-none overflow-hidden" aria-hidden="true">
        <div className="frame">
          <Wordmark muted className="block translate-y-[18%] text-[30vw] leading-none text-bone/[0.06] md:text-[24vw]" />
        </div>
      </div>
      <div className="frame relative flex flex-col justify-between gap-3 border-t border-bone/10 py-6 text-xs text-bone/45 sm:flex-row">
        <p>© {year} {siteConfig.legalName}. All rights reserved.</p>
        <p>{siteConfig.tagline}.</p>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-bone/40">{title}</p>
      <ul className="mt-5 space-y-3 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.to}><Link to={l.to} className="link-underline">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  )
}
