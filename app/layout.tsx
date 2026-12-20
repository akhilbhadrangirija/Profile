import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Shell } from '@/components/site/Shell'
import { identity } from '@/lib/data'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const display = Space_Grotesk({
  variable: '--font-grotesk',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
})

const mono = Geist_Mono({
  variable: '--font-code',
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
    { media: '(prefers-color-scheme: light)', color: '#0f0f0f' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f0f' },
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
            __html: `try{var d=document.documentElement;if(localStorage.getItem('theme')==='light')d.classList.add('light');var a=localStorage.getItem('accent');if(a)d.style.setProperty('--accent',a)}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${display.variable} ${mono.variable} font-sans`}>
        <a
          href="#main"
          className="sr-only rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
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
        <ThemeProvider>
          <Shell>{children}</Shell>
        </ThemeProvider>
      </body>
    </html>
  )
}
