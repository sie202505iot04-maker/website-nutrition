import { useRef } from 'react'
import { Seo, organizationLd } from '@/lib/seo'
import { useScrollFx } from '@/hooks/useScrollFx'
import { Hero } from '@/components/home/Hero'
import { Manifesto } from '@/components/home/Manifesto'
import { BrandStory } from '@/components/home/BrandStory'
import { Principles } from '@/components/home/Principles'
import { Collection } from '@/components/home/Collection'
import { NeverList } from '@/components/home/NeverList'
import { IngredientLab } from '@/components/home/IngredientLab'
import { Quality } from '@/components/home/Quality'
import { JournalTeaser } from '@/components/home/JournalTeaser'
import { FaqPreview } from '@/components/home/FaqPreview'
import { Closing } from '@/components/home/Closing'
import { siteConfig } from '@/config/site'

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFx(ref)
  return (
    <div ref={ref}>
      <Seo
        title="Home"
        path="/"
        description="Nowa makes protein-forward everyday foods with every ingredient declared upfront: Protein Oats, Premium Muesli, Clean Peanut Butter, Protein Bars and plant protein."
        jsonLd={[organizationLd(), { '@type': 'WebSite', name: 'Nowa', url: siteConfig.url }]}
      />
      <Hero />
      <Manifesto />
      <BrandStory />
      <Collection />
      <Principles />
      <NeverList />
      <IngredientLab />
      <Quality />
      <JournalTeaser />
      <FaqPreview />
      <Closing />
    </div>
  )
}
