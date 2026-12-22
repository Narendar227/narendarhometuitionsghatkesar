import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Narendar Home Tuitions Ghatkesar | Home Tutors in Ghatkesar, Hyderabad',
    template: '%s | Narendar Home Tuitions Ghatkesar',
  },
  description:
    'Narendar Home Tuitions Ghatkesar helps families enquire about one-to-one home tuition in Ghatkesar, Hyderabad for school classes, core subjects and CBSE, ICSE or State Board learning needs.',
  keywords: [
    'home tuition Hyderabad',
    'home tutors Ghatkesar',
    'home tuition Ghatkesar',
    'private tutors Hyderabad',
    'CBSE tuition Hyderabad',
    'ICSE home tuition Hyderabad',
    'home tuition in Pocharam',
    'one on one tutoring Ghatkesar',
    'Narendar Home Tuitions Ghatkesar',
    'home tutors in Annojiguda',
    'tutors near Suchitra',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Narendar Home Tuitions Ghatkesar | Home Tutors in Ghatkesar, Hyderabad',
    description:
      'Expert home tutors for school students in Ghatkesar and nearby East Hyderabad neighborhoods. Personalized learning with experienced tutors. Learn Today, Lead Tomorrow.',
    images: [
      {
        url: '/images/narendar-home-tuitions-logo.png',
        width: 1536,
        height: 1024,
        alt: 'Narendar Home Tuitions Ghatkesar logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narendar Home Tuitions Ghatkesar | Home Tutors in Ghatkesar, Hyderabad',
    description:
      'Home tuition enquiries for school students in Ghatkesar and nearby East Hyderabad neighborhoods.',
    images: ['/images/narendar-home-tuitions-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0B2558',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: `${siteUrl}/images/narendar-home-tuitions-logo.png`,
  url: siteUrl,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in Ghatkesar, Hyderabad, including nearby East Hyderabad neighborhoods.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'FM2H+XX, Ghatkesar',
    addressLocality: 'Ghatkesar',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: [
    'Ghatkesar',
    'Annojiguda',
    'Pocharam',
    'Narapally',
    'Edulabad',
    'NFC Nagar',
    'Rampally',
    'Chengicherla',
    'Boduppal',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
