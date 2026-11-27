import { Seo } from '@/lib/seo'
import { Cta } from '@/components/ui/Cta'

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center bg-paper">
      <Seo title="Page not found" path="/404" description="This page could not be found." noindex />
      <div className="frame">
        <p className="eyebrow text-jaggery">404</p>
        <h1 className="display-xl mt-6 max-w-[12ch]">This page isn’t <em className="text-jaggery">on the label.</em></h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Cta to="/">Back to home</Cta>
          <Cta to="/collection" variant="ghost">Explore the collection</Cta>
        </div>
      </div>
    </section>
  )
}
