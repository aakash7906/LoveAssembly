import { useMemo, useState } from 'react'
import { ZoomIn } from 'lucide-react'
import { GalleryLightbox } from '@/components/church/GalleryLightbox'
import { CustomSelect } from '@/components/ui/select'
import { GALLERY_PHOTOS } from '@/data/churchData'
import type { GalleryCategory, GalleryPhoto } from '@/types/church'

export function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('all')
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null)

  const photos = useMemo(() => {
    if (category === 'all') return GALLERY_PHOTOS
    return GALLERY_PHOTOS.filter((photo) => photo.category === category)
  }, [category])

  return (
    <div className="space-y-5 pb-12 sm:space-y-8 sm:pb-16">
      <section className="hero-surface py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Life at Love Assembly
          </h1>
          <p className="max-w-xl text-sm text-inverted-foreground/90 sm:text-base">
            Worship, youth, and fellowship moments. Tap any photo to enlarge.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <CustomSelect
          value={category}
          onValueChange={(val) => setCategory(val as GalleryCategory)}
          className="md:w-60"
          ariaLabel="Filter gallery photos by category"
          options={[
            { value: 'all', label: 'All Photos' },
            { value: 'worship', label: 'Worship' },
            { value: 'youth', label: 'Youth Sunday' },
            { value: 'fellowship', label: 'Fellowship' },
            { value: 'prayer', label: 'Prayer & Word' },
          ]}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group overflow-hidden rounded-2xl border border-border bg-card text-left shadow-brand transition-transform duration-150 hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-inverted/70 text-inverted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5 space-y-1">
                <h2 className="text-base font-bold text-secondary">{photo.title}</h2>
                <p className="text-sm text-muted-foreground">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <GalleryLightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  )
}
