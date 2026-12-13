import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { COMMUNITY_META } from '../data/community'
import { useUiSound } from '../lib/useUiSound'
import { BeamWrap } from './ui/BeamWrap'

type FooterProps = {
  onOpenPrivacy: () => void
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const { playClick } = useUiSound()

  return (
    <footer className="border-t border-neutral-200 bg-[#fafafa] py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-neutral-950 p-0.5 shadow-sm ring-1 ring-black/10">
                <img
                  src="/logo.jpeg"
                  alt="Global CodeX logo"
                  className="h-full w-full rounded-lg object-cover"
                />
              </span>
              <div>
                <div className="font-display text-[16px] font-semibold tracking-[-0.02em] text-neutral-950">
                  {COMMUNITY_META.name}
                </div>
                <div className="font-mono text-[11px] text-neutral-500">
                  {COMMUNITY_META.tagline}
                </div>
              </div>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-neutral-600">
              {COMMUNITY_META.aboutBlurb}
            </p>
            <div className="inline-flex items-center gap-1.5 text-[12.5px] text-neutral-600">
              <MapPin size={13} className="text-sky-600" />
              <span>
                {COMMUNITY_META.location} · {COMMUNITY_META.campus}
              </span>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-950">
                Community
              </div>
              <ul className="space-y-2 text-[13px] text-neutral-600">
                <li>
                  <a href="#purpose" onClick={playClick} className="transition-colors hover:text-neutral-950">
                    Purpose
                  </a>
                </li>
                <li>
                  <a href="#programs" onClick={playClick} className="transition-colors hover:text-neutral-950">
                    Tracks
                  </a>
                </li>
                <li>
                  <a href="#projects" onClick={playClick} className="transition-colors hover:text-neutral-950">
                    Initiatives
                  </a>
                </li>
                <li>
                  <a href="#events" onClick={playClick} className="transition-colors hover:text-neutral-950">
                    Events &amp; Kickoff
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-950">
                Get Involved
              </div>
              <ul className="space-y-2 text-[13px] text-neutral-600">
                <li>
                  <a
                    href={COMMUNITY_META.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClick}
                    className="transition-colors hover:text-neutral-950"
                  >
                    Join Our Community
                  </a>
                </li>
                <li>
                  <a href="#team" onClick={playClick} className="transition-colors hover:text-neutral-950">
                    Open Lead Roles
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={playClick} className="transition-colors hover:text-neutral-950">
                    Partner / Contact
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      playClick()
                      onOpenPrivacy()
                    }}
                    className="text-left transition-colors hover:text-neutral-950"
                  >
                    Privacy Note
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-950">
                Connect
              </div>
              <ul className="space-y-2 text-[13px] text-neutral-600">
                <li>
                  <a
                    href={COMMUNITY_META.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-1 font-medium text-sky-600 hover:underline"
                  >
                    LinkedIn <ArrowUpRight size={12} />
                  </a>
                </li>
                <li>
                  <a
                    href={COMMUNITY_META.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-1 text-neutral-700 hover:text-neutral-950"
                  >
                    WhatsApp <ArrowUpRight size={12} />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMMUNITY_META.email}`}
                    onClick={playClick}
                    className="break-all transition-colors hover:text-neutral-950"
                  >
                    {COMMUNITY_META.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-neutral-200 pt-6 text-[12px] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {COMMUNITY_META.name} · {COMMUNITY_META.location} · An
            independent, non-profit student community.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-neutral-400">
              No fake metrics · Built by students
            </span>
            <BeamWrap colorVariant="ocean">
              <button
                type="button"
                onClick={() => {
                  playClick()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                aria-label="Scroll to top"
                title="Back to top"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-white shadow-sm transition-transform hover:bg-neutral-800 active:scale-95"
              >
                <ArrowUp size={15} />
              </button>
            </BeamWrap>
          </div>
        </div>
      </div>
    </footer>
  )
}
