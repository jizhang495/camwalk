import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { ground, plane, type Item } from './catharineParts'
import { onFront, type Site } from './gwydirParts'
import { handed } from './handed'
import { coat, face, shaded, sheet } from './homeFinish'
import { cornerGate, cornerWall, type Corner } from './leahPlan'
import { boardFence, gardenWall, pave } from './placeParts'
import { glazing } from './stMartinParts'

// The two red corner houses of Leah Manning Close, 2021 to 2023, by Pollard Thomas Edwards
// for Hill and the city council. No. 1 is the mirror image of no. 2. Each is half of a pair
// with 71 or 73 Clara Rackham Street, whose brick, slate and heights it shares.
// Seen in the photograph of no. 2 from the junction, before the fences came down, and in
// that of its garden: https://www.rightmove.co.uk/properties/149774348 (offered July 2024).
// Plans and images of the type, the Mulberry, plots 37 and 38, are in the developer's
// brochure of May 2021:
// https://www.hill.co.uk/sites/default/files/2021-05/Timber-Works-House-Brochure.pdf
// The height survey is older than the houses. Eaves and ridge are read off the photograph,
// within about half a metre. The map draws both houses about a metre narrower and two
// metres shorter than the plans. They are lengthened towards the garden and keep the
// mapped width. The garden of no. 1 and the shed's exact place are estimates.
const red = coat('brick:#8f6e61'),
  slates = coat('slate:#5d666d'),
  dark = '#2f3439',
  black = '#26292d',
  hood = '#3c4248'
const eaves = 8.3,
  ridge = 10.9,
  /** Top of the lower part, where every second course stands out. */
  ribbed = 3.02
const bands: [number, typeof red][] = [[99, red]]

const window = (from: number, to: number, low: number, top: number, split = false): Item => ({
  from,
  to,
  low,
  top,
  deep: 0.12,
  paint: (k, o) => {
    glazing(k, o, split ? [{ wide: 1 }, { wide: 1 }] : [{ wide: 1 }], { frame: dark, f: 0.065 })
    k.box(o.x, o.low - 0.02, -0.03, o.w + 0.04, 0.05, 0.2, dark)
  },
})
/** Half of the corner window. The post at the corner is drawn once, by the long wall. */
const cornerPane = (to: number): Item => ({
  from: 0,
  to,
  low: 3.12,
  top: 5,
  deep: 0.14,
  paint: (k, o) => {
    glazing(k, o, [{ wide: 1 }], { frame: dark, f: 0.075 })
    for (const y of [o.low - 0.015, o.top + 0.015]) k.box(o.x, y, -0.05, o.w + 0.06, 0.06, 0.22, dark)
  },
})
const entrance = (at: number, side: number): Item => ({
  from: at - 0.8,
  to: at + 0.8,
  top: 2.24,
  deep: 0.14,
  paint: (k, o) => {
    const z = -o.deep,
      h = o.top - o.low,
      f = 0.065,
      y = o.low + h / 2
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - f / 2), y, z + 0.05, f, h, 0.1, dark)
    k.box(o.x, o.top - f / 2, z + 0.05, o.w - 2 * f, f, 0.1, dark)
    // Glass on the side of the street corner, the leaf on the other.
    const post = o.x + side * 0.24,
      edge = o.x + side * (o.w / 2 - f)
    k.box(post, y, z + 0.045, f, h - f, 0.09, dark)
    sheet(k, Math.min(post, edge), Math.max(post, edge), o.low + 0.02, o.top - f, z + 0.02, 'glass:#5d6d70')
    const wide = o.w - 2 * f - Math.abs(edge - post),
      c = o.x - side * (o.w / 2 - f - wide / 2)
    k.box(c, o.low + (h - f) / 2, z + 0.035, wide - 0.03, h - f - 0.02, 0.05, '#333b43')
    for (let i = 1; i < 5; i++)
      k.box(c - wide / 2 + (i * wide) / 5, o.low + (h - f) / 2, z + 0.0615, 0.01, h - 0.3, 0.004, '#22282e')
    k.box(c, o.low + 1.02, z + 0.066, 0.3, 0.07, 0.014, '#b9bcbb')
    k.box(c + side * (wide / 2 - 0.1), o.low + 1.08, z + 0.075, 0.035, 0.26, 0.04, '#c5c8c7')
    k.box(o.x, o.low - 0.04, 0.03, o.w + 0.06, 0.1, 0.34, '#8d9091')
  },
})

/** Every second course proud of the wall below the first floor, up to `ends` and round the openings. */
function ribs(
  k: Kit,
  w: number,
  foot: number,
  items: { from: number; to: number; low: number; top: number }[],
  corner: number
) {
  const out = 0.02,
    high = 0.075,
    shade = shaded(red, 0.42)
  // The ribs of both walls meet at the corner of the street.
  const [start, stop] = [corner < 0 ? -out : 0, corner > 0 ? w + out : w]
  for (let y = foot; y + high < ribbed; y += 2 * high) {
    const holes = items
      .filter((o) => o.low < y + high && o.top > y - 0.03)
      .sort((a, b) => a.from - b.from)
      .map((o) => [o.from - 0.01, o.to + 0.01])
    let from = start
    for (const [a, b] of [...holes, [stop, stop]]) {
      if (a - from > 0.05) {
        const strip = (low: number, top: number, zl: number, zt: number, paint: typeof red) =>
          face(
            k,
            [
              [from, low, zl],
              [a, low, zl],
              [a, top, zt],
              [from, top, zt],
            ],
            paint,
            [
              [from, low],
              [a, low],
              [a, top],
              [from, top],
            ]
          )
        strip(y, y + high, out, out, red)
        strip(y + high, y + high + 0.004, out, 0, red)
        strip(y - 0.024, y, 0.004, out, shade)
      }
      from = Math.max(from, b)
    }
  }
}

function pipe(k: Kit, x: number, foot: number, top: number, hopper = false) {
  k.box(x, (foot + top) / 2, 0.075, 0.075, top - foot, 0.075, black)
  for (const y of [1.6, 3.6, 5.6, 7.4]) k.box(x, y, 0.03, 0.12, 0.05, 0.06, black)
  if (hopper) k.box(x, top + 0.02, 0.1, 0.3, 0.26, 0.2, black)
}

/** Grey blocks between the houses, the close and Clara Rackham Street, under the paving of both. */
const paving: Record<string, Vec2[][]> = {
  w1168196176: [
    [
      [1902.9, 233.8],
      [1910.6, 234.6],
      [1909.1, 241],
      [1902, 238.6],
    ],
  ],
  w860620826: [
    [
      [1915.2, 235],
      [1924.6, 237],
      [1924.2, 245.7],
      [1913.4, 243.5],
    ],
    [
      [1913.4, 243.5],
      [1919.6, 244.7],
      [1917.4, 254.1],
      [1911.5, 252.4],
    ],
    [
      [1911.5, 252.4],
      [1917.4, 254.1],
      [1916, 256.7],
      [1910.6, 256.2],
    ],
  ],
}

export function cornerHouse(k: Kit, building: Feature, plan: Corner) {
  if (k.scope !== 'building') for (const ring of paving[plan.id]) pave(k, ring, -0.0178, 'herringbone:#b9c3c9')
  onFront(k, building, plan.edge, (s) => {
    const { deep, party, right } = plan,
      turn = right ? -1 : 1,
      X = (u: number) => (right ? s.width - u : u),
      at = (u: number, v: number): Vec2 => [X(u), -v]
    const grade = (u: number, v: number) => s.grade(...at(u, v))
    const [near, far] = party,
      // Places along the wall, given for the plans' length of 9.8 m.
      p = (d: number) => (d * deep) / 9.8
    const sided = (items: Item[], x: (d: number) => number) =>
      items.map((o) => {
        const [a, b] = [x(o.from), x(o.to)]
        return { from: Math.min(a, b), to: Math.max(a, b), low: o.low ?? -1, top: o.top }
      })

    // Long wall on the close, from the street corner to the garden.
    const long: Item[] = [
      cornerPane(1.5),
      entrance(p(2.45), -turn),
      window(p(3.95), p(3.95) + 0.92, 6.5, 7.85),
      window(p(7.45), p(7.45) + 0.95, 0.85, 2.15),
      window(p(7.45), p(7.45) + 0.95, 3.12, 5),
    ]
    handed(k, s, turn, at(0, 0), at(deep, 0), { tops: eaves, bands, items: long }, (w, x) => {
      const foot = 0.1 + Math.max(grade(0, -0.3), grade(deep, -0.3))
      ribs(k, w, foot, sided(long, x), right ? 1 : -1)
      pipe(k, x(p(3.4)), grade(p(3.4), -0.1), eaves - 0.1)
      pipe(k, x(deep - 0.12), grade(deep, -0.1), eaves - 0.1)
      k.box(w / 2, eaves - 0.02, 0.1, w + 0.1, 0.12, 0.13, black)
      // Flat canopy from the corner to the pipe.
      const [a, b] = [x(0.04), x(p(3.3))]
      k.box((a + b) / 2, 2.52, 0.3, Math.abs(b - a), 0.17, 0.62, hood)
      k.box((a + b) / 2, 2.62, 0.3, Math.abs(b - a) + 0.03, 0.03, 0.65, dark)
      // Post where the two panes of the corner window meet.
      k.box(x(0.05), 4.06, -0.05, 0.15, 1.94, 0.15, dark)
      // Lamp and bell beside the door.
      k.box(x(p(2.45) - 1.05), 1.9, 0.05, 0.09, 0.16, 0.1, '#c5c8c7')
      k.box(x(p(2.45) - 1.05), 1.35, 0.03, 0.05, 0.1, 0.05, black)
    })

    // Gable to Clara Rackham Street, from the corner to the party wall. Seen from outside
    // it runs the other way round.
    const crest = (w: number): Vec2[] => [
      [0, eaves],
      [w / 2, ridge],
      [w, eaves],
    ]
    const narrow = near - 1.25,
      mid = near / 2
    const front: Item[] = [
      cornerPane(Math.min(1.5, near * 0.3)),
      window(narrow, narrow + 0.62, 0.95, 2.15),
      window(narrow, narrow + 0.62, 3.6, 5),
      window(mid - 0.45, mid + 0.45, 6.55, 7.9),
    ]
    handed(k, s, -turn as 1 | -1, at(0, 0), at(0, near), { tops: crest(near), bands, items: front }, (w, x) => {
      const foot = 0.1 + Math.max(grade(-0.3, 0), grade(-0.3, near))
      ribs(k, w, foot, sided(front, x), right ? -1 : 1)
      pipe(k, x(near - 0.12), grade(-0.1, near), eaves - 0.15, true)
      verge(k, w)
      // Two meter boxes on their pipes.
      for (const d of [0.55, 1.02]) {
        const g = grade(-0.1, d)
        k.box(x(d), g + 0.98, 0.09, 0.4, 0.6, 0.16, '#d9dad6')
        k.box(x(d), g + 0.98, 0.172, 0.34, 0.54, 0.006, '#c8cac6')
        k.box(x(d) + 0.08, g + 0.34, 0.06, 0.05, 0.72, 0.05, '#d9dad6')
      }
    })
    // Party wall. Beyond the other half of the pair it looks out over the next garden.
    handed(k, s, -turn as 1 | -1, at(0, near), at(deep, far), { tops: eaves, bands }, (w) =>
      k.box(w / 2, eaves - 0.02, 0.05, w, 0.12, 0.13, black)
    )
    const doors = far / 2
    const rear: Item[] = [
      {
        from: doors - 1.2,
        to: doors + 1.2,
        top: 2.2,
        deep: 0.12,
        paint: (k, o) => {
          glazing(k, o, [{ wide: 1 }, { wide: 1, hinged: '#3a4046' }, { wide: 1, hinged: '#3a4046' }], {
            frame: dark,
            f: 0.06,
          })
          k.box(o.x, o.low - 0.03, 0.05, o.w + 0.1, 0.08, 0.3, '#b7b4ac')
        },
      },
      ...[0.27, 0.73].flatMap((t) => [
        window(t * far - 0.5, t * far + 0.5, 3.75, 5.1),
        window(t * far - 0.5, t * far + 0.5, 6.55, 7.9),
      ]),
    ]
    handed(k, s, turn, at(deep, 0), at(deep, far), { tops: crest(far), bands, items: rear }, (w) => verge(k, w))

    // Slates without an overhang, and the ridge.
    const lip = 0.07,
      y = eaves - 0.01
    const pt = (u: number, v: number, h: number): [number, number, number] => [X(u), h, -v]
    plane(
      k,
      s,
      slates,
      y,
      pt(-lip, -0.05, y),
      pt(deep + lip, -0.05, y),
      pt(deep + lip, far / 2, ridge + 0.03),
      pt(-lip, near / 2, ridge + 0.03)
    )
    plane(
      k,
      s,
      slates,
      y,
      pt(-lip, near + 0.05, y),
      pt(deep + lip, far + 0.05, y),
      pt(deep + lip, far / 2, ridge + 0.03),
      pt(-lip, near / 2, ridge + 0.03)
    )
    k.rod(X(-lip), ridge + 0.05, -near / 2, X(deep + lip), ridge + 0.05, -far / 2, 0.06, '#59626a', 6)

    if (k.scope !== 'building') garden(k, s, plan, X, grade)
  })
}

/** Dark edge of the slates along both sides of a gable. */
function verge(k: Kit, w: number) {
  const rise = ridge - eaves
  for (const t of [-1, 1])
    k.box(
      w / 2 + (t * w) / 4,
      (eaves + ridge) / 2 - 0.02,
      0.035,
      Math.hypot(w / 2, rise) + 0.03,
      0.09,
      0.07,
      black,
      0,
      0,
      -t * Math.atan(rise / (w / 2))
    )
}

/** Planted strips at the walls, and the garden behind its brick wall and boards. */
function garden(
  k: Kit,
  s: Site,
  { deep, party: [near], garden: line, fence, lawn, shed, right }: Corner,
  X: (u: number) => number,
  grade: (u: number, v: number) => number
) {
  const ring = (points: Vec2[]) => points.map(([u, v]): Vec2 => [X(u), -v])
  const p = (d: number) => (d * deep) / 9.8,
    // The street passes close to the long wall of no. 2.
    out = right ? 0.42 : 0.6
  const plants = ['#7b8f63', '#6f8a55', '#8a8a5c', '#5f7a4a'].map(foliage)
  const beds: [Vec2, Vec2, number, boolean][] = [
    [[0.05, 0], [p(2.45) - 0.95, 0], out, true],
    [[p(3.55), 0], [deep - 0.1, 0], out, true],
    [[0, 0], [0, near - 1.2], 0.6, false],
  ]
  beds.forEach(([[a], [b, far], wide, long], n) => {
    const [from, to] = long ? [a, b] : [0.05, far]
    const at = (d: number, o: number): Vec2 => (long ? [X(d), o] : [X(-o), -d])
    ground(k, 0.02, 'soil:#6b4b3a', at(from, 0), at(to, 0), at(to, wide), at(from, wide))
    const count = Math.round((to - from) / 0.62)
    for (let i = 0; i < count; i++) {
      const [x, z] = at(from + ((i + 0.5) * (to - from)) / count, wide * 0.52)
      leafyShrub(k, [x, s.grade(x, z), z], 0.42, 0.26 + ((i * 3 + n) % 4) * 0.05, plants[(i + n) % 4], {
        seed: i + n,
        cards: 14,
        sides: 5,
        size: 0.17,
      })
    }
  })
  // Lawn, and slabs at the garden doors.
  ground(k, 0.022, 'grass:#8fa566', ...ring(lawn))
  const [a, b] = [lawn[0], lawn[lawn.length - 1]]
  ground(k, 0.034, 'flags:#cfcabd', ...ring([a, [a[0] + 2.6, a[1]], [b[0] + 2.6, b[1]], b]))
  // Timber gate beside the house, then red brick.
  const [[u, v], [U, V]] = line,
    t = cornerGate / Math.hypot(U - u, V - v),
    post: Vec2 = [u + (U - u) * t, v + (V - v) * t]
  const [g, h] = ring([[u + 0.03, v], post])
  boardFence(k, [g, h], cornerWall - 0.05, '#a3743f')
  gardenWall(k, ring([post, ...line.slice(1)]), cornerWall, red.tint, 'stone:#a79a8c')
  boardFence(k, ring(fence), 1.75, '#a08b6c')
  if (!shed) return
  const [w, d] = [shed.u[1] - shed.u[0], shed.v[1] - shed.v[0]],
    c: Vec2 = [(shed.u[0] + shed.u[1]) / 2, (shed.v[0] + shed.v[1]) / 2]
  k.at(X(c[0]), grade(...c), -c[1], 0, () => {
    k.box(0, 0.98, 0, w, 1.96, d, 'matte:#b08350')
    for (let i = 1; i < 14; i++) k.box(0, i * 0.14, 0, w + 0.012, 0.012, d + 0.012, '#7d5a35')
    k.box(0, 2, 0, w + 0.14, 0.06, d + 0.16, '#55514b', 0, 0, 0.04)
  })
}
