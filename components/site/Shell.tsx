'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { Background } from '@/components/site/Background'
import { ProfileCard } from '@/components/site/ProfileCard'
import { Rail, MobileNav, ScrollProgress } from '@/components/site/Rail'
import { Footer } from '@/components/Footer'

type WorkFocus = { index: number | null; set: (i: number | null) => void }
const WorkFocusContext = createContext<WorkFocus>({ index: null, set: () => {} })
export const useWorkFocus = () => useContext(WorkFocusContext)

/**
 * Page frame: fixed profile card on the left, scrolling content in the middle,
 * icon rail on the right. Collapses to a stacked layout below `lg`.
 */
export function Shell({ children }: { children: ReactNode }) {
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
