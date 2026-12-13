import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'
import { identity } from '@/lib/data'
import './globals.css'

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://profile-six-jet.vercel.app/'),
  title: {
    default: `${identity.name} — Senior Frontend Engineer & Product Builder`,
    template: `%s — ${identity.name}`,
  },
  description:
    "Senior Frontend Engineer with 6+ years building production apps in React, Next.js and TypeScript, including FoundersAreHiring, StoryBee, Pixlist, Swaiva and Forknfolio.",
  keywords: [
    'Akhil BG',
    'Frontend Engineer',
    'React',
    'Next.js',
    'TypeScript',
    'React Server Components',
    'Frontend Architecture',
    'AI Products',
    'Product Design',
    'Portfolio',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://profile-six-jet.vercel.app/',
    siteName: `${identity.name} Portfolio`,
    title: `${identity.name} — Senior Frontend Engineer & Product Builder`,
    description:
      'Senior Frontend Engineer building fast React and Next.js products, AI apps included. Open to remote opportunities.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${identity.name} — Senior Frontend Engineer & Product Builder`,
    description: 'Senior Frontend Engineer building fast React and Next.js products.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0f19' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans`}>
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: identity.fullName,
              jobTitle: 'Senior Frontend Engineer',
              email: `mailto:${identity.email}`,
              url: 'https://profile-six-jet.vercel.app/',
              sameAs: [identity.socials.github, identity.socials.linkedin],
              knowsAbout: [
                'React',
                'Next.js',
                'TypeScript',
                'Frontend Engineering',
                'Product Design',
              ],
              workLocation: { '@type': 'Place', address: 'Trivandrum, India' },
            }),
          }}
        />
        <div
          style={{ display: 'none' }}
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html: `<!--! IMPECCABLE CONTRACT -->
<!--! THESIS: Akhil is a product-minded engineer who ships launched products, not a template developer. This refuses the generic dark developer portfolio with tech chips and a "hire me" banner. -->
<!--! OWN-WORLD: White and near-white ground (#FFFFFF/#FAFAFA), near-black ink (#111111) with #666666 secondary, one restrained #2563EB accent, hairline #EAEAEA borders, soft shadows, large radii, Geist type with tight-tracked display headings, subtle single-accent motion. -->
<!--! STORY: A founder or client lead understands in one line that Akhil builds products people love, sees proof in launched work, and reaches out. -->
<!--! FIRST VIEWPORT: White hero with a large display statement, supporting line, availability + location, primary "View Projects" and secondary "Request Resume" (a real resume PDF is pending, so the CTA is an honest email request), and a floating product-evidence panel of browser and UI cards. -->
<!--! FORM: Brief-pinned premium-minimal (Apple/Linear/Vercel/Stripe grammar); the concept-seed roll was superseded by the user's binding design direction in PRODUCT.md. -->
<!--! FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md -->`,
          }}
        />
        <ThemeProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
