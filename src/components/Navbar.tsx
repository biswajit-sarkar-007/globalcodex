import { useState } from 'react'
import { BorderBeam } from 'border-beam'
import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import { COMMUNITY_META } from '../data/community'
import { useUiSound } from '../lib/useUiSound'

const NAV_LINKS = [
  { label: 'Purpose', href: '#purpose' },
  { label: 'Tracks', href: '#programs' },
  { label: 'Initiatives', href: '#projects' },
  { label: 'Events', href: '#events' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { soundEnabled, setSoundEnabled, playClick, playTab } = useUiSound()

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={playClick}
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label="Global CodeX Home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-neutral-950 p-0.5 shadow-sm ring-1 ring-black/10">
            <img
              src="/logo.jpeg"
              alt="Global CodeX logo"
              className="h-full w-full rounded-lg object-cover"
            />
          </span>
          <span className="font-display text-[15.5px] font-semibold tracking-[-0.02em] text-neutral-950">
            {COMMUNITY_META.name}
          </span>
        </a>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-neutral-200/90 bg-neutral-50/90 px-2 py-1 shadow-xs md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={playTab}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] text-neutral-600 transition-colors hover:bg-white hover:text-neutral-950 hover:shadow-xs focus:outline-none focus-visible:text-sky-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled
              setSoundEnabled(next)
              if (next) playClick()
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-xs transition-colors hover:border-neutral-300 hover:text-neutral-950"
            aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
            title={soundEnabled ? 'UI Sound: On' : 'UI Sound: Off'}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <BorderBeam size="sm" colorVariant="colorful" strength={0.7} theme="light">
            <a
              href="#join"
              onClick={playClick}
              className="inline-flex min-h-[32px] items-center justify-center rounded-full bg-neutral-950 px-3 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.97] sm:min-h-[38px] sm:px-4 sm:py-2 sm:text-[13.5px]"
            >
              Join Community
            </a>
          </BorderBeam>

          <button
            type="button"
            onClick={() => {
              playClick()
              setOpen((v) => !v)
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 transition-colors hover:bg-neutral-50 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-neutral-200 bg-white px-5 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  playTab()
                  setOpen(false)
                }}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
