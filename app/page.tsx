import { Intro } from '@/components/sections/Intro'
import { About } from '@/components/sections/About'
import { Timeline } from '@/components/sections/Timeline'
import { Work } from '@/components/sections/Work'
import { Services } from '@/components/sections/Services'
import { Tech } from '@/components/sections/Tech'
import { Impact } from '@/components/sections/Impact'
import { Writing } from '@/components/sections/Writing'
import { Contact } from '@/components/sections/Contact'
import { getAllBlogs } from '@/lib/markdown'

export default function Home() {
  const posts = getAllBlogs()
    .slice(0, 3)
    .map(({ id, title, date, tags }) => ({ id, title, date, tags }))

  return (
    <>
      <Intro />
      <About />
      <Timeline />
      <Work />
      <Services />
      <Tech />
      <Impact />
      <Writing posts={posts} />
      <Contact />
    </>
  )
}
