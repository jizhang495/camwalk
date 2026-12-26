import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ground, roof, rooflight } from '../regional/defrevilleParts'
import {
  bluePanel,
  blue,
  courtLook,
  grid,
  gridWall,
  sited,
  slates,
  warm,
  type Grid,
} from '../regional/napierParts'
import { corner, opposite } from '../regional/napierPlan'
import type { BuildingDetail } from './types'

// Wellington Court, south side: a long roof over a band of blue glazing with orange posts.
//
// Seen: Cambridge 2000, picture PC2355004e of 2011, for looking only. Measured: footprint, eaves,
// ridge, west gable and hipped east end in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the bays along the court, the closed ground floor behind the posts, and every other side.
const eaves = 6.1,
  ridge = 9.1,
  long = 12,
  wide = 8.15,
  orange = '#c8653a'
const rows: Vec2[] = [[0.9, 2.3], [3.7, 5.2]] // prettier-ignore
const lights = (at: number[], w = 1.3): Grid[] =>
  at.flatMap((x) => rows.map(([low, top]) => ({ x, w, low, top, cols: 2, rows: 3, blinds: true })))

/** Brick paving of the court between the two sides, up to Wellington Street. */
const court = (k: Kit) =>
  ground(k, [[0, -0.6], [0, 13.4], [-8.6, 13.4], [-8.6, -0.6]], 'pavers:#e2ccb6') // prettier-ignore

function build(k: Kit) {
  const base = (w: number) => k.box(w / 2, 0.1, 0.02, w, 0.5, 0.06, warm.tint)
  // The side to the court, seen from the north with Wellington Street on the right.
  gridWall(k, [0, long], [0, 0], eaves, courtLook, lights([long - 1.5]), () => {
    const x = 4.7,
      w = 8.6
    k.box(x, 4.4, 0.05, w, 3.3, 0.14, bluePanel)
    grid(k, { x, w: w - 0.3, low: 3.75, top: 5.75, cols: 14, rows: 3, blinds: true }, 0.125, blue, 0.06)
    // Boarded garage doors under it, a blue door and the posts.
    k.box(x - 0.9, 1.3, 0.01, 6.6, 2.6, 0.08, '#2b2d31')
    for (let i = 0; i < 3; i++) {
      k.box(x - 3.1 + i * 2.2, 1.2, 0.05, 2.06, 2.36, 0.06, bluePanel)
      for (let j = 1; j < 5; j++) k.box(x - 3.1 + i * 2.2, j * 0.47, 0.083, 2.02, 0.03, 0.01, '#33468a')
    }
    k.box(x + 3.35, 1.1, 0.03, 1.25, 2.2, 0.08, blue)
    k.box(x + 3.35, 1.1, 0.07, 1.0, 2.0, 0.04, bluePanel)
    k.box(x + 3.35, 1.5, 0.1, 0.62, 0.9, 0.02, 'glass:#46525c')
    for (const u of [0.5, 4.85, 8.75]) k.cyl(u, 2.95, 0.24, 0.085, 0.085, 5.9, orange, 12)
  })
  gridWall(k, [0, 0], [wide, 0], [[0, eaves], [wide / 2, ridge], [wide, eaves]], courtLook, [...lights([1.8, wide - 1.8]), { x: wide / 2, w: 1.3, low: 6.7, top: 7.9, cols: 2, rows: 2 }], base) // prettier-ignore
  gridWall(k, [wide, 0], [wide, long], eaves, courtLook, lights([1.8, 4.6, 7.4, 10.2]), base)
  gridWall(k, [wide, long], [0, long], eaves, courtLook, lights([2, wide - 2]), base)
  roof(k, { u: [0, wide], v: [0, long], along: 'v', eaves, ridge, ends: ['gable', 'hip'], hip: 3.4, over: 0.35, verge: 0.3, cover: slates, board: '#3c54a6', gutter: '#27282b' }) // prettier-ignore
  const pitch = Math.atan2(ridge - eaves, wide / 2)
  for (const v of [2, 3.9, 5.8, 7.7])
    rooflight(k, 1.9, eaves + ((ridge - eaves) * 1.9) / (wide / 2) + 0.03, v, -Math.PI / 2, pitch, 0.85, 1.1)
  k.rod(wide / 2, ridge + 0.03, 0, wide / 2, ridge + 0.03, -(long - 3.4), 0.09, '#55575a', 6)
}

export default {
  id: opposite.id,
  partOf: corner.id,
  name: 'Wellington Court South Side',
  view: [1204.6, -415.6, 1207.6, -409.4, 3],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    sited(k, opposite, () => {
      court(k)
      build(k)
    })
    return true
  },
} satisfies BuildingDetail
