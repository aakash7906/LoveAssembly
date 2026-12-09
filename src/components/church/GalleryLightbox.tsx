import { Dialog } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import type { GalleryPhoto } from '@/types/church'

interface GalleryLightboxProps {
  photo: GalleryPhoto | null
  onClose: () => void
}

/** Accessible lightbox dialog for enlarging gallery photos. */
export function GalleryLightbox({ photo, onClose }: GalleryLightboxProps) {
  return (
    <Dialog open={Boolean(photo)} onClose={onClose} className="max-w-2xl p-4 sm:p-6">
      {photo && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl bg-muted">
            <img
              src={photo.src}
              alt={photo.alt}
              className="max-h-[65vh] w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="text-base font-bold text-secondary">{photo.title}</h4>
              <p className="text-sm text-muted-foreground">{photo.caption}</p>
            </div>
            <Button variant="accent" size="sm" onClick={onClose}>
              Close Photo
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  )
}
