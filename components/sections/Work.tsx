'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SectionTag } from '@/components/site/motion'
import { useWorkFocus } from '@/components/site/Shell'
import { featuredProjects, type Project } from '@/lib/data'

function WorkCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { set } = useWorkFocus()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const last = index === total - 1 || !desktop
  const scale = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.9])
  const dim = useTransform(scrollYProgress, [0, 1], [0, last ? 0 : 0.55])

  return (
    <div ref={ref} className={index === total - 1 ? 'pb-4' : 'mb-12 lg:mb-0 lg:h-[80vh]'}>
      <motion.article
        style={{ scale, top: `calc(80px + ${index * 14}px)` }}
        className="origin-top lg:sticky"
        onMouseEnter={() => set(index)}
        onMouseLeave={() => set(null)}
        onFocus={() => set(index)}
        onBlur={() => set(null)}
      >
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="glass group block rounded-[24px] p-1"
          aria-label={`${project.title}: visit live site`}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-card">
            {project.image && (
              <Image
                src={project.image}
                alt={`${project.title} homepage`}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                priority={index === 0}
              />
            )}
            <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 opacity-100 transition-all duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
              <span className="rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white backdrop-blur">
                {project.title}
              </span>
              <span className="accent-pill flex h-10 w-10 items-center justify-center rounded-full">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
          </div>
        </a>
        {/* Detail for screens without the side card */}
        <div className="px-2 pt-4 lg:hidden">
          <p className="text-sm text-ink-56">{project.tag} · {project.role}</p>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-72">{project.description}</p>
        </div>
      </motion.article>
    </div>
  )
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<Sparkles />}>Work Highlights</SectionTag>
      <p className="mt-4 hidden text-sm text-ink-40 lg:block">Hover a project to see the story on the left.</p>
      <div className="mt-8">
        {featuredProjects.map((p, i) => (
          <WorkCard key={p.id} project={p} index={i} total={featuredProjects.length} />
        ))}
      </div>
    </section>
  )
}
