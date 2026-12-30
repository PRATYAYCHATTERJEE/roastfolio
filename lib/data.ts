import {
  Blocks,
  BrainCircuit,
  Cpu,
  Globe,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

export const SITE = {
  name: 'RASTFOLIO',
  tagline: 'The world is better with a little chaos.',
  email: 'hello@rastfolio.club',
  phone: '+91 00000 00000',
  location: 'Venue to be announced',
  edition: 'Edition 01 · 2027',
} as const

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Events', id: 'events' },
  { label: 'Timeline', id: 'timeline' },
  { label: 'Tracks', id: 'tracks' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Team', id: 'team' },
] as const

export const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/rastfolio' },
  { label: 'X', href: 'https://x.com/rastfolio' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/rastfolio' },
  { label: 'GitHub', href: 'https://github.com/rastfolio' },
] as const

export const HERO_TICKER = [
  'Make a little chaos',
  '36 hours',
  '06 tracks',
  'One banana',
  'Build something weird',
  'RASTFOLIO 2027',
] as const

export const STATS = [
  { value: 36, suffix: 'H', label: 'Of non-stop building' },
  { value: 6, suffix: '', label: 'Tracks to choose from' },
  { value: 500, suffix: '+', label: 'Innovators expected' },
  { value: 24, suffix: '', label: 'Mentors on call' },
] as const

export type EventItem = {
  id: string
  kicker: string
  title: string
  description: string
  date: string
  venue: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  featured?: boolean
}

export const EVENTS: EventItem[] = [
  {
    id: 'main-event',
    kicker: '36 hours · All tracks',
    title: 'The Main Event',
    description:
      'Thirty-six hours, one giant idea and an entire weekend to make it real. Assemble a team of up to four, pick a track and build something that makes the judges look twice.',
    date: 'February 2027 · TBA',
    venue: 'Venue to be announced',
    image: '/images/minion-scooter.webp',
    imageAlt: 'Three Minions crammed onto a Union Jack scooter, racing forward',
    imageWidth: 1400,
    imageHeight: 929,
    featured: true,
  },
  {
    id: 'chaos-kickoff',
    kicker: 'Opening night · Free entry',
    title: 'Chaos Kickoff',
    description:
      'Keynotes, team-matching and a banana-fuelled ideation sprint to turn half-baked thoughts into a plan you can actually ship.',
    date: 'TBA · 6:00 PM onwards',
    venue: 'Venue to be announced',
    image: '/images/minion-trio.webp',
    imageAlt: 'Three Minions huddled together, one waving at the camera',
    imageWidth: 800,
    imageHeight: 497,
  },
  {
    id: 'minion-labs',
    kicker: 'Pre-event · Workshops',
    title: 'Minion Labs',
    description:
      'Hands-on sessions on agents, hardware hacks and storytelling, so you show up on day one ready to build.',
    date: 'TBA · 10:00 AM – 4:00 PM',
    venue: 'Venue to be announced',
    image: '/images/minion-bob.webp',
    imageAlt: 'Bob, a two-eyed Minion in blue overalls, looking surprised',
    imageWidth: 572,
    imageHeight: 1000,
  },
]

export type TimelineItem = {
  time: string
  title: string
  description: string
  image?: string
}

export const TIMELINE: TimelineItem[] = [
  {
    time: 'TBA · 10:00 AM',
    title: 'Registration Opens',
    description:
      'The portal goes live. Pick your track, rally your teammates and lock in your spot.',
  },
  {
    time: 'TBA · 11:59 PM',
    title: 'Registration Closes',
    description:
      'Last call for teams. After this, the doors lock and the bananas run out (briefly).',
  },
  {
    time: 'TBA · 09:00 AM',
    title: 'Opening Ceremony',
    description:
      'Rules, tracks and prizes, plus a proper welcome to the RASTFOLIO universe.',
    image: '/images/minion-smile.webp',
  },
  {
    time: 'TBA · 11:00 AM',
    title: 'Event Begins',
    description:
      'Hacking starts now. Thirty-six hours of building, breaking and rebuilding.',
  },
  {
    time: 'TBA · 03:00 AM',
    title: 'First Checkpoint',
    description:
      'A quick progress check for every team. Stuck? Mentors are on the floor all night.',
    image: '/images/minion-eye.webp',
  },
  {
    time: 'TBA · 10:00 AM',
    title: 'Final Submission',
    description:
      'Code freeze. Push your repo, upload the demo and take a deep breath.',
  },
  {
    time: 'TBA · 12:00 PM',
    title: 'Judging Round',
    description:
      'Live demos in front of our judges. Keep it sharp, honest and memorable.',
  },
  {
    time: 'TBA · 04:00 PM',
    title: 'Closing Ceremony',
    description:
      'Winners announced, prizes handed out and one last group photo with the crew.',
    image: '/images/minion-scooter.webp',
  },
]

export type TrackTheme = 'yellow' | 'blue' | 'dark' | 'paper' | 'banner'
export type TrackPattern = 'dots' | 'grid' | 'rings' | 'diagonal'

export type Track = {
  id: string
  index: string
  title: string
  description: string
  focus: string[]
  icon: LucideIcon
  theme: TrackTheme
  pattern: TrackPattern
  layout: string
}

export const TRACKS: Track[] = [
  {
    id: 'ai',
    index: '01',
    title: 'Artificial Intelligence',
    description:
      'Agents, multimodal models, computer vision and the delightfully weird ideas in between.',
    focus: ['Agents', 'Multimodal', 'Computer vision'],
    icon: BrainCircuit,
    theme: 'yellow',
    pattern: 'dots',
    layout: 'min-h-[360px] lg:col-span-7',
  },
  {
    id: 'web',
    index: '02',
    title: 'Web Development',
    description:
      'Interfaces, APIs and experimental experiences built for the browser of tomorrow.',
    focus: ['Frontend', 'APIs', 'Creative dev'],
    icon: Globe,
    theme: 'blue',
    pattern: 'grid',
    layout: 'min-h-[360px] lg:col-span-5',
  },
  {
    id: 'robotics',
    index: '03',
    title: 'Robotics & IoT',
    description:
      'Sensors, microcontrollers and slightly unhinged hardware that refuses to behave.',
    focus: ['Embedded', 'Robotics', 'Sensors'],
    icon: Cpu,
    theme: 'dark',
    pattern: 'rings',
    layout: 'min-h-[340px] lg:col-span-4',
  },
  {
    id: 'cyber',
    index: '04',
    title: 'Cybersecurity',
    description:
      'Break things ethically, then patch them properly. Forensics, cryptography and defence.',
    focus: ['CTF', 'AppSec', 'Forensics'],
    icon: ShieldCheck,
    theme: 'paper',
    pattern: 'diagonal',
    layout: 'min-h-[340px] lg:col-span-4',
  },
  {
    id: 'blockchain',
    index: '05',
    title: 'Blockchain',
    description:
      'Smart contracts, dApps and on-chain primitives without the buzzword tax.',
    focus: ['Smart contracts', 'dApps', 'DeFi'],
    icon: Blocks,
    theme: 'dark',
    pattern: 'grid',
    layout: 'min-h-[340px] sm:col-span-2 lg:col-span-4',
  },
  {
    id: 'open',
    index: '06',
    title: 'Open Innovation',
    description:
      'No box. No brief. No rules beyond building something you would actually use. If you can pitch it, you can build it.',
    focus: ['Anything goes', 'Your idea', 'Wild card'],
    icon: Rocket,
    theme: 'banner',
    pattern: 'dots',
    layout: 'min-h-[300px] sm:col-span-2 lg:col-span-12',
  },
]

export type GalleryTone = 'dark' | 'yellow' | 'blue' | 'paper'

export type GalleryItem = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  tone: GalleryTone
}

export const GALLERY: GalleryItem[] = [
  {
    src: '/images/gallery-still-1.webp',
    width: 1800,
    height: 732,
    alt: 'Minions creeping through an ancient Egyptian tomb with a mummy towering behind them',
    caption: 'Into the tomb',
    tone: 'dark',
  },
  {
    src: '/images/minion-trio.webp',
    width: 800,
    height: 497,
    alt: 'Three Minions huddled together, one raising a hand to wave',
    caption: 'The crew',
    tone: 'yellow',
  },
  {
    src: '/images/gallery-poster.webp',
    width: 900,
    height: 1329,
    alt: 'Official Minions & Monsters poster featuring a one-eyed Minion surrounded by giant eyeballs',
    caption: 'Minions & Monsters',
    tone: 'dark',
  },
  {
    src: '/images/gallery-still-2.webp',
    width: 1800,
    height: 734,
    alt: 'Minions holding torches in a dark cavern beside a small green monster',
    caption: 'Torchlight',
    tone: 'dark',
  },
  {
    src: '/images/minion-smile.webp',
    width: 900,
    height: 915,
    alt: 'Close-up of a smiling two-eyed Minion',
    caption: 'Certified mischief',
    tone: 'blue',
  },
  {
    src: '/images/minion-scream.webp',
    width: 1400,
    height: 883,
    alt: 'Close-up of a wide-eyed Minion shouting with excitement',
    caption: 'Loud and clear',
    tone: 'paper',
  },
  {
    src: '/images/gallery-still-3.webp',
    width: 1800,
    height: 737,
    alt: 'Three Minions reading a book by candlelight surrounded by glowing candles',
    caption: 'Candlelit council',
    tone: 'dark',
  },
  {
    src: '/images/minion-scooter.webp',
    width: 1400,
    height: 929,
    alt: 'Three Minions crammed onto a Union Jack scooter',
    caption: 'Full throttle',
    tone: 'yellow',
  },
  {
    src: '/images/gallery-still-4.webp',
    width: 1800,
    height: 737,
    alt: 'A row of Minions dressed as medieval knights holding spears',
    caption: 'Armor up',
    tone: 'dark',
  },
  {
    src: '/images/minion-eye.webp',
    width: 800,
    height: 621,
    alt: 'Extreme close-up of a Minion goggle and a very large eye',
    caption: 'Eye on the prize',
    tone: 'paper',
  },
]

export type TeamTone = 'yellow' | 'blue' | 'paper'

export type TeamMember = {
  name: string
  role: string
  initials: string
  tone: TeamTone
  socials: { label: string; short: string; href: string }[]
}

const socialSet = [
  { label: 'Instagram', short: 'IG', href: 'https://instagram.com' },
  { label: 'LinkedIn', short: 'in', href: 'https://linkedin.com' },
  { label: 'X', short: 'X', href: 'https://x.com' },
]

export const TEAM: TeamMember[] = [
  { name: 'Aarav Mehta', role: 'Lead Organizer', initials: 'AM', tone: 'yellow', socials: socialSet },
  { name: 'Ishita Rao', role: 'Co-Organizer', initials: 'IR', tone: 'blue', socials: socialSet },
  { name: 'Rohan Kapoor', role: 'Head of Design', initials: 'RK', tone: 'paper', socials: socialSet },
  { name: 'Meera Nair', role: 'Tech Lead', initials: 'MN', tone: 'blue', socials: socialSet },
  { name: 'Kabir Singh', role: 'Sponsorship Lead', initials: 'KS', tone: 'yellow', socials: socialSet },
  { name: 'Ananya Bose', role: 'Community Manager', initials: 'AB', tone: 'paper', socials: socialSet },
]

export type SponsorIcon = 'banana' | 'code' | 'sparkles'

export type Sponsor = {
  name: string
  tagline: string
  icon: SponsorIcon
}

export const SPONSOR_TIERS: { tier: string; sponsors: Sponsor[] }[] = [
  {
    tier: 'Title Partner',
    sponsors: [
      {
        name: 'Banana Labs',
        tagline: 'Official chaos partner, keeping the weekend fuelled since day one.',
        icon: 'banana',
      },
    ],
  },
  {
    tier: 'Powered by',
    sponsors: [
      {
        name: 'Codex Cloud',
        tagline: 'Cloud credits and developer tooling for every team.',
        icon: 'code',
      },
      {
        name: 'Nexa',
        tagline: 'AI compute and API credits for the wildest prototypes.',
        icon: 'sparkles',
      },
    ],
  },
]

export const COMMUNITY_PARTNERS = [
  'YellowStack',
  'PixelPop',
  'Orbit Labs',
  'Loop Studio',
  'MintMint',
  'OpenGuild',
  'ByteBazaar',
  'Quantum Quack',
] as const

export const FAQS = [
  {
    question: 'What is RASTFOLIO?',
    answer:
      'RASTFOLIO is a 36-hour hackathon and innovation festival where builders, designers and dreamers turn ridiculous ideas into working prototypes. Expect six tracks, mentors on the floor, workshops and a whole lot of yellow.',
  },
  {
    question: 'Who can participate?',
    answer:
      'Anyone aged 16 and above with a curiosity for making things. Students, professionals and first-time hackers are all welcome. Teams can have one to four members, and we can help you find a squad if you arrive solo.',
  },
  {
    question: 'How can I register?',
    answer:
      'Hit any Register Now button on this page and email the team to join the waitlist. The official registration portal opens soon, and every team member will need to complete their own profile once it is live.',
  },
  {
    question: 'What are the event tracks?',
    answer:
      'There are six: Artificial Intelligence, Web Development, Robotics & IoT, Cybersecurity, Blockchain and Open Innovation. Pick the one that keeps you up at night, or bring a wild card idea to Open Innovation.',
  },
  {
    question: 'Is there a registration fee?',
    answer:
      'No. RASTFOLIO is completely free for participants. Meals, snacks, swag and a weekend of questionable sleep schedules are all included.',
  },
  {
    question: 'How can I contact the organizers?',
    answer:
      'Email us at hello@rastfolio.club or reach out on any of our social channels. For sponsorship and partnership queries, include Partner in the subject line and we will get back to you quickly.',
  },
]
