import { BorderBeam } from 'border-beam'
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react'
import { COMMUNITY_META } from '../data/community'
import { useUiSound } from '../lib/useUiSound'

export function JoinSection() {
  const { playClick } = useUiSound()

  return (
    <section id="join" className="border-t border-neutral-200 bg-white py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Pitch */}
          <div className="space-y-6 lg:col-span-6">
            <div className="font-mono text-[12px] text-neutral-500">// join_our_community</div>
            <h2 className="type-display-xl">Join Global CodeX.</h2>
            <p className="type-body-lg text-neutral-600">
              We are launching our independent student community from Krishnanagar. Zero
              membership fees, zero gatekeeping — just students building and learning together.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Get matched into a Hackathon Squad or DSA Study Circle.',
                'Collaborate on our first open-source community repositories.',
                'Receive curated internship, contest, and hackathon alerts.',
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-2.5 text-[14px] text-neutral-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sky-600" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right WhatsApp Community Card */}
          <div className="lg:col-span-6">
            <div className="studio-card space-y-6 rounded-[24px] p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 font-mono text-[11.5px] text-emerald-700">
                <MessageCircle size={14} /> Official WhatsApp Community
              </div>

              <div className="space-y-2">
                <h3 className="type-display-md">Hop right into the conversation.</h3>
                <p className="type-body text-neutral-600">
                  Click below to join our official WhatsApp community, introduce yourself, and pick
                  the tracks you want to start with.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <BorderBeam size="sm" colorVariant="colorful" strength={0.7} theme="light">
                  <a
                    href={COMMUNITY_META.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClick}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-[14px] font-medium text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.97]"
                  >
                    <MessageCircle size={16} /> Join Our Community <ArrowUpRight size={15} />
                  </a>
                </BorderBeam>

                <BorderBeam size="sm" colorVariant="ocean" strength={0.6} theme="light">
                  <a
                    href={COMMUNITY_META.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClick}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-[14px] font-medium text-neutral-900 shadow-xs transition-colors hover:bg-neutral-50"
                  >
                    Follow on LinkedIn <ArrowUpRight size={15} />
                  </a>
                </BorderBeam>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
