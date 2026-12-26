import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import {
  buff,
  chimney,
  clean,
  front,
  gault,
  gutter,
  mixed,
  plainLight,
  red,
  ridgeTiles,
  roof,
  slates,
  type House,
  type Look,
  type Section,
} from './earlStreetParts'
import { courtYard, plot } from './elmPlan'
import { both, brick, downpipe, gable, onFront, wall } from './parkerParts'
import { wallIvy } from './wallIvy'
import { slope } from './wesleyCourt'

const white = '#efece3'

// 1 to 8 Elm Street, about 1840.
// https://www.geograph.org.uk/photo/5868825 (10 August 2018), the front from the east
// https://www.geograph.org.uk/photo/710706 (22 February 2008), doors, sashes and pots
// Eaves, ridge and the wings behind follow the 2022 height survey. Doors not seen are estimates.
const elmLook: Look = {
  top: 4.8,
  upper: [2.95, 4.48, 0.95],
  lower: [0.72, 2.3, 1],
  spring: 1.98,
  half: 0.41,
  step: 0.12,
}
const home = (tint: string, more: Partial<House> = {}): House => ({
  w: plot,
  wall: gault,
  arch: 'none',
  upper: [2.72],
  lower: [2.72],
  doors: [{ at: 1.02, tint, ring: '#dedacd', impost: white, ribs: 0 }],
  scraper: false,
  ...more,
})
// From No. 8 at the west end.
const elmHouses: House[] = [
  home('enamel:#e2e0d7'),
  home('enamel:#28374d', { wall: 'gault:#c8c2ae' }),
  home('enamel:#1d2023'),
  home('enamel:#8f979a'),
  home('matte:#8a5a34'),
  home('enamel:#dfddd3'),
  home('enamel:#3d5b50'),
  home('enamel:#252a30'),
]
const elmPots = [
  [red, red, red],
  [red, red, red],
  [buff, buff, buff],
  [red, red, red],
  [red, red],
  [red, red],
  [buff, red],
]

export function elmTerrace(k: Kit, site: Feature) {
  onFront(k, site, 7, (w, base, grade) => {
    const deep = 6.57
    elmHouses.forEach((house, i) => {
      const l = i * plot,
        r = i === 7 ? w : l + plot,
        y = grade((l + r) / 2, 0.4)
      const look: Look = {
        ...elmLook,
        top: elmLook.top + y,
        upper: [elmLook.upper[0] + y, elmLook.upper[1] + y, elmLook.upper[2]],
        lower: [elmLook.lower[0] + y, elmLook.lower[1] + y, elmLook.lower[2]],
        spring: elmLook.spring + y,
      }
      front(k, l, 0, { ...house, w: r - l }, look, base, () => y + elmLook.step)
      const section: Section = [
        [0, y + 4.8],
        [3.2, y + 6.02],
        [deep, y + 4.85],
      ]
      roof(k, { l, r, L: l, R: r, dl: deep, dr: deep }, section, [i ? gault : mixed, i === 7 ? clean : gault], {
        from: base,
      })
      ridgeTiles(k, l, r, 3.2, y + 6.02)
      gutter(k, l, r, 0, y + 4.8)
      brick(
        k,
        [r, -deep],
        [l, -deep],
        base,
        y + 4.85,
        gault,
        [opening(1.2, 0.85, y + 3.1, y + 4.4, 0.1), opening(2.7, 0.9, y + 0.9, y + 2.2, 0.1)],
        (o) => plainLight(k, o)
      )
      if (i < 7) chimney(k, r, 3.3, [0.74, 1.05], y + 5.2, y + 7.3, elmPots[i], i === 2 ? mixed : gault, 0.6)
      if (i % 2 === 0) downpipe(k, r - 0.06, 0, y + 0.03, y + 4.7)
    })
    // Climbing roses and a vine round the doors of the second and third houses.
    for (const [seed, u, y] of [
      [4, 2 * plot, grade(2 * plot, 0.4)],
      [7, 3 * plot, grade(3 * plot, 0.4)],
    ])
      wallIvy(
        k,
        seed,
        (
          [
            [0.02, 0.1],
            [0.42, 0.1],
            [0.36, 1.7],
            [0.6, 2.5],
            [1.75, 2.66],
            [1.9, 3.05],
            [0.7, 3.45],
            [0.1, 4],
            [-0.55, 3.5],
            [-0.3, 2.6],
            [-0.12, 1.4],
          ] as Vec2[]
        ).map(([x, v]): Vec2 => [u + x, y + v]),
        '#6f9148',
        { each: 4, size: 0.36, close: false, out: () => 0.03 }
      )
    chimney(k, 0.36, 3.3, [0.66, 1.05], 5, grade(1, 0.4) + 7.25, [red, red], mixed, 0.6)
    chimney(k, w - 0.36, 3.3, [0.66, 1.05], 5, grade(w - 1, 0.4) + 7.3, [red, red], gault, 0.6)
    // Wings behind: low at the west end, a second range over the rest.
    const wings: [number, number, number, number, number][] = [
      [0, 9.52, 11.42, 5.0, 3.75],
      [12.42, w, 10.53, 5.55, 4.5],
    ]
    for (const [l, r, far, high, eaves] of wings) {
      const y = grade((l + r) / 2, 0.4),
        crest = l ? 8 : 6.6,
        n = Math.round((r - l) / plot)
      const holes = Array.from({ length: n }, (_, i) => {
        const x = ((i + 0.5) * (r - l)) / n
        return [
          opening(x - 0.8, 0.85, y + 0.95, y + 2.1, 0.1),
          opening(x + 0.7, 0.84, y + 0.1, y + 2.1, 0.1),
          ...(l ? [opening(x, 0.85, y + 3, y + 4.2, 0.1)] : []),
        ]
      }).flat()
      brick(k, [r, -far], [l, -far], base, y + eaves, 'stock:#cbc4ad', holes, (o) => {
        if (o.sill > y + 0.5) return plainLight(k, o)
        k.box(o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill, 0.05, '#55635b')
        panel(k, o.x, o.head - 0.5, -0.06, o.w - 0.26, 0.7, 'glass:#39434b')
      })
      const line: Vec2[] = [
        [deep - 0.05, y + (l ? 4.86 : 5)],
        [crest, y + high],
        [far, y + eaves],
      ]
      for (let i = 1; i < 3; i++) {
        const [[d, a], [e, b]] = [line[i - 1], line[i]],
          over = i === 2 ? 0.14 : 0
        slope(
          k,
          slates,
          [l - 0.08, a, -d],
          [r + 0.08, a, -d],
          [r + 0.08, b - over * 0.5, -e - over],
          [l - 0.08, b - over * 0.5, -e - over]
        )
      }
      const cheek = line.map(([d, h]): Vec2 => [d - deep, h - 0.04])
      cheek[0][0] = 0
      gable(k, [r, -deep], [r, -far], base, cheek, l ? clean : gault)
      gable(
        k,
        [l, -far],
        [l, -deep],
        base,
        cheek.map(([d, h]): Vec2 => [far - deep - d, h]).reverse(),
        l ? gault : mixed
      )
    }
  })
  return true
}

// Orchard Court, six houses of the later twentieth century. The architect and date were not found.
// https://www.geograph.org.uk/photo/6606538 (17 September 2020), the east end from the footpath
// https://www.geograph.org.uk/photo/6516125 (23 June 2020), the west end
// https://www.geograph.org.uk/photo/710715 (22 February 2008), the west gable
// Heights follow the 2022 survey. The openings between the seen parts are estimates.
const pale = 'stock:#eceeea',
  brown = '#3f2d28',
  grey = 'slate:#74777c'
/** Dark framed casement of two lights. */
function casement(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (sill + head) / 2
  panel(k, x, y, 0.02 - depth, w, h, 'glass:#3a4a54', 1, 0.8)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.035), y, 0.04 - depth, 0.07, h, 0.08, brown)
    k.box(x, y + s * (h / 2 - 0.035), 0.04 - depth, w - 0.14, 0.07, 0.08, brown)
  }
  if (w > 0.8) k.box(x, y, 0.04 - depth, 0.07, h - 0.14, 0.08, brown)
  k.box(x, sill - 0.03, 0.02 - depth / 2, w + 0.06, 0.06, depth + 0.1, 'stock:#d3d3cb')
}
/** Boarded door in a timber frame. */
function boarded(k: Kit, o: Opening, tint: string) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2
  k.box(x, y, -depth, w, head - sill, 0.05, tint)
  const n = 6
  for (let i = 1; i < n; i++)
    panel(k, x + (i / n - 0.5) * w, y, 0.028 - depth, 0.012, head - sill - 0.1, '#3a2f27')
  for (const s of both) k.box(x + s * (w / 2 - 0.03), y, 0.03 - depth, 0.06, head - sill, 0.09, 'matte:#a77a4c')
  k.box(x, head - 0.03, 0.03 - depth, w - 0.12, 0.06, 0.09, 'matte:#a77a4c')
}

/** Dormer rising from the wall face under a tiled lean-to, in the frame of its wall. */
function eavesDormer(k: Kit, x: number, w: number, from: number, top: number, back: number, crest: number) {
  const z = 0.02
  k.box(x, (from + top) / 2, z - 0.05, w, top - from, 0.1, brown)
  const n = Math.round(w / 0.75)
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * (w - 0.1)
    panel(
      k,
      u,
      (from + top) / 2 + 0.02,
      z + 0.006,
      (w - 0.1) / n - 0.1,
      top - from - 0.2,
      'glass:#4c5d68',
      1,
      0.8
    )
    k.box(u, from + 0.05, z + 0.03, (w - 0.1) / n - 0.06, 0.07, 0.05, brown)
  }
  const [l, r] = [x - w / 2, x + w / 2]
  // Tiled cheeks, then the roof that runs up into the slope behind.
  // They stand 1.5 cm outside the frame, so that the two never share a plane.
  const [p, q] = [l - 0.015, r + 0.015]
  k.tri([p, from, -back * 0.12], [p, top, 0], [p, crest - 0.06, -back], grey)
  k.tri([p, from, -back * 0.12], [p, from, 0], [p, top, 0], grey)
  k.tri([q, from, -back * 0.12], [q, crest - 0.06, -back], [q, top, 0], grey)
  k.tri([q, from, -back * 0.12], [q, top, 0], [q, from, 0], grey)
  const drop = ((crest - top) / back) * 0.3
  slope(
    k,
    grey,
    [l - 0.14, top - drop + 0.05, 0.3],
    [r + 0.14, top - drop + 0.05, 0.3],
    [r + 0.14, crest + 0.03, -back],
    [l - 0.14, crest + 0.03, -back]
  )
  k.box(x, top - drop - 0.01, 0.29, w + 0.3, 0.12, 0.05, brown)
  k.box(x, top - drop - 0.05, 0.15, w + 0.24, 0.03, 0.28, brown)
  k.rod(l - 0.16, top - drop + 0.04, 0.35, r + 0.16, top - drop + 0.04, 0.35, 0.05, 'metal:#2f2c2a', 6)
}

/** Lean-to canopy of small slates on brackets over a door. */
function canopy(k: Kit, x: number, y: number, w: number) {
  slope(
    k,
    'slate:#6f6c6b',
    [x - w / 2, y - 0.02, 0.72],
    [x + w / 2, y - 0.02, 0.72],
    [x + w / 2, y + 0.42, 0.02],
    [x - w / 2, y + 0.42, 0.02]
  )
  k.box(x, y - 0.05, 0.7, w, 0.08, 0.05, brown)
  k.box(x, y - 0.06, 0.36, w - 0.06, 0.03, 0.66, '#5a4a40')
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.06), y + 0.02, 0.36, 0.06, 0.08, 0.7, brown)
    k.rod(x + s * (w / 2 - 0.06), y - 0.5, 0.03, x + s * (w / 2 - 0.06), y - 0.05, 0.6, 0.026, brown, 5)
  }
}
/** Virginia creeper within a stretch of the wall. Its edges fray out. */
function creeperWall(k: Kit, l: number, r: number, low: number, high: number, seed: number) {
  const n = Math.max(3, Math.round((r - l) / 1.1))
  const edge = (y: number, by: number, i: number) => y + by * (((i * 0.61803 + seed) % 1) - 0.5)
  const line: Vec2[] = [
    ...Array.from({ length: n + 1 }, (_, i): Vec2 => [l + (i * (r - l)) / n, edge(low, 0.6, i)]),
    ...Array.from({ length: n + 1 }, (_, i): Vec2 => [r - (i * (r - l)) / n, edge(high, 0.7, i + 5)]),
  ]
  wallIvy(k, Math.round(seed * 100), line, '#6a9444', { each: 3, size: 0.4 })
}

export function orchardCourt(k: Kit, site: Feature) {
  // Party lines from the west end, with the ridge of each stretch.
  const lines = [0, 7.6, 15.2, 22.8, 26, 30.3, 35.6, 37.9, 45.38],
    stretches: [l: number, r: number, ridge: number, south: number, north: number][] = [
      [0, 26, 6.95, 4.45, 4.6],
      [26, 35.6, 7.4, 4.95, 5],
      [35.6, 45.38, 6.3, 4.15, 4.3],
    ]
  onFront(k, site, 3, (w, base, grade) => {
    const y = grade(w / 2, 0.4),
      depth = (u: number) => 7.6 - (0.36 * u) / w
    const doors: [number, string][] = [
      [2.2, 'matte:#4b2f2b'],
      [6.6, 'matte:#4b2f2b'],
      [17.4, 'enamel:#2f6a78'],
      [24.6, 'matte:#93765a'],
      [31.8, 'matte:#8b7a68'],
      [35, 'matte:#24221f'],
      [43.6, 'matte:#24221f'],
    ]
    const dormers: [number, number][] = [
      [12.2, 1.55],
      [15.8, 1.55],
      [20.4, 1.55],
      [28.2, 1.7],
      [33.4, 1.7],
      [38.6, 1.6],
      [42.6, 1.6],
    ]
    const upper: [number, number][] = [
      [1.9, 1],
      [4.1, 1],
      [6.9, 1],
    ]
    for (const [l, r, ridge, south, north] of stretches) {
      const holes: (Opening & { tint?: string })[] = [
        ...doors
          .filter(([x]) => x > l && x < r)
          .map(([x, tint]) => ({ ...opening(x - l, 0.94, y + 0.1, y + 2.1, 0.12), tint })),
        ...upper.filter(([x]) => x > l && x < r).map(([x, a]) => opening(x - l, a, y + 2.95, y + 4.1, 0.1)),
        ...(l ? [] : [4.3, 9.4].map((x) => opening(x - l, 1.1, y + 0.95, y + 2.05, 0.1))),
      ]
      brick(
        k,
        [l, 0],
        [r, 0],
        base,
        y + south,
        pale,
        holes,
        (o) => {
          const { tint } = o as Opening & { tint?: string }
          if (tint) boarded(k, o, tint)
          else casement(k, o)
        },
        pale
      )
      const [dl, dr] = [depth(l), depth(r)],
        mid = 3.85
      roof(
        k,
        { l, r, L: l, R: r, dl, dr },
        [
          [0, y + south, grey],
          [mid, y + ridge, grey],
          [dl, y + north],
        ].map(([a, b, c], i) => (i === 2 ? [dr, b, c] : [a, b, c])) as Section,
        pale,
        { from: base, near: 0.24, rear: 0.24 }
      )
      ridgeTiles(k, l, r, mid, y + ridge, 'slate:#5d6066')
      for (const [z, h] of [
        [0.26, south],
        [-depth(l) - 0.26, north],
      ])
        k.rod(l, y + h - 0.12, z, r, y + h - 0.12, z, 0.06, 'metal:#2f2c2a', 6)
      k.box((l + r) / 2, y + south - 0.16, 0.12, r - l, 0.1, 0.22, brown)
      for (const [x, a] of dormers) {
        if (x < l || x > r) continue
        const at = (d: number) => y + south + ((ridge - south) * d) / mid
        eavesDormer(k, x, a, y + south - 0.35, y + south + 0.95, 2.1, at(2.1))
      }
      // North side towards Elm Street.
      const n = Math.max(1, Math.round((r - l) / 7.6)),
        step = (r - l) / n
      brick(
        k,
        [r, -dr],
        [l, -dl],
        base,
        y + north,
        pale,
        Array.from({ length: n }, (_, i) => [
          opening((i + 0.25) * step, 0.94, y + 0.12, y + 2.12, 0.12),
          opening((i + 0.62) * step, 1.7, y + 0.95, y + 2.1, 0.1),
          opening((i + 0.3) * step, 1.1, y + 3.05, y + 4.1, 0.1),
        ]).flat(),
        (o) => (o.sill < y + 0.5 ? boarded(k, o, 'enamel:#3d2f2b') : casement(k, o)),
        pale
      )
      for (let i = 0; i < n; i++) {
        const x = r - (i + 0.68) * step
        k.at(x, 0, -dr, Math.PI, () => {
          const at = (d: number) => y + north + ((ridge - north) * d) / (depth(x) - mid)
          eavesDormer(k, 0, 1.7, y + north - 0.3, y + north + 0.95, 2, at(2))
        })
      }
    }
    for (const x of [8.9, 16.3, 25.8, 35.4, 40.8]) downpipe(k, x, 0, y + 0.03, y + 4.2, 'metal:#2f2c2a')
    canopy(k, 2.4, y + 2.28, 1.9)
    canopy(k, 6.4, y + 2.28, 1.9)
    // Creeper over the middle of the front.
    creeperWall(k, 9.8, 16.6, y + 0.2, y + 4.4, 0.2)
    creeperWall(k, 18.4, 23.6, y + 0.4, y + 4.5, 0.6)
    creeperWall(k, 26.6, 30.6, y + 0.3, y + 4.7, 0.9)
    // Green steel railing of the yard before the western doors, on a low buff wall.
    const { l, r, out, high } = courtYard,
      green = 'metal:#3f8d80'
    const rail = (a: Vec2, b: Vec2, gate = false) =>
      wall(k, a, b, (d) => {
        const foot = gate ? 0.06 : 0.42
        if (!gate) k.box(0, y + 0.18, 0, d, 0.5, 0.22, 'stock:#cfcdc0')
        const m = Math.round(d / 0.14)
        for (let i = 0; i <= m; i++)
          k.box((i / m - 0.5) * d, y + (foot + high) / 2, 0, 0.03, high - foot, 0.03, green)
        for (const v of [foot + 0.08, high - 0.1]) k.box(0, y + v, 0, d, 0.05, 0.045, green)
      })
    rail([l, 0], [l, out])
    rail([l, out], [4.7, out])
    // Both leaves of its gate stand open towards the wall.
    for (const u of [4.7, 7.1]) rail([u, out], [u, 0.12], true)
    rail([7.1, out], [r, out])
    rail([r, out], [r, 0])
    k.box(lines[1], y + 0.6, out / 2, 0.16, 1.2, out - 0.1, 'stock:#cfcdc0')
  })
  return true
}

// 16a Orchard Street stands behind a high wall. Seen from Clarendon Street only.
// https://www.geograph.org.uk/photo/5513925 (27 August 2017)
export function orchardLodge(k: Kit, site: Feature) {
  onFront(k, site, 3, (w, base, grade) => {
    // This wall looks away from the path. The west wing is lower than the house.
    const y = grade(w / 2, 0.4),
      deep = 4.11,
      house = 5.4
    const buffBrick = 'stock:#d2cfc2',
      light = (o: Opening) => {
        if (o.sill > y + 0.5) return plainLight(k, o)
        k.box(o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill, 0.05, 'enamel:#46574f')
      }
    // The left end of this wall is the west end.
    const split = w - house,
      low = y + 2.75,
      high = y + 4.35
    brick(
      k,
      [0, 0],
      [split, 0],
      base,
      low,
      buffBrick,
      [opening(1.7, 1.1, y + 1, y + 2.1, 0.1), opening(4.4, 0.9, y + 0.1, y + 2.1, 0.1)],
      light
    )
    brick(
      k,
      [split, 0],
      [w, 0],
      base,
      high,
      buffBrick,
      [
        opening(1.4, 0.9, y + 1, y + 2.1, 0.1),
        opening(3.9, 0.9, y + 3, y + 4, 0.1),
        opening(1.4, 0.9, y + 3, y + 4, 0.1),
      ],
      light
    )
    brick(k, [w, 0], [w, -deep], base, high, buffBrick, [opening(2, 0.8, y + 3, y + 3.9, 0.1)], light)
    brick(
      k,
      [w, -deep],
      [split, -deep],
      base,
      high,
      buffBrick,
      [opening(2.7, 0.9, y + 3.05, y + 3.95, 0.1)],
      light
    )
    brick(
      k,
      [split, -deep],
      [0, -deep],
      base,
      low,
      buffBrick,
      [opening(1.4, 0.9, y + 0.1, y + 2.1, 0.1), opening(3.9, 0.9, y + 1.2, y + 2.05, 0.1)],
      light
    )
    brick(k, [0, -deep], [0, 0], base, low, buffBrick, [opening(2.05, 0.9, y + 1.5, y + 2.2, 0.1)], light)
    // Upper part of the house above the wing.
    brick(
      k,
      [split, -deep],
      [split, 0],
      low - 0.2,
      high,
      buffBrick,
      [opening(2.7, 0.7, y + 3.75, y + 4.15, 0.08)],
      light
    )
    const o = 0.22,
      ridgeY = y + 5.85
    const rim: Point[] = [
      [split - o, high - 0.05, o],
      [w + o, high - 0.05, o],
      [w + o, high - 0.05, -deep - o],
      [split - o, high - 0.05, -deep - o],
    ]
    const [a, b]: Point[] = [
      [split + 2.1, ridgeY, -deep / 2],
      [w - 2.1, ridgeY, -deep / 2],
    ]
    slope(k, slates, rim[0], rim[1], b, a)
    slope(k, slates, rim[1], rim[2], b)
    slope(k, slates, rim[2], rim[3], a, b)
    slope(k, slates, rim[3], rim[0], a)
    for (const [p, q] of [
      [rim[0], a],
      [rim[1], b],
      [rim[2], b],
      [rim[3], a],
      [a, b],
    ])
      k.rod(p[0], p[1] + 0.02, p[2], q[0], q[1] + 0.02, q[2], 0.07, 'slate:#74777c', 6)
    // The wing has a hip at its west end and dies into the house wall.
    const crest: Point = [2.05, y + 4, -deep / 2],
      foot: Point = [split, y + 4, -deep / 2]
    const [p, q, s, t]: Point[] = [
      [-o, low - 0.05, o],
      [split, low - 0.05, o],
      [split, low - 0.05, -deep - o],
      [-o, low - 0.05, -deep - o],
    ]
    slope(k, slates, p, q, foot, crest)
    slope(k, slates, s, t, crest, foot)
    slope(k, slates, t, p, crest)
    for (const v of [p, t])
      k.rod(v[0], v[1] + 0.02, v[2], crest[0], crest[1] + 0.02, crest[2], 0.07, 'slate:#74777c', 6)
    k.rod(crest[0], crest[1] + 0.02, crest[2], foot[0], foot[1] + 0.02, foot[2], 0.07, 'slate:#74777c', 6)
    for (const [l, r, h] of [
      [-o, split, low],
      [split - o, w + o, high],
    ])
      for (const z of [o + 0.03, -deep - o - 0.03])
        k.rod(l, h - 0.06, z, r, h - 0.06, z, 0.05, 'metal:#2c2b29', 6)
  })
  return true
}
