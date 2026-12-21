'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { Background } from '@/components/site/Background'
import { ProfileCard } from '@/components/site/ProfileCard'
import { Rail, MobileNav, ScrollProgress } from '@/components/site/Rail'
import { Footer } from '@/components/Footer'
import { PageHeader } from '@/components/site/PageHeader'

type WorkFocus = { index: number | null; set: (i: number | null) => void }
const WorkFocusContext = createContext<WorkFocus>({ index: null, set: () => {} })
export const useWorkFocus = () => useContext(WorkFocusContext)

/** Home gets the profile-card frame; every other page gets a simple header layout. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return pathname === '/' ? <HomeShell>{children}</HomeShell> : <PageShell>{children}</PageShell>
}

/** Standard page frame: top bar, full-width content area, footer. */
function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Background />
      <span id="top" />
      <PageHeader />
      <main id="main" className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        {children}
      </main>
      <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        <Footer />
      </div>
    </>
  )
}

/**
 * Home frame: fixed profile card on the left, scrolling content in the middle,
 * icon rail on the right. Collapses to a stacked layout below `lg`.
 */
function HomeShell({ children }: { children: ReactNode }) {
  const [index, set] = useState<number | null>(null)

  return (
    <WorkFocusContext.Provider value={{ index, set }}>
      <Background />
      <ScrollProgress />
      <ProfileCard />
      <Rail />
      <div className="px-4 pb-28 sm:px-6 lg:pb-0 lg:pl-[calc(var(--card-w)+72px)] lg:pr-[128px]">
        <div className="mx-auto w-full max-w-[680px]">
          <main id="main">{children}</main>
          <Footer />
        </div>
      </div>
      <MobileNav />
    </WorkFocusContext.Provider>
  )
}
