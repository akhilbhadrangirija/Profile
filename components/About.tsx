'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'
import { education, identity } from '@/lib/data'

const aboutPoints = [
  '6+ years shipping production React and Next.js apps',
  'Core Web Vitals improved ~30% across three products',
  'Test coverage raised from ~35% to ~65%',
  'AI-enabled web and mobile products, from LLMs to on-device models',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent blur-2xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface-soft shadow-lift">
              <Image
                src="/images/akil.jpg"
                alt={`Portrait of ${identity.fullName}`}
                width={2000}
                height={2000}
                className="aspect-square w-full object-cover"
                sizes="(max-width: 1024px) 24rem, 20rem"
                priority={false}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lift">
              <p className="text-xs text-ink-soft">Now</p>
              <p className="text-sm font-semibold text-ink">Senior Frontend Engineer</p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
            I turn complex ideas into intuitive product experiences.
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">
            I&apos;m a Senior Frontend Engineer at Lightrains Technolabs, where I lead
            frontend architecture for a cross-functional product team. I work on
            component systems, API-driven apps, performance and automated testing, and I
            work closely with designers, backend engineers and product managers.
          </p>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
            I also build my own products: Swaiva, a privacy-first health app running
            Gemma on-device, and Forknfolio, a multi-tenant restaurant SaaS. Outside
            development, I enjoy product design, photography, fitness, and exploring
            emerging technologies.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {aboutPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[0.95rem] text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            {education.map((item) => (
              <div key={item.title}>
                <dt className="text-sm font-semibold text-ink">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-line underline-offset-4 hover:decoration-ink"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </dt>
                <dd className="mt-0.5 text-sm text-ink-soft">
                  {item.org}
                  {item.period ? ` · ${item.period}` : ' · Certificate'}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
