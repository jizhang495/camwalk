import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, plane, side, type Item } from './catharineParts'
import { onEdge, sash, sill, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, sheet } from './homeFinish'
import { handed } from './handed'
import { glazing } from './stMartinParts'

// The narrow town houses of Cavendish Place, three rows of one design from
// about 2000: yellow brick up to a parapet, a slate mansard with a white dormer
// for each home, curved brick walls at the ends and at the steps, and one brick
// gable for each home at the back.
// Seen on: the pictures of nos 19 and 21 (September 2025, front and back) at
// https://www.rightmove.co.uk/properties/167495258 and of nos 2 to 16 across
// the road (March 2026) at https://www.rightmove.co.uk/properties/173747705
// The heights follow the 2019 survey.
export const yellow = coat('gault:#e6c894'),
  rearBrick = coat('gault:#d2bd99'),
  slates = coat('slate:#77777a')
export const white = '#f0efea',
  stone = '#cfc6b3',
  coping = '#4a4c4e',
  /** Weathered stone on the curved walls. */
  weathered = '#b3ab9c',
  lead = '#8b9094',
  black = '#25272a'
const bands: Bands = [[99, yellow]],
  rearBands: Bands = [[99, rearBrick]],
  arches = coat('brick:#a9705a')

/** Section of a home, in metres behind its front and above the ground. */
export const section = {
  band: 5.35,
  parapet: 6.2,
  /** Head of the steep front slope, the ridge and the head of the back slope. */
  brow: [0.95, 8] as Vec2,
  ridge: [3.5, 8.7] as Vec2,
  nape: [6, 8] as Vec2,
  /** Foot of the steep back slope. */
  foot: 6.4,
  valley: 5.45,
  gable: 6.4,
  back: 9.3,
  lean: [3.45, 2.5] as Vec2,
  rear: 10.9,
}
export type Home = {
  door: string
  /** Metres behind the line of the row. */
  set?: number
}
/** Heights of a row. The two rows on the spur are alike, the one to the north is higher. */
export type Shape = Pick<typeof section, 'band' | 'parapet' | 'brow' | 'ridge'> & {
  /** Added to the sashes of the first floor. */
  lift?: number
  /** Only the front and its steep slope, where the backs are of another kind. */
  open?: boolean
}
type Row = {
  shape?: Shape
  from: number
  step: number
  homes: Home[]
  /** Doors on the left of each home instead of the right. */
  doorLeft?: boolean
  /** Party lines with a pipe, counted from the left end. */
  pipes?: number[]
}

/** White sash of two panes over two, on a pale sill. */
export const pane = (at: number, low: number, top: number, w = 0.95): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.08,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 2 })
    sill(k, o, stone, 0.06, 0.1, 0.07)
  },
})
/** Panelled door under a light, with a black lantern on the side of the window. */
export const entry = (at: number, tint: string, lantern: number): Item => ({
  from: at - 0.52,
  to: at + 0.52,
  top: 2.42,
  deep: 0.09,
  paint: (k, o) => {
    const z = -o.deep,
      f = 0.07,
      h = o.top - o.low,
      head = o.top - 0.34
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - f / 2), o.low + h / 2, z + 0.05, f, h, 0.1, white)
    for (const y of [o.top - f / 2, head]) k.box(o.x, y, z + 0.05, o.w - 2 * f, f, 0.1, white)
    sheet(k, o.x - o.w / 2 + f, o.x + o.w / 2 - f, head, o.top - f, z + 0.012, 'glass:#46535b')
    const wide = o.w - 2 * f,
      high = head - f / 2 - o.low
    k.box(o.x, o.low + high / 2, z + 0.03, wide, high, 0.05, tint)
    const [dark, lit] = [dim(tint, 0.68), dim(tint, 1.08)]
    for (const t of [-1, 1])
      for (const [a, b] of [
        [0.14, 0.72],
        [0.98, high - 0.12],
      ]) {
        const c = o.x + (t * wide) / 4,
          e = wide / 4 - 0.07
        sheet(k, c - e, c + e, o.low + a, o.low + b, z + 0.0565, dark)
        sheet(k, c - e + 0.02, c + e - 0.012, o.low + a + 0.012, o.low + b - 0.02, z + 0.059, lit)
      }
    k.box(o.x, o.low + 0.86, z + 0.06, 0.26, 0.055, 0.015, '#c3a25c')
    k.box(o.x, o.low + 1.32, z + 0.062, 0.05, 0.1, 0.03, '#c3a25c')
    k.box(o.x, o.low - 0.04, 0.02, o.w + 0.1, 0.1, 0.3, stone)
    // Lantern.
    const x = o.x + lantern * (o.w / 2 + 0.24)
    k.box(x, 1.92, 0.05, 0.05, 0.12, 0.1, black)
    k.cyl(x, 1.9, 0.13, 0.055, 0.045, 0.17, 'glass:#c9c4a8', 6)
    k.cyl(x, 2.02, 0.13, 0.012, 0.08, 0.09, black, 6)
    k.cyl(x, 1.8, 0.13, 0.05, 0.03, 0.04, black, 6)
  },
})

/** Homes in line, left to right as seen from the street, with their fronts at Z = -set. */
export function row(
  k: Kit,
  s: Site,
  { from, step, homes, doorLeft = false, pipes = [], shape = section }: Row
) {
  const [window, doorway] = doorLeft ? [step - 1.5, step - 3.22] : [1.5, 3.22]
  const { nape, foot, valley, gable, back, lean, rear } = section,
    { band, parapet, brow, ridge, lift = 0, open = false } = shape
  // Homes with the same setback share a front.
  for (let i = 0; i < homes.length; ) {
    const set = homes[i].set ?? 0
    let n = i + 1
    while (n < homes.length && (homes[n].set ?? 0) === set) n++
    const [l, r] = [from + i * step, from + n * step],
      at = (v: number) => -set - v
    const items = homes.slice(i, n).flatMap(({ door }, j) => {
      const x = j * step
      return [
        pane(x + window, 0.72, 2.2),
        entry(x + doorway, door, doorLeft ? 1 : -1),
        pane(x + window, 3.5 + lift, 4.95 + lift),
      ]
    })
    side(k, s, [l, at(0)], [r, at(0)], { tops: parapet, bands, items, phase: l }, (w) => {
      course(k, 0, w, band - 0.07, band + 0.02, yellow, 0.05)
      course(k, 0, w, band + 0.02, band + 0.15, yellow, 0.12)
      k.box(w / 2, parapet + 0.03, -0.14, w, 0.06, 0.4, coping)
      for (const p of pipes) {
        const x = (p - i) * step
        if (x < -0.01 || x > w + 0.01) continue
        const top = band + 0.2
        k.cyl(x, (s.grade(l + x, at(0) + 0.1) + top) / 2, 0.09, 0.045, 0.045, top, black, 8)
        k.box(x, top + 0.13, 0.12, 0.26, 0.28, 0.24, black)
        k.box(x, top + 0.3, 0.12, 0.32, 0.06, 0.3, black)
        for (const y of [1.2, 3.1, 4.7]) k.box(x, y, 0.05, 0.13, 0.06, 0.1, black)
      }
    })
    // Slates from the parapet over the ridge to the foot of the steep back.
    const line: Vec2[] = [[0.3, parapet - 0.15], brow, ridge]
    if (!open) line.push(nape, [foot, valley - 0.2])
    for (let j = 1; j < line.length; j++) {
      const [[a, y], [b, t]] = [line[j - 1], line[j]]
      plane(k, s, slates, Math.min(y, t), [l, y, at(a)], [r, y, at(a)], [r, t, at(b)], [l, t, at(b)])
    }
    k.box((l + r) / 2, brow[1] + 0.02, at(brow[0]), r - l, 0.05, 0.14, lead)
    k.rod(l, ridge[1] + 0.02, at(ridge[0]), r, ridge[1] + 0.02, at(ridge[0]), 0.08, '#55585c', 6)
    for (let j = i; j < n; j++) dormer(k, from + j * step + window, at(0.42), parapet + 0.22)
    if (open) {
      i = n
      continue
    }
    k.box((l + r) / 2, nape[1] + 0.02, at(nape[0]), r - l, 0.05, 0.14, lead)
    for (let j = i; j < n; j++) {
      const x = from + j * step
      rearOf(k, s, x, step, set)
      const m = x + step / 2
      for (const [e, t] of [
        [x, -1],
        [x + step, 1],
      ] as const)
        plane(
          k,
          s,
          slates,
          valley,
          [e, valley, at(foot - 0.1)],
          [m, gable, at(foot - 0.1)],
          [m, gable, at(back + 0.12)],
          [e, valley, at(back + 0.12)]
        )
      k.rod(m, gable + 0.02, at(foot), m, gable + 0.02, at(back + 0.12), 0.07, '#55585c', 6)
    }
    // The slates over the garden rooms run on from home to home.
    plane(
      k,
      s,
      slates,
      lean[1],
      [l, lean[1] - 0.12, at(rear + 0.2)],
      [r, lean[1] - 0.12, at(rear + 0.2)],
      [r, lean[0], at(back)],
      [l, lean[0], at(back)]
    )
    onEdge(k, [r, at(rear)], [l, at(rear)], (w) => {
      k.box(w / 2, lean[1] - 0.16, 0.1, w, 0.12, 0.2, white)
      k.box(w / 2, lean[1] - 0.12, 0.24, w, 0.09, 0.1, black)
    })
    i = n
  }
}

function dormer(k: Kit, x: number, z: number, low: number) {
  const [top, w] = [low + 1.24, 1.12]
  k.box(x, (low + top) / 2, z - 0.35, w, top - low, 0.7, white)
  const o: Opening = { x: 0, w: 0.82, low: low + 0.14, top: top - 0.14, deep: 0 }
  k.at(x, 0, z + 0.004, 0, () => sash(k, o, { frame: white, lights: 2 }))
  k.box(x, low + 0.1, z + 0.05, w - 0.1, 0.05, 0.12, white)
  k.box(x, top + 0.03, z - 0.33, w + 0.16, 0.08, 0.86, white)
  k.box(x, top + 0.08, z - 0.33, w + 0.18, 0.03, 0.88, lead)
}

/** Gabled first floor and garden room of one home. */
function rearOf(k: Kit, s: Site, x: number, step: number, set: number) {
  const { valley, gable, back, lean, rear } = section
  const [l, r] = [x, x + step]
  side(
    k,
    s,
    [r, -set - back],
    [l, -set - back],
    {
      tops: [
        [0, valley],
        [step / 2, gable],
        [step, valley],
      ],
      bands: rearBands,
      base: lean[0] - 0.25,
      items: [
        {
          from: step / 2 - 0.55,
          to: step / 2 + 0.55,
          low: 3.78,
          top: 4.92,
          deep: 0.07,
          paint: (k, o) => {
            glazing(
              k,
              o,
              [
                { wide: 1, bars: [0.5], hinged: white },
                { wide: 1, bars: [0.5], hinged: white },
              ],
              { frame: white }
            )
            k.box(o.x, o.low - 0.03, 0.01, o.w + 0.08, 0.06, 0.14, white)
            course(k, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.top, o.top + 0.2, arches, 0.006)
          },
        },
      ],
      phase: x,
    },
    (w) => {
      k.cyl(0, (valley + lean[0]) / 2, 0.06, 0.04, 0.04, valley - lean[0], black, 6)
      k.box(0, valley + 0.02, 0.07, 0.2, 0.18, 0.16, black)
      // Dark edge of the slates along the gable.
      for (const t of [-1, 1])
        k.box(
          w / 2 + (t * w) / 4,
          (valley + gable) / 2 + 0.02,
          0.05,
          Math.hypot(w / 2, gable - valley),
          0.07,
          0.12,
          '#43464b',
          0,
          0,
          -t * Math.atan((gable - valley) / (w / 2))
        )
    }
  )
  side(k, s, [r, -set - rear], [l, -set - rear], {
    tops: lean[1],
    bands: rearBands,
    items: [
      {
        from: 0.55,
        to: step - 0.55,
        top: 2.16,
        deep: 0.07,
        paint: (k, o) => {
          const leaf = { bars: [0.3, 0.62], hinged: white }
          glazing(
            k,
            o,
            [
              { wide: 0.5, ...leaf },
              { wide: 1, ...leaf },
              { wide: 1, ...leaf },
              { wide: 0.5, ...leaf },
            ],
            { frame: white, f: 0.06 }
          )
          k.box(o.x, o.low + 1, 0, 0.05, 0.16, 0.06, '#b9bcbb')
          k.box(o.x, o.low - 0.03, 0.06, o.w + 0.1, 0.07, 0.3, stone)
        },
      },
    ],
    phase: x,
  })
}

/** Outline of the brick wall that stands above the slates, from the front to the back slope. */
export const scroll = (reach = 0): Vec2[] => [
  [0, section.parapet + 0.05],
  [0.06, 6.62],
  [0.2, 7.15],
  [0.42, 7.6],
  [0.72, 7.98],
  [1.1, 8.3],
  [3.5, 8.98],
  [3.5 + reach, 8.98],
  [6.1 + reach, 8.26],
  [6.45 + reach, 6.5],
]
/**
 * Wall with a curved head between X and X + thick, which starts at Z. Only the
 * side that faces outwards reaches the ground.
 */
export function endWall(
  k: Kit,
  s: Site,
  x: number,
  z: number,
  profile: Vec2[],
  outer: 'left' | 'right',
  thick = 0.3
) {
  const base = (which: string) => (outer === which ? undefined : section.parapet - 0.4)
  for (let i = 1; i < profile.length; i++) {
    const [[a, y], [b, t]] = [profile[i - 1], profile[i]],
      long = b - a
    side(k, s, [x, z - b], [x, z - a], {
      tops: [
        [0, t],
        [long, y],
      ],
      bands,
      phase: -b,
      base: base('left'),
    })
    side(k, s, [x + thick, z - a], [x + thick, z - b], {
      tops: [
        [0, y],
        [long, t],
      ],
      bands,
      phase: a,
      base: base('right'),
    })
    // Stone coping along the head.
    k.box(
      x + thick / 2,
      (y + t) / 2 + 0.035,
      z - (a + b) / 2,
      thick + 0.08,
      0.08,
      Math.hypot(long, t - y) + 0.03,
      weathered,
      Math.atan2(t - y, long)
    )
  }
  const [top] = profile
  side(k, s, [x, z], [x + thick, z], { tops: top[1], bands, base: section.parapet, phase: x })
  const end = profile[profile.length - 1]
  side(k, s, [x + thick, z - end[0]], [x, z - end[0]], { tops: end[1], bands, base: section.valley - 0.2 })
}

/** Closes the side of a home below and behind the end wall. `right` faces the end of the X axis. */
export function flank(k: Kit, s: Site, x: number, z: number, right: boolean, from = 6.45) {
  const { back, lean, rear, valley } = section
  const wall = (a: number, b: number, y: number, t: number) =>
    right
      ? side(k, s, [x, z - a], [x, z - b], {
          tops: [
            [0, y],
            [b - a, t],
          ],
          bands: rearBands,
          phase: a,
        })
      : side(k, s, [x, z - b], [x, z - a], {
          tops: [
            [0, t],
            [b - a, y],
          ],
          bands: rearBands,
          phase: -b,
        })
  if (from < back) wall(from, back, valley, valley)
  wall(back, rear, lean[0], lean[1])
}

/**
 * Front of a lower part beside a home, from X outwards to the right, or to the left with
 * `turn` -1. Its parapet runs on at the height of the home for `ledge` metres and then
 * sweeps down to `low` in a quarter circle.
 */
export function swept(
  k: Kit,
  s: Site,
  {
    x,
    f,
    wide,
    turn,
    low,
    high,
    ledge,
    items,
  }: {
    x: number
    f: number
    wide: number
    turn: 1 | -1
    low: number
    high: number
    ledge: number
    items: Item[]
  }
) {
  const r = high - low,
    n = 6
  const cope = (a: Vec2, b: Vec2) =>
    k.box(
      x + (turn * (a[0] + b[0])) / 2,
      (a[1] + b[1]) / 2 + 0.025,
      f - 0.13,
      Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.02,
      0.05,
      0.36,
      coping,
      0,
      0,
      turn * Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  const line: Vec2[] = [[0, high]]
  for (let i = 0; i <= n; i++) {
    const a = (Math.PI / 2) * (i / n)
    line.push([ledge + r - r * Math.cos(a), high - r * Math.sin(a)])
  }
  line.push([wide, low])
  handed(k, s, turn, [x, f], [x + turn * wide, f], { tops: low, bands, items, phase: x })
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    cope(a, b)
    // The sweep stands on the wall in narrow strips.
    if (a[1] > low + 1e-3)
      handed(k, s, turn, [x + turn * a[0], f], [x + turn * b[0], f], {
        tops: [
          [0, a[1]],
          [b[0] - a[0], b[1]],
        ],
        bands,
        base: low - 0.01,
        phase: x + a[0],
      })
  }
}

/**
 * Two-storey wing beside the last home, from X outwards, with its front a little behind Z.
 * Its slates fall away from the end wall. The pictures show it at no. 16, on the left.
 */
export function sideWing(k: Kit, s: Site, x: number, z: number, wide = 2.7, deep = 8, turn: 1 | -1 = 1) {
  const f = z - 0.3,
    out = x + turn * wide,
    rear = f - deep
  swept(k, s, {
    x,
    f,
    wide,
    turn,
    low: 5.45,
    high: section.parapet,
    ledge: 0.9,
    items: [pane(1.15, 3.5, 4.95), pane(0.8, 0.95, 2.05, 0.6), pane(1.5, 0.95, 2.05, 0.6)],
  })
  handed(k, s, turn, [out, f], [out, rear], { tops: 5.25, bands }, (w) => {
    k.box(w / 2, 5.22, 0.1, w, 0.12, 0.2, white)
    k.box(w / 2, 5.27, 0.24, w, 0.09, 0.1, black)
  })
  const high = 6.2,
    foot = 5.16,
    ridge = f - 3.4
  // The back wall stands above the slates under a stone coping.
  handed(k, s, turn, [out, rear], [x, rear], {
    tops: [
      [0, 5.4],
      [wide, high + 0.2],
    ],
    bands: rearBands,
    items: [pane(wide / 2, 3.5, 4.6)],
  })
  k.box(
    (x + out) / 2,
    (5.4 + high + 0.2) / 2 + 0.035,
    rear + 0.1,
    Math.hypot(wide, high - 5.2) + 0.1,
    0.08,
    0.3,
    weathered,
    0,
    0,
    -turn * Math.atan2(high - 5.2, wide)
  )
  // Slates against the end wall, hipped behind the level top so that they stay out of sight.
  const e = out + turn * 0.2,
    from = f - 0.28
  plane(k, s, slates, foot, [e, foot, from], [x, high, ridge], [x, high, rear + 0.02], [e, foot, rear + 0.02])
  plane(k, s, slates, foot, [x, foot, from], [e, foot, from], [x, high, ridge])
}
