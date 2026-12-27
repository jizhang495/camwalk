import type { Kit } from '../kit'
import { stairGuard, stairWaist, type StairBank } from './stairs'

const stone = 'stone:#e6d6bc'
const lining = 'portland:#ecdbbf'
const rail = 'metal:#36353a'
const steel = 'metal:#9f9584'
const nosing = 'metal:#605a50'

// AccessAble's stair photographs show a black steel frame with slender
// upright bars. Only the main posts need solid sections. As on the gallery
// rails, crossed strips keep the bars visible along either sight line.
function ironwork(k: Kit, x: number, length: number, rise: number, height: number) {
  const span = Math.hypot(length, rise)
  const angle = Math.atan2(rise, length)
  k.box(x, rise / 2 + height - 0.03, -length / 2, 0.063, 0.06, span, rail, angle)
  k.box(x, rise / 2 + height - 0.13, -length / 2, 0.029, 0.026, span, rail, angle)
  const bars = Math.ceil(length / 1.3) * 8
  for (let i = 0; i <= bars; i++) {
    const t = (0.022 + ((length - 0.044) * i) / bars) / length
    const z = -length * t
    const low = rise * t + 0.08
    const high = rise * t + height - 0.13
    if (i % 8) {
      k.groundWall([x, low, z - 0.01], [x, high, z - 0.01], [x, high, z + 0.01], [x, low, z + 0.01], rail)
      k.groundWall([x - 0.01, low, z], [x - 0.01, high, z], [x + 0.01, high, z], [x + 0.01, low, z], rail)
    } else k.box(x, low + height / 2 - 0.095, z, 0.042, height - 0.09, 0.042, rail)
  }
}

// Build in the uphill frame of each half-flight. Treads straddle the
// smooth collision slope so the visible step differs by half a riser at most.
function run(k: Kit, width: number, length: number, rise: number, open = false) {
  const steps = Math.ceil(rise / 0.17)
  const pitch = length / steps
  const dy = rise / steps
  const angle = Math.atan2(rise, length)
  const span = Math.hypot(length, rise)

  function strip(y: number, d: number, endY: number, endD: number, finish: string) {
    k.tri([-width, y, -d], [0, y, -d], [0, endY, -endD], finish)
    k.tri([-width, y, -d], [0, endY, -endD], [-width, endY, -endD], finish)
  }
  for (let i = 0; i <= steps; i++) {
    const y = i * dy
    const d = Math.max(0, (i - 0.5) * pitch)
    if (i) {
      // The contrast band wraps down the face of the step so it is
      // also visible from the foot of the flight.
      strip(y - dy, d, y - 0.028, d, 'stone:#b4a38c')
      strip(y - 0.028, d, y, d, nosing)
      strip(y, d, y, d + 0.045, nosing)
    }
    strip(y, i ? d + 0.045 : d, y, Math.min(length, (i + 0.5) * pitch), stone)
  }

  // Dark soffit and a deep stringer along each edge. The second
  // flight in the South stack is visible from below.
  const waist = stairWaist - 0.09
  k.box(
    -width / 2,
    (rise + waist) / 2 - stairWaist,
    -length / 2,
    width,
    waist * Math.cos(angle),
    span,
    rail,
    angle
  )
  for (const x of [-width + 0.05, -0.05])
    k.box(x, rise / 2 - 0.04, -length / 2, 0.098, 0.3 * Math.cos(angle), span, rail, angle)
  ironwork(k, -0.05, length, rise, 0.99)
  if (open) ironwork(k, -width + 0.05, length, rise, 0.99)
  else {
    k.box(-width + 0.09, rise / 2 + 0.96, -length / 2, 0.049, 0.052, span, rail, angle)
    for (let i = 0; i <= 3; i++) {
      const t = 0.05 + (0.9 * i) / 3
      k.box(-width + 0.048, rise * t + 0.92, -length * t, 0.096, 0.036, 0.038, rail)
    }
  }
}

function guard(k: Kit, span: number, height = stairGuard) {
  k.box(0, 0.055, -span / 2, 0.085, 0.11, span, rail)
  ironwork(k, 0, span, 0, height)
}

export function stairFlight(k: Kit, bank: StairBank) {
  const { width, depth, entry, turn, levels } = bank
  const half = width / 2
  const length = depth - turn - entry
  const top = levels[levels.length - 1]
  const ground = levels[0]
  k.at(bank.x, 0, -bank.s, bank.yaw, () => {
    if (entry) for (const y of levels) k.box(0, y - stairWaist / 2, -entry / 2, width, stairWaist, entry, stone)
    // Floor visible through the open steel frame below the first landing.
    k.box(0, ground - 0.08, -(entry + depth) / 2, width, 0.12, depth - entry, 'stone:#918675')
    const support = (levels[1] - ground) / 2 - stairWaist
    k.box(0, ground + support / 2, turn - depth - 0.14, 0.19, support, 0.19, rail)

    for (let i = 1; i < levels.length; i++) {
      const low = levels[i - 1]
      const high = levels[i]
      const mid = (low + high) / 2
      k.at(0, low, -entry, 0, () => run(k, half, length, mid - low))
      k.at(0, mid, turn - depth, Math.PI, () => run(k, half, length, high - mid, bank.id === 'north'))
      k.box(0, mid - stairWaist / 2, -depth + turn / 2, width, stairWaist, turn, stone)
      k.box(0, mid - stairWaist - 0.1, turn - depth - 0.14, width, 0.2, 0.21, rail)
      k.box(0, mid + 0.96, -depth + 0.09, width - 0.1, 0.06, 0.058, rail)
      for (const side of [-1, 1]) {
        if (side === 1 && bank.id === 'north')
          k.at(half - 0.05, mid, turn - depth, 0, () => guard(k, turn, 0.99))
        else
          k.box(side * (half - 0.09), mid + 0.96, -depth + turn / 2 + 0.034, 0.049, 0.052, turn - 0.068, rail)
      }
    }

    // Close off the bottom of the stair and guard the opening at the top.
    // Both lanes stay open on the intermediate floor of the South stairs.
    const height = levels[1] - ground - stairWaist
    k.box(half / 2, ground + height / 2, -entry - 0.055, half, height, 0.11, lining)
    k.box(half / 2, ground + 0.075, -entry + 0.008, half, 0.15, 0.025, steel)
    k.box(half / 2, levels[1] - stairWaist / 2, -entry - 0.034, half, stairWaist - 0.008, 0.08, rail)
    k.at(0, top, -entry - 0.04, Math.PI / 2, () => guard(k, half))

    // The exposed return of the North stair faces the lift corridor.
    if (bank.id === 'north') {
      const mid = top / 2
      const x = half - 0.018
      k.box(x - 0.03, mid / 2, -(entry + depth) / 2, 0.06, mid, depth - entry, lining)
      k.tri([x, mid, -entry], [x, mid, turn - depth], [x, top, -entry], lining, [
        [0, mid],
        [length, mid],
        [0, top],
      ])
      k.at(x, top, 0, 0, () => guard(k, depth))
      k.at(x, ground, 0, 0, () => guard(k, entry))
      k.box(x + 0.01, 0.075, -(entry + depth) / 2, 0.025, 0.15, depth - entry, steel)
    }
  })
}
