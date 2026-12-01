/**
 * Contact.jsx — direct links plus a simple form.
 * The site is static (GitHub Pages), so the form opens the visitor's mail app
 * with the message pre-filled. No third-party service, no data stored.
 */
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import SectionHead from '../components/SectionHead'
import Magnetic from '../components/Magnetic'
import Arrow from '../components/Arrow'
import { site } from '../config/site'
import { sectionReveals } from '../lib/reveal'

const hasLinkedIn = Boolean(site.linkedin)

export default function Contact({ reduced }) {
  const root = useRef()
  const [sent, setSent] = useState(false)

  useGSAP(() => { if (!reduced) sectionReveals(root.current) }, { scope: root, dependencies: [reduced] })

  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = `Portfolio contact from ${f.get('name')}`
    const body = `${f.get('message')}\n\n${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const links = [
    { k: 'email', v: site.email, href: `mailto:${site.email}` },
    ...(site.phone ? [{ k: 'phone', v: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` }] : []),
    { k: 'github', v: `github.com/${site.handle}`, href: site.github },
    ...(hasLinkedIn ? [{ k: 'linkedin', v: site.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), href: site.linkedin }] : []),
  ]

  const field = 'w-full border-b border-line bg-transparent py-3 font-mono text-base text-ink outline-none transition-colors placeholder:text-mute/60 focus:border-lime'

  return (
    <section id="contact" ref={root} aria-labelledby="contact-title" className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <SectionHead index={6} title="CONTACT" meta="SYS_06 · OPEN_CHANNEL" />
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 id="contact-title" data-split className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
            Let&apos;s build <span className="text-lime">something</span> together.
          </h3>
          <p data-reveal className="mt-6 max-w-md text-lg text-mute">{site.status}. Write to me about an internship, a project or just to talk code.</p>

          <ul data-reveal className="mt-10 divide-y divide-line border-y border-line">
            {links.map((l) => (
              <li key={l.k}>
                <a href={l.href} target={l.k === 'email' || l.k === 'phone' ? undefined : '_blank'} rel="noreferrer" className="group flex items-center justify-between gap-4 py-4" data-cursor>
                  <span className="label w-24 text-mute">{l.k}</span>
                  <span className="min-w-0 flex-1 truncate font-mono text-sm text-ink transition-colors group-hover:text-lime md:text-base">{l.v}</span>
                  <Arrow className="h-4 w-4 text-lime transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form data-reveal onSubmit={submit} className="hud self-start border border-line bg-panel p-6 backdrop-blur-md md:p-8 lg:col-span-5 lg:col-start-8" aria-label="Contact form">
          <p className="label mb-6 flex justify-between text-mute">
            <span>// new_message.txt</span>
            <span className="text-lime">secure</span>
          </p>
          <div className="space-y-6">
            <label className="block">
              <span className="label text-mute">name</span>
              <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="block">
              <span className="label text-mute">email</span>
              <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
            </label>
            <label className="block">
              <span className="label text-mute">message</span>
              <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="Tell me about the role or the project" />
            </label>
          </div>
          <Magnetic as="button" type="submit" className="label mt-8 h-14 w-full items-center justify-center bg-lime px-7 text-on-lime" data-cursor>
            &gt; send message_ <Arrow />
          </Magnetic>
          <p className="label mt-4 min-h-4 text-mute" aria-live="polite">
            {sent ? 'Your mail app should open with the message ready to send.' : 'Opens your mail app with the message filled in.'}
          </p>
        </form>
      </div>
    </section>
  )
}
