import { useState, type FormEvent } from 'react'
import { BorderBeam } from 'border-beam'
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react'
import { COMMUNITY_META } from '../data/community'
import { useUiSound } from '../lib/useUiSound'

export function ContactSection() {
  const { playClick } = useUiSound()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const buildMailtoHref = () =>
    `mailto:${COMMUNITY_META.email}?subject=${encodeURIComponent(
      `Global CodeX Inquiry from ${name}`,
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    playClick()
    if (honeypot.trim() !== '') return

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    setError(null)
    setSent(true)
    window.location.href = buildMailtoHref()
  }

  return (
    <section id="contact" className="border-t border-neutral-200 bg-[#fafafa] py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="font-mono text-[12px] text-neutral-500">// contact_core_team</div>
            <h2 className="type-display-xl">Partner or reach out.</h2>
            <p className="type-body-lg text-neutral-600">
              Are you a college faculty member, fellow student club, mentor, or sponsor interested
              in supporting an independent student tech community in Krishnanagar?
            </p>

            <div className="studio-card space-y-3 rounded-[20px] p-5">
              <div className="flex items-center gap-2 text-[14px] font-medium text-neutral-950">
                <MapPin size={15} className="text-sky-600" />
                {COMMUNITY_META.location}
              </div>
              <p className="text-[13px] text-neutral-600">
                Serving {COMMUNITY_META.campus}. Independent, non-profit, and student-run.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-[13px]">
                <a
                  href={COMMUNITY_META.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-1 font-medium text-sky-600 hover:underline"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <a
                  href={`mailto:${COMMUNITY_META.email}`}
                  onClick={playClick}
                  className="text-neutral-700 hover:text-neutral-950"
                >
                  {COMMUNITY_META.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="studio-card rounded-[24px] p-6 sm:p-8">
              {sent ? (
                <div className="space-y-4 py-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 font-mono text-[12px] text-emerald-700">
                    <CheckCircle2 size={14} /> Message Ready
                  </div>
                  <h3 className="type-display-md">Thanks for reaching out, {name}.</h3>
                  <p className="type-body text-neutral-600">
                    Your email app should open with a draft addressed to{' '}
                    <span className="font-medium text-neutral-950">{COMMUNITY_META.email}</span>. If
                    it didn&apos;t open automatically, click below.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <BorderBeam size="sm" colorVariant="ocean" strength={0.7} theme="light">
                      <a
                        href={buildMailtoHref()}
                        onClick={playClick}
                        className="inline-flex min-h-[42px] items-center rounded-full bg-neutral-950 px-5 py-2 text-[13.5px] font-medium text-white hover:bg-neutral-800"
                      >
                        Send to {COMMUNITY_META.email}
                      </a>
                    </BorderBeam>
                    <BorderBeam size="sm" colorVariant="ocean" strength={0.6} theme="light">
                      <button
                        type="button"
                        onClick={() => {
                          playClick()
                          setSent(false)
                          setName('')
                          setEmail('')
                          setMessage('')
                        }}
                        className="inline-flex min-h-[42px] items-center rounded-full border border-neutral-200 bg-white px-5 py-2 text-[13.5px] font-medium text-neutral-900 hover:bg-neutral-50"
                      >
                        Send another message
                      </button>
                    </BorderBeam>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <input
                    type="text"
                    name="company_url"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5">
                      <span className="text-[13px] font-medium text-neutral-700">Your Name *</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name"
                        className="input-field w-full px-3.5 py-2.5 text-[14px]"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-[13px] font-medium text-neutral-700">Email *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="input-field w-full px-3.5 py-2.5 text-[14px]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-[13px] font-medium text-neutral-700">Message *</span>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your partnership idea, mentorship offer, or question..."
                      className="input-field w-full resize-none px-3.5 py-2.5 text-[14px]"
                    />
                  </label>

                  {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-[13px] text-red-700">
                      {error}
                    </div>
                  )}

                  <BorderBeam size="sm" colorVariant="ocean" strength={0.7} theme="light">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-neutral-950 px-6 py-2.5 text-[14px] font-medium text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.97]"
                    >
                      Send Message
                    </button>
                  </BorderBeam>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
