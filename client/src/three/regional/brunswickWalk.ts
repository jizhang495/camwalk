import type { Feature } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { both, onLine, tent, trellis } from './brunswickParts'
import { doorsteps, porch, rows, small, white as pair } from './brunswickPlan'
import { back } from './dollsVillas'
import { dark, gauged, lowLight, sash, slate } from './dollsCloseParts'
import { chimney, ridgeTiles } from './earlStreetParts'
import { shutter } from './emmanuelRoadParts'
import { buff, casedDoor, red, stone, white } from './maidsRowParts'
import { brick, downpipe, gable, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 1 to 10 Brunswick Walk, built about 1830 beside Midsummer Common and listed Grade II.
// https://britishlistedbuildings.co.uk/101126233-1-10-brunswick-walk-cambridge-market-ward
// Photographs of the front, 2021 and 2026, are on
// https://capturingcambridge.org/barnwell/brunswick-walk/1-brunswick-walk/ and the pages of its
// neighbours, one of the pair under blue sky in 2000 is cambridge2000 no. P4090670, and one
// square on to the front is in the Savills particulars gbcarscas260254 (2026). The two houses at the
// north end are painted white, with black louvred shutters at every window and porches of dark
// trellis under lead roofs shaped like tents, one door red and the other blue. The rest
// are of gault brick, with two windows and a door in a white case each. No 1 stands behind a high
// wall with ivy and a green door. Party walls, eaves and ridges follow the 2022 height survey of
// the Environment Agency. Estimates: the back, the north gable, the colours of the doors of Nos 1
// to 7, and the front of No 1 behind its wall.
const wide = rows.walk.w,
  chalk = 'paintedStock:#eeece6',
  tones = ['stock:#dcd9bd', 'stock:#d0cdb2', 'stock:#d7d2b4', 'stock:#c8c6ae'],
  arches = 'stock:#a99a78',
  join = 20.3,
  E = 5.45
/** Ridges of the white pair and of the rest: metres behind the front, then the height. */
const low = { d: 2.9, y: 6.5 },
  high = { d: 4, y: 7.2 },
  deep = 8.12
/** Doors of the small houses from the north, No 8 to No 2. Only the first is in a photograph. */
const doors = ['#a31f24', '#23282b', '#2f4a3d', '#22324a', '#5a6a66', '#1f2325', '#6b2430']

/** Black line of the outer frame round a sash of the white houses. */
function outlined(k: Kit, o: Opening, seed: number) {
  sash(k, o, seed)
  const y = (o.sill + o.head) / 2
  for (const s of both) k.box(o.x + s * (o.w / 2 + 0.012), y, 0.006, 0.05, o.head - o.sill + 0.05, 0.05, dark)
  k.box(o.x, o.head + 0.012, 0.006, o.w + 0.07, 0.05, 0.05, dark)
  for (const s of both) shutter(k, o.x + s * (o.w / 2 + 0.29), o.sill + 0.01, o.head + 0.02, 0.48, dark)
}

/** Door with nine small panes over two tall panels. */
function glazedDoor(k: Kit, o: Opening, tint: string) {
  const { x, w, sill: foot, head } = o,
    z = -o.depth,
    paint = 'enamel:' + tint,
    top = head - 0.3
  k.box(x, (foot + top) / 2, z + 0.03, w - 0.06, top - foot, 0.06, paint)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.02), (foot + head) / 2, z / 2, 0.06, head - foot, o.depth + 0.03, white)
    k.box(x + s * 0.19, foot + 0.56, z + 0.064, 0.27, 0.62, 0.012, paint)
    panel(k, x + s * 0.19, foot + 0.56, z + 0.072, 0.2, 0.55, paint, 0.82)
  }
  k.box(x, top + 0.02, z + 0.05, w, 0.05, 0.1, white)
  panel(k, x, head - 0.13, z + 0.03, w - 0.1, 0.24, 'glass:#39424a', 0.95, 0.7)
  panel(k, x, foot + 1.52, z + 0.066, 0.62, 0.52, 'glass:#46525d', 1, 0.7)
  for (const s of both) {
    k.box(x + s * 0.105, foot + 1.52, z + 0.07, 0.025, 0.54, 0.02, paint)
    k.box(x, foot + 1.52 + s * 0.09, z + 0.07, 0.64, 0.025, 0.02, paint)
  }
  k.box(x, foot + 1.12, z + 0.068, 0.24, 0.07, 0.02, 'metal:#b08d3e')
  k.ball(x + 0.36, foot + 1.02, z + 0.09, 0.03, 0.03, 0.03, 'metal:#b08d3e')
}

/** Porch of trellis: panels beside the door and on both sides, under a lead roof with a pierced board. */
function latticePorch(k: Kit, x: number, floor: number, ground: number) {
  const { half, out } = porch,
    top = floor + 2.26,
    face = 0.36,
    z = out - 0.06
  k.box(x, floor - 0.06, out / 2 + 0.02, 2 * half + 0.1, 0.12, out + 0.06, stone)
  k.box(x, (floor - 0.12 + ground - 0.3) / 2, out / 2, 2 * half, floor - 0.12 - ground + 0.3, out, 'stock:#b0a78f')
  for (let i = 1; i <= porch.steps; i++) {
    const y = floor - (i * (floor - ground)) / (porch.steps + 1)
    k.box(x, (y + ground - 0.3) / 2, out + (i - 0.5) * porch.going, 1.34, y - ground + 0.3, porch.going + 0.02, i % 2 ? 'stone:#a9a292' : stone)
  }
  for (const s of both) {
    trellis(k, x + s * (half - face / 2 - 0.03), z, face, floor, top, dark)
    trellis(k, x + s * (half - 0.03), z / 2, z - 0.1, floor, top, dark, true)
    // Curved braces under the board.
    k.rod(x + s * (half - face - 0.05), top - 0.32, z, x + s * (half - face - 0.32), top - 0.02, z, 0.02, dark, 5)
    k.box(x + s * (half - 0.2), ground + 0.21, out + 0.32, 0.4, 0.42, 0.36, '#a9a9a4')
    k.ball(x + s * (half - 0.2), ground + 0.55, out + 0.32, 0.24, 0.22, 0.22, 'foliage:#4f7038')
  }
  for (let i = 0; i < 9; i++)
    k.box(x + (i / 8 - 0.5) * 2 * half, top - 0.05, out + 0.03, 0.09, 0.09, 0.02, dark, 0, 0, Math.PI / 4)
  tent(k, x, half, out, top + 0.05, '#7d8285')
}

function whitePair(k: Kit, base: number, grade: Grade) {
  const ground = grade(10, 0.3),
    f = ground + porch.foot,
    windows = pair.flatMap(({ l, door }, i) => [
      ...[door - 2.72, door + 2.68].map((x) => opening(l + x, 1.06, f + 0.52, f + 2.38, 0.09)),
      ...[door - 2.72, door - 0.02, door + 2.68].map((x) => opening(l + x, 1.03, f + 3.18, f + 4.96, 0.09)),
      { ...opening(l + door, 1, f + 0.02, f + 2.3, 0.14), door: i ? '#4f87ad' : '#b3202a' },
      { ...opening(l + door + 2.7, 1.05, grade(l + door + 2.7, 0.2) + 0.06, grade(l + door + 2.7, 0.2) + 0.4, 0.1), low: true },
    ])
  brick(k, [0, 0], [join, 0], base, E, chalk, windows, (o) => {
    const own = o as Opening & { door?: string; low?: boolean }
    if (own.door) return glazedDoor(k, o, own.door)
    if (own.low) return lowLight(k, o, 5)
    outlined(k, o, Math.round(o.x * 3))
  }, chalk) // prettier-ignore
  // Lines of two courses which stand out a little.
  k.box(join / 2, f + 3.04, 0.004, join - 0.04, 0.03, 0.03, chalk)
  for (const { l, door } of pair) latticePorch(k, l + door, f, grade(l + door, 0.6))
  for (const x of [0.1, 10.1, join]) downpipe(k, x, 0, grade(x, 0.2), E - 0.1, dark)

  // The back carries four cross gables.
  const v = 4.85,
    p = 6.05,
    O = 0.16,
    fall = (low.y - E) / low.d,
    peaks = [3, 8.4, 13.5, 18.2],
    dips = [0, 5.7, 10.9, 15.9, join],
    meet = low.d + 1.1,
    P = (x: number, y: number, z: number): Point => [x, y, z]
  slope(k, slate, P(-0.1, E - O * fall, O), P(join, E - O * fall, O), P(join, low.y, -low.d), P(-0.1, low.y, -low.d))
  const valley = (d: number) => low.y - ((low.y - v) * (d - low.d)) / 2.6
  const foot = low.d + 2.6
  slope(k, slate, P(join, v, -foot), P(-0.1, v, -foot), P(-0.1, low.y, -low.d), P(join, low.y, -low.d))
  peaks.forEach((x, i) => {
    const [a, b] = [dips[i], dips[i + 1]],
      top = valley(meet)
    slope(k, slate, P(a, v, -deep - 0.14), P(a, v, -foot), P(x, Math.min(top, p) + 0.02, -meet), P(x, p, -deep - 0.14))
    slope(k, slate, P(b, v, -foot), P(b, v, -deep - 0.14), P(x, p, -deep - 0.14), P(x, Math.min(top, p) + 0.02, -meet))
    k.box(x, p + 0.03, -(meet + deep) / 2, 0.16, 0.08, deep - meet, 'slate:#77767a')
    back(k, [a, b], -deep, base, v, i % 2 ? tones[1] : tones[3], [
      opening((b - a) * 0.3, 0.95, f + 0.75, f + 2.2, 0.1),
      { ...opening((b - a) * 0.7, 0.95, f + 0.02, f + 2.2, 0.1), ...(i % 2 ? { door: '#3a4a44' } : {}) },
      opening((b - a) * 0.5, 0.98, f + 3, f + 4.4, 0.1),
    ])
    gable(k, [b, -deep], [a, -deep], v, [[0, v], [b - x, p - 0.04], [b - a, v]], i % 2 ? tones[1] : tones[3]) // prettier-ignore
  })
  ridgeTiles(k, -0.1, join, low.d, low.y)
  // North gable.
  brick(k, [0, -deep], [0, 0], base, v, tones[3])
  gable(k, [0, -deep], [0, 0], v - 0.01, [[0, v], [deep - foot, v], [deep - low.d, low.y - 0.04], [deep, E - 0.03]], tones[3]) // prettier-ignore
  chimney(k, 0.45, 3.6, [0.62, 1.1], 5.4, 7.35, [red, red, red], tones[1], 0.5)
  chimney(k, 10.5, 3.4, [0.86, 0.62], 5.6, 7.75, [red, red], tones[1], 0.62)
}

function smallRow(k: Kit, base: number, grade: Grade) {
  small.forEach(({ l, w }, i) => {
    const last = i === 7,
      f = grade(l + 3.85, 0.4) + 0.32,
      tone = tones[i % 4]
    const holes = last
      ? [
          ...[1.6, 3.65, 6.05, 8.6].map((x, j) => opening(x, j < 2 ? 0.98 : 1.18, 3.14, 4.96, 0.11)),
          opening(3.2, 1.1, f + 0.55, f + 2.3, 0.11),
          opening(8.7, 1.1, f + 0.55, f + 2.3, 0.11),
          { ...opening(6.1, 0.92, f, f + 2.4, 0.16), door: '#2c4a3d' },
        ]
      : [
          ...[1.6, 3.65].map((x) => opening(x, 0.98, 3.14, 4.9, 0.11)),
          opening(1.75, 1.05, f + 0.48, f + 2.16, 0.11),
          { ...opening(3.85, 0.86, f, f + 2.36, 0.16), door: doors[i] },
        ]
    brick(k, [l, 0], [l + w, 0], base, E, tone, holes, (o) => {
      const own = (o as Opening & { door?: string }).door
      if (own) return casedDoor(k, o, own, { light: i ? 0.3 : 0.02 })
      // Sashes of No 1 have one bar down the middle of each half.
      const plain = last && o.w > 1.1
      sash(k, o, Math.round(o.x * 5 + l), plain ? 2 : 3, plain ? 1 : 2)
      gauged(k, o, arches)
    }, white) // prettier-ignore
    if (!last) {
      const { x, half, out } = doorsteps[i],
        y = grade(x, 0.4)
      k.box(x, (f + y - 0.3) / 2, out / 4 + 0.01, 2 * half, f - y + 0.3, out / 2, 'stone:#a9a292')
      k.box(x, (y + 0.16 + y - 0.3) / 2, (out * 3) / 4, 2 * half + 0.1, 0.46, out / 2 + 0.02, stone)
    }
    back(k, [l, l + w], -deep, base, 5.7, tone, [
      opening(1.2, 0.95, f + 0.7, f + 2.2, 0.1),
      { ...opening(3.4, 0.9, f, f + 2.2, 0.12), door: doors[(i + 3) % 7] },
      opening(1.2, 0.95, 3.2, 4.7, 0.1),
      opening(3.5, 0.95, 3.2, 4.7, 0.1),
      ...(last ? [opening(6.4, 1.05, f + 0.6, f + 2.2, 0.1), opening(6.4, 1, 3.2, 4.7, 0.1), opening(9, 1, 3.2, 4.7, 0.1)] : []),
    ])
    if (i) chimney(k, l + 0.1, 3.7, [0.62, 1.05], 6.4, 8.35 + 0.12 * (i % 3), [i % 2 ? buff : red, buff, i % 3 ? red : buff], tone, 0.42)
    if (i) downpipe(k, l, 0, grade(l, 0.2), E - 0.1, dark)
  })
  // Two stacks side by side over the wall between the white houses and No 8.
  chimney(k, join - 0.25, 3.5, [0.62, 0.8], 5.8, 8.05, [red, red], tones[1], 0.6)
  chimney(k, join + 0.42, 3.9, [0.56, 1], 6.2, 8.2, [buff, buff, red], tones[0], 0.45)

  // One roof, with a hip at the south end.
  const O = 0.16,
    fall = (high.y - E) / high.d,
    e = E - O * fall,
    rear = 5.7,
    end = wide - 4.1,
    P = (x: number, y: number, z: number): Point => [x, y, z],
    r = wide + O
  slope(k, slate, P(join, e, O), P(r, e, O), P(end, high.y, -high.d), P(join, high.y, -high.d))
  slope(k, slate, P(r, e, O), P(r, rear - 0.05, -deep - 0.14), P(end, high.y, -high.d))
  slope(k, slate, P(r, rear - 0.05, -deep - 0.14), P(join, rear - 0.05, -deep - 0.14), P(join, high.y, -high.d), P(end, high.y, -high.d))
  ridgeTiles(k, join, end, high.d, high.y)
  for (const [x, y, z] of [P(r, e, O), P(r, rear - 0.05, -deep - 0.14)]) k.rod(x, y + 0.03, z, end, high.y + 0.03, -high.d, 0.06, 'slate:#6f6f72', 6)
  // The party wall above the lower roof of the white pair, and the south end.
  gable(k, [join, -deep], [join, 0], 4.7, [[0, rear - 0.04], [deep - high.d, high.y - 0.04], [deep, E - 0.04]], tones[3])
  const f = grade(wide - 1, -4)
  brick(k, [wide, 0], [wide, -deep], base, E, tones[1], [opening(2.6, 1, 3.14, 4.9, 0.11), opening(5.6, 1, 3.14, 4.9, 0.11), opening(5.6, 1.05, f + 0.8, f + 2.4, 0.11)], (o) => {
    sash(k, o, 1, 2, 1)
    gauged(k, o, arches)
  }, white) // prettier-ignore
  gable(k, [wide, 0], [wide, -deep], E - 0.01, [[0, E], [deep, rear - 0.03]], tones[1])
  k.box(wide + 0.17, E + 0.02, -deep / 2, 0.12, 0.1, deep + 0.2, dark)
}

export function brunswickWalk(k: Kit, site: Feature) {
  onLine(k, site, rows.walk.a, rows.walk.b, (base, grade) => {
    whitePair(k, base, grade)
    smallRow(k, base, grade)
    // One dark board and gutter run along the whole front.
    k.box(wide / 2, E - 0.09, 0.06, wide, 0.15, 0.12, '#24262a')
    k.box(wide / 2, E - 0.02, 0.19, wide + 0.2, 0.11, 0.12, dark)
    k.box((join + wide) / 2, 5.62, -deep - 0.2, wide - join, 0.1, 0.11, dark)
  })
  return true
}
