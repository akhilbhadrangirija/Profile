'use client'

import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { Reveal, RevealWords, SectionTag } from '@/components/site/motion'
import { identity } from '@/lib/data'

const field =
  'peer w-full border-b border-line bg-transparent pb-3 pt-6 text-[1rem] text-ink outline-none transition-colors placeholder:text-transparent focus:border-accent'
const label =
  'pointer-events-none absolute left-0 top-6 text-[1rem] text-ink-56 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent-text peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs'

export function Contact() {
  const [sent, setSent] = useState(false)

  // No backend: compose the message in the visitor's mail app.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<Send />}>Contact</SectionTag>
      <h2 className="mt-6 font-display text-[2rem] font-normal leading-[1.2] tracking-[-0.03em] text-ink sm:text-[2.3rem]">
        <RevealWords stagger={0.04} text="If you have a product or role in mind, drop me an email or fill the form — available now" />
      </h2>

      <Reveal>
        <form onSubmit={onSubmit} className="mt-10 space-y-4">
          <div className="relative">
            <input id="name" name="name" required placeholder="Your name" className={field} autoComplete="name" />
            <label htmlFor="name" className={label}>Your Name *</label>
          </div>
          <div className="relative">
            <input id="email" name="email" type="email" required placeholder="Email" className={field} autoComplete="email" />
            <label htmlFor="email" className={label}>Email Address *</label>
          </div>
          <div className="relative">
            <textarea id="message" name="message" rows={3} placeholder="Message" className={`${field} resize-none`} />
            <label htmlFor="message" className={label}>Project Description</label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <button type="submit" className="glass rounded-full px-6 py-3 text-sm font-medium text-ink transition-colors hover:text-accent-text">
              {sent ? 'Opening your mail app…' : 'Send Message'}
            </button>
            <a href={`mailto:${identity.email}`} className="text-[1.05rem] text-ink-72 underline-offset-4 transition-colors hover:text-accent-text hover:underline">
              {identity.email}
            </a>
          </div>
        </form>
      </Reveal>
    </section>
  )
}
