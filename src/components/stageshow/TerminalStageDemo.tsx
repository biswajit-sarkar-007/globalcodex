import { Bar, Stage, Window, type Act } from '../../kit'
import './TerminalStageDemo.css'

type S = {
  step: number
}

const initial: S = { step: 0 }
const POSTER: S = { step: 3 }

async function script(a: Act<S>) {
  await a.wait(650)
  a.put({ step: 1 })
  await a.wait(550)
  a.put({ step: 2 })
  await a.wait(650)
  a.put({ step: 3 })
  await a.wait(2600)
  await a.snap({ step: 0 })
}

export function TerminalStageDemo() {
  return (
    <Stage<S>
      width={500}
      height={260}
      compact={{ below: 520, width: 342, height: 240 }}
      theme="light"
      initial={initial}
      poster={POSTER}
      script={script}
      className="gcx-term-stage"
    >
      {(s) => (
        <Window url="zsh — globalcodex" className="gcx-term-win">
          <div className="gcx-term-body">
            <div className="gcx-term-line">
              <span className="gcx-term-prompt">$</span>
              <span className="gcx-term-cmd">npx globalcodex join --cohort 01</span>
            </div>

            <div className="gcx-term-out" data-on={s.step >= 1 || undefined}>
              <span className="gcx-term-ok">✓</span>
              <span>Base: Krishnanagar, WB (GKC Campus &amp; beyond)</span>
            </div>

            <div className="gcx-term-out" data-on={s.step >= 2 || undefined}>
              <span className="gcx-term-ok">✓</span>
              <span>Tracks: DSA · AI/ML · Hackathons · Open Source</span>
            </div>

            <div className="gcx-term-out" data-on={s.step >= 3 || undefined}>
              <span className="gcx-term-blue">→</span>
              <span>Ready. Independent &amp; non-profit — zero fees.</span>
            </div>

            <div className="gcx-term-filler">
              <Bar w={160} h={6} r={3} tone={1} />
              <Bar w={110} h={6} r={3} tone={1} />
            </div>
          </div>
        </Window>
      )}
    </Stage>
  )
}
