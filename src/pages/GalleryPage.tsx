import { useMemo, useState } from 'react'
import { useSeo } from '../hooks/useSeo'
import { site } from '../config/site'
import { galleryCategories, galleryItems } from '../data/gallery'
import { PageHero } from '../components/ui/PageHero'
import { Gallery } from '../components/ui/Gallery'
import { CtaBanner } from '../components/ui/CtaBanner'

export default function GalleryPage() {
  useSeo('Gallery', `Browse photographs of ${site.name} — wedding hall, private farmhouse and ECR villa.`, '/gallery')
  const [cat, setCat] = useState<(typeof galleryCategories)[number]>('All')
  const items = useMemo(() => (cat === 'All' ? galleryItems : galleryItems.filter((g) => g.categories.includes(cat))), [cat])

  return (
    <>
      <PageHero
        image="realHallStage"
        alt="Grand banquet hall with chandeliers"
        eyebrow="Gallery"
        title="A Glimpse of Our Spaces"
        text="Weddings, getaways and quiet moments — across all three of our destinations."
      />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-wide">
          <div role="tablist" aria-label="Filter gallery" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {galleryCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`shrink-0 border px-5 py-2.5 text-[0.78rem] tracking-[0.08em] transition-colors ${
                  cat === c ? 'border-emerald bg-emerald text-white' : 'border-emerald/25 text-emerald hover:border-champagne hover:text-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-10">
            <Gallery key={cat} images={items} />
          </div>
          <p className="mt-8 text-center text-xs text-charcoal/50">Placeholder photography — to be replaced with the client’s own images.</p>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
