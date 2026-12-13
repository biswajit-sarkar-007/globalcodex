import { useState } from 'react'
import { BorderBeam } from 'border-beam'
import { SoundProvider } from 'react-sounds'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Code2,
  Compass,
  FolderGit2,
  MapPin,
  Rocket,
  Terminal,
  Users,
  X,
} from 'lucide-react'
import {
  COMMUNITY_META,
  FAQS,
  HOW_IT_WORKS,
  INITIATIVES,
  OPEN_ROLES,
  PROGRAMS,
  STATS_STRIP,
  UPCOMING_EVENTS,
} from './data/community'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { JoinSection } from './components/JoinSection'
import { ContactSection } from './components/ContactSection'
import { HeroStageDemo } from './components/stageshow/HeroStageDemo'
import { TerminalStageDemo } from './components/stageshow/TerminalStageDemo'
import { SpotlightCard } from './components/kobra/SpotlightCard'
import { useUiSound } from './lib/useUiSound'

const PROJECT_FILTERS = ['All', 'Web', 'DSA Tools', 'AI/ML', 'Hackathon'] as const

function GlobalCodeXContent() {
  const { playClick, playTab } = useUiSound()
  const [activeProgramId, setActiveProgramId] = useState<string>(PROGRAMS[0].id)
  const [projectFilter, setProjectFilter] = useState<(typeof PROJECT_FILTERS)[number]>('All')
  const [eventTab, setEventTab] = useState<'upcoming' | 'past'>('upcoming')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const activeProgram = PROGRAMS.find((p) => p.id === activeProgramId) ?? PROGRAMS[0]

  const filteredInitiatives =
    projectFilter === 'All'
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === projectFilter)

  const handleJoinTrack = () => {
    playClick()
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar />

      <main>
        {/* HERO — White Studio Canvas */}
        <section id="home" className="relative overflow-hidden bg-white pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6 lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 font-mono text-[11.5px] text-neutral-700 shadow-xs">

                  <span>Independent Student Community · Krishnanagar, WB</span>
                </div>

                <h1 className="type-display-xxl">{COMMUNITY_META.tagline}.</h1>

                <p className="type-body-lg max-w-xl text-neutral-600">
                  {COMMUNITY_META.heroSubtext}
                </p>

                {/* Instant Clarity Strip */}
                <div className="grid max-w-lg grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-3 py-2.5">
                    <div className="font-mono text-[10px] uppercase text-neutral-400">Who</div>
                    <div className="mt-0.5 text-[12.5px] font-medium text-neutral-950">
                      Students
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-3 py-2.5">
                    <div className="font-mono text-[10px] uppercase text-neutral-400">Focus</div>
                    <div className="mt-0.5 text-[12.5px] font-medium text-neutral-950">
                      DSA · AI · Build
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 px-3 py-2.5">
                    <div className="font-mono text-[10px] uppercase text-neutral-400">Cost</div>
                    <div className="mt-0.5 text-[12.5px] font-medium text-sky-600">100% Free</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <BorderBeam size="sm" colorVariant="colorful" strength={0.7} theme="light">
                    <a
                      href="#join"
                      onClick={playClick}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.97]"
                    >
                      Join Our Community <ArrowRight size={15} />
                    </a>
                  </BorderBeam>
                  <BorderBeam size="sm" colorVariant="ocean" strength={0.6} theme="light">
                    <a
                      href="#purpose"
                      onClick={playClick}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-neutral-900 shadow-xs transition-colors hover:bg-neutral-50"
                    >
                      See How It Works
                    </a>
                  </BorderBeam>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-[12.5px] text-neutral-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-sky-600" />
                    {COMMUNITY_META.campus}
                  </span>
                  <a
                    href={COMMUNITY_META.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-1 font-medium text-sky-600 hover:underline"
                  >
                    LinkedIn Updates <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.div>

              {/* Stageshow Hero Interactive Product UI (Light Theme) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center lg:col-span-6 lg:justify-end"
              >
                <div className="w-full max-w-[660px]">
                  <HeroStageDemo />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* HONEST STATS STRIP */}
        <section className="border-y border-neutral-200 bg-[#fafafa]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-y divide-neutral-200 px-5 sm:grid-cols-4 sm:divide-y-0 sm:px-8">
            {STATS_STRIP.map((stat) => (
              <div key={stat.label} className="px-4 py-7 first:pl-0 sm:px-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  {stat.label}
                </div>
                <div className="mt-1.5 font-display text-[22px] font-medium tracking-[-0.03em] text-neutral-950">
                  {stat.value}
                </div>
                <div className="mt-1 text-[12.5px] text-neutral-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CLEAR PURPOSE & HOW IT WORKS (Studio White Bento) */}
        <section id="purpose" className="bg-white py-24">
          <div className="mx-auto max-w-[1200px] space-y-16 px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-7">
                <div className="font-mono text-[12px] text-neutral-500">// why_we_exist</div>
                <h2 className="type-display-xl">What you actually do at Global CodeX.</h2>
              </div>
              <div className="lg:col-span-5">
                <p className="type-body-lg text-neutral-600">
                  Most college students learn syntax alone and still feel lost before internships
                  or hackathons. Global CodeX gives you a structured peer group to practice, build,
                  and ship together.
                </p>
              </div>
            </div>

            {/* 3-Column Studio Animated Bento */}
            <div className="grid gap-5 md:grid-cols-3">
              <SpotlightCard delay={0} className="p-7">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-sky-600 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                    <Code2 size={19} />
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] text-neutral-400">01 · LEARN</div>
                    <h3 className="font-display text-[21px] font-medium tracking-[-0.02em] text-neutral-950">
                      Weekly DSA &amp; AI Study Circles
                    </h3>
                    <p className="type-body text-neutral-600">
                      Solve real interview patterns and explore AI/ML concepts with peers — no
                      gatekeeping or intimidating jargon.
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard delay={0.07} className="p-7">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-sky-600 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                    <Terminal size={19} />
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] text-neutral-400">02 · BUILD</div>
                    <h3 className="font-display text-[21px] font-medium tracking-[-0.02em] text-neutral-950">
                      Open-Source GitHub Projects
                    </h3>
                    <p className="type-body text-neutral-600">
                      Move beyond toy assignments. Practice real Git branches, pull requests, and
                      code reviews on shared repositories.
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard delay={0.14} className="p-7">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-sky-600 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                    <Rocket size={19} />
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] text-neutral-400">03 · COMPETE</div>
                    <h3 className="font-display text-[21px] font-medium tracking-[-0.02em] text-neutral-950">
                      Hackathon Squad Matchmaking
                    </h3>
                    <p className="type-body text-neutral-600">
                      Never skip a hackathon because you lack a team. Form balanced squads across
                      dev, AI, and design.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            {/* Studio 3-Step Process */}
            <div className="grid gap-5 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="studio-spotlight-sky flex min-h-[260px] flex-col justify-between rounded-[28px] p-8 lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-sky-200 bg-white/80 px-3 py-1 font-mono text-[11px] text-sky-800 backdrop-blur-sm">
                    HOW IT WORKS
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-neutral-950 p-0.5 shadow-sm">
                    <img
                      src="/logo.jpeg"
                      alt="Global CodeX mark"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </span>
                </div>
                <div className="space-y-2 pt-8">
                  <h3 className="font-display text-[26px] font-medium leading-[1.1] tracking-[-0.03em] text-neutral-950">
                    Simple, honest, student-first.
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-neutral-700">
                    Three steps from signing up to shipping your first project with peers in
                    Krishnanagar.
                  </p>
                </div>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {HOW_IT_WORKS.map((item, idx) => (
                  <SpotlightCard key={item.step} delay={idx * 0.06} className="p-6">
                    <div className="flex h-full flex-col justify-between gap-4">
                      <span className="font-mono text-[12px] font-medium text-sky-600">
                        {item.step}
                      </span>
                      <div className="space-y-2">
                        <h3 className="font-display text-[18px] font-medium tracking-[-0.02em] text-neutral-950">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] leading-relaxed text-neutral-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE TRACK EXPLORER (Animated layoutId Tabs + UI Sound) */}
        <section id="programs" className="border-t border-neutral-200 bg-[#fafafa] py-24">
          <div className="mx-auto max-w-[1200px] space-y-12 px-5 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <div className="font-mono text-[12px] text-neutral-500">// interactive_tracks</div>
                <h2 className="type-display-xl">Explore our five tracks.</h2>
                <p className="type-body-lg max-w-xl text-neutral-600">
                  Click any track below to see weekly cadence, prerequisites, and what you&apos;ll
                  build.
                </p>
              </div>
            </div>

            {/* Interactive Tab Pills with Framer Motion layoutId + react-sounds */}
            <div
              role="tablist"
              aria-label="Community Tracks"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xs"
            >
              {PROGRAMS.map((prog) => {
                const active = prog.id === activeProgram.id
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playTab()
                      setActiveProgramId(prog.id)
                    }}
                    className={`relative rounded-xl px-4 py-2.5 text-[13.5px] font-medium transition-colors ${active ? 'text-white' : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeTrackPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-neutral-950"
                      />
                    )}
                    <span className="relative z-10">{prog.badge}</span>
                  </button>
                )
              })}
            </div>

            {/* Selected Track Detail + Light Terminal Stageshow */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProgram.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <SpotlightCard className="p-7 sm:p-8">
                      <div className="space-y-6">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[11.5px] font-medium text-sky-600">
                            {activeProgram.code}
                          </span>
                          <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] text-neutral-700">
                            {activeProgram.badge}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-display text-[28px] font-medium tracking-[-0.03em] text-neutral-950">
                            {activeProgram.title}
                          </h3>
                          <p className="type-body-lg text-neutral-600">
                            {activeProgram.description}
                          </p>
                        </div>

                        <div className="grid gap-3 border-y border-neutral-200 py-5 sm:grid-cols-3">
                          <div>
                            <div className="font-mono text-[10.5px] uppercase text-neutral-400">
                              Cadence
                            </div>
                            <div className="mt-1 text-[13px] text-neutral-800">
                              {activeProgram.cadence}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10.5px] uppercase text-neutral-400">
                              Prerequisite
                            </div>
                            <div className="mt-1 text-[13px] text-neutral-800">
                              {activeProgram.prerequisite}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10.5px] uppercase text-neutral-400">
                              Outcome
                            </div>
                            <div className="mt-1 text-[13px] text-neutral-800">
                              {activeProgram.outcome}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <ul className="flex flex-wrap gap-1.5">
                            {activeProgram.highlights.map((h) => (
                              <li
                                key={h}
                                className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-600"
                              >
                                {h}
                              </li>
                            ))}
                          </ul>

                          <BorderBeam size="sm" colorVariant="colorful" strength={0.7} theme="light">
                            <button
                              type="button"
                              onClick={handleJoinTrack}
                              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-neutral-950 px-5 py-2 text-[13.5px] font-medium text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.97]"
                            >
                              Join {activeProgram.badge} <ArrowRight size={14} />
                            </button>
                          </BorderBeam>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex justify-center lg:col-span-6 lg:justify-end">
                <div className="w-full max-w-[500px]">
                  <TerminalStageDemo />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS & INITIATIVES */}
        <section id="projects" className="border-t border-neutral-200 bg-white py-24">
          <div className="mx-auto max-w-[1200px] space-y-10 px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-3">
                <div className="font-mono text-[12px] text-neutral-500">// open_initiatives</div>
                <h2 className="type-display-xl">What we&apos;re building first.</h2>
                <p className="type-body max-w-xl text-neutral-600">
                  As a brand-new community, we don&apos;t list fake shipped apps. Here are our
                  active &amp; planned Cohort 01 starter builds looking for student contributors.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROJECT_FILTERS.map((cat) => {
                  const active = projectFilter === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        playTab()
                        setProjectFilter(cat)
                      }}
                      className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${active
                          ? 'bg-neutral-950 text-white shadow-xs'
                          : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
                        }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {filteredInitiatives.map((proj, idx) => (
                <SpotlightCard key={proj.id} delay={idx * 0.05} className="p-6">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
                          <FolderGit2 size={13} className="text-sky-600" />
                          {proj.category}
                        </span>
                        <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-[11px] text-neutral-700">
                          {proj.status}
                        </span>
                      </div>

                      <h3 className="font-display text-[21px] font-medium tracking-[-0.02em] text-neutral-950">
                        {proj.title}
                      </h3>
                      <p className="type-body text-neutral-600">{proj.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href={proj.linkHref}
                        onClick={playClick}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-sky-600 hover:underline"
                      >
                        {proj.linkLabel} <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* EVENTS & OPPORTUNITIES */}
        <section id="events" className="border-t border-neutral-200 bg-[#fafafa] py-24">
          <div className="mx-auto max-w-[1200px] space-y-10 px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-3">
                <div className="font-mono text-[12px] text-neutral-500">// events_and_kickoff</div>
                <h2 className="type-display-xl">Inaugural schedule.</h2>
                <p className="type-body max-w-xl text-neutral-600">
                  We haven&apos;t conducted any events yet — Cohort 01 is our starting line. Reserve
                  your spot for our first sessions below.
                </p>
              </div>

              <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => {
                    playTab()
                    setEventTab('upcoming')
                  }}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${eventTab === 'upcoming'
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                >
                  Upcoming ({UPCOMING_EVENTS.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTab()
                    setEventTab('past')
                  }}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${eventTab === 'past'
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                >
                  Past (0)
                </button>
              </div>
            </div>

            {eventTab === 'upcoming' ? (
              <div className="grid gap-5 md:grid-cols-3">
                {UPCOMING_EVENTS.map((ev, idx) => (
                  <SpotlightCard key={ev.id} delay={idx * 0.06} className="p-8">
                    <div className="flex min-h-[140px] items-center justify-center text-center">
                      <span className="font-display text-[22px] font-medium tracking-[-0.02em] text-neutral-950">
                        Coming Soon
                      </span>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            ) : (
              <div className="studio-card space-y-4 rounded-[22px] p-10 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-500">
                  <Calendar size={18} />
                </div>
                <h3 className="font-display text-[22px] font-medium text-neutral-950">
                  No past events yet.
                </h3>
                <p className="mx-auto max-w-md type-body text-neutral-600">
                  Global CodeX is starting fresh in 2025. We keep our history 100% honest — once
                  our Cohort 01 Orientation wraps up, event recaps and gallery photos will live here.
                </p>
                <div className="flex justify-center pt-2">
                  <BorderBeam size="sm" colorVariant="colorful" strength={0.7} theme="light">
                    <button
                      type="button"
                      onClick={() => {
                        playClick()
                        setEventTab('upcoming')
                      }}
                      className="inline-flex min-h-[40px] items-center rounded-full bg-neutral-950 px-5 py-2 text-[13.5px] font-medium text-white hover:bg-neutral-800"
                    >
                      View Upcoming Kickoff
                    </button>
                  </BorderBeam>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* TEAM & OPEN ROLES */}
        <section id="team" className="border-t border-neutral-200 bg-white py-24">
          <div className="mx-auto max-w-[1200px] space-y-12 px-5 sm:px-8">
            <div className="space-y-3">
              <div className="font-mono text-[12px] text-neutral-500">
                // founding_team_and_roles
              </div>
              <h2 className="type-display-xl">Independent. Student-led.</h2>
              <p className="type-body-lg max-w-2xl text-neutral-600">
                We&apos;re forming our founding student core in Krishnanagar. If you want to lead a
                study circle, maintain open-source repos, or organize campus hackathons, step in.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="studio-spotlight-warm flex min-h-[260px] flex-col justify-between rounded-[28px] p-8 lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-orange-200 bg-white/85 px-3 py-1 font-mono text-[11px] text-orange-800">
                    OPEN CALL
                  </span>
                  <Users size={18} className="text-orange-700" />
                </div>
                <div className="space-y-3 pt-8">
                  <h3 className="font-display text-[26px] font-medium leading-[1.1] tracking-[-0.03em] text-neutral-950">
                    Help shape Cohort 01 from day one.
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-neutral-700">
                    No prior leadership title required — just consistency, curiosity, and willingness
                    to help fellow students grow.
                  </p>
                  <div className="pt-2">
                    <BorderBeam size="sm" colorVariant="sunset" strength={0.7} theme="light">
                      <a
                        href="#join"
                        onClick={playClick}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-neutral-950 px-5 py-2 text-[13.5px] font-medium text-white shadow-sm hover:bg-neutral-800"
                      >
                        Apply as a Student Lead <ArrowRight size={14} />
                      </a>
                    </BorderBeam>
                  </div>
                </div>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {OPEN_ROLES.map((r, idx) => (
                  <SpotlightCard key={r.id} delay={idx * 0.05} className="p-5">
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="font-mono text-[11px] font-medium text-sky-600">
                          {r.track}
                        </div>
                        <h3 className="font-display text-[18px] font-medium tracking-[-0.02em] text-neutral-950">
                          {r.role}
                        </h3>
                        <p className="text-[13.5px] leading-relaxed text-neutral-600">
                          {r.description}
                        </p>
                      </div>
                      <a
                        href="#join"
                        onClick={playClick}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-neutral-900 hover:text-sky-600"
                      >
                        Express interest <ArrowRight size={13} />
                      </a>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="border-t border-neutral-200 bg-[#fafafa] py-24">
          <div className="mx-auto max-w-[900px] space-y-10 px-5 sm:px-8">
            <div className="space-y-3 text-center">
              <div className="font-mono text-[12px] text-neutral-500">// common_questions</div>
              <h2 className="type-display-xl">Clear answers, zero fluff.</h2>
            </div>

            <div className="divide-y divide-neutral-200 rounded-[22px] border border-neutral-200 bg-white px-6 shadow-xs">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => {
                        playTab()
                        setOpenFaq(isOpen ? null : idx)
                      }}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-[18px] font-medium tracking-[-0.02em] text-neutral-950">
                        {item.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-neutral-500 transition-transform duration-200 ${isOpen ? 'rotate-180 text-neutral-950' : ''
                          }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pt-3 max-w-2xl text-[14.5px] leading-relaxed text-neutral-600"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* JOIN US (WHATSAPP COMMUNITY) */}
        <JoinSection />

        {/* CONTACT FORM */}
        <ContactSection />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      {/* PRIVACY NOTE MODAL */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
        >
          <div className="studio-card w-full max-w-lg space-y-4 rounded-[22px] p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[12px] text-sky-600">
                <Compass size={14} /> Privacy Note
              </div>
              <button
                type="button"
                onClick={() => {
                  playClick()
                  setPrivacyOpen(false)
                }}
                className="rounded-full border border-neutral-200 bg-neutral-50 p-2 text-neutral-500 hover:text-neutral-950"
                aria-label="Close privacy note"
              >
                <X size={16} />
              </button>
            </div>
            <h3 id="privacy-title" className="font-display text-[22px] font-medium text-neutral-950">
              How we handle your form data
            </h3>
            <p className="type-body text-neutral-600">
              Global CodeX collects only the details you enter in the Join Us or Contact forms
              (name, email, college/year, and track interests). We use this solely to coordinate
              Cohort 01 onboarding, study circles, and community updates. We never sell, rent, or
              share your information with third-party marketers.
            </p>
            <div className="flex justify-end pt-2">
              <BorderBeam size="sm" colorVariant="colorful" strength={0.7} theme="light">
                <button
                  type="button"
                  onClick={() => {
                    playClick()
                    setPrivacyOpen(false)
                  }}
                  className="rounded-full bg-neutral-950 px-5 py-2 text-[13.5px] font-medium text-white hover:bg-neutral-800"
                >
                  Got it
                </button>
              </BorderBeam>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function App() {
  return (
    <SoundProvider>
      <GlobalCodeXContent />
    </SoundProvider>
  )
}

export default App
