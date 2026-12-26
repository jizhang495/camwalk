import { rigid, type Kit } from '../../kit'
import { frontBays, homePlans, type HomePlan } from '../homePlan'
import { bushes } from '../margaretPlants'
import { closeBoards } from '../closeBoards'
import { dim } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, shrub } from '../placeParts'
import { wallIvy } from '../wallIvy'
import { stand } from '../yardParts'
import { hawkes } from './plans/gisborneCorners'
import * as g from './plans/gisborneFronts'

// Close details of the corner of Perne Avenue, Langham Road and Gisborne Road.
// Photographs, CC BY-SA 2.0:
// https://www.geograph.org.uk/photo/8168686 (October 2025): red creeper on 59, a green
//   climber over its door, two low lattice panels before 61, lead on the corners of its
//   bay, a young staked tree with a green water bag
// https://www.geograph.org.uk/photo/6042107 (February 2019): tiles on the bay of 58 with a
//   paler lozenge
// https://www.geograph.org.uk/photo/6042086 (February 2019): waved lattice over boards
//   between concrete posts beside 69, ivy at its south end, a roof light behind
// https://www.geograph.org.uk/photo/1417447 (July 2009): green louvred cabinet at 56
// https://www.geograph.org.uk/photo/8168676 (October 2025): loose shrub at 8
// Sizes are read against doors and bricks and are estimates.
const concrete = 'matte:#aeaa9f'

/** Boards, then lattice up to a rail that rises in the middle of each bay. */
function lattice(
  k: Kit,
  { line, bay, boards, low, high }: g.Panels,
  shades: string[],
  post: string,
  wide: number
) {
  const slats = Math.round(boards / 0.15),
    tints = shades.map((shade) => 'matte:' + shade),
    [tint] = tints,
    dark = 'matte:' + dim(shades[0], 0.45)
  along(k, line, bay, (size, bay, last) => {
    const half = size / 2
    const top = (x: number) => low + (high - low) * Math.cos((Math.PI * x) / size) ** 2
    for (const x of last ? [-half, half] : [-half]) k.box(x, (low + 0.12) / 2, 0, wide, low + 0.12, wide, post)
    // Boards with a dark gap between them, one before and one behind the middle of the posts.
    k.box(0, 0.07 + boards / 2, 0, size - wide, boards - 0.02, 0.006, dark)
    for (let i = 0; i < slats; i++)
      k.box(
        0,
        0.07 + ((i + 0.5) * boards) / slats,
        i % 2 ? 0.008 : -0.008,
        size - wide,
        boards / slats - 0.014,
        0.036,
        tints[(i * 2 + bay) % tints.length]
      )
    k.box(0, boards + 0.09, 0, size - wide, 0.05, 0.045, tint)
    const foot = boards + 0.1
    // Laths both ways. Each ends under the rail.
    for (const way of [-1, 1])
      for (let from = -half - high + foot; from < half; from += 0.13) {
        const at = (rise: number) => way * (from + rise)
        let [a, b] = [Infinity, 0]
        for (let rise = 0; rise <= high - foot + 0.001; rise += 0.02)
          if (Math.abs(at(rise)) < half - wide / 2 && foot + rise < top(at(rise))) {
            a = Math.min(a, rise)
            b = rise
          }
        if (b - a > 0.05) k.rod(at(a), foot + a, way * 0.007, at(b), foot + b, way * 0.007, 0.011, tint, 4)
      }
    const rail = 6
    for (let i = 0; i < rail; i++) {
      const [x, X] = [i, i + 1].map((j) => (j / rail - 0.5) * (size - wide))
      k.rod(x, top(x), 0, X, top(X), 0, 0.024, tint, 5)
    }
  })
}

/** Paint on the front of a home: X from its left end, Z out of the wall. */
function onHome(k: Kit, id: string, paint: (plan: HomePlan) => void) {
  const plan = homePlans.get(id)![0],
    { frame, datum } = plan
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan)))
}

/** Front of a tile-hung bay: a paler lozenge, or lead down both corners. */
function bayWork(k: Kit, id: string, lozenge: boolean) {
  onHome(k, id, (plan) => {
    const { centre, out, wide } = frontBays(plan)[0],
      half = wide / 2 - Math.min(out * 0.86, wide * 0.27)
    for (const s of [-1, 1])
      k.box(centre + s * half, 2.98, out - 0.005, 0.07, 1.16, 0.045, 'metal:#8b8f90', 0, s * 0.42)
    if (!lozenge) return
    const at = (u: number, y: number): [number, number, number] => [centre + u, y, out + 0.014]
    const pale = 'tile:#a9705c'
    const [l, r, foot, head] = [at(-0.5, 2.98), at(0.5, 2.98), at(0, 2.56), at(0, 3.4)]
    const uv = [l, r, foot, head].map(([x, y]): [number, number] => [x, y])
    k.tri(l, r, head, pale, [uv[0], uv[1], uv[3]])
    k.tri(l, foot, r, pale, [uv[0], uv[2], uv[1]])
  })
}

/** Creeper from the ground to the eaves of 59 and the climber round its door. */
function creeper(k: Kit) {
  onHome(k, 'w172922042', ({ door }) => {
    const free = door - 0.62
    wallIvy(
      k,
      59,
      [
        [-0.08, 0],
        [free, 0],
        [free, 2.42],
        [door + 0.75, 2.6],
        [door + 0.6, 3.5],
        [0.44, 3.62],
        [0.44, 4.98],
        [-0.08, 4.98],
      ],
      '#8d3a34',
      { size: 0.42, each: 5 }
    )
    // Round the corner on the end wall.
    k.at(0, 0, 0, -Math.PI / 2, () =>
      wallIvy(
        k,
        61,
        [
          [-1.1, 0],
          [0.08, 0],
          [0.08, 4.9],
          [-0.5, 4.7],
          [-0.9, 3],
        ],
        '#863a34',
        { size: 0.4, each: 4 }
      )
    )
    wallIvy(
      k,
      60,
      [
        [free, 2.42],
        [door + 1, 2.3],
        [door + 1.1, 0.2],
        [door + 1.6, 0.2],
        [door + 1.75, 2.5],
        [door + 1.2, 3],
        [free + 0.2, 2.85],
      ],
      '#4f7038',
      { size: 0.34 }
    )
  })
}

export default {
  *paint(k) {
    lattice(k, g.screen, ['#9a9284', '#8b8374', '#a39b8c'], concrete, 0.1)
    yield
    lattice(k, g.panels, ['#6a4636'], 'matte:#5a3b2e', 0.07)
    closeBoards(
      k,
      g.close,
      1.7,
      ['#7f735f', '#756a58', '#897d69'].map((shade) => 'matte:' + shade)
    )
    // Ivy over the last bay and round the corner.
    const [, , end] = g.screen.line
    bushes(k, [[2156.5, 1498.7], end, hawkes(-1.44, 4.4)], 1.05, 1.85, {
      core: ['#48602f', '#3f562c'],
      tints: ['#5b7a40', '#4d6b36', '#6a8a4a'],
    })
    yield
    bayWork(k, 'w172926428', true)
    bayWork(k, 'w172791849', false)
    creeper(k)
    yield
    // Roof light in the rear slope of 69, near the hip.
    onHome(k, 'w172791766', ({ eaves, ridge, depth }) => {
      const pitch = Math.atan2(ridge - eaves, depth / 2),
        back = 5.5,
        y = eaves + (depth - back) * Math.tan(pitch)
      k.box(3.1, y + 0.05, -back, 0.94, 0.09, 1.24, 'metal:#5b5f60', -pitch)
      k.box(3.1, y + 0.085, -back - 0.025, 0.78, 0.05, 1.06, 'glass:#5f7484', -pitch)
    })
    shrub(k, ...g.shrub[0], g.shrub[1], '#8f9a45')
    const { at, yaw, wide, deep, high } = g.cabinet
    stand(k, at, yaw, () => {
      const teal = 'enamel:#38524f'
      k.box(0, high / 2, 0, wide, high, deep, teal)
      k.box(0, 0.05, 0, wide + 0.06, 0.12, deep + 0.06, 'stone:#a8a297')
      k.box(0, high + 0.015, 0, wide + 0.05, 0.05, deep + 0.05, teal)
      for (let i = 0; i < 7; i++)
        for (const s of [-1, 1])
          k.box(
            s * wide * 0.24,
            0.22 + i * 0.13,
            deep / 2 + 0.012,
            wide * 0.42,
            0.075,
            0.03,
            'enamel:#46655f',
            0.35
          )
    })
    // Stakes, and the water bag of 2025.
    for (const [i, [x, z]] of [g.saplings.perne, g.saplings.langham].entries())
      stand(k, [x, z], 0.35, () => {
        for (const s of [-1, 1]) k.cyl(s * 0.3, 0.6, 0, 0.03, 0.03, 1.3, 'matte:#9b8462', 6)
        k.box(0, 1.1, 0, 0.6, 0.05, 0.02, '#2b2c2b')
        if (!i) k.cyl(0, 0.3, 0, 0.13, 0.27, 0.6, 'matte:#3c6b48', 9)
      })
  },
} satisfies Place
