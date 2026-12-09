export type BrandPillTone = 'red' | 'blue' | 'gold' | 'navy'

export type ServiceCategory = 'weekly' | 'monthly' | 'online'

export interface ChurchServiceItem {
  slug: string
  title: string
  scheduleLabel: string
  dayAndTime: string
  locationLabel: string
  category: ServiceCategory
  tone: BrandPillTone
  summary: string
  details: string[]
  whatToExpect: string[]
  actionType: 'visit' | 'zoom'
  actionLabel: string
}

export type GalleryCategory = 'all' | 'worship' | 'youth' | 'fellowship' | 'prayer'

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  title: string
  caption: string
  category: Exclude<GalleryCategory, 'all'>
}

export interface ThemeAnnouncement {
  tag: string
  title: string
  scripture: string
  note: string
  tone: 'red' | 'blue'
}

export interface FoursquarePillar {
  title: string
  symbol: string
  tone: BrandPillTone
  description: string
}
