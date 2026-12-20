'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Layers, Minus, Plus } from 'lucide-react'
import { Reveal, SectionTag } from '@/components/site/motion'
import { services } from '@/lib/data'

const ease = [0.22, 1, 0.36, 1] as const

export function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="services" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<Layers />}>Services</SectionTag>
      <div className="mt-8">
        {services.map((s, i) => {
          const isOpen = open === i
          return (
            <Reveal key={s.title} delay={i * 0.05} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-8 text-left"
                >
                  <span
                    className={`font-display text-[1.9rem] font-normal leading-tight tracking-[-0.03em] transition-colors duration-500 sm:text-[2.2rem] ${
                      isOpen ? 'text-ink' : 'text-ink-40 group-hover:text-ink-72'
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-72">
                    {isOpen ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease }}
                    className="overflow-hidden"
                  >
                    <div className="pb-9">
                      <div className="grid grid-cols-2 gap-3">
                        {s.images.map((img, j) => (
                          <motion.div
                            key={img.src}
                            className="glass rounded-[22px] p-1"
                            initial={{ y: 20, opacity: 0, filter: 'blur(6px)' }}
                            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 0.7, delay: 0.1 + j * 0.08, ease }}
                          >
                            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-card">
                              <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                sizes="(min-width: 1024px) 340px, 50vw"
                                className="object-cover"
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <span key={t} className="glass rounded-full px-3.5 py-1.5 text-sm text-ink-72">
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="mt-5 text-[1rem] leading-relaxed text-ink-56">{s.description}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
