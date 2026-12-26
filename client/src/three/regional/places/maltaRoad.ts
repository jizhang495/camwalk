import type { Vec2 } from '../../../geo'
import { buildingFootprints } from '../../../geo/buildingFootprints'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import { gardenWall, pitched } from '../placeParts'
import type { Place } from '../placePainters'
import { boardedDoor, roadside } from '../roadside'
import { kerbMarks } from '../sturtonKerb'
import { masonry, paintYard, rails, stand, stripe } from '../yardParts'
import { at, axis, cabinets, east, rail, railings, store, substation, ways, yard } from './plans/maltaRoad'
import { kerbs, mouths } from './plans/narrowStreets'

// Everything beside Malta Road but its homes and kerbs. The sources stand in plans/maltaRoad.ts.
const white = 'marking:#dcdacf'
const gault = masonry('gault:#b8a274'),
  red = masonry('brick:#a0553d'),
  brown = masonry('brick:#80624f')

function markings(k: Kit) {
  const way = 'w4196800',
    open = { [-1]: { line: [], drives: [], open: mouths[way][-1] }, 1: { line: [], drives: [], open: mouths[way][1] } }
  kerbMarks(k, way, kerbs[way], [[-1, 6, 48.5], [1, 6, 25], [-1, 156, 166.6], [1, 156, 166.6]], [], open as never)
  // A warning line near Mill Road, then the usual broken line.
  stripe(k, axis, [10.5, 34], 0, { dash: 4, gap: 2 })
  stripe(k, axis, [38, 158], 0, { dash: 2, gap: 4 })
  stripe(k, axis, [161, 166.4], 0)
  /** Two rows of dashes where traffic gives way, on the left of those who come. They run with the road ahead. */
  const giveWay = (s: number, lean: number, r: number) => {
    for (const by of [0, 0.38])
      stripe(k, [at(s + by, 0), at(s + by + lean * r, r)], [0.1, Math.abs(r) - 0.1], 0, { dash: 0.6, gap: 0.3, wide: 0.17 })
  }
  giveWay(4.7, 0.246, 2.95)
  giveWay(166.9, 0.12, -2.95)
  // The triangle before Marmora Road
  terrain(k, () => {
    const corners: Vec2[] = [at(158.6, -1.5), at(162.4, -0.9), at(162.4, -2.1)]
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % 3]
      stripe(k, [a, b], [0, Math.hypot(b[0] - a[0], b[1] - a[1])], 0, { wide: 0.17, finish: white })
    })
  })
}

/** Wall and railings of the yard at the corner, two old posts behind them, and the cabinets before. */
function corner(k: Kit) {
  gardenWall(k, railings, rail.low - 0.06, gault, red, 0.24)
  rails(k, railings, rail.high, gault, red, rail.low)
  for (const [s, r, high] of [[8.1, -8.2, 2.9], [8.75, -8.5, 3.2]])
    stand(k, at(s, r), 0, () => k.cyl(0, high / 2 - 0.1, 0, 0.1, 0.13, high + 0.2, 'matte:#857a69', 8))
  for (const [s, r, wide, high, tint] of cabinets)
    roadside(k, axis, s, r, () => {
      const paint = 'enamel:' + tint
      k.box(0, 0.04, 0, wide + 0.08, 0.16, 0.44, 'stone:#a29d92')
      k.box(0, high / 2 + 0.06, 0, wide, high - 0.08, 0.36, paint)
      k.box(0, high + 0.03, 0, wide + 0.05, 0.05, 0.42, paint)
      k.box(0, high / 2 + 0.06, 0.184, 0.012, high - 0.2, 0.006, 'matte:#1b1d1f')
    })
}

/** Slate roof over the bins: brick on three sides, dark boards and a door to the drive. */
function binStore(k: Kit) {
  const { from, to, near, far, eaves, ridge } = store,
    wide = to - from,
    deep = near - far
  roadside(k, axis, (from + to) / 2, near, () => {
    k.at(0, 0, -deep / 2, 0, () => {
      const dark = 'matte:#33302c'
      k.box(0, eaves / 2 - 0.2, -deep / 2 + 0.06, wide, eaves + 0.4, 0.12, gault)
      k.box(-wide / 2 + 0.06, eaves / 2 - 0.2, 0, 0.12, eaves + 0.4, deep - 0.26, gault)
      k.box(0, 0.35, deep / 2 - 0.06, wide, 1.1, 0.12, gault)
      k.box(0, 0.93, deep / 2 - 0.06, wide + 0.02, 0.07, 0.18, red)
      k.box(wide / 2 - 0.08, eaves / 2 - 0.1, 0, 0.04, eaves, deep - 0.14, 'matte:#4a4238')
      // Slats above the front wall
      for (let y = 1.06; y < eaves - 0.12; y += 0.13) k.box(0, y, deep / 2 - 0.05, wide - 0.1, 0.08, 0.03, dark)
      for (const [u, v] of [[-1, 1], [1, 1], [1, -1]]) k.box((u * (wide - 0.12)) / 2, eaves / 2, (v * (deep - 0.12)) / 2, 0.13, eaves, 0.13, dark)
      k.at(wide / 2 - 0.06, 0, 0, Math.PI / 2, () => boardedDoor(k, 0.4, 1.9, 1.95, 'matte:#54493d', 2))
      k.at(0, 0, 0, Math.PI / 2, () =>
        pitched(k, { w: deep / 2, d: wide / 2, eaves, ridge, finish: 'slate:#55585d', wall: gault, over: 0.22, verge: 0.22, trim: dark, hips: [1.65, 1.65] })
      )
    })
  })
}

function substationHouse(k: Kit) {
  const { from, to, near, far, high } = substation,
    wide = to - from,
    deep = far - near
  roadside(k, axis, (from + to) / 2, near, () => {
    k.box(0, high / 2 - 0.2, -deep / 2, wide, high + 0.4, deep, brown)
    k.box(0, high + 0.05, -deep / 2, wide + 0.16, 0.14, deep + 0.16, 'stone:#a8a295')
    k.box(0, high + 0.13, -deep / 2, wide - 0.1, 0.03, deep - 0.1, 'matte:#5e5d5a')
    k.box(0, 2.42, 0.03, 2.2, 0.2, 0.1, 'stone:#b3ab9b')
    boardedDoor(k, 0, 1.9, 2.3, 'enamel:#3f5a49', 2)
    for (const x of [-0.48, 0.48])
      for (let y = 0.3; y < 0.8; y += 0.09) k.box(x, y, 0.066, 0.62, 0.05, 0.02, 'enamel:#334a3c', 0.4)
    k.box(-0.48, 1.55, 0.066, 0.24, 0.2, 0.01, '#d9b93c')
  })
}

/** The window with a round head in the south gable of 55, and the vane on the end of its ridge. */
function gable(k: Kit) {
  const site = buildingFootprints.get('w430040931')!,
    level = foundationLevel(site),
    [x, z] = at(164.585, -10.18)
  k.at(x, 0, z, east + Math.PI / 2, () =>
    rigid(k, level, () => {
      const r = 0.525,
        sill = 4.8,
        spring = 6.05,
        frame = 'enamel:#ecebe5',
        glass = 'enamel:#36424a'
      const arc = (j: number, by: number): Vec2 => [Math.cos((j * Math.PI) / 14) * by, spring + Math.sin((j * Math.PI) / 14) * by]
      k.box(0, (sill + spring) / 2, 0.012, 2 * r, spring - sill, 0.016, glass)
      for (let j = 0; j < 14; j++) {
        const [a, b] = [arc(j, r), arc(j + 1, r)],
          [c, d] = [arc(j, r + 0.23), arc(j + 1, r + 0.23)]
        k.tri([0, spring, 0.02], [...a, 0.02], [...b, 0.02], glass)
        k.tri([...a, 0.014], [...c, 0.014], [...d, 0.014], masonry(j % 2 ? 'gault:#c3b186' : 'gault:#b8a57a'))
        k.tri([...a, 0.014], [...d, 0.014], [...b, 0.014], masonry(j % 2 ? 'gault:#c3b186' : 'gault:#b8a57a'))
        k.rod(a[0], a[1], 0.035, b[0], b[1], 0.035, 0.035, frame, 5)
      }
      for (const u of [-r, r]) k.box(u, (sill + spring) / 2, 0.035, 0.07, spring - sill, 0.05, frame)
      for (const y of [sill + 0.04, (sill + spring) / 2, spring]) k.box(0, y, 0.035, 2 * r, y === spring ? 0.05 : 0.04, 0.045, frame)
      for (const u of [-0.17, 0.17]) k.box(u, (sill + spring + 0.42) / 2, 0.035, 0.028, spring + 0.42 - sill, 0.04, frame)
      for (const u of [-r - 0.14, r + 0.14]) k.box(u, spring + 0.02, 0.02, 0.27, 0.17, 0.05, 'stone:#cfc7b2')
      k.box(0, sill - 0.05, 0.05, 2 * r + 0.3, 0.1, 0.16, 'stone:#8f887b')
      // A leaping fish over two arms
      const iron = 'matte:#1f2123',
        foot = 8.34
      k.at(0, 0, -0.35, 0, () => {
        k.cyl(0, foot + 0.45, 0, 0.014, 0.022, 1.5, iron, 6)
        k.box(0, foot + 0.62, 0, 0.62, 0.02, 0.02, iron)
        k.box(0, foot + 0.62, 0, 0.02, 0.02, 0.62, iron)
        const fish: Vec2[] = [[-0.3, 1.14], [-0.16, 1.05], [0.02, 1.08], [0.18, 1.2], [0.3, 1.38], [0.14, 1.36], [-0.06, 1.3], [-0.22, 1.24]]
        for (const f of [-1, 1])
          for (let i = 1; i < fish.length - 1; i++) {
            const [p, q, s] = [fish[0], fish[f > 0 ? i : i + 1], fish[f > 0 ? i + 1 : i]].map(([u, v]): [number, number, number] => [u, foot + v, f * 0.008])
            k.tri(p, q, s, iron)
          }
        k.box(0.33, foot + 1.42, 0, 0.16, 0.03, 0.016, iron, 0, 0, 0.7)
      })
    })
  )
}

/** Gates of the gardens in the fence along the way behind them. */
function gates(k: Kit) {
  for (let i = 0; i < 17; i++) {
    const s = 130.18 - 4.524 * (i + (i % 2 ? 0.25 : 0.75))
    if (ways.some(([a, b]) => s > a - 0.5 && s < b + 0.5)) continue
    stand(k, at(s, 28.4), east, () => {
      k.box(0, 0.86, 0, 0.92, 1.64, 0.08, 'matte:#6c5d49')
      for (const y of [0.4, 1.35]) k.box(0, y, 0, 0.84, 0.1, 0.11, 'matte:#5b4e3d')
    })
  }
}

export default {
  *paint(k) {
    markings(k)
    yield
    corner(k)
    binStore(k)
    substationHouse(k)
    yield
    gable(k)
    gates(k)
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
