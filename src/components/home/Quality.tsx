import { Split } from '@/components/ui/Split'
import { siteConfig } from '@/config/site'

const commitments = [
  { k: 'Batch tested', v: 'Every batch is third-party tested for heavy metals, pesticides and microbial contaminants.' },
  { k: 'Fully declared', v: 'Transparent, readable ingredient lists, with every ingredient listed upfront.' },
  { k: '30-day guarantee', v: 'Not completely happy with your purchase? A full refund under the 30-day satisfaction guarantee.' },
  { k: 'Clear order rules', v: `Dispatched in ${siteConfig.commerce.processing} to serviceable pincodes. Minimum order ₹${siteConfig.commerce.minimumOrder}. Cash on Delivery available (+₹${siteConfig.commerce.codFee}).` },
]

export function Quality() {
  return (
    <section className="bg-bone py-28 md:py-40" aria-labelledby="quality-title">
      <div className="frame">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="eyebrow text-jaggery md:col-span-3" data-fade="">Quality & trust</p>
          <Split as="h2" id="quality-title" className="display-lg md:col-span-9" text="What we stand behind." />
        </div>
        <dl className="mt-20 grid gap-px overflow-hidden bg-ink/10 sm:grid-cols-2" data-stagger="">
          {commitments.map((c, i) => (
            <div key={c.k} className="bg-bone p-8 md:p-12">
              <dt className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-3xl md:text-4xl" style={{ fontWeight: 340 }}>{c.k}</span>
              </dt>
              <dd className="mt-5 max-w-md text-ink/70">{c.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-2xl text-xs leading-relaxed text-ink/50" data-fade="">
          Statements above are Nowa’s own published commitments. Certificates and test reports will be shown here once they are published; no third-party seals are displayed until then.
        </p>
      </div>
    </section>
  )
}
