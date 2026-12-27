import { useEffect, useSyncExternalStore } from 'react'
import { ControllerButton, controllerButtonLabel } from './ControllerButton'
import type { GamepadLayout } from './three/gamepad'
import type { LiftMotion } from './three/grandArcade/liftMotion'
import type { Lift } from './three/grandArcade/liftPlan'
import './arcadeLift.css'

export type LiftOffer = {
  lift: Lift & { motion: LiftMotion }
  landing: number
  inside: boolean
}
type Choose = (floor: number) => void
type Props = { offer: LiftOffer; choose: Choose; gamepadLayout?: GamepadLayout }

// Only subscribe while the panel is on screen. The motor also moves every
// frame between stops, but the panel changes only at discrete events.
function watch(update: () => void) {
  let frame = requestAnimationFrame(check)
  function check() {
    frame = requestAnimationFrame(check)
    update()
  }
  return () => cancelAnimationFrame(frame)
}

function shortcut(label: string) {
  return label === 'LG' ? 'L' : label === 'G' ? '0' : label
}

function controls({ lift: { motion, labels }, landing, inside }: LiftOffer, choose: Choose) {
  return (e: KeyboardEvent) => {
    if (
      e.defaultPrevented ||
      e.isComposing ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      (e.target instanceof HTMLElement &&
        (e.target.isContentEditable || e.target.matches('input, textarea, select')))
    )
      return
    const key = e.code.replace(/^(Key|Digit|Numpad)/, '')
    const floor = inside ? labels.findIndex((label) => shortcut(label) === key) : key === 'E' ? landing : -1
    if (floor < 0) return
    // The canvas may hold pointer lock. Reserve the displayed shortcuts
    // here before the normal E action and the 0 camera reset run.
    e.preventDefault()
    e.stopImmediatePropagation()
    if (!e.repeat && (!inside || (motion.passable && floor !== motion.floor))) choose(floor)
  }
}

export function ArcadeLift({ offer, choose, gamepadLayout }: Props) {
  const { lift, landing, inside } = offer
  const { motion, labels } = lift
  useSyncExternalStore(watch, () =>
    [motion.phase, motion.floor, motion.target, motion.indicator, motion.called(landing)].join()
  )
  useEffect(() => {
    const press = controls(offer, choose)
    window.addEventListener('keydown', press, true)
    return () => window.removeEventListener('keydown', press, true)
  }, [offer, choose])

  const moving = motion.phase === 'moving'
  const here = !moving && motion.floor === landing
  const position = labels[motion.indicator]
  const direction = motion.target > motion.floor ? '↑' : '↓'
  let status = ''
  if (moving) status = direction + ' ' + labels[motion.target]
  else if (motion.phase === 'opening') status = 'Opening'
  else if (motion.phase === 'closing') status = 'Closing'
  else if (inside) status = gamepadLayout ? 'Next floor' : 'Choose a floor'
  const ready = here && motion.passable
  const waiting = motion.called(landing) || (here && motion.phase === 'opening')
  const next = (motion.floor + 1) % labels.length
  const action = gamepadLayout && <ControllerButton layout={gamepadLayout} face="top" />
  const hint = gamepadLayout && 'Press ' + controllerButtonLabel(gamepadLayout, 'top')
  return (
    <section
      className="arcade-lift"
      aria-label={lift.name + ' controls'}
      onKeyDown={(e) => {
        // Leave Space to the focused button instead of jumping.
        if (e.code === 'Space') e.stopPropagation()
      }}
    >
      <div role="status">
        <b>{position}</b>
        {lift.name}
        {status && <span>{status}</span>}
      </div>
      {inside ? (
        <div>
          {labels.map((label, floor) => {
            const key = shortcut(label)
            const name = label === 'LG' ? 'Lower ground' : label === 'G' ? 'Ground' : 'Floor ' + label
            const shortcutActive = motion.passable && floor === next
            return (
              <button
                key={label}
                aria-label={name}
                aria-description={shortcutActive ? hint : undefined}
                aria-keyshortcuts={key}
                aria-current={!moving && floor === motion.floor ? 'true' : undefined}
                data-selected={floor === motion.target || undefined}
                disabled={!motion.passable || floor === motion.floor}
                onClick={() => choose(floor)}
              >
                {label}
                {gamepadLayout ? shortcutActive && action : key !== label && <kbd>{key}</kbd>}
              </button>
            )
          })}
        </div>
      ) : (
        <button
          disabled={ready || waiting}
          aria-keyshortcuts="E"
          aria-description={hint}
          onClick={() => choose(landing)}
        >
          {ready ? 'Walk in' : waiting ? 'Lift called' : <>{action || <kbd>E</kbd>} Call lift</>}
        </button>
      )}
    </section>
  )
}
