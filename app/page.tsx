import { Hero } from '@/components/Hero'
import { FeaturedWork } from '@/components/FeaturedWork'
import { ProductHunt } from '@/components/ProductHunt'
import { About } from '@/components/About'
import { Experience } from '@/components/Experience'
import { Skills } from '@/components/Skills'
import { BlogPreview } from '@/components/BlogPreview'
import { Contact } from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <ProductHunt />
      <About />
      <Experience />
      <Skills />
      <BlogPreview />
      <Contact />
    </>
  )
}
