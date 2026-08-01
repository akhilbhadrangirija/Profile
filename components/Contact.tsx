'use client'

import { FormEvent, useState } from 'react'
import { ArrowRight, Mail, MapPin, Send } from 'lucide-react'
import { identity } from '@/lib/data'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${name || 'your site'}`)
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${email}${company ? `\n${company}` : ''}`
    )
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`
  }

  const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-soft/70 transition-colors focus:border-accent focus:outline-none'

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
      <div className="container-page">
        <div className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent-soft/60 via-surface to-surface shadow-soft">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Let&apos;s build something great.
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
                Have a product, a startup, or an interface in mind? I&apos;m open to
                freelance work, product collaborations, and senior frontend roles.
              </p>
              <div className="mt-8 space-y-3 text-[0.95rem]">
                <a
                  href={`mailto:${identity.email}`}
                  className="flex w-fit items-center gap-2.5 text-ink transition-colors hover:text-accent-ink"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-accent-ink shadow-soft">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  {identity.email}
                </a>
                <p className="flex w-fit items-center gap-2.5 text-ink-soft">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-accent-ink shadow-soft">
                    <MapPin size={16} aria-hidden="true" />
                  </span>
                  {identity.location} · {identity.availability}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8"
            >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ink">Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Company</span>
                  <input
                    type="text"
                    name="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className={inputClass}
                  />
                </label>
                <label className="mt-4 block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Message</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project…"
                    className={`${inputClass} resize-none`}
                  />
                </label>
                <button
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-[0.95rem] font-semibold text-surface transition-opacity hover:opacity-85"
                >
                  Send message
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-ink-soft">
                  <Send size={12} aria-hidden="true" />
                  Opens your email client — no data leaves your browser.
                </p>
              </form>
          </div>
        </div>
      </div>
    </section>
  )
}
