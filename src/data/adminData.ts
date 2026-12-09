export type PrayerStatus = 'Urgent' | 'Pending' | 'In Progress' | 'Resolved'

export interface AdminPrayerRequest {
  id: string
  initials: string
  name: string
  timestamp: string
  message: string
  status: PrayerStatus
}

export interface AdminDonation {
  id: string
  initials: string
  name: string
  timestamp: string
  amount: number
  method: 'e-Transfer' | 'In-Person'
  fund: string
}

export interface AdminEvent {
  id: string
  month: string
  day: string
  title: string
  time: string
  location: string
  status: 'Published' | 'Draft'
  timeframe: 'upcoming' | 'past'
}

export interface AdminSermon {
  id: string
  title: string
  date: string
  duration: string
  format: 'Video' | 'Audio'
  thumbnail: string
}

export interface AdminMember {
  id: string
  initials: string
  name: string
  email: string
  ministry: string
  status: 'Active' | 'Inactive'
}

export const INITIAL_PRAYER_REQUESTS: AdminPrayerRequest[] = [
  {
    id: 'pr-1',
    initials: 'JD',
    name: 'John Doe',
    timestamp: 'Dec 8, 2026 • 9:30 AM',
    message: "Please pray for my family's health and peace this week.",
    status: 'Urgent',
  },
  {
    id: 'pr-2',
    initials: 'SM',
    name: 'Sarah Miller',
    timestamp: 'Dec 7, 2026 • 6:20 PM',
    message: 'Praying for an open door in my career and wisdom.',
    status: 'Pending',
  },
  {
    id: 'pr-3',
    initials: 'RK',
    name: 'Robert Kim',
    timestamp: 'Dec 6, 2026 • 4:15 PM',
    message: 'Healing prayer for my mother recovering at home.',
    status: 'In Progress',
  },
  {
    id: 'pr-4',
    initials: 'AP',
    name: 'Anna Patel',
    timestamp: 'Dec 5, 2026 • 2:10 PM',
    message: 'Thankful for answered prayers and strength for our youth.',
    status: 'Resolved',
  },
  {
    id: 'pr-5',
    initials: 'MG',
    name: 'Michael Green',
    timestamp: 'Dec 4, 2026 • 1:25 PM',
    message: 'Prayer for our North York community outreach.',
    status: 'Resolved',
  },
]

export const INITIAL_DONATIONS: AdminDonation[] = [
  {
    id: 'don-1',
    initials: 'JD',
    name: 'John Doe',
    timestamp: 'Dec 8, 2026 • 10:15 AM',
    amount: 250,
    method: 'e-Transfer',
    fund: 'Tithes & General Offering',
  },
  {
    id: 'don-2',
    initials: 'SM',
    name: 'Sarah Miller',
    timestamp: 'Dec 7, 2026 • 7:20 PM',
    amount: 100,
    method: 'e-Transfer',
    fund: 'Youth Ministry Support',
  },
  {
    id: 'don-3',
    initials: 'RK',
    name: 'Robert Kim',
    timestamp: 'Dec 6, 2026 • 5:10 PM',
    amount: 500,
    method: 'In-Person',
    fund: 'Building & Sanctuary Fund',
  },
  {
    id: 'don-4',
    initials: 'AP',
    name: 'Anna Patel',
    timestamp: 'Dec 5, 2026 • 3:25 PM',
    amount: 200,
    method: 'e-Transfer',
    fund: 'Missions & Evangelism',
  },
  {
    id: 'don-5',
    initials: 'MG',
    name: 'Michael Green',
    timestamp: 'Dec 4, 2026 • 1:40 PM',
    amount: 150,
    method: 'e-Transfer',
    fund: 'Tithes & General Offering',
  },
]

export const INITIAL_ADMIN_EVENTS: AdminEvent[] = [
  {
    id: 'ev-1',
    month: 'DEC',
    day: '13',
    title: 'Sunday Celebration Service',
    time: '10:00 AM – 12:00 PM',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'Published',
    timeframe: 'upcoming',
  },
  {
    id: 'ev-2',
    month: 'DEC',
    day: '20',
    title: 'Youth Sunday',
    time: '10:00 AM – 12:00 PM',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'Published',
    timeframe: 'upcoming',
  },
  {
    id: 'ev-3',
    month: 'DEC',
    day: '25',
    title: 'Monthly Night Vigil',
    time: '10:00 PM – 2:00 AM',
    location: 'Main Sanctuary',
    status: 'Published',
    timeframe: 'upcoming',
  },
  {
    id: 'ev-4',
    month: 'JAN',
    day: '01',
    title: 'New Year Prayer Gathering',
    time: '7:00 PM – 8:30 PM',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'Draft',
    timeframe: 'upcoming',
  },
  {
    id: 'ev-5',
    month: 'DEC',
    day: '06',
    title: 'Sunday Celebration Service',
    time: '10:00 AM – 12:00 PM',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'Published',
    timeframe: 'past',
  },
]

export const INITIAL_SERMONS: AdminSermon[] = [
  {
    id: 'ser-1',
    title: 'Divine Intervention in Every Season',
    date: 'Dec 6, 2026',
    duration: '42 min',
    format: 'Video',
    thumbnail: '/images/hero-worship.jpg',
  },
  {
    id: 'ser-2',
    title: 'Manifestation of Great Light',
    date: 'Nov 29, 2026',
    duration: '36 min',
    format: 'Video',
    thumbnail: '/images/gallery-1.jpg',
  },
  {
    id: 'ser-3',
    title: 'Empowering the Next Generation',
    date: 'Nov 15, 2026',
    duration: '31 min',
    format: 'Audio',
    thumbnail: '/images/gallery-2.jpg',
  },
  {
    id: 'ser-4',
    title: 'Walking in Faith & Fellowship',
    date: 'Nov 8, 2026',
    duration: '28 min',
    format: 'Audio',
    thumbnail: '/images/gallery-4.jpg',
  },
]

export const INITIAL_MEMBERS: AdminMember[] = [
  {
    id: 'mem-1',
    initials: 'GO',
    name: 'Grace Okafor',
    email: 'grace.okafor@example.com',
    ministry: 'Worship & Choir',
    status: 'Active',
  },
  {
    id: 'mem-2',
    initials: 'SW',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    ministry: 'Youth Ministry',
    status: 'Active',
  },
  {
    id: 'mem-3',
    initials: 'DW',
    name: 'David Wilson',
    email: 'david.wilson@example.com',
    ministry: 'Ushering & Hospitality',
    status: 'Inactive',
  },
  {
    id: 'mem-4',
    initials: 'ML',
    name: 'Maria Lopez',
    email: 'maria.lopez@example.com',
    ministry: 'Prayer & Intercession',
    status: 'Active',
  },
  {
    id: 'mem-5',
    initials: 'JA',
    name: 'James Anderson',
    email: 'james.anderson@example.com',
    ministry: 'Media & Sound',
    status: 'Active',
  },
  {
    id: 'mem-6',
    initials: 'EO',
    name: 'Esther Osei',
    email: 'esther.osei@example.com',
    ministry: 'Choir & Praise',
    status: 'Active',
  },
  {
    id: 'mem-7',
    initials: 'DK',
    name: 'Daniel Boateng',
    email: 'daniel.boateng@example.com',
    ministry: 'Youth Ministry',
    status: 'Active',
  },
  {
    id: 'mem-8',
    initials: 'RM',
    name: 'Rachel Mensah',
    email: 'rachel.mensah@example.com',
    ministry: 'Prayer & Intercession',
    status: 'Active',
  },
  {
    id: 'mem-9',
    initials: 'PA',
    name: 'Peter Adeyemi',
    email: 'peter.adeyemi@example.com',
    ministry: 'Ushering & Hospitality',
    status: 'Active',
  },
  {
    id: 'mem-10',
    initials: 'CN',
    name: 'Chloe Nwachukwu',
    email: 'chloe.n@example.com',
    ministry: 'Children & Teens',
    status: 'Active',
  },
  {
    id: 'mem-11',
    initials: 'BT',
    name: 'Benjamin Thomas',
    email: 'ben.thomas@example.com',
    ministry: 'Media & Sound',
    status: 'Inactive',
  },
  {
    id: 'mem-12',
    initials: 'SO',
    name: 'Samuel Ogunleye',
    email: 'samuel.o@example.com',
    ministry: 'Evangelism & Outreach',
    status: 'Active',
  },
  {
    id: 'mem-13',
    initials: 'HC',
    name: 'Hannah Chen',
    email: 'hannah.chen@example.com',
    ministry: 'Worship & Choir',
    status: 'Active',
  },
  {
    id: 'mem-14',
    initials: 'JB',
    name: 'Joshua Brown',
    email: 'joshua.b@example.com',
    ministry: 'Youth Ministry',
    status: 'Active',
  },
  {
    id: 'mem-15',
    initials: 'RA',
    name: 'Rebecca Alabi',
    email: 'rebecca.a@example.com',
    ministry: 'Prayer & Intercession',
    status: 'Active',
  },
  {
    id: 'mem-16',
    initials: 'NT',
    name: 'Nathaniel Taylor',
    email: 'nathan.t@example.com',
    ministry: 'Ushering & Hospitality',
    status: 'Inactive',
  },
  {
    id: 'mem-17',
    initials: 'OA',
    name: 'Olivia Appiah',
    email: 'olivia.a@example.com',
    ministry: 'Worship & Choir',
    status: 'Active',
  },
  {
    id: 'mem-18',
    initials: 'MK',
    name: 'Matthew Kamau',
    email: 'matthew.k@example.com',
    ministry: 'Media & Sound',
    status: 'Active',
  },
]

export const REPORT_TIMEFRAMES = {
  '7D': {
    totalLabel: '$3,420',
    members: '248',
    membersDelta: '+2%',
    prayers: '14',
    prayersDelta: '+6%',
    points: [28, 35, 32, 46, 52, 61, 74],
    labels: ['Mon', 'Wed', 'Fri', 'Sun'],
  },
  '30D': {
    totalLabel: '$12,850',
    members: '248',
    membersDelta: '+5%',
    prayers: '48',
    prayersDelta: '+12%',
    points: [25, 34, 38, 48, 56, 62, 78],
    labels: ['Nov 9', 'Nov 16', 'Nov 23', 'Nov 30'],
  },
  '3M': {
    totalLabel: '$36,900',
    members: '248',
    membersDelta: '+9%',
    prayers: '132',
    prayersDelta: '+15%',
    points: [20, 32, 45, 50, 62, 70, 84],
    labels: ['Sep', 'Oct', 'Nov', 'Dec'],
  },
  '1Y': {
    totalLabel: '$142,400',
    members: '248',
    membersDelta: '+18%',
    prayers: '490',
    prayersDelta: '+22%',
    points: [18, 28, 42, 54, 66, 76, 92],
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  },
} as const

export const TOP_MINISTRIES = [
  { name: 'Youth Ministry', percent: 35 },
  { name: 'Worship & Choir', percent: 28 },
  { name: 'Prayer & Intercession', percent: 22 },
  { name: 'Hospitality & Outreach', percent: 15 },
] as const
