import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { boardFence, pave, shrub } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import {
  apron,
  bays,
  bed,
  bollards,
  gableStrip,
  gate,
  leafHigh,
  leaves,
  on,
  passage,
  paved,
  poles,
  sideGate,
  signPost,
  stands,
  turn,
  yard,
} from './plans/gwydirStreet'

// Street furniture of Gwydir Street north of Hooper Street. The closure at the
// Alexandra Arms, its boards, planted bed, bollards and cycle stands:
// https://www.geograph.org.uk/photo/8292949 (9 April 2026). The poles with
// their fans of wires and the dashed bays:
// https://www.geograph.org.uk/photo/4829543 (16 February 2016) and
// https://www.geograph.org.uk/photo/7880562 (19 September 2024). The gate of the
// mews: https://www.geograph.org.uk/photo/6381644.
// Estimated: places within about 2 m, the plants and the homes that each wire
// reaches. The gap for cycles is about 0.9 m wide on the photograph and 1.72 m
// here, on the line of the mapped route.
const black = 'enamel:#22262a',
  pale = '#e6e4dc',
  timber = ['#7c6a57', '#6d5c4b', '#74665a'],
  concrete = 'stone:#a9a294',
  line = 'marking:#d9d7cc'
const tall = 8.6

/** One rigid thing at a place of the closure, X to the right and -Z to the north. */
const put = (k: Kit, p: Vec2, paint: () => void, spin = 0) => {
  const [x, z] = on(p)
  terrain(k, () => k.at(x, 0, z, turn + spin, () => rigid(k, k.ground(0, 0), paint)))
}

function pole(k: Kit, [x, z]: Vec2, tint: string) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, tall / 2 - 0.1, 0, 0.1, 0.145, tall + 0.2, tint, 10)
      // Joint boxes on both sides of the top and the steps for the engineer.
      k.box(-0.15, tall - 0.55, 0, 0.13, 0.5, 0.2, '#2b2e30')
      k.box(0.15, tall - 0.4, 0, 0.12, 0.34, 0.2, '#2b2e30')
      for (let i = 0; i < 9; i++) {
        const s = i % 2 ? 1 : -1
        k.rod(0, 3.2 + i * 0.44, 0, 0, 3.2 + i * 0.44, s * 0.27, 0.011, '#33363a', 5)
      }
      // Steel cover over the cable that goes underground.
      k.rod(-0.15, 0, 0, -0.12, 2.5, 0, 0.026, '#83898a', 6)
      k.box(-0.13, 1.75, 0.02, 0.02, 0.1, 0.13, '#d9d7cf')
    })
  )
}
function wires(k: Kit, { at: [x, z], wires: ends }: (typeof poles)[number]) {
  const top = k.ground(x, z) + tall - 0.12
  for (const [u, y, v] of ends) {
    const end = k.ground(u, v) + y,
      long = Math.hypot(u - x, v - z)
    const point = (t: number) =>
      [x + (u - x) * t, top + (end - top) * t - long * 0.055 * t * (1 - t), z + (v - z) * t] as const
    absolute(k, () => {
      for (let i = 0; i < 4; i++) k.rod(...point(i / 4), ...point((i + 1) / 4), 0.007, '#34373a', 3)
    })
  }
}

/** Dashes of 0.9 m with gaps of 1.1 m. */
function dashes(k: Kit, path: Vec2[]) {
  for (let i = 1; i < path.length; i++) {
    const [[x, z], [u, v]] = [path[i - 1], path[i]]
    const long = Math.hypot(u - x, v - z),
      [dx, dz] = [(u - x) / long, (v - z) / long]
    const at = (s: number, r: number): [number, number, number] => [
      x + dx * s - dz * r,
      -0.003,
      z + dz * s + dx * r,
    ]
    for (let s = 0.4; s + 0.9 < long; s += 2) {
      const [a, b, c, d] = [at(s, -0.045), at(s, 0.045), at(s + 0.9, 0.045), at(s + 0.9, -0.045)]
      k.tri(a, b, c, line)
      k.tri(a, c, d, line)
    }
  }
}

/** Disc facing -Z or +Z. */
const disc = (k: Kit, y: number, z: number, r: number, tint: string) =>
  k.cyl(0, y, z, r, r, 0.008, tint, 20, Math.PI / 2)

/** Board on a white frame with a print on both sides. S is the side of the gap. */
function board(k: Kit, s: -1 | 1) {
  const w = gate.to - gate.from
  k.box(0, 0.68, 0, w, 0.92, 0.05, pale)
  k.box(0, 0.68, 0, w - 0.14, 0.78, 0.058, black)
  for (const x of [-1, 1]) k.box(x * (w / 2 - 0.03), 0.55, 0, 0.06, 1.14, 0.07, pale)
  for (const face of [0, Math.PI])
    k.at(0, 0, 0, face, () => {
      if (s < 0) {
        // No motor vehicles: a motorcycle over a car in a red ring.
        disc(k, 0.68, 0.032, 0.3, 'enamel:#b8262b')
        disc(k, 0.68, 0.036, 0.235, '#eceae3')
        k.box(0, 0.61, 0.043, 0.25, 0.055, 0.006, black)
        k.box(0, 0.655, 0.043, 0.15, 0.05, 0.006, black)
        k.box(0, 0.775, 0.043, 0.15, 0.03, 0.006, black)
        for (const x of [-0.08, 0.08]) {
          k.cyl(x, 0.575, 0.041, 0.028, 0.028, 0.012, black, 10, Math.PI / 2)
          k.cyl(x, 0.75, 0.041, 0.033, 0.033, 0.012, black, 10, Math.PI / 2)
        }
        return
      }
      k.box(0, 0.56, 0.032, w - 0.24, 0.42, 0.008, 'enamel:#d29a22')
      for (const [y, text] of [
        [0.66, 'EMERGENCY ACCESS'],
        [0.5, 'KEEP CLEAR'],
      ] as const)
        k.sign(0, y, 0.038, w - 0.3, 0.15, text, '#d29a22', '#1f2022', 0, {
          border: false,
          height: 0.72,
          weight: 700,
          font: 'Arial,sans-serif',
          pixelsPerMetre: 240,
        })
    })
}

/** Blue sign for cycles, an arrow ahead beside a small bicycle. */
function cycleSign(k: Kit) {
  k.box(0, 1.2, 0, 0.1, 2.5, 0.1, black)
  for (const face of [0, Math.PI])
    k.at(0, 2.32, 0, face, () => {
      k.box(0.05, 0, 0.056, 0.5, 0.28, 0.012, '#e6e8e6')
      k.box(0.05, 0, 0.063, 0.47, 0.25, 0.006, 'enamel:#20559f')
      k.box(-0.09, -0.02, 0.068, 0.028, 0.15, 0.004, '#f0f1ee')
      k.tri([-0.14, 0.04, 0.071], [-0.04, 0.04, 0.071], [-0.09, 0.1, 0.071], '#f0f1ee')
      for (const x of [0.07, 0.19]) {
        k.cyl(x, -0.03, 0.067, 0.045, 0.045, 0.006, '#f0f1ee', 12, Math.PI / 2)
        k.cyl(x, -0.03, 0.069, 0.032, 0.032, 0.006, 'enamel:#20559f', 12, Math.PI / 2)
      }
      k.box(0.13, 0.03, 0.071, 0.1, 0.012, 0.004, '#f0f1ee')
      k.box(0.1, 0, 0.071, 0.012, 0.075, 0.004, '#f0f1ee', 0, 0, -0.5)
      k.box(0.165, 0.015, 0.071, 0.012, 0.09, 0.004, '#f0f1ee', 0, 0, 0.35)
    })
}

function planted(k: Kit) {
  const [u0, u1] = bed.u,
    [v0, v1] = bed.v
  const [w, d] = [u1 - u0, v1 - v0]
  put(k, [(u0 + u1) / 2, (v0 + v1) / 2], () => {
    for (const s of [-1, 1]) {
      k.box((s * (w - 0.12)) / 2, 0.07, 0, 0.12, 0.26, d, concrete)
      k.box(0, 0.07, (s * (d - 0.12)) / 2, w - 0.24, 0.26, 0.12, concrete)
    }
    k.box(0, 0.06, 0, w - 0.24, 0.2, d - 0.24, '#5b4b3b')
  })
  const r = rng(177)
  const greens = ['#6f8a3f', '#a3a83c', '#587a45', '#8b9a4a']
  for (let i = 0; i < 9; i++) {
    const [x, z] = on([u0 + 0.38 + r(w - 0.76), v0 + 0.4 + ((i + 0.3) / 9) * (d - 0.7)])
    terrain(k, () => shrub(k, x, z, 0.42 + r(0.3), greens[i % 4]))
  }
}

/** Black iron leaf from hinge to free end. */
function leaf(k: Kit, [[x, z], [u, v]]: Vec2[]) {
  const long = Math.hypot(u - x, v - z)
  terrain(k, () =>
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () =>
      rigid(k, k.ground(0, 0), () => {
        for (const s of [-1, 1])
          k.box((s * (long - 0.05)) / 2, leafHigh / 2 + 0.03, 0, 0.05, leafHigh, 0.05, black)
        for (const y of [0.14, 0.95, leafHigh - 0.12]) k.box(0, y, 0, long - 0.1, 0.045, 0.03, black)
        const n = Math.round(long / 0.12)
        for (let i = 1; i < n; i++)
          k.rod((i / n - 0.5) * long, 0.14, 0, (i / n - 0.5) * long, leafHigh + 0.04, 0, 0.009, black, 4)
      })
    )
  )
}

const place: Place = {
  *paint(k) {
    // Both lie just over the surface of the mapped ways.
    pave(k, paved, -0.006, 'pavers:#ddd0c4')
    pave(k, yard, -0.006, 'pavers:#d2c8bd')
    pave(k, gableStrip, 0.03, 'pavement:#cbc5b9')
    pave(k, passage, -0.014, 'asphalt:#b9b4aa')
    boardFence(k, sideGate, 1.75, '#5d6b62')
    pave(k, apron, -0.003, 'asphalt:#c6c1b7')
    terrain(k, () => bays.forEach((path) => dashes(k, path)))
    yield
    for (const [i, p] of poles.entries()) {
      pole(k, p.at, timber[i])
      wires(k, p)
      yield
    }
    for (const line of leaves) leaf(k, line)
    const middle = (gate.from + gate.to) / 2
    for (const s of [-1, 1] as const) put(k, [s * middle, 0], () => board(k, s))
    put(k, signPost, () => cycleSign(k))
    put(k, [-signPost[0], 0], () => {
      k.box(0, 0.6, 0, 0.12, 1.3, 0.12, black)
      k.box(0, 1.12, 0, 0.125, 0.07, 0.125, '#dcdad2')
    })
    for (const p of bollards)
      put(k, p, () => {
        k.cyl(0, 0.4, 0, 0.115, 0.125, 0.86, concrete, 10)
        k.cyl(0, 0.86, 0, 0.07, 0.125, 0.09, concrete, 10)
      })
    yield
    planted(k)
    for (const [i, { at, bikes }] of stands.entries())
      put(k, at, () => cycleStand(k, 4 + i * 5, bikes), Math.PI / 2)
  },
}
export default place
