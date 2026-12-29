import type { Feature, Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { clump, foliage, leafCard } from '../plants'
import { bedShrubs, breast, courtBed, goldConifer, spruces, westBay, yews } from '../regional/jesusCourtsPlan'
import { bedShrub, conifer, eggYew } from '../regional/jesusGarden'
import {
  aloft,
  archDoor,
  archHole,
  coat,
  lateHole,
  lateLight,
  lateStone,
  parapetRoof,
  rangeEdge,
  rangeSide,
  type ArchDoor,
  type LateLight,
  type Range,
  type Side,
} from '../regional/jesusRanges'
import {
  along,
  archLine,
  both,
  courtParapet,
  courtPipe,
  courtString,
  courtWorn,
  level,
  moulding,
  sheet,
  wall,
} from '../regional/jesusWork'
import {
  waterArch,
  waterDatum,
  waterRed,
  waterStack,
  waterTower,
  waterTurret,
} from '../regional/waterhouseTower'
import { foldedPane } from './collegeGlazing'
import type { BuildingDetail } from './types'

// North range of Second Court, Jesus College, by Alfred Waterhouse, 1869–70.
// Two tall stair windows with shields break the regular bays. The tower and
// its turret stand over the passage to the gardens.
// https://www.geograph.org.uk/photo/7254897 (Andrew Abbott, 3 June 2022, the court front)
// https://cambridge2000.com/cambridge2000/html/0003/P3190305.html (2000, the whole front)
// https://www.geograph.org.uk/photo/528572 (6 October 2002, the east gable)
// https://www.geograph.org.uk/photo/1041955 (from the south-west)
// The west gable is drawn from its edge in both views. The north front and
// the bays behind the lime tree are estimates.
const range: Range = {
  datum: waterDatum,
  brick: waterRed,
  parapet: 'mixedStock:#b5816b:#755a47:0.92',
  strings: [3.7, 7.23],
  top: 9.54,
  coping: 10.7,
  plinth: [0.26, 0.07, courtWorn],
  tone: lateStone,
}
const base2 = { lights: 2, w: 1.28, jamb: 0.26, panes: [1, 3] as [number, number], rib: 0.5 }
/** The pair of round-headed lights, square on the lower storeys and arched on the top one. */
const pairs = (xs: number[], from = 0, to = 2, more: Partial<LateLight> = {}): LateLight[] =>
  [
    { sill: 0.8, h: 1.55, hood: 'label' as const },
    { sill: 4.02, h: 1.64, hood: 'label' as const, relief: waterArch },
    { sill: 7.44, h: 1.46, hood: 'arch' as const, rise: 0.5, rib: 0.4 },
  ]
    .slice(from, to + 1)
    .flatMap((f) => xs.map((x) => ({ ...base2, ...f, ...more, x })))

const door: ArchDoor = { half: 0.55, spring: 1.72, rise: 0.36, frame: 0.47, square: true, leaf: '#4a3324' }

/** On both staircases the right shield has a red border and bar. The
 * smaller devices are indistinct, but the three dark birds are legible. */
function birds(k: Kit, x: number, bordered: boolean) {
  const dark = '#26201d',
    red = '#a82b20'
  coat(k, x, 5.12, -0.04, 0.6, '#f1ebdb', 'cocks', dark)
  k.at(x, 5.12, 0.034, 0, () => {
    if (bordered) {
      const rim: Vec2[] = [
        [-0.3, 0.33],
        [-0.3, 0.015],
        [-0.24, -0.18],
        [0, -0.36],
        [0.24, -0.18],
        [0.3, 0.015],
        [0.3, 0.33],
        [-0.3, 0.33],
      ]
      moulding(k, [rim.map(([u, v]): Vec2 => [u * 0.82, v * 0.82]), rim], [0, 0], red)
      sheet(k, [-0.26, 0.005, 0.003], [0.26, 0.005, 0.003], [0.26, 0.07, 0.003], [-0.26, 0.07, 0.003], red)
    }
    // Pick out the neck and the raised tail on each of the small charges.
    for (const [u, v] of [
      [-0.138, 0.156],
      [0.138, 0.156],
      [0, -0.108],
    ]) {
      k.tri([u - 0.06, v + 0.055, 0], [u + 0.02, v + 0.025, 0], [u, v + 0.1, 0], dark)
      k.tri([u, v, 0], [u + 0.06, v - 0.035, 0], [u + 0.085, v + 0.075, 0], dark)
    }
  })
}

/** Stair window over two storeys in one stone surround, with a door below and shields between. */
function stairWindow(k: Kit, x: number, base: number, step: number, west: boolean) {
  const [low, high] = stairLights(x)
  archDoor(k, x, base, step, door, lateStone)
  // Alternate long stones continue the bonding of the lights down to the step.
  for (const s of both) {
    const l = x + s * (door.half + door.frame + 0.07) - 0.07
    for (let y = step + 0.17; y < low.sill - 0.4; y += 0.57)
      sheet(
        k,
        [l, y, 0.012],
        [l + 0.14, y, 0.012],
        [l + 0.14, y + 0.27, 0.012],
        [l, y + 0.27, 0.012],
        lateStone
      )
  }
  lateLight(k, low, lateStone)
  lateLight(k, high, waterRed)
  const top = step + door.spring + door.rise + door.frame
  k.box(x, (top + low.sill - 0.13) / 2, -0.05, 2.04, low.sill - 0.13 - top + 0.02, 0.12, lateStone)
  k.box(
    x,
    (low.sill + low.h + 0.3 + high.sill - 0.13) / 2,
    -0.09,
    2.04,
    high.sill - low.sill - low.h - 0.35,
    0.12,
    lateStone
  )
  if (west) coat(k, x - 0.36, 5.12, -0.04, 0.6, '#a02b1f', 'lion', '#f2c563')
  else birds(k, x - 0.36, false)
  birds(k, x + 0.36, true)
  k.box(x, 5.14, -0.01, 0.12, 0.9, 0.08, lateStone)
}
function stairLights(x: number): LateLight[] {
  const more = {
    x,
    lights: 2,
    w: 1.46,
    jamb: 0.29,
    panes: [5, 8] as [number, number],
    leaded: true,
    hood: 'none' as const,
  }
  return [
    { ...more, sill: 2.78, h: 1.6, rib: 0.02, transoms: [0.86] },
    { ...more, sill: 5.78, h: 2.28, rise: 0.42, rib: 0.34, transoms: [1.12], hood: 'arch' },
  ]
}

const flank: Vec2 = [26.4, 0]
function front(k: Kit, site: Feature, a: Vec2, b: Vec2) {
  // The clear lights take up nearly four fifths of the frame in the
  // west bay. Keep the outer widths, sills and crowns fixed.
  const stairs = [6.4, 17.2],
    lights = pairs([2.8, 9.75, 14.05, 20.8, 24.8]).map((o) => ({
      ...o,
      w: 1.4,
      jamb: 0.2,
      h: o.h + 0.06,
      rise: o.rise && 0.38,
    }))
  let holes: ReturnType<typeof archHole>[] = []
  rangeEdge(k, site, waterDatum, a, b, (_w, base, step) => {
    holes = stairs.flatMap((x) => {
      // One opening from the ground to the arch.
      return [{ ...archHole(x, base, step(x), door), high: lateHole(stairLights(x)[1]).high }]
    })
  })
  rangeSide(k, site, range, a, b, {
    lights,
    pipes: [12, 23],
    more: holes,
    breaks: stairs.map((x): Vec2 => [x - 1.12, x + 1.12]),
  })
  rangeEdge(k, site, waterDatum, a, b, (w, base, step) => {
    stairs.forEach((x, i) => stairWindow(k, x, base, step(x), i === 0))
    // Pale curtains behind the sash bars immediately east of the rainpipe.
    // The adjacent upper rooms and the two leaded stairs stay dark.
    for (const s of both) {
      const left = 14.05 + (s < 0 ? -0.68 : 0.08)
      foldedPane(k, left, 4.84, -0.176, 0.6, 1.6, 'glass:#c1b8a2')
      foldedPane(k, left + (s > 0 ? 0.42 : 0), 1.56, -0.176, 0.18, 1.46, 'glass:#bfb8a3')
    }
    // The parapet string and the underside of each arched label have
    // blackened. Keep the outer lip and the window dressings pale.
    const worn = 'portland:#675d50'
    k.box(w / 2, range.top + 0.01, 0.117, w, 0.115, 0.04, worn)
    for (const { x, sill, h, w, rise, jamb } of [...lights, ...stairs.map((x) => stairLights(x)[1])]) {
      if (!rise || !jamb) continue
      const spring = h - rise,
        lip = (g: number) => archLine({ half: w / 2, spring, rise }, spring - 0.05, jamb + g)
      k.at(x, sill, 0, 0, () => moulding(k, [lip(0.08), lip(0)], [0.1, 0.06], worn))
    }
  })
}

/** Gable with a chimney breast that grows out of it. The coping climbs to the stack on both sides. */
function gable(k: Kit, site: Feature, a: Vec2, b: Vec2, west: boolean) {
  rangeEdge(k, site, waterDatum, a, b, (w, base) => {
    const m = w / 2,
      line: Vec2[] = [
        [0, range.coping],
        [1.2, range.coping],
        [m - 1.3, 11.85],
        [m + 1.3, 11.85],
        [w - 1.2, range.coping],
        [w, range.coping],
      ]
    const set: LateLight[] = west
      ? [
          { ...base2, x: w - 1.15, sill: 4.02, h: 1.64, lights: 1, w: 0.56, hood: 'label' },
          { ...base2, x: w - 1.15, sill: 7.44, h: 1.6, lights: 1, w: 0.56, rise: 0.36, hood: 'arch' },
          { ...base2, x: 1.6, sill: 7.44, h: 1.46, rise: 0.5, rib: 0.4 },
        ]
      : []
    wall(k, w, base, level(w, range.top), waterRed, set.map(lateHole))
    for (const o of set) lateLight(k, o, waterRed)
    k.box(m, (base + 0.2) / 2, 0.03, w, 0.2 - base, 0.12, lateStone)
    for (const y of range.strings) courtString(k, w, y, [], { h: 0.11, out: 0.07, tint: lateStone })
    courtParapet(k, w, { from: range.top, top: line, brick: waterRed, low: range.top })
    // The breast draws in under stone weatherings.
    const wide = breast.w
    k.box(m, (base + 6.4) / 2, breast.out - 0.21, wide, 6.4 - base, 0.42, waterRed)
    k.box(m, 8.8, 0.08, wide, 5, 0.26, waterRed)
    for (const s of both) k.box(m + s * (wide / 2 - 0.1), 6.95, 0.17, 0.3, 1.2, 0.36, lateStone, -0.12)
    k.box(m, 6.5, 0.26, wide - 0.4, 0.16, 0.24, lateStone, 0.6)
    for (const s of both)
      k.box(m + s * (wide / 2 + 0.02), 11.1, -0.08, 0.32, 0.95, 0.5, lateStone, 0, 0, s * 0.12)
    k.box(m, 11.5, -0.2, wide - 0.35, 1.6, 0.8, waterRed)
    if (west) bay(k, base)
    else for (const x of [0.5, w - 0.55]) courtPipe(k, x, base, 9.4)
  })
  const c: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    inset = 0.42
  aloft(k, site, waterDatum, () =>
    waterStack(k, c[0] - Math.sin(yaw) * inset, c[1] - Math.cos(yaw) * inset, yaw, 2.05, 0.92, 15)
  )
}

/** Two-storey stone-dressed bay on the west gable, with a brick parapet. */
function bay(k: Kit, base: number) {
  const { from, to, out, high } = westBay
  const faces: [Vec2, Vec2][] = [
    [
      [from, 0],
      [from, out],
    ],
    [
      [from, out],
      [to, out],
    ],
    [
      [to, out],
      [to, 0],
    ],
  ]
  faces.forEach(([a, b], i) =>
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = i === 1 ? 3 : 1,
        light = {
          x: w / 2,
          lights: n,
          w: n === 3 ? 2 : 0.5,
          jamb: 0.2,
          panes: base2.panes,
          rib: 0.42,
          hood: 'none' as const,
        }
      const set: LateLight[] = [
        { ...light, sill: 0.85, h: 1.9 },
        { ...light, sill: 3.75, h: 1.45 },
      ]
      wall(k, w, base, level(w, 5.45), waterRed, set.map(lateHole))
      for (const o of set) lateLight(k, o, lateStone)
      for (const y of [3.2, 5.45]) courtString(k, w, y, [], { h: 0.18, out: 0.09, tint: lateStone })
      k.box(w / 2, 5.85, -0.1, w, 0.66, 0.2, waterRed)
      k.box(w / 2, high - 0.03, -0.09, w + 0.1, 0.1, 0.32, courtWorn)
    })
  )
  k.box((from + to) / 2, 5.7, out / 2, to - from - 0.3, 0.05, out - 0.1, '#7d8286')
}

/** The blue spruces keep long, almost level boughs well above the
 * shoulders of the clipped yews. Shorter sprays droop at their tips. */
function spruce(k: Kit, { at: [x, z], h, reach }: (typeof spruces)[number], seed: number) {
  conifer(k, x, z, h, reach, seed, false, '#819b80')
  const { tints, light = 1 } = foliage('#718d70'),
    rows = Math.floor(h / 0.74)
  rigid(k, k.ground(x, z), () => {
    for (let j = 5; j < rows; j++) {
      const t = j / rows,
        inner = reach * (1 - t) ** 0.85 * 0.5,
        arms = Math.round(11 - 5 * t)
      for (let i = 0; i < arms; i++) {
        const a = j * 2.4 + (i * Math.PI * 2) / arms,
          length = reach * (1 - t * t) * (1.26 + 0.2 * Math.sin(i * 4 + j)) - inner,
          y = h * t + 0.18 * Math.sin(a * 3 + j)
        // Short, tilted side shoots leave gaps between the whorls. A
        // continuous upward-facing fan catches too much light at once.
        for (const side of [-1, 0, 1]) {
          const c = Math.cos(a + side * 0.24),
            s = Math.sin(a + side * 0.24),
            roll = 0.95 * Math.sin(i * 5 + j * 3 + side * 2),
            half = Math.min(0.24, length * 0.18),
            across = half * Math.cos(roll),
            up = half * Math.sin(roll)
          leafCard(
            k,
            (u, v) => {
              const along = side ? 0.26 + 0.62 * v : v,
                r = inner + length * along
              return [
                x + c * r - s * u * across,
                y + length * (along * (0.23 * t - 0.14) - 0.18 * v * Math.abs(side)) + u * up,
                z + s * r + c * u * across,
              ]
            },
            tints[(i + j + side) % tints.length],
            [0.52 * light, 0.92 * light]
          )
        }
      }
    }
  })
}

export default {
  id: 'w161063754',
  name: 'Waterhouse Building, Jesus College',
  partOf: 'w161063724',
  view: [408, -637, 421.5, -661, 7],
  wall: waterRed,
  mass: (k, b) => {
    const p = b.points,
      side = (i: number, s: Side = {}, a = p[i], c = p[(i + 1) % p.length]) => rangeSide(k, b, range, a, c, s)
    const turn = along(p[14], p[0], flank[0]),
      back: Vec2 = [426.4, -659.72]
    front(k, b, p[14], turn)
    waterTower(k, b, [turn, back, p[10], p[11]])
    waterTurret(k, b, 427.35, -659.35, (37.5 * Math.PI) / 180)
    side(5, {
      lights: [
        ...pairs([4, 10.4]),
        ...pairs([1.15, 7.15], 0, 2, { lights: 1, w: 0.56 }).map((o) => (o.rise ? { ...o, rise: 0.34 } : o)),
      ],
      pipes: [2.15, 6.1],
    })
    gable(k, b, p[6], p[8], false)
    gable(k, b, p[13], p[14], true)
    side(12, {
      lights: pairs(Array.from({ length: 7 }, (_, i) => 1.95 + 3.67 * i)),
      pipes: [3.8, 11.1, 18.5, 24.9],
    })
    side(8, { lights: pairs(Array.from({ length: 4 }, (_, i) => 2 + 3.9 * i)), pipes: [3.95, 11.7] })
    aloft(k, b, waterDatum, () => {
      parapetRoof(k, [p[14], p[5], p[9], p[13]], 11.95, { eave: 10.15 })
      parapetRoof(k, [along(p[5], p[6], -2), p[6], p[8], p[9]], 11.95, { eave: 10.15 })
      // Stacks stand across the ridge, each with a row of pale pots.
      for (const [x, z, size, deep, top] of [
        [408.3, -668.95, 0.95, 2, 14.9],
        [418.9, -666.1, 0.95, 3, 15],
        [422.3, -666.3, 0.95, 1.5, 16],
        [431, -663, 0.95, 2, 15],
      ])
        waterStack(k, x, z, -0.262, size, deep, top)
    })
    if (k.scope !== 'building') {
      terrain(k, () => {
        yews.forEach(({ at, w, h, lean }, i) => eggYew(k, ...at, w, h, lean, 5 + 6 * i))
        spruces.forEach((tree, i) => spruce(k, tree, 3 + 5 * i))
        conifer(k, ...goldConifer.at, goldConifer.h, goldConifer.reach, 4, true, '#c7b434')
        bedShrubs.forEach(({ at, w, h }, i) => bedShrub(k, ...at, w, h, i * 3 + (i % 2) * 2))
        // Continuous low green foliage and a few short lavender spikes.
        for (let i = 0; i < 23; i++) {
          const [x, z] = courtBed(0.32 + 0.23 * i, 1.15 + 0.26 * Math.sin(i * 2.4)),
            tall = 0.28 + 0.31 * Math.sin(i * 0.72) ** 2
          rigid(k, k.ground(x, z), () => {
            clump(k, [x, 0, z], tall, 0.82, i % 3 ? '#86904f' : '#737f53', { seed: i, cards: 9 })
            if (i < 7 || i === 18 || i === 19)
              clump(k, [x, 0, z + 0.19], 0.23 + 0.05 * (i % 3), 0.48, '#767187', {
                seed: i + 8,
                cards: 5,
                spikes: true,
              })
          })
        }
      })
    }
    return true
  },
} satisfies BuildingDetail
