import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// W052, University Park and Cycle. The low rectangular returns in the EA
// metre grid sit below the much taller, open-sided, ribbed roofs in fig. 38.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=33
type Store = {
  front: number // original edge, looking out from the locker doors
  bays: number[] // doors between roof supports
  eaves: number
  rise: number
  overhang: number
  paint: string
  reverse?: boolean
}

const aluminium = 'metal:#bbc1bf'
const brace = 'metal:#87928f'
const joint = 'enamel:#414f51'

function canopy(k: Kit, width: number, span: number, { eaves, rise, bays }: Store) {
  const pitch = width / bays.length
  // Each transverse hoop carries two sheets. Use a shallow arch of six
  // chords so the eaves turn down and both cut ends stay open.
  const height = (i: number) => eaves + rise * (1 - (i / 3) ** 2)
  for (let i = -3; i < 3; i++) {
    const y = (height(i + 1) + height(i)) / 2
    const z = (span * (i + 0.5)) / 6
    const dy = height(i + 1) - height(i)
    const chord = Math.hypot(dy, span / 6)
    const tilt = -Math.atan2(dy, span / 6)
    k.box(0, y, z, width + 0.16, 0.037, chord + 0.012, 'metal:#cdd3d3', tilt)
    for (let j = 0; j <= 2 * bays.length; j++) {
      const hoop = j % 2 === 0
      k.box(
        ((j - bays.length) * pitch) / 2,
        y - (hoop ? 0.024 : 0),
        z,
        hoop ? 0.079 : 0.035,
        hoop ? 0.123 : 0.056,
        chord + 0.024,
        brace,
        tilt
      )
    }
  }
  for (const end of [-1, 1]) {
    k.box(0, eaves - 0.049, end * (span / 2 - 0.023), width + 0.21, 0.113, 0.097, aluminium)
  }
  k.box(0, eaves + rise - 0.072, 0, width + 0.09, 0.112, 0.103, brace)
  // A central steel spine and forked supports leave the sides open above
  // the cabinets. Keep the posts inside the mapped solid, including at ends.
  for (let j = 0; j <= bays.length; j++) {
    const x = Math.max(-width / 2 + 0.11, Math.min(width / 2 - 0.11, j * pitch - width / 2))
    const top = eaves + rise - 0.085
    k.box(x, (top + 0.5) / 2, 0, 0.119, top - 0.5, 0.113, aluminium)
    for (const side of [-1, 1]) {
      k.rod(x, eaves - 0.79, 0, x, height(2) - 0.009, (side * span) / 3, 0.046, aluminium, 6)
    }
  }
}

function cabinets(k: Kit, w: number, d: number, level: number, store: Store) {
  const pitch = w / store.bays.length
  const ground = (x: number, z: number) => (k.scope === 'building' ? 0 : k.ground(x, z) - level)
  const face = d / 2 - 0.05
  store.bays.forEach((count, i) => {
    const mid = (i + 0.5) * pitch - w / 2
    // The two short cabinets step down quite sharply from Madingley Road.
    // Set each bank on a separate shoe and keep the doors level.
    const levels = [-1, 1].flatMap((s) => [
      ground(mid + (s * pitch) / 2, face),
      ground(mid + (s * pitch) / 2, -face),
    ])
    const low = Math.min(...levels) - 0.135
    const sill = Math.max(...levels) + 0.061
    const h = sill + 1.095
    k.box(mid, (low + sill) / 2, 0, pitch - 0.017, sill - low, d - 0.131, 'stone:#7d817b')
    k.box(mid, (sill + h) / 2, 0, pitch - 0.01, h - sill, d - 0.1, joint)
    k.box(mid, h + 0.03, 0, pitch - 0.006, 0.06, d + 0.047, aluminium)
    if (i > 0) k.box(mid - pitch / 2, (low + h) / 2, 0, 0.066, h - low, d - 0.028, brace)
    const step = (pitch - 0.111) / count
    const hand = store.reverse ? -1 : 1
    for (let j = 0; j < count; j++) {
      const x = mid + (j - (count - 1) / 2) * step
      const y = sill + 0.544
      k.box(x, y, face + 0.022, step - 0.035, 1.025, 0.061, store.paint)
      k.box(x, y, -face - 0.009, step - 0.016, 1.045, 0.039, 'metal:#8d9c99')
      const latch = x + hand * (step / 2 - 0.101)
      k.box(latch, y + 0.07, face + 0.061, 0.089, 0.176, 0.027, joint)
      k.box(latch - hand * 0.039, y + 0.045, face + 0.092, 0.119, 0.043, 0.045, aluminium)
      for (const offset of [-0.356, 0.356]) {
        k.box(x - hand * (step / 2 - 0.028), y + offset, face + 0.059, 0.056, 0.113, 0.03, brace)
      }
    }
    for (const s of [-1, 1]) {
      if (s < 0 ? i !== 0 : i !== store.bays.length - 1) continue
      const panels = Math.ceil(d / 1.35)
      const spacing = (d - 0.18) / panels
      for (let j = 0; j < panels; j++)
        k.box(
          s * (w / 2 + 0.013),
          sill + 0.55,
          (j + 0.5 - panels / 2) * spacing,
          0.044,
          1.034,
          spacing - 0.024,
          'metal:#97a6a3'
        )
    }
  })
}

function middle(a: Vec2, b: Vec2): Vec2 {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
}

export function cycleStore(store: Store): Pick<BuildingDetail, 'eaves' | 'roofRise' | 'mass'> {
  return {
    eaves: store.eaves,
    roofRise: store.rise,
    mass(k, site) {
      const [a, b, c, d] = [0, 1, 2, 3].map((i) => site.points[(store.front + i) % 4])
      const left = middle(a, d),
        right = middle(b, c)
      const [x, z] = middle(left, right)
      const width = length(left, right)
      const depth = (length(a, d) + length(b, c)) / 2
      k.at(x, 0, z, yawOf(left, right), () => {
        cabinets(k, width, depth, foundationLevel(site), store)
        canopy(k, width, depth + 2 * store.overhang, store)
      })
      return true
    },
  }
}
