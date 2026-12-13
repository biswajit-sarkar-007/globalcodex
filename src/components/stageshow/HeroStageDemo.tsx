import { useLayoutEffect, useRef, useState } from 'react'
import { Compass, Code2, Sparkles, Terminal } from 'lucide-react'
import { Badge, Bar, Stage, Toast, Window, type Act } from '../../kit'
import './HeroStageDemo.css'

type S = {
  joined: boolean
  toast: boolean
  activeTrack: number
}

const initial: S = {
  joined: false,
  toast: false,
  activeTrack: 0,
}

const POSTER: S = {
  joined: true,
  toast: true,
  activeTrack: 0,
}

async function script(a: Act<S>) {
  await a.wait(850)
  await a.move('join-btn')
  await a.wait(280)
  await a.click('join-btn')
  a.put({ joined: true })
  await a.wait(260)
  a.put({ toast: true })
  await a.wait(2400)
  a.put({ toast: false })
  await a.wait(350)
  await a.snap({ joined: false, toast: false, activeTrack: 0 })
}

export function HeroStageDemo() {
  return (
    <Stage<S>
      width={580}
      height={380}
      compact={{ below: 580, width: 358, height: 336 }}
      theme="light"
      initial={initial}
      poster={POSTER}
      cursor={{
        at: { wide: { x: 430, y: 260 }, compact: { x: 250, y: 220 } },
        ripple: true,
      }}
      script={script}
      className="gcx-hero-stage"
    >
      {(s, _rect, layout) => (
        <>
          <Window
            url="hub.globalcodex.in/tracks"
            className="gcx-hero-win"
            sidebarWidth={136}
            sidebar={layout === 'compact' ? undefined : <Sidebar active={s.activeTrack} />}
          >
            <div className="gcx-win-body">
              <div className="gcx-win-head">
                <div className="gcx-win-title">Community Tracks</div>
                <span className="gcx-win-pill">Independent · 2025</span>
              </div>

              <div className="gcx-track-list">
                <div className="gcx-track-row gcx-track-row--lead">
                  <div className="gcx-track-icon">
                    <Compass size={14} strokeWidth={2} />
                  </div>
                  <div className="gcx-track-meta">
                    <div className="gcx-track-name">Hackathon Squads</div>
                    <div className="gcx-track-sub">Team formation · Pitch &amp; sprint</div>
                  </div>
                  <button
                    type="button"
                    data-target="join-btn"
                    className="gcx-join-action"
                    data-joined={s.joined || undefined}
                  >
                    <Badge
                      tone={s.joined ? 'success' : 'neutral'}
                      className="gcx-status-badge"
                      icon={<span className="gcx-dot" data-on={s.joined || undefined} />}
                    >
                      <StatusLabel joined={s.joined} />
                    </Badge>
                  </button>
                </div>

                <div className="gcx-track-row">
                  <div className="gcx-track-icon">
                    <Code2 size={14} strokeWidth={2} />
                  </div>
                  <div className="gcx-track-meta">
                    <div className="gcx-track-name">DSA Study Circle</div>
                    <div className="gcx-track-sub">Weekly patterns · Peer walkthroughs</div>
                  </div>
                  <Badge tone="neutral" className="gcx-status-badge gcx-status-badge--muted">
                    Open
                  </Badge>
                </div>

                <div className="gcx-track-row">
                  <div className="gcx-track-icon">
                    <Sparkles size={14} strokeWidth={2} />
                  </div>
                  <div className="gcx-track-meta">
                    <div className="gcx-track-name">AI / ML &amp; Web Builds</div>
                    <div className="gcx-track-sub">Git workflow · Real repos</div>
                  </div>
                  <Badge tone="neutral" className="gcx-status-badge gcx-status-badge--muted">
                    Open
                  </Badge>
                </div>

                <div className="gcx-track-row gcx-track-row--filler">
                  <Bar w={22} h={22} r={6} tone={1} />
                  <div className="gcx-track-meta">
                    <Bar w={120} h={8} r={4} tone={2} />
                    <Bar w={80} h={6} r={3} tone={1} />
                  </div>
                  <Bar w={48} h={20} r={10} tone={1} />
                </div>
              </div>
            </div>
          </Window>

          <div className="gcx-satellite-wrap">
            <Toast
              show={s.toast}
              icon={<Terminal size={13} strokeWidth={2} />}
              className="gcx-satellite-toast"
            >
              Added to Global CodeX Squads
            </Toast>
          </div>
        </>
      )}
    </Stage>
  )
}

function StatusLabel({ joined }: { joined: boolean }) {
  const words = useRef<HTMLSpanElement[]>([])
  const [w, setW] = useState<number[]>([])
  useLayoutEffect(() => {
    setW(words.current.map((e) => e.offsetWidth))
  }, [])
  const on = joined ? 1 : 0
  const shrink = w.length === 2 && w[on]! < w[1 - on]!
  return (
    <span
      className="gcx-label-morph"
      data-shrink={shrink || undefined}
      style={w.length ? { width: w[on] } : undefined}
    >
      {['Join Track', 'Joined'].map((t, i) => (
        <span
          key={t}
          ref={(e) => {
            if (e) words.current[i] = e
          }}
          className="gcx-label-word"
          data-on={i === on || undefined}
        >
          {t}
        </span>
      ))}
    </span>
  )
}

function Sidebar({ active }: { active: number }) {
  return (
    <nav className="gcx-side">
      {[64, 82, 54, 72, 58].map((w, i) => (
        <span key={i} className="gcx-side-item" data-active={i === active || undefined}>
          <Bar w={12} h={12} r={3} tone={i === active ? 4 : 2} />
          <Bar w={w} h={6} tone={i === active ? 4 : 2} />
        </span>
      ))}
    </nav>
  )
}
