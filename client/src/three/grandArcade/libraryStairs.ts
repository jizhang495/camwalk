import type { Kit } from '../kit'
import type { Slab, Wall } from './levels'
import { libraryHeights, libraryStair } from './libraryPlan'
import { libraryStairDeck } from './libraryStairDeck'

const { left, right, near, far } = libraryStair
const centre = (near + far) / 2
const length = right - left
const width = far - near
const carpet = '#355599'
const steel = 'metal:#d1d5d4'
const frame = 'metal:#969da2'
const glass = 'plateGlass:#c3e0e2'
const lining = '#edece6'
const steps = 12

function panel(k: Kit, x: number, y: number, z: number, run: number, rise: number, h: number, tint: string) {
  k.tri([x, y, z], [x + run, y + rise, z], [x, y + h, z], tint)
  k.tri([x, y + h, z], [x + run, y + rise, z], [x + run, y + rise + h, z], tint)
}

// AccessAble's stair photograph shows blue risers, silver nosings,
// glass sides and a continuous centre rail. Step dimensions are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
function flight(k: Kit, slab: Slab) {
  const [[a], [b]] = slab.points
  const run = b - a
  const [base, high] = typeof slab.y === 'number' ? [slab.y, slab.y] : slab.y
  const rise = high - base
  const depth = slab.thickness!
  const outside = width / 2 - 0.09
  const inside = outside - 0.096
  function strip(x: number, y: number, u: number, v: number, tint: string, w = inside) {
    k.tri([x, y, w], [u, v, w], [u, v, -w], tint)
    k.tri([x, y, w], [u, v, -w], [x, y, -w], tint)
  }
  k.at(a, base, -centre, 0, () => {
    // Half a tread at each end keeps the step error below half a riser.
    if (rise) {
      const pitch = run / steps
      const dy = rise / steps
      strip(0, 0, pitch / 2, 0, carpet)
      for (let i = 1; i <= steps; i++) {
        const x = (i - 0.5) * pitch
        const y = i * dy
        strip(x, y - dy, x, y - 0.023, '#284584')
        strip(x, y - 0.023, x, y, frame)
        strip(x, y, x + 0.05, y, steel)
        strip(x + 0.05, y, Math.min(run, x + pitch), y, carpet)
      }
    } else strip(0, 0, run, 0, carpet)
    strip(run, rise - depth, 0, -depth, '#c1c2bf', outside)

    // The stringers follow the slope exactly, with vertical joints at the
    // half landing. Their top flanges carry the glass and side handrails.
    const h = 0.103
    for (const sign of [-1, 1]) {
      const l = sign * inside
      const r = sign * outside
      for (const z of [l, r]) panel(k, 0, -depth, z, run, rise, h + depth, frame)
      k.tri([0, h, l], [run, rise + h, l], [run, rise + h, r], steel)
      k.tri([0, h, l], [run, rise + h, r], [0, h, r], steel)
      if (a === left || b === right) {
        const x = a === left ? 0 : run
        const y = a === left ? 0 : rise
        k.tri([x, y, l], [x, y, r], [x, y + h, l], steel)
        k.tri([x, y, r], [x, y + h, r], [x, y + h, l], steel)
      }
    }
  })
}

// Use the same sloping wall segments for the view and the walking guards.
function rail(k: Kit, { a, b, base, top, endBase = base }: Wall) {
  const run = Math.hypot(b[0] - a[0], b[1] - a[1])
  const rise = endBase - base
  const height = top - base
  const middle = a[1] === centre && b[1] === centre
  const cross = a[0] === b[0]
  const count = Math.ceil(run / 1.35)
  k.at(a[0], base, -a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), () => {
    const h = height - 0.027
    k.rod(0, h, 0, run, h + rise, 0, 0.027, steel)
    if (!middle) {
      const y = 0.151
      const u = h - 0.096
      panel(k, 0, y, 0, run, rise, u - y, glass)
      panel(k, 0, u, 0, run, rise, 0.012, frame)
      if (cross) k.box(run / 2, 0.035, 0, run, 0.07, 0.07, frame)
    }
    // Each corner or change of pitch shares its post with the next run.
    for (let i = a[0] === left && !cross ? 0 : 1; i <= count; i++) {
      if (cross && i === count) continue
      const t = i / count
      const x = run * t
      const y = middle ? (rise * Math.round(steps * t)) / steps : rise * t
      const cap = h + rise * t
      k.box(x, (y + cap) / 2, 0, 0.038, cap - y, 0.038, frame)
      if (middle) k.cyl(x, y + 0.009, 0, 0.061, 0.061, 0.018, steel, 8)
      else panel(k, x - 0.042, cap - 0.125, 0.01, 0.084, 0, 0.045, steel)
    }
  })
}

function surround(k: Kit) {
  const x = (left + right) / 2
  // Close the undercroft above the shops. The two higher floors have
  // open wells, with exposed white slab edges and a narrow steel trim.
  k.box(x, libraryHeights[0] - 0.039, -centre, length, 0.062, width, '#294880')
  for (const floor of libraryHeights) {
    for (const s of [near + 0.035, far - 0.035]) {
      k.box(x, floor + 0.035, -s, length, 0.07, 0.07, frame)
      if (floor > libraryHeights[0]) k.box(x, floor - 0.11, -s, length, 0.22, 0.07, lining)
    }
    if (floor > libraryHeights[0]) {
      for (const end of [left, right])
        k.at(end, floor, -near, Math.PI / 2, () => panel(k, 0, -0.22, 0, width, 0, 0.22, lining))
    }
  }
}

export function libraryStairs(k: Kit) {
  surround(k)
  for (const slab of libraryStairDeck.slabs) if (!slab.ceiling) k.later(() => flight(k, slab))
  k.later(() => {
    for (const wall of libraryStairDeck.walls) rail(k, wall)
  })
}
