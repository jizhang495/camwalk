import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import { inFront, ridge, type Gap } from './romseyLandmarkParts'
import { letters } from './romseyShopParts'
import {
  blind,
  curtain,
  dark,
  deeper,
  door,
  downpipe,
  eaves,
  groundAt,
  lights,
  louvres,
  roofs,
  sidesOf,
  white,
  type Body,
  type Eaves,
  type Opening,
  type Side,
} from './seymourParts'
import { airUnit, health, inset } from './seymourPlan'

// Brookfields Health Centre: one storey of red brick under broad tiled slopes that hide a flat
// middle. Sources and estimates are in blocks/w132833291.ts.
const brick: Coat = { ...coat('brick:#9a6650'), scale: 1.2 },
  tiles = coat('concrete:#5f574e'),
  mossy = coat('concrete:#504a2b'),
  hipTile = '#7a7063',
  foot = -0.75
const line: Eaves = { board: white, gutter: '', soffit: '#d8d6cd', over: inset, high: 0.2 }
const eave = 2.55,
  head = 2.32,
  pitch = 0.43,
  level = 2.85,
  rise = (deep: number) => eave + pitch * deep
/** Slope down from the crest to the flat roof behind it. */
const back = (crest: number, wide: number) => (rise(crest) - level) / (wide - crest)

const W = 19.9,
  E = 25.22,
  S = 22.2,
  N = 41.84,
  P = { w: -10.23, e: 5.92, s: 38.77, n: 55.65 }

/** Window that starts under the white board. Low sills give the tall ones of the front. */
const tall = (at: number, w: number, i = 0, sill = 0.32): Opening => ({
  at,
  y: sill,
  w,
  h: head - sill,
  deep: 0.09,
  sill: sill > 0.5 ? '#dedcd4' : undefined,
  fit: lights(w > 1.25 ? 2 : 1, sill > 0.5 ? undefined : 0.62, [dark, blind, curtain, dark][i % 4]),
})
const glassDoor = (at: number, w = 1.05): Opening => ({
  at,
  y: -0.02,
  w,
  h: head + 0.02,
  deep: 0.12,
  fit: door({ leaves: w > 1.4 ? 2 : 1, high: 2.1 }),
})
/** Sliding doors between two fixed panes, with rails at three heights. */
function sliding(k: Kit, o: Gap) {
  const z = -(o.deep ?? 0.1),
    l = o.x - o.w / 2,
    silver = '#e3e4e2'
  k.box(o.x, o.y + o.h / 2, z, o.w, o.h, 0.02, 'glass:#46535a')
  const posts = [0.03, 0.56, 1.32, 1.4, 2.12, 2.3, o.w - 0.05]
  for (const p of posts) k.box(l + p, o.y + o.h / 2, z + 0.05, 0.07, o.h, 0.08, silver)
  for (const [y, h] of [
    [0.05, 0.12],
    [o.h - 0.04, 0.1],
  ])
    k.box(o.x, o.y + y, z + 0.05, o.w, h, 0.09, silver)
  for (const [a, b] of [
    [0.03, 0.56],
    [2.3, o.w - 0.05],
  ])
    k.box(l + (a + b) / 2, o.y + 1.02, z + 0.05, b - a, 0.07, 0.06, silver)
  k.box(l + 0.98, o.y + 1.5, z + 0.03, 0.24, 0.34, 0.01, '#e8ebe8')
  k.box(l + 1.8, o.y + 1.55, z + 0.03, 0.3, 0.4, 0.01, '#dfe6ea')
}
/** Lamp on a bracket. */
const lamp = (k: Kit, x: number) => {
  k.box(x, 1.98, 0.09, 0.16, 0.1, 0.18, '#3a332c')
  k.box(x, 1.86, 0.1, 0.13, 0.15, 0.13, '#d8d3bd')
}
const blue = '#1c62b4'

export function paintBrookfieldsCentre(k: Kit, site: Feature) {
  const side = sidesOf(site)
  inFront(k, health, () => {
    const i = inset
    const wall = (
      face: Side,
      at: number,
      span: Vec2,
      gaps: Opening[],
      more?: (x: (place: number) => number, w: number) => void
    ) => side(k, face, at, span, { foot, top: eave - 0.1, coat: brick, gaps }, more)

    // Front of the medical practice, to the turning place.
    wall(
      'n',
      N - i,
      [P.e - i, E - i],
      [
        { at: 18.93, y: -0.02, w: 3.25, h: head + 0.02, deep: 0.16, fit: sliding },
        tall(15.72, 1.2, 0),
        tall(12.12, 0.9, 3),
        tall(9.45, 0.92, 1),
        tall(7.35, 0.85, 0),
      ],
      (x) => {
        downpipe(k, x(14.35), foot, eave, white, i)
        for (const p of [22.75, 13.75]) lamp(k, x(p))
        // Practice board and notices of 2017, without the words that cannot be read.
        k.box(x(20.95), 1.62, 0.02, 0.62, 0.86, 0.03, blue)
        for (const y of [1.88, 1.74, 1.5, 1.36]) k.box(x(20.95), y, 0.038, 0.46, 0.045, 0.008, '#e8eef4')
        k.box(x(20.9), 0.98, 0.02, 0.34, 0.26, 0.02, '#e9e9e4')
        k.box(x(16.8), 1.42, 0.02, 0.42, 0.34, 0.02, '#ecebe6')
        k.box(x(16.98), 1.9, 0.02, 0.18, 0.3, 0.02, '#25466f')
        k.box(x(16.62), 1.9, 0.02, 0.18, 0.34, 0.02, '#e5dfae')
        k.box(x(24.05), 1.78, 0.03, 0.34, 0.3, 0.06, '#3b2c25')
      }
    )
    // Dental department in the north pavilion.
    wall(
      'e',
      P.e - i,
      [N - i, P.n - i],
      [
        tall(42.72, 1.55, 0),
        tall(45.43, 1.15, 1, 0.98),
        tall(47.78, 1.15, 2, 0.98),
        { at: 49.98, y: -0.02, w: 1.4, h: head + 0.02, deep: 0.12, fit: dental },
        tall(52.95, 1.85, 0, 0.98),
      ],
      (x) => {
        k.box(x(51.35), 1.72, 0.02, 1.22, 0.6, 0.03, '#eef0ee')
        letters(k, 'Dental Department', [x(51.35), 1.57, 0.042], [1.2, 0.26], [blue, '#ffffff'], {
          weight: 700,
          height: 0.5,
        })
        k.box(x(54.42), 1.66, 0.02, 0.26, 0.32, 0.02, '#e7e2ba')
        k.box(x(54.95), 1.66, 0.02, 0.62, 0.42, 0.02, blue)
        k.box(x(54.95), 1.8, 0.03, 0.6, 0.12, 0.012, '#e9edf0')
        // White waste pipe along the wall.
        k.rod(x(49), foot, 0.07, x(49), eave - 0.14, 0.07, 0.045, white, 6)
        k.rod(x(47.1), 0.55, 0.07, x(49), 0.5, 0.07, 0.045, white, 6)
      }
    )
    // Side to Seymour Street, behind the hedge.
    const louvre = (at: number, w: number, y: number, h: number): Opening => ({
      at,
      y,
      w,
      h,
      deep: 0.07,
      fit: louvres(),
    })
    wall(
      'e',
      E - i,
      [S + i, N - i],
      [
        louvre(N - i - 1.45, 0.65, 0, head),
        louvre(N - i - 2.36, 0.5, 1.72, 0.5),
        louvre(N - i - 4.62, 0.6, 0, head),
        tall(N - i - 7, 1.2, 2),
        tall(N - i - 9.15, 1, 0),
        tall(N - i - 11.8, 1.85, 2),
        tall(N - i - 14.6, 1, 3),
        tall(N - i - 17.2, 1.85, 1),
      ],
      (x) => {
        downpipe(k, x(N - i - 0.45), foot, eave, white, i)
        lamp(k, x(N - i - 6))
      }
    )
    // The other sides cannot be seen in any photograph. They repeat the windows of the front.
    wall('s', S + i, [W - i, E - i], [tall(22.4, 1.2, 1)])
    wall(
      'e',
      W - i,
      [i, S + i],
      [2.4, 5.8, 9.2, 12.6, 16, 19.4].map((d, n) => tall(d, n % 3 ? 1.15 : 1.85, n, 0.98))
    )
    wall(
      's',
      i,
      [i, W - i],
      [...[2.6, 5.9, 13.2, 16.9].map((u, n) => tall(u, 1.85, n + 1, 0.98)), glassDoor(9.6, 1.6)]
    )
    wall(
      'w',
      i,
      [i, P.s + i],
      [
        ...[3, 6.6, 10.2, 13.8, 21, 24.6, 28.2, 31.8, 35.4].map((d, n) =>
          tall(d, n % 2 ? 1.15 : 1.85, n, 0.98)
        ),
        glassDoor(17.4),
      ],
      (x) => {
        for (const d of [12, 27]) downpipe(k, x(d), foot, eave, white, i)
      }
    )
    wall(
      's',
      P.s + i,
      [P.w + i, i],
      [-7.8, -4.8, -1.8].map((u, n) => tall(u, 1.15, n, 0.98))
    )
    wall(
      'w',
      P.w + i,
      [P.s + i, P.n - i],
      [41.2, 44.6, 48, 51.4, 54].map((d, n) => tall(d, n === 4 ? 0.7 : 1.15, n + 1, 0.98))
    )
    wall(
      'n',
      P.n - i,
      [P.w + i, P.e - i],
      [...[-7.8, -4.6, 0.6, 3.6].map((u, n) => tall(u, 1.5, n, 0.98)), glassDoor(-2)]
    )

    // Slopes round the flat roofs. Every band rises from the board to a crest and falls again.
    const plain = [eave, pitch] as [number, number]
    const strip = (at: Side, u: Vec2, d: Vec2, crest: number): Body => {
      const wide = at === 'w' || at === 'e' ? u[1] - u[0] : d[1] - d[0]
      const far = { s: 'n', n: 's', e: 'w', w: 'e' }[at] as Side
      return { u, d, slopes: { s: plain, n: plain, e: plain, w: plain, [far]: [level, back(crest, wide)] } }
    }
    const wing = strip('e', [15.4, E], [S, N], 5.75)
    wing.slopes.e = [eave, pitch, mossy]
    const grey = coat('felt:#7d7d7b')
    roofs(
      k,
      [
        strip('w', [0, 4.9], [0, N], 3),
        strip('n', [0, E], [36.9, N], 3),
        strip('s', [0, W], [0, 8.6], 4.95),
        strip('e', [15, W], [0, 27], 2.85),
        wing,
        strip('e', [2.5, P.e], [P.s, P.n], 2.2),
        strip('w', [P.w, P.w + 3.4], [P.s, P.n], 2.2),
        strip('n', [P.w, P.e], [P.n - 3.4, P.n], 2.2),
        strip('s', [P.w, P.e], [P.s, P.s + 3.4], 2.2),
        { u: [1, W - 1], d: [1, N - 1], slopes: {}, flat: [level + 0.02, grey] },
        { u: [P.w + 1, P.e - 1], d: [P.s + 1, P.n - 1], slopes: {}, flat: [level + 0.02, grey] },
      ],
      tiles
    )
    const hip = (u: number, d: number, su: number, sd: number, deep: number) =>
      ridge(
        k,
        [u + su * 0.1, d + sd * 0.1, eave + 0.03],
        [u + su * deep, d + sd * deep, rise(deep)],
        hipTile,
        0.08
      )
    hip(0, 0, 1, 1, 3)
    hip(W, 0, -1, 1, 2.85)
    hip(E, S, -1, 1, 5.75)
    hip(E, N, -1, -1, 5.75)
    hip(P.e, P.n, -1, -1, 2.2)
    hip(P.w, P.n, 1, -1, 2.2)
    hip(P.w, P.s, 1, 1, 2.2)
    const crest = (a: Vec2, b: Vec2, deep: number) =>
      ridge(k, [...a, rise(deep)], [...b, rise(deep)], hipTile, 0.08)
    crest([3, 6.6], [3, N - 3], 3)
    crest([4.95, 4.95], [W - 4.95, 4.95], 4.95)
    crest([W - 2.85, 6.7], [W - 2.85, 24.9], 2.85)
    crest([3, N - 3], [17.1, N - 3], 3)
    crest([E - 5.75, S + 5.75], [E - 5.75, N - 5.75], 5.75)
    crest([P.w + 2.2, P.s + 2.2], [P.w + 2.2, P.n - 2.2], 2.2)
    crest([P.w + 2.2, P.n - 2.2], [P.e - 2.2, P.n - 2.2], 2.2)
    crest([P.e - 2.2, P.n - 2.2], [P.e - 2.2, 39.8], 2.2)
    crest([P.w + 2.2, P.s + 2.2], [2.1, P.s + 2.2], 2.2)

    for (const [face, at, span] of [
      ['s', 0, [0, W]],
      ['e', W, [0, S]],
      ['s', S, [W, E]],
      ['e', E, [S, N]],
      ['n', N, [P.e, E]],
      ['e', P.e, [N, P.n]],
      ['n', P.n, [P.w, P.e]],
      ['w', P.w, [P.s, P.n]],
      ['s', P.s, [P.w, 0]],
      ['w', 0, [0, P.s]],
    ] as [Side, number, Vec2][])
      eaves(k, face, at, span, eave, line)

    // Domes over the inner rooms, a steel flue on the mossy slope and three stubs by the pavilion.
    for (const d of [12, 16.4, 20.8, 25.2, 29.6, 34])
      for (const u of [6.9, 9.6, 12.4]) {
        if ((u > 12 && d > 30) || (u < 7 && d === 20.8)) continue
        k.box(u, level + 0.12, -d, 1.15, 0.22, 1.15, '#b9bab6')
        k.ball(u, level + 0.2, -d, 0.5, 0.24, 0.5, '#d3dadb')
      }
    k.cyl(21.7, 4.75, -37.4, 0.13, 0.13, 1.5, 'metal:#a3a6a4', 10)
    k.cyl(21.7, 5.53, -37.4, 0.2, 0.17, 0.12, 'metal:#a3a6a4', 10)
    for (const d of [42.6, 44.2, 45.6]) {
      k.cyl(1.2, level + 0.85, -d, 0.17, 0.17, 1.7, '#9a9482', 8)
      k.cyl(1.2, level + 1.7, -d, 0.24, 0.24, 0.12, '#8c8675', 8)
    }
    // Air unit in its cage and two tubs by the dental door.
    const y = groundAt(k, site, [6.3, airUnit.d])
    k.box(airUnit.u, y + 0.47, -airUnit.d, 0.6, 0.94, 1.02, '#c9c8bb')
    for (const h of [0.2, 0.45, 0.7, 0.92])
      k.box(airUnit.u + 0.31, y + h, -airUnit.d, 0.03, 0.03, 1.08, '#aeb0aa')
    for (const d of [48.7, 51.3]) {
      const g = groundAt(k, site, [6.2, d])
      k.cyl(6, g + 0.2, -d, 0.3, 0.2, 0.4, '#d9d6cc', 10)
      k.ball(6, g + 0.5, -d, 0.26, 0.24, 0.26, '#557a3c')
    }
    // Plinth course that the paving meets.
    side(k, 'n', N - i + 0.012, [P.e - i, 17.2], { foot, top: 0.1, coat: deeper(brick) })
  })
  return true
}
/** Glazed door with a narrow side light and a broad middle rail. */
function dental(k: Kit, o: Gap) {
  const z = -(o.deep ?? 0.1),
    l = o.x - o.w / 2
  k.box(o.x, o.y + o.h / 2, z, o.w, o.h, 0.02, 'glass:#2f383d')
  for (const p of [0.04, 0.32, o.w - 0.05]) k.box(l + p, o.y + o.h / 2, z + 0.05, 0.09, o.h, 0.09, white)
  for (const [y, h] of [
    [0.08, 0.2],
    [1.03, 0.14],
    [o.h - 0.08, 0.16],
  ])
    k.box(o.x, o.y + y, z + 0.051, o.w, h, 0.08, white)
  k.box(l + 0.42, o.y + 1.05, z + 0.12, 0.03, 0.5, 0.04, 'metal:#a9acab')
  k.box(l + 0.85, o.y + 1.35, z + 0.03, 0.18, 0.26, 0.01, '#dfe8ee')
}
