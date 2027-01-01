import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { level, pane, pierced, type Hole } from '../regional/groveParts'
import { sheet, threshold, walls } from '../regional/placeParts'
import { corner } from '../regional/places/plans/castleHillCorner'
import { desk } from '../regional/regentOffices'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Babbage House, let as No. 1 Journey Campus. The office of the 1980s was taken
// back to its frame in the winter of 2025 to 2026 and rebuilt with a fourth floor
// to designs by Allies and Morrison, approved in March 2024. The letting brochure
// of September 2026 offers it from October 2026. No photograph of the finished
// building was found, so this follows the architects' computer views.
// https://www.alliesandmorrison.com/projects/babbage-house-cambridge
// https://journeyre.io/wp-content/uploads/2026/09/journey_No1-Journey-Campus-brochure2-SEP26.pdf
// Heights and widths are read off the drawn elevation, scaled to a storey of about
// 3.6 m. The 2019 survey shows the old building. The new fronts meet over its
// corner notch, as in the brochure plan on p. 11. The planted strips cover the
// difference. The rear sides, office fittings and roof are estimates.
const brick = 'stock:#a7b2ca:#716d71:0.74',
  course = 'stock:#8a91a7',
  pale = 'paintedStock:#eceae2',
  trim = '#eeece5',
  dark = '#26282a',
  glass = 'glass:#70787e'
const low = 6.3,
  mid = 9.95,
  white = 14.1,
  top = 14.9
/** Sill and head of the windows on each floor. */
const rows: Vec2[] = [
  [0.12, 2.75],
  [3.3, 5.7],
  [6.4, 9.15],
  [10.05, 12.85],
]
type Bay = { x: number; w: number; from?: number; to?: number; fin?: boolean }

function light(
  k: Kit,
  x: number,
  w: number,
  y: number,
  Y: number,
  deep: number,
  lights: number,
  fin: boolean,
  clear: boolean
) {
  const [l, r] = [x - w / 2, x + w / 2]
  pane(k, l, r, y, Y, -deep, clear ? 'plateGlass:#95aab4' : glass)
  for (let i = 0; i <= lights; i++) {
    const u = l + 0.04 + ((w - 0.08) * i) / lights
    pane(k, u - 0.04, u + 0.04, y, Y, -deep + 0.05, dark)
  }
  for (const v of [y + 0.04, Y - 0.04]) pane(k, l, r, v - 0.04, v + 0.04, -deep + 0.045, dark)
  if (!fin) return
  // The long white sill slopes out of the opening, and the fin shades the glass.
  sheet(
    k,
    [
      [l - 0.06, y - 0.06, 0.07],
      [r + 0.06, y - 0.06, 0.07],
      [r, y + 0.26, -deep + 0.06],
      [l, y + 0.26, -deep + 0.06],
    ],
    trim
  )
  k.box(x, Y - 0.42, 0.02, w + 0.26, 0.15, 0.3, trim)
}

/** Brick wall with a grid of windows, a course of upright bricks at each floor and vents at the top. */
function front(
  k: Kit,
  [l, r]: Vec2,
  [foot, head]: Vec2,
  bays: Bay[],
  {
    finish = brick,
    vents = false,
    lights = 3,
    offices = false,
    entry,
  }: {
    finish?: string
    vents?: boolean
    lights?: number
    offices?: boolean
    entry?: Hole
  } = {}
) {
  const deep = 0.28,
    holes: (Hole & { lights: number; fin: boolean })[] = []
  for (const { x, w, from = 0, to = 3, fin = true } of bays)
    rows.forEach(([y, Y], i) => {
      if (i < from || i > to || y < foot - 0.2 || Y > head) return
      holes.push({ x, w, y, h: Y - y, deep, fin: fin && i > 0, lights: w > 2 ? lights : 1, lining: dark })
    })
  pierced(k, [l, r], [foot, head], finish, entry ? [...holes, entry] : holes)
  const workroom = holes.filter(({ y, w }) => offices && y < 1 && w > 2)
  for (const hole of holes) {
    const { x, w, y, h, fin, lights } = hole
    light(k, x, w, y, y + h, deep, lights, fin, workroom.includes(hole))
  }
  // The street windows look into a continuous office. Keep the glazing closed.
  if (workroom.length) {
    const first = workroom[0],
      last = workroom[workroom.length - 1]
    const L = first.x - first.w / 2 - 0.11,
      R = last.x + last.w / 2 + 0.11
    k.at((L + R) / 2, 0, -deep, 0, () => lining(k, R - L, 2.8, 3.42, '#665e54', '#565451'))
    workroom.forEach(({ x }, i) =>
      k.at(x, 0, -1.89, i % 2 ? Math.PI : 0, () => desk(k, '#b59973', i % 2 ? '#425257' : '#373c44'))
    )
  }
  if (finish === brick)
    for (const y of [2.8, 5.76, 9.22]) if (y > foot && y + 0.4 < head) pane(k, l, r, y, y + 0.42, 0.012, course)
  if (vents)
    for (const { x, w } of bays) {
      pane(k, x - w / 2, x + w / 2, 13.75, 14.6, 0.012, '#3a383c')
      for (let i = 0; i < 9; i++) {
        const u = x - w / 2 + ((i + 0.5) * w) / 9
        pane(k, u - 0.08, u + 0.08, 13.75, 14.6, 0.03, brick)
      }
    }
}
const coping = (k: Kit, line: Vec2[], y: number, finish: string) => {
  for (const [i, b] of line.slice(1).entries())
    facing(k, line[i], b, (w) => k.box(0, y, -0.14, w + 0.06, 0.07, 0.4, finish))
}

export default {
  id: 'w48630040',
  name: 'Babbage House',
  aliases: ['No. 1 Journey Campus'],
  view: [-441.7, -1086.5, -436.65, -1098.45, 5.5],
  mass(k, site: Feature) {
    const P = site.points.slice()
    // Preserve the mapped rear returns and close the former cut-out on the two street elevations.
    P[17] = P[3] = corner
    /** Point on an edge, metres from its left end and in from the wall. */
    const at = (i: number, u: number, v = 0): Vec2 => {
      const a = P[i],
        b = P[(i + 1) % P.length],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        [x, z] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
      return [a[0] + x * u + z * v, a[1] + z * u - x * v]
    }
    const split = 27.1,
      join = 20.95
    walls(
      k,
      site,
      top,
      (face, base, i) => {
        const { w } = face
        const half = w / 2
        if (i === 3) {
          // Huntingdon Road: six bays, then the low end with its roof terrace.
          const u = (d: number) => d - half
          const bays = [0, 1, 2, 3, 4, 5].map((n) => ({ x: u(2.55 + n * 4.45), w: 3.38, from: n > 3 ? 1 : 0 }))
          const floor = threshold(k, site, face, u(20.36)) + 0.02
          const entry = { x: u(20.36), w: 3.28, y: floor, h: 2.72 - floor, deep: 0.21, lining: dark }
          front(k, [-half, u(split)], [base, top], bays, { vents: true, offices: true, entry })
          front(k, [u(split), half], [base, low], [{ x: u(28.7), w: 1.62, from: 1, to: 1 }])
          front(k, [u(split), half], [low, 11.1], [{ x: u(28.7), w: 1.62, from: 2, to: 2, fin: false }], {
            finish: pale,
          })
          // Recessed glass doors under the black canopy and the entrance plaque.
          k.box(entry.x, floor - 0.018, 0.56, 3.83, 0.18, 1.48, 'herringbone:#b46a54')
          k.at(entry.x, floor, -entry.deep, 0, () => {
            lining(k, 3.5, entry.h + 0.05, 4.15, '#a09582', '#af9f8a')
            k.at(0.28, 0, -2.84, 0, () => counter(k, 2.16, '#a07855', '#d1caba'))
            pane(k, -1.64, 1.64, 0, entry.h, 0, 'plateGlass:#9daeb2')
            for (const x of [-1.6, -0.88, 0, 0.88, 1.6])
              k.box(x, entry.h / 2, 0.055, 0.075, entry.h, 0.11, dark)
            k.box(0, 2.31, 0.055, 3.28, 0.074, 0.11, dark)
            for (const x of [-0.12, 0.12]) k.box(x, 1.08, 0.15, 0.035, 0.75, 0.07, 'metal:#b9b9b4')
          })
          k.box(u(23.16), 1.38, 0.08, 2.32, 2.76, 0.16, dark)
          k.box(u(21.41), 2.9, 0.71, 6.02, 0.2, 1.42, dark)
          k.sign(u(23.52), 3.06, 1.43, 0.83, 0.24, 'NO.1', 'transparent', '#f1efe8', 0, {
            font: 'Arial,sans-serif',
            height: 0.94,
            border: false,
          })
          k.cyl(u(23.46), 1.61, 0.18, 0.436, 0.436, 0.071, trim, 6, Math.PI / 2)
          k.sign(u(23.46), 1.61, 0.224, 0.63, 0.19, 'journey', 'transparent', dark, 0, {
            font: 'Arial,sans-serif',
            weight: 400,
            border: false,
          })
          pane(k, u(24.39), u(26.59), 0.15, 2.72, 0.02, pale)
          pane(k, u(27.89), u(29.51), 0.15, 2.72, 0.02, pale)
        } else if (i === 16) {
          // Victoria Road: a narrow bay, four bays under the white floor, then the tall corner.
          const u = (d: number) => d - half
          const bays = [0, 1, 2, 3].map((n) => ({ x: u(5.1 + n * 4.54), w: 3.32, to: 2 }))
          front(k, [-half, u(join)], [base, mid], [{ x: u(1.44), w: 0.95, to: 2, fin: false }, ...bays], {
            offices: true,
          })
          front(k, [u(join), half], [base, top], [{ x: u(23.33), w: 3.38 }], { vents: true })
        } else if (i === 6) front(k, [-half, half], [base, low], [{ x: 0, w: 1.5, from: 1, to: 1 }])
        else if (i === 9) {
          // Rear of the front wing. Its left end is the low part.
          const u = (d: number) => d - half
          front(k, [-half, u(1.6)], [base, low], [])
          front(
            k,
            [u(1.6), half],
            [base, top],
            [0, 1, 2, 3].map((n) => ({ x: u(4 + n * 4.3), w: 3, from: n ? 0 : 1 }))
          )
          k.box(u(4), 1.15, 0.03, 1.8, 2.3, 0.06, dark)
          front(k, [-half, u(1.6)], [low, 11.1], [], { finish: pale })
        } else if (i === 10)
          front(
            k,
            [-half, half],
            [base, mid],
            [0, 1, 2].map((n) => ({ x: -half + 3 + n * 4.6, w: 2.4, to: 2 })),
            { lights: 2 }
          )
        else if (i === 13)
          front(
            k,
            [-half, half],
            [base, mid],
            [-1.7, 1.7].map((x) => ({ x, w: 2, to: 2 })),
            { lights: 2 }
          )
        else if (i > 3 && i < 9) front(k, [-half, half], [base, low], [])
        else if (i > 10 && i < 16) front(k, [-half, half], [base, mid], [])
        if (i > 3 && i < 9) pane(k, -half, half, low, 11.1, 0, pale)
      },
      P
    )

    // Front wing: roof, and the walls that rise above the lower parts.
    const [a, b, c, d] = [at(16, join), at(3, split), at(9, 1.6), P[10]]
    level(k, [a, corner, b, c, d], top, '#8f918f')
    facing(k, b, c, (w) => pane(k, -w / 2, w / 2, 10.6, top, 0, brick))
    facing(k, d, a, (w) => pane(k, -w / 2, w / 2, mid - 0.3, top, 0, brick))
    coping(k, [a, corner, b, c, d, a], top, dark)
    // Terrace over the low end.
    level(k, [b, P[4], P[5], P[6], P[7], P[8], P[9], c], 10.65, 'flags:#cfcac0')
    coping(k, [b, P[4], P[5], P[6], P[7], P[8], P[9], c], 11.1, trim)

    // The white floor stands back from the brick, with a terrace at its north end.
    const [e, f, g, h] = [at(10, 0.2, 0.3), at(10, 13, 0.3), at(16, 2.84, 0.3), at(16, join, 0.3)]
    level(k, [d, ...P.slice(11, 17), a], mid, 'flags:#cfcac0')
    coping(k, [d, ...P.slice(11, 17), a], mid + 0.04, dark)
    facing(k, g, h, (w) =>
      front(
        k,
        [-w / 2, w / 2],
        [mid, white],
        [0, 1, 2, 3].map((n) => ({ x: -w / 2 + 2.26 + n * 4.54, w: 2.38, from: 3, fin: false })),
        {
          finish: pale,
          lights: 2,
        }
      )
    )
    facing(k, f, g, (w) =>
      front(
        k,
        [-w / 2, w / 2],
        [mid, white],
        [-2.5, 2.5].map((x) => ({ x, w: 2.4, from: 3, fin: false })),
        { finish: pale, lights: 2 }
      )
    )
    facing(k, e, f, (w) => pane(k, -w / 2, w / 2, mid, white, 0, pale))
    level(k, [e, f, g, h], white, '#8f918f')
    coping(k, [e, f, g, h], white, trim)
    return true
  },
} satisfies BuildingDetail
