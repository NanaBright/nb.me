'use client'

import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { Flow } from '@/lib/portfolio'

// A sequence diagram you can step through. Lanes are columns; each row is one message.
export function Sequence({ flow }: { flow: Flow }) {
  const [active, setActive] = useState(0)
  const last = flow.steps.length - 1
  const step = flow.steps[active]

  function onKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    const move = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!move) return
    event.preventDefault()
    const next = Math.min(last, Math.max(0, active + move))
    setActive(next)
    event.currentTarget.querySelectorAll('button')[next]?.focus()
  }

  return <div className="seq" style={{ '--lanes': flow.lanes.length } as CSSProperties}>
    <div className="seq-diagram">
      <div className="seq-lanes" aria-hidden="true">
        {flow.lanes.map((lane, i) => <span key={lane} className={i === step.from || i === step.to ? 'on' : undefined}>{lane}</span>)}
      </div>
      <ol className="seq-steps" onKeyDown={onKeyDown}>
        {flow.steps.map((s, i) => {
          const kind = s.from === s.to ? 'self' : s.to > s.from ? 'right' : 'left'
          const style = { '--start': Math.min(s.from, s.to), '--span': Math.abs(s.to - s.from) } as CSSProperties
          return <li key={s.title}>
            <button type="button" className={'seq-step ' + kind} style={style} aria-current={i === active ? 'step' : undefined} onClick={() => setActive(i)}>
              <span className="sr-only">{`Step ${i + 1}, ${flow.lanes[s.from]}${kind === 'self' ? '' : ' to ' + flow.lanes[s.to]}: `}</span>
              <span className="seq-label">{s.label}</span>
              <span className="seq-arrow" aria-hidden="true" />
            </button>
          </li>
        })}
      </ol>
    </div>
    <div className="seq-note">
      <div aria-live="polite">
        <p className="mono">Step {active + 1} of {flow.steps.length}</p>
        <p className="seq-title">{step.title}</p>
        <p>{step.note}</p>
      </div>
      <p className="seq-nav">
        <button type="button" onClick={() => setActive(active - 1)} disabled={active === 0}>Back</button>
        <button type="button" onClick={() => setActive(active + 1)} disabled={active === last}>Next step</button>
      </p>
    </div>
  </div>
}
