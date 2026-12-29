import type { Feature } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { coat, face, flat } from './homeFinish'
import { bar, casement, paintDoor, paintWall } from './homeFronts'
import { planHomes } from './homePlan'
import type { HomeRow } from './homeTypes'
import { homeGables } from './homeVillaPlan'
import { stack } from './placeParts'
import { paintHome, type HomeWallPainter } from './suburbanHome'

// Girton Road towards St Margaret's Road. David Howard, 12 September 2021.
// https://www.geograph.org.uk/photo/6963262
// The broad outer gables line up with the two projecting fronts and the
// central break in the outline. Keep the mean EA eaves at the rear and
// ridge (5.9 / 7.8 and 6.0 / 7.7 m). Estimate the lower front eaves from
// the barge over the stair light. The hedge hides the doors. Retain their
// axes, garage openings and rear additions from streets/w4076041.ts.
const beam = 'matte:#282522'
const cream = 'dash:#d2bf9f'
const row: HomeRow = {
  type: 'tallBaySemi',
  edge: 4,
  eaves: 5.55,
  rearEaves: 5.95,
  ridge: 7.75,
  roof: 'gable',
  depth: 8.7,
  wall: 'gault:#a78b5a:#877456:0.87',
  upper: cream,
  split: 2.86,
  quoins: false,
  cover: 'plain:#362722',
  crest: '#382d28',
  // Meet the two central ridges over the 2.24 m recess in the footprint.
  ridgeAt: 5.47,
  overhang: 0.15,
  trim: '#2e2a26',
  gutter: '#2a2725',
  stack: 'none',
  bay: false,
  flatBacks: true,
  garden: 'none',
  screen: false,
  bins: false,
  // A two-storey return on each half carries the roof across the recessed centre.
  side: {
    eaves: 5.34,
    ridge: 7.75,
    roof: 'gable',
    paint: '#5a584d',
    walls: { front: { lower: [[0.5, 2.5, 0]], upper: [[0.5, 1.62, 3, 5.03, 1.18]] } },
  },
  rear: [2.6, 3.45, 'lean'],
  homes: [
    [
      'w925168462',
      'R',
      {
        door: 1.9,
        paint: '#345047',
        gables: [{ wide: 6.28, at: 0.637, top: 7.71, wall: cream }],
        lower: [[0.637, 1.81, 3, 2.7, 1.39]],
        upperWindows: [
          [0.637, 1.81, 3, 5.29, 1.47],
          [0.272, 0.98, 2, 4.95, 1.13],
        ],
      },
    ],
    [
      'w925168460',
      'L',
      {
        // The 2.24 m return ends 16 mm left of the front corner.
        // Split there. A cut at zero carries a sliver of this wall into
        // the side wing and pulls its ridge 1.1 m towards the street.
        main: [-0.016, 7.54],
        door: 1.6,
        paint: '#844437',
        gables: [{ wide: 5, at: 0.667, top: 7.71, wall: cream }],
        lower: [[0.667, 1.81, 3, 2.7, 1.39]],
        upperWindows: [
          [0.667, 1.81, 3, 5.29, 1.47],
          [0.317, 0.86, 2, 4.75, 0.93],
        ],
      },
    ],
  ],
}

const way = region.roads.find((f) => f.id === 'w1328845507')!
const pair = new Map(planHomes([{ way, row }]).map((p) => [p.site.id, p]))

// The two inner posts stop at the window head and resume below the sill.
const frontage: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face !== 'front') return false
  const { w, holes, paint } = wall
  const [gable] = homeGables(plan)
  if (!gable) return false
  const { u0, u1, low: spring, apex } = gable.about
  const mid = (u0 + u1) / 2
  const slope = (apex - spring) / (mid - u0)
  const south = plan.site.id === 'w925168460'
  // The near barge continues below the main eaves above the stair.
  // The bottom of the tile hanging lines up with the recessed gutter.
  const foot = apex - mid * slope
  const skirt = 4.84
  if (south) {
    paintWall(k, {
      ...wall,
      tops: [
        [0, foot],
        [u0, spring],
        [w, spring],
      ],
    })
    const end = (skirt - foot) / slope
    const phase = wall.phase ?? 0
    face(
      k,
      [
        [0, foot, 0],
        [end, skirt, 0],
        [0, skirt, 0],
      ],
      paint(skirt),
      [
        [phase, foot],
        [end + phase, skirt],
        [phase, skirt],
      ]
    )
    // Same small clay tiles as the roof, shaded under the gutter.
    face(
      k,
      [
        [0, skirt, 0],
        [end, skirt, 0],
        [u0, spring, 0],
        [0, spring, 0],
      ],
      k.scope === 'building' ? coat('tile:#61493d') : flat('plainClay:#61493d'),
      [
        [0, skirt],
        [end, skirt],
        [u0, spring],
        [0, spring],
      ]
    )
    bar(k, end / 2, skirt - 0.048, 0.03, end, 0.112, 0.071, beam)
    // Carry the board from the sill rail up to the 130 mm verge.
    const start = (3.84 - foot) / slope
    const run = u0 - 0.13 - start
    const x = start + run / 2
    k.box(
      x,
      foot + slope * x - 0.1,
      0.08,
      run * Math.hypot(1, slope),
      0.19,
      0.163,
      plan.options.trim!,
      0,
      0,
      Math.atan(slope)
    )
  } else paintWall(k, wall)
  for (const o of holes) {
    if (o.kind !== 'window') {
      paintDoor(k, plan, o, paint)
      continue
    }
    const { x, w: width, low, top, deep, lights } = o
    const large = lights === 3
    const frame = '#efeee7'
    casement(
      k,
      x,
      low,
      width,
      top - low,
      -deep,
      large ? 0 : lights,
      'plain',
      frame,
      plan.seed,
      0.066,
      low > 3 ? 'glass:#39434a' : 'glass:#292e32'
    )
    if (large) {
      // Three equal lights on both storeys, aligned with the timbers.
      const pitch = (width - 0.066) / 3
      for (const s of [-1, 1])
        bar(k, x + (s * pitch) / 2, (top + low) / 2, 0.031 - deep, 0.072, top - low - 0.132, 0.066, frame)
      bar(k, x, top - 0.371, 0.04 - deep, width - 0.132, 0.066, 0.064, frame)
      const wide = pitch - 0.072
      k.box(x, top - 0.202, 0.039 - deep, wide, 0.272, 0.021, 'glass:#a8b3ad')
      for (const t of [-0.25, 0, 0.25])
        bar(k, x + t * wide, top - 0.202, 0.058 - deep, 0.022, 0.272, 0.02, frame)
    }
    const out = low < 3 ? 0.113 : 0.025
    k.box(x, low - 0.035, (out - deep) / 2, width + 0.09, 0.07, out + deep, low < 3 ? '#715343' : frame)
  }
  const big = holes.find((o) => o.lights === 3 && o.low > 3)
  const small = holes.find((o) => o.lights === 2 && o.low > 3)
  if (!big || !small) return true
  // Each post runs in one piece through the eaves, ending at the
  // collar or barge. Only the posts behind the windows are split.
  const collar = apex - 1.26
  const post = (x: number, low: number, high = collar) => {
    const under = apex - slope * Math.abs(x - mid)
    const top = Math.min(high, Math.max(south ? skirt : spring, under) - 0.084)
    if (top > low && x > 0.04 && x < w - 0.04) bar(k, x, (low + top) / 2, 0.026, 0.12, top - low, 0.064, beam)
  }
  for (const [y, h] of [
    [2.86, 0.213],
    [3.746, 0.136],
    [5.358, 0.122],
  ]) {
    const start = south && y > skirt ? (y + h / 2 - foot) / slope : 0
    bar(k, (w + start) / 2, y, 0.031, w - start, h, 0.077, beam)
  }
  const upright = [0.078, w - 0.078]
  for (const side of [-1, 1]) {
    upright.push(big.x + side * 0.97, big.x + side * 1.645, small.x + side * (small.w / 2 + 0.06))
    const x = big.x + (side * (big.w - 0.066)) / 6
    post(x, 2.94, 3.72)
    post(x, 5.408)
  }
  for (const x of upright) post(x, 2.94)
  bar(k, small.x, small.top + 0.042, 0.028, small.w, 0.084, 0.07, beam)
  bar(k, mid, collar, 0.031, (2 * (apex - collar - 0.07)) / slope, 0.146, 0.077, beam)
  post(mid, collar, apex)
  const run = (apex - collar - 0.1) / (1 + slope)
  for (const sign of [-1, 1])
    k.box(
      mid + (sign * run) / 2,
      collar + run / 2,
      0.018,
      run * Math.SQRT2,
      0.112,
      0.062,
      beam,
      0,
      0,
      (sign * Math.PI) / 4
    )
  return true
}

// The hanging baskets identify the near front. Retain the two brackets
// and trailing leaves, without pinning the seasonal flowers in September.
function baskets(k: Kit, x: number) {
  for (const side of [-1, 1]) {
    const u = x + side * 1.61
    k.box(u, 2.29, 0.159, 0.032, 0.047, 0.35, '#292929')
    for (const s of [-1, 1]) k.rod(u, 2.29, 0.315, u + s * 0.232, 2.047, 0.332, 0.011, '#292929', 4)
    k.cyl(u, 1.92, 0.332, 0.265, 0.154, 0.29, 'matte:#613728', 7)
    leafyShrub(k, [u, 1.89, 0.331], 0.84, 0.49, foliage('#5b732d'), { size: 0.23, seed: x + side, cards: 43 })
    clump(k, [u, 1.643, 0.545], 0.41, 0.45, '#48522d', { cards: 8, seed: x - side })
  }
}

export function house(k: Kit, site: Feature) {
  const plan = pair.get(site.id)!
  paintHome(k, plan, false, frontage)
  const { x, z, dx, dz } = plan.frame
  const stock = 'stock:#bead91:#816e51:0.84'
  k.at(x, plan.datum - foundationLevel(site), z, Math.atan2(-dz, dx), () => {
    if (site.id === 'w925168462') {
      stack(k, 2.3, -4.48, 7.02, 8.36, stock, 4)
      stack(k, 10.86, -5.34, 6.76, 8.56, stock, 2)
    } else {
      stack(k, 4.04, -4.48, 7.02, 8.52, stock, 4)
      baskets(k, plan.wide * 0.667)
    }
  })
}
