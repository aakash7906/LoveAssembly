import type {
  ChurchServiceItem,
  FoursquarePillar,
  GalleryPhoto,
  ThemeAnnouncement,
} from '@/types/church'

export const CHURCH_INFO = {
  name: 'Foursquare Love Assembly',
  shortName: 'Love Assembly',
  affiliation: 'Foursquare Gospel Church in Canada',
  establishedYear: 2000,
  leadPastor: 'Pastor Stephen Akinwekomi',
  scriptureMotto: 'Jesus Christ the same yesterday, today, and forever (Hebrews 13:8).',
  addressLine1: 'Unit 13, 955 Wilson Avenue',
  addressLine2: 'North York, Toronto, ON M3K 2A7',
  fullAddress: 'Unit 13, 955 Wilson Avenue, North York, Toronto, ON M3K 2A7',
  parkingAndTransit: 'Plaza parking on site • TTC along Wilson Ave.',
  interacEmail: '4sqloveassembly@gmail.com',
  adminEmail: 'churchadmin@loveassembly.ca',
  charityNote:
    'Registered Canadian charity. Official tax receipts issued (include your name & email in the e-Transfer note).',
  youtubeSubscribeUrl:
    'https://www.youtube.com/@loveassemblyfoursquaregosp1673?sub_confirmation=1',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=955+Wilson+Avenue+Unit+13+North+York+ON&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=955+Wilson+Avenue+Unit+13+North+York+ON',
} as const

export const CHURCH_THEMES: { year: ThemeAnnouncement; month: ThemeAnnouncement } = {
  year: {
    tag: '2026 Theme',
    title: 'Year of DIVINE INTERVENTION',
    scripture: 'Psalm 18:16 • Isaiah 41:10',
    note: 'Standing in faith as God strengthens His people.',
    tone: 'red',
  },
  month: {
    tag: 'December 2026',
    title: 'Manifestation of Great Light',
    scripture: 'Isaiah 9:2',
    note: "Walking in the clarity and grace of God's Word.",
    tone: 'blue',
  },
}

export const CHURCH_SERVICES: ChurchServiceItem[] = [
  {
    slug: 'sunday-celebration-service',
    title: 'Sunday Celebration Service',
    scheduleLabel: 'Every Sunday • 10:00 AM',
    dayAndTime: 'Sundays at 10:00 AM EST',
    locationLabel: 'Unit 13, 955 Wilson Avenue, North York',
    category: 'weekly',
    tone: 'red',
    summary: 'In-person worship, prayer, and Bible teaching for all ages.',
    details: [
      'Come as you are to experience vibrant praise, warm fellowship, and clear teaching from God’s Word.',
      'Every 3rd Sunday of the month is dedicated to Youth Sunday, empowering young people to lead and worship.',
    ],
    whatToExpect: [
      'Uplifting congregational worship and praise',
      'Biblical, practical sermon rooted in Scripture',
      'Prayer ministry and warm community welcome',
      'Convenient plaza parking and TTC Wilson Ave access',
    ],
    actionType: 'visit',
    actionLabel: 'Plan Your Sunday Visit',
  },
  {
    slug: 'youth-sunday',
    title: 'Youth Sunday',
    scheduleLabel: '3rd Sunday • 10:00 AM',
    dayAndTime: 'Every 3rd Sunday of the Month at 10:00 AM EST',
    locationLabel: 'Unit 13, 955 Wilson Avenue, North York',
    category: 'monthly',
    tone: 'blue',
    summary: '3rd Sunday service empowering youth to lead and worship.',
    details: [
      'Youth Sunday brings the entire church together while spotlighting the gifts, leadership, and faith of our next generation.',
      'Young people actively participate in worship, Scripture reading, testimonies, and ministry.',
    ],
    whatToExpect: [
      'Youth-led praise and worship',
      'Relevant biblical encouragement for young adults & teens',
      'Intergenerational prayer and mentorship',
    ],
    actionType: 'visit',
    actionLabel: 'Register for Youth Sunday',
  },
  {
    slug: 'monday-zoom-prayer',
    title: 'Monday Zoom Prayer Meeting',
    scheduleLabel: 'Every Monday • 8:00 PM EST',
    dayAndTime: 'Mondays at 8:00 PM EST',
    locationLabel: 'Online via Private Zoom Link',
    category: 'online',
    tone: 'blue',
    summary: 'Weekly online intercession with the church family via Zoom.',
    details: [
      'Gather with believers from home for one hour of united prayer, thanksgiving, and intercession for families, our city, and the nations.',
      'For security, our Zoom link and passcode are shared directly with members and registered guests rather than posted publicly.',
    ],
    whatToExpect: [
      'Corporate prayer and intercession',
      'Short Scripture encouragement',
      'Private, secure Zoom meeting room',
    ],
    actionType: 'zoom',
    actionLabel: 'Request Monday Zoom Link',
  },
  {
    slug: 'friday-bible-study-prayer',
    title: 'Friday Bible Study & Prayer',
    scheduleLabel: 'Every Friday • From 7:00 PM',
    dayAndTime: 'Fridays starting at 7:00 PM EST',
    locationLabel: 'Weekly Gathering (In-Person 2nd Fridays)',
    category: 'weekly',
    tone: 'gold',
    summary: 'Weekly Scripture study and prayer starting at 7:00 PM.',
    details: [
      'An interactive midweek time in the Word designed to strengthen your daily walk with Christ and build spiritual foundations.',
      'On the 2nd Friday of each month, this gathering meets live in person at our North York sanctuary.',
    ],
    whatToExpect: [
      'Verse-by-verse Bible study and discussion',
      'Focused corporate prayer',
      'Warm fellowship with church members',
    ],
    actionType: 'visit',
    actionLabel: 'Plan to Join Us',
  },
  {
    slug: 'second-friday-in-person',
    title: 'In-Person Friday Service',
    scheduleLabel: '2nd Friday of Month • 7:00 PM',
    dayAndTime: '2nd Friday of every month at 7:00 PM EST',
    locationLabel: 'Unit 13, 955 Wilson Avenue, North York',
    category: 'monthly',
    tone: 'navy',
    summary: 'Monthly 2nd Friday gathering live at our North York sanctuary.',
    details: [
      'Experience the power of gathering together in person mid-month for dedicated teaching, worship, and hands-on prayer.',
    ],
    whatToExpect: [
      'In-person sanctuary worship and teaching',
      'Direct prayer support from leadership',
      'Community fellowship at 955 Wilson Ave',
    ],
    actionType: 'visit',
    actionLabel: 'Plan Your Friday Visit',
  },
  {
    slug: 'monthly-night-vigil',
    title: 'Monthly Night Vigil',
    scheduleLabel: 'Last Friday of Month • Night',
    dayAndTime: 'Last Friday of every month (Night)',
    locationLabel: 'Unit 13, 955 Wilson Avenue, North York',
    category: 'monthly',
    tone: 'red',
    summary: 'Last Friday extended worship and breakthrough prayer.',
    details: [
      'Our Monthly Night Vigil is a sacred time of seeking God together as we transition into a new month with faith and expectation.',
    ],
    whatToExpect: [
      'Extended praise and heartfelt worship',
      'Targeted prayer for breakthrough and guidance',
      'Scriptural declarations for the coming month',
    ],
    actionType: 'visit',
    actionLabel: 'Let Us Know You’re Coming',
  },
]

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'hero-worship',
    src: '/images/hero-worship.jpg',
    alt: 'Foursquare Love Assembly Sunday Worship Sanctuary',
    title: 'Sunday Sanctuary Worship',
    caption: 'Gathering together in praise and the Word at 955 Wilson Avenue',
    category: 'worship',
  },
  {
    id: 'gallery-1',
    src: '/images/gallery-1.jpg',
    alt: 'Sunday Worship at Foursquare Love Assembly',
    title: 'Sunday Worship & Praise',
    caption: 'Lifting up the name of Jesus every Sunday at 10:00 AM',
    category: 'worship',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery-2.jpg',
    alt: 'Youth Sunday at Love Assembly',
    title: 'Youth Sunday',
    caption: 'Empowering the next generation every 3rd Sunday',
    category: 'youth',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery-3.jpg',
    alt: 'Church Family Fellowship',
    title: 'Church Family & Fellowship',
    caption: 'A warm, welcoming home for families in North York',
    category: 'fellowship',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery-4.jpg',
    alt: 'Prayer and Word at Love Assembly',
    title: 'Prayer & Word Ministry',
    caption: 'Growing together in faith, prayer, and Scripture',
    category: 'prayer',
  },
]

export const FOURSQUARE_PILLARS: FoursquarePillar[] = [
  {
    title: 'Jesus Christ Our Savior',
    symbol: 'The Cross',
    tone: 'red',
    description:
      'Represented by the red cross, proclaiming salvation through grace and faith in Jesus Christ.',
  },
  {
    title: 'Jesus Christ Our Healer',
    symbol: 'The Cup',
    tone: 'blue',
    description:
      'Represented by the blue cup, affirming God’s restoring power for body, mind, and spirit.',
  },
  {
    title: 'Jesus Christ Our Baptizer',
    symbol: 'The Dove',
    tone: 'gold',
    description:
      'Represented by the gold dove, celebrating the empowering presence of the Holy Spirit.',
  },
  {
    title: 'Jesus Christ Soon-Coming King',
    symbol: 'The Crown',
    tone: 'navy',
    description:
      'Represented by the navy crown, living with eternal hope in Christ’s promised return.',
  },
]

export const GIVING_FUNDS = [
  'Tithes & General Offering',
  'Missions & Evangelism',
  'Youth Ministry Support',
  'Building & Sanctuary Fund',
] as const
