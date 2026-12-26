import type { Feature, Vec2 } from '../../geo'
import { plainSash } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { streetPlate } from './emmanuelRoadParts'
import {
  archRing,
  fanlight,
  flatArch,
  guard,
  houseSash,
  outline,
  panelledDoor,
  pots,
  roundHead,
  shaft,
} from './jesusLaneHouses'
import { pavement } from './jesusLaneEast'
import { broadSteps, buff, datum, sweptRail } from './jesusLaneEastParts'
import { along, frontLine, pair, pairArea, pairSteps, rearLine, westLine } from './jesusLaneEastPlan'
import {
  downpipe,
  face,
  gravel,
  gutter,
  hole,
  iron,
  lay,
  light,
  railing,
  ridgeRoll,
  slopes,
  stone,
  wall,
  white,
  whitewash,
  type Face,
  type Roof,
} from './radegundParts'

// 62 and 63 Jesus Lane, a listed pair of about 1830 in dark gault brick with
// round-headed blue doors side by side, small windows over them and sashes of
// twelve panes. The blank gable on Belmont Place carries two chimneys.
// https://britishlistedbuildings.co.uk/101126207-62-and-63-jesus-lane-cambridge-market-ward (list entry 1126207)
// https://www.geograph.org.uk/photo/8137634 (23 August 2025, the pair and its gable)
// https://www.geograph.org.uk/photo/8221963 (26 December 2025, the gable from the west)
// https://www.geograph.org.uk/photo/3828240 (26 October 2013, the front)
// The backs are not photographed, so their openings are an estimate.
const brick = 'stock:#bcc4bd',
  gauged = 'stock:#d8dcd0',
  blue = 'enamel:#22409b',
  sills = '#e4ded0'
const roof: Roof = { eave: 9.24, ridge: 11.35, at: 4.72, back: 9.44, rear: 9.24 }
type Look = { door: number; small: number; upper: number[]; ground: number[]; pipe?: number }
const looks: Record<number, Look> = {
  62: { door: 0.64, small: 0.64, upper: [2.2, 3.97], ground: [2.2, 3.97] },
  63: { door: 0.7, small: 0.73, upper: [2.42, 4.3], ground: [3.4], pipe: 1.76 },
}
const levels = { ground: [1.3, 3.3], first: [4.15, 6.15], top: [7.05, 8.9], small: [7.88, 8.9] } as const
const spring = 2.95,
  radius = 0.44

export function listedHouse(k: Kit, site: Feature) {
  const { number: n, place, door } = pair[site.id],
    look = looks[n],
    line = frontLine(place),
    { w } = line,
    X = along(door, w),
    inner = door === 'left' ? 1 : -1
  face(k, site, line, datum, (f) => {
    const wide = (t: number, [sill, head]: readonly [number, number], size = 1.06) =>
      hole(X(t), size, sill, head, 0.16)
    const top = look.upper.map((t) => wide(t, levels.top)),
      arched = [
        ...look.upper.map((t) => wide(t, levels.first)),
        ...look.ground.map((t) => wide(t, levels.ground)),
      ],
      small = wide(look.small, levels.small, 0.62)
    const way = hole(X(look.door), radius * 2, 1, spring + radius, 0.22),
      cellar = (n === 62 ? look.ground : [3.0, 4.4]).map((t) => hole(X(t), 1, 0.17, 0.68, 0.08))
    const band = 0.82
    // White paint on the area walls stops at the steps.
    const [a, b] = [X(pairSteps.half), X(w)].sort((p, q) => p - q)
    wall(k, a, b, f.base, band, whitewash, cellar, true)
    wall(k, a > 0 ? 0 : b, a > 0 ? a : w, f.base, band, brick, [], true)
    for (const o of cellar) light(k, o, 4)
    wall(k, 0, w, band, roof.eave, brick, [way, small, ...top, ...arched], false, white)
    for (const o of [...top, ...arched]) houseSash(k, o, { trim: white, sill: sills, glass: 'glass:#37424c' })
    houseSash(k, small, { columns: 2, rows: 1, trim: white, sill: sills, glass: 'glass:#4a555e' })
    for (const o of arched) flatArch(k, o, 0.32, 0.14, gauged)
    if (n === 62) for (const o of top) guard(k, o)
    blueDoor(k, way.x, String(n))
    gutter(k, 0, door === 'left' ? w + 0.1 : w, roof.eave)
    if (look.pipe) downpipe(k, X(look.pipe), f.ground(X(look.pipe), 0.1) - 0.05, roof.eave - 0.25)
    slopes(k, -0.02, n === 62 ? w + 0.05 : w + 0.02, roof)
    ridgeRoll(k, 0, w, roof.ridge, -roof.at)
    approach(k, f, X, inner, n)
  })
  if (n === 62) gable(k, site)
  garden(k, site)
  const { at } = line
  lay(k, [at(0, -0.05), at(w, -0.05), at(w, pairArea + 0.1), at(0, pairArea + 0.1)], gravel)
  pavement(k, place, pairArea + 0.08)
  return true
}

/** Four-panelled door under a half-round light that carries the number. */
function blueDoor(k: Kit, x: number, text: string) {
  const depth = 0.22,
    z = -depth,
    sill = 1
  roundHead(k, x, spring, radius, radius, depth, brick, white)
  archRing(k, x, spring, radius, radius, 0.25, 0.012, text === '63' ? buff : gauged)
  for (const s of [-1, 1]) {
    k.box(x + s * (radius - 0.03), (sill + spring) / 2, z + 0.05, 0.06, spring - sill, 0.12, white)
    k.box(x + s * (radius + 0.13), spring - 0.03, 0.02, 0.3, 0.08, 0.07, '#e8e2d2')
  }
  k.box(x, spring - 0.02, z + 0.06, radius * 2 - 0.1, 0.08, 0.14, white)
  k.box(x, sill + 0.03, z + 0.08, radius * 2, 0.06, 0.24, stone)
  panelledDoor(
    k,
    x,
    sill + 0.06,
    radius * 2 - 0.12,
    spring - sill - 0.12,
    z,
    blue,
    [
      [0.08, 0.38],
      [0.52, 0.94],
    ],
    'enamel:#152457'
  )
  fanlight(k, x, spring + 0.02, radius - 0.02, radius - 0.02, z + 0.03, 0)
  k.sign(x, spring + 0.17, z + 0.05, 0.26, 0.17, text, 'transparent', '#efeadc', 0, {
    height: 0.9,
    border: false,
    pixelsPerMetre: 600,
  })
}

function approach(k: Kit, f: Face, X: (t: number) => number, inner: number, n: number) {
  const { half, landing, reach } = pairSteps,
    [l, r] = [X(0), X(half)].sort((a, b) => a - b)
  const under = broadSteps(k, f, l, r, pairSteps)
  const x = X(half) - inner * 0.06
  sweptRail(k, x, under, landing, f.ground(x, reach), reach)
  if (n === 62) sweptRail(k, X(0.03), under, landing, f.ground(X(0), reach), reach)
  const kerb = { high: 0.2, tint: 'portland:#8b8d80' }
  const [a, b] = [X(half + 0.03), X(f.w)].sort((p, q) => p - q)
  railing(k, f, [a, pairArea], [b, pairArea], 'hoops', kerb)
  if (n === 62) railing(k, f, [f.w - 0.06, pairArea - 0.05], [f.w - 0.06, 0.1], 'hoops', kerb)
}

/** The gable on Belmont Place: two flush chimneys with a parapet and one window between them. */
function gable(k: Kit, site: Feature) {
  const { place } = pair[site.id]
  face(k, site, westLine(place), datum, (f) => {
    const { w } = f,
      attic = hole(4.62, 0.98, 8.95, 10.28, 0.12),
      stacks: Vec2[] = [
        [1.15, 3.3],
        [5.95, 8.05],
      ]
    wall(k, 0, w, f.base, roof.eave - 0.1, brick, [attic], true, white)
    wall(k, stacks[0][0], stacks[1][1], roof.eave - 0.1, 11.3, brick, [attic], false, white)
    k.at(w / 2, 0, 0, 0, () => {
      const rise = (d: number) => roof.ridge - (Math.abs(d - roof.at) * (roof.ridge - roof.eave)) / roof.at
      for (const [a, b] of [
        [0, stacks[0][0]],
        [stacks[1][1], w],
      ])
        outline(
          k,
          w,
          roof.eave - 0.1,
          [
            [a, rise(a)],
            [b, rise(b)],
          ],
          brick,
          '#8d897c'
        )
    })
    houseSash(k, attic, { trim: white, sill: sills, glass: 'glass:#37424c' })
    flatArch(k, attic, 0.26, 0.1, gauged)
    // Back of the parapet and its coping between the stacks.
    k.box(4.6, 10.9, -0.17, stacks[1][1] - stacks[0][0] - 0.02, 0.9, 0.3, brick)
    k.box(4.62, 11.33, -0.14, stacks[1][0] - stacks[0][1], 0.08, 0.38, '#8d897c')
    for (const [a, b] of stacks) {
      const x = (a + b) / 2,
        wide = b - a
      shaft(k, x, -0.33, wide, 0.62, 10, 12.42, brick)
      k.box(x, 12.45, -0.33, wide - 0.1, 0.06, 0.52, '#8d877b')
      pots(
        k,
        Array.from({ length: 5 }, (_, i) => [x + (i - 2) * 0.39, -0.33]),
        12.47,
        'matte:#cfb48c',
        0.5
      )
    }
    // A long pipe falls across the wall from the front gutter to the back.
    k.rod(0.25, roof.eave - 0.25, 0.07, w - 0.35, 4.4, 0.07, 0.05, iron, 7)
    k.rod(w - 0.35, 4.4, 0.07, w - 0.35, f.ground(w - 0.3, 0.1), 0.07, 0.05, iron, 7)
    streetPlate(k, 0.72, 3.95, 1.05, 'Belmont Place')
    const vent = hole(w - 1.2, 0.5, 1, 1.7, 0.1)
    k.box(vent.x, 1.35, 0.01, 0.5, 0.62, 0.03, '#e2dccd')
    k.box(vent.x, 1.35, 0.018, 0.38, 0.5, 0.03, 'glass:#2d3439')
  })
}

function garden(k: Kit, site: Feature) {
  const { number: n, place, door } = pair[site.id]
  face(k, site, rearLine(place), datum, (f) => {
    const X = along(door === 'left' ? 'right' : 'left', f.w)
    const g = Math.max(f.ground(X(1), 0.1), f.base + 0.1)
    const panes = [
      hole(X(4.1), 1.02, 1.35, 3.2, 0.1),
      hole(X(4.1), 1.02, 4.2, 6, 0.1),
      hole(X(4.1), 1.02, 7.05, 8.7, 0.1),
      hole(X(1.3), 0.86, 3.1, 4.6, 0.1),
      hole(X(1.3), 0.86, 6.1, 7.5, 0.1),
    ]
    const exit = hole(X(1.3), 0.92, g + 0.05, g + 2.1, 0.12)
    wall(k, 0, f.w, f.base, roof.rear, 'stock:#c2c4b2', [...panes, exit], true)
    for (const o of panes) {
      plainSash(k, o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill)
      k.box(o.x, o.sill - 0.05, 0.02, o.w + 0.14, 0.1, 0.16, stone)
    }
    k.box(exit.x, (exit.sill + exit.head) / 2, -0.09, exit.w, exit.head - exit.sill, 0.06, blue)
    k.box(exit.x, exit.head - 0.35, -0.055, exit.w - 0.3, 0.45, 0.016, 'glass:#3a444a')
    gutter(k, 0, f.w, roof.rear)
    downpipe(k, n === 62 ? 0.12 : f.w - 0.12, g - 0.05, roof.rear - 0.3)
  })
}
