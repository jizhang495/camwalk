import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub, type Foliage } from '../plants'
import { length } from '../streetPlan'
import { casement, speckle } from './eastCourt'
import { flatArch, houseSash, paint } from './jesusLaneHouses'
import {
  apron,
  both,
  brick,
  buff,
  coping,
  door,
  flight,
  gable,
  garden as weathered,
  gault,
  hip,
  mixed,
  onFront,
  pipe,
  railings,
  sill,
  sixes,
  slate,
  sooty,
  stack,
  wall,
} from './parkerParts'
import { frontFrame, hedgeLine, lodge, streetWall, wallHeights } from './parkerPlan'
import { slope } from './wesleyCourt'

// Park Lodge, early 19th century, the last house of the Park Terrace scheme.
// Historic England 1068550.
// https://www.geograph.org.uk/photo/5654731 (29 August 2017, straight view)
// https://www.geograph.org.uk/photo/3811236 (26 October 2013)
// https://www.geograph.org.uk/photo/7176434 (26 June 2021, garden and hedge)
// https://www.geograph.org.uk/photo/710735 (22 February 2008, Parker Street side)
// https://www.greatercambridgeplanning.org/media/bippd0nj/parker-street.pdf
// (Historic Core Appraisal, about 2006: the lower wings, stacks and street wall)
// Heights and the double pile of the roof follow the 2022 survey. The south
// side, the college side and the plan of the garden are estimates.
const arches = 'stock:#cbd0cd',
  stone = '#cbc2ab',
  deep = 12.5,
  top = 6.95,
  over = 0.66
/** Sash axes along the front, from its south end. */
const bays = [1.9, 4.25, 6.9, 9.55, 11.9]

/** Villa stack: corbelled head, a dark slot down each long face and two or three pots. */
function villaStack(k: Kit, x: number, z: number, high: number, row: string[]) {
  stack(k, [x, z], [1.0, 1.6], 7.3, high, gault, row, 0.5)
  k.box(x, high - 0.42, z, 1.18, 0.1, 1.78, gault)
  for (const s of both) k.box(x + s * 0.5, high - 1.25, z, 0.02, 1.3, 0.09, '#2f2b26')
}

/** White shaped brackets under a boarded soffit, and a dark gutter. */
function cornice(k: Kit, a: Vec2, b: Vec2, from = 0, to = 0) {
  wall(k, a, b, (w) => {
    const l = -w / 2 - from,
      r = w / 2 + to,
      mid = (l + r) / 2
    k.box(mid, top - 0.03, over / 2, r - l, 0.06, over, '#d9d5c9')
    k.box(mid, top + 0.05, over + 0.02, r - l + 0.06, 0.11, 0.12, pipe)
    k.box(mid, top - 0.12, 0.05, w, 0.12, 0.1, '#d9d5c9')
    const n = Math.round(w / 0.97)
    for (let i = 0; i <= n; i++) {
      const x = (i / n - 0.5) * (w - 0.1)
      k.box(x, top - 0.11, 0.33, 0.11, 0.11, 0.56, paint)
      k.box(x, top - 0.21, 0.12, 0.1, 0.13, 0.2, paint)
    }
  })
}

/** Tall creeper right of the door: a leafy mat with branches hanging out of it. */
function creeper(k: Kit, l: number, r: number, high: number, clear: Opening[], look: Foliage) {
  const [u, v] = [0.6180339887, 0.7548776662]
  const inside = (x: number, y: number, m: number) =>
    clear.some((o) => Math.abs(x - o.x) < o.w / 2 - m && y > o.sill + m && y < o.head - m)
  // Dark leaves close to the wall, then the lit ones.
  const n = 640
  for (let i = 0; i < n; i++) {
    const x = l + ((i * u) % 1) * (r - l),
      y = 0.1 + ((i * v) % 1) * (high - 0.35)
    // The top edge rises and falls, and the sides thin out.
    const edge = high - 0.45 + 0.35 * Math.sin(x * 2.1) - (x < l + 0.7 ? (l + 0.7 - x) * 1.6 : 0)
    if (y > edge || inside(x, y, 0.16)) continue
    const turn = Math.sin(i * 12.9) * 1.3 + (i % 3 ? 0 : Math.PI),
      size = 0.42 + ((i * 0.37) % 1) * 0.26,
      lift = 0.03 + ((i * 0.53) % 1) * 0.16,
      c = Math.cos(turn),
      s = Math.sin(turn),
      bright = (i % 2 ? 1.0 : 0.62) * (look.light ?? 1)
    leafCard(
      k,
      (across, up) => {
        const a = across * size * 0.32,
          b = (up - 0.4) * size
        return [
          x + a * c + b * s,
          Math.max(0.02, y - a * s + b * c),
          lift + 0.12 * Math.max(0, up) + 0.05 * across,
        ]
      },
      look.tints[i % look.tints.length],
      [0.6 * bright, 1.05 * bright]
    )
  }
}

function villa(k: Kit, w: number, base: number, grade: (x: number, z: number) => number) {
  const foot = grade(6.9, 1) + 0.36,
    ground = grade(6.9, 0.6) + 0.02
  const entry = opening(6.9, 1.32, foot, 3.18, 0.2)
  const upper = bays.map((x) => opening(x, 1.0, 4.42, 6.3, 0.1)),
    lower = bays.filter((x) => x !== 6.9).map((x) => opening(x, 1.06, 0.92, 3.18, 0.1))
  const look = { ...sixes, sill: stone }
  // The ground floor has weathered darker than the wall above the stone band.
  const band = 4.25
  const draw = (o: Opening) => {
    if (o.sill === foot) {
      door(k, o, 'enamel:#17191c', { light: 0.46, bars: 1 })
      for (const s of both) {
        const x = o.x + s * 0.86
        k.box(x, (foot + 3.3) / 2, 0.08, 0.36, 3.3 - foot, 0.16, paint)
        k.box(x, foot + 0.14, 0.1, 0.42, 0.28, 0.2, paint)
        k.box(x, 3.3, 0.14, 0.42, 0.1, 0.28, paint)
        // Scrolled console under each end of the cornice.
        k.box(x, 3.58, 0.2, 0.24, 0.46, 0.26, paint)
        k.box(x, 3.72, 0.32, 0.2, 0.2, 0.2, paint)
        k.cyl(x, 3.42, 0.3, 0.08, 0.08, 0.2, paint, 10, 0, 0, Math.PI / 2)
      }
      k.box(o.x, 3.5, 0.07, 1.6, 0.52, 0.14, paint)
      k.box(o.x, 3.86, 0.24, 2.5, 0.1, 0.48, paint)
      k.box(o.x, 3.95, 0.27, 2.62, 0.08, 0.56, paint)
      return
    }
    houseSash(k, o, look)
    flatArch(k, o, 0.32, 0.14, arches)
  }
  brick(k, [0, 0], [w, 0], base, band, 'stock:#a4a9aa', [...lower, entry], draw)
  brick(k, [0, 0], [w, 0], band, top, gault, upper, draw)
  // Stone band at the upper sills. It turns the corners and stops.
  k.box(w / 2, band, 0.02, w + 0.04, 0.22, 0.1, stone)
  for (const x of [0, w]) k.box(x, band, -0.28, 0.1, 0.22, 0.6, stone)
  // Parker Street side: blank at the front, then two sashes to a floor.
  brick(
    k,
    [w, 0],
    [w - 0.05, -deep],
    base,
    top,
    gault,
    [
      opening(7.2, 0.86, 4.5, 6.15, 0.1),
      opening(11.2, 0.92, 4.2, 6.05, 0.1),
      opening(5.95, 0.6, 1.5, 2.2, 0.1),
      opening(7.35, 0.84, 1.05, 2.75, 0.1),
      opening(10.9, 0.84, 1.05, 2.75, 0.1),
    ],
    (o) => {
      houseSash(k, o, o.w < 0.7 ? { columns: 2, rows: 1, sill } : { ...sixes, sill })
      if (o.w > 0.7) flatArch(k, o, 0.27, 0.12, arches)
    }
  )
  wall(k, [w, 0], [w - 0.05, -deep], (s) => {
    const x = 9.55 - s / 2
    k.box(x, 3.4, 0.09, 0.12, 6.7, 0.12, pipe)
    k.box(x - 0.45, top - 0.3, 0.09, 0.1, 0.1, 0.1, pipe)
    k.rod(x, 3.35, 0.1, x - 3.1, 3.75, 0.1, 0.05, pipe, 6)
    k.rod(x, 3.35, 0.1, x + 1.9, 3.75, 0.1, 0.045, pipe, 6)
    k.box(x + 0.35, 5, 0.08, 0.08, 3.6, 0.08, pipe)
  })
  // South and college sides, seen only over the garden. Plain estimates.
  const plain = (o: Opening) => {
    houseSash(k, o, { ...sixes, sill })
    flatArch(k, o, 0.3, 0.13, arches)
  }
  brick(
    k,
    [0, -deep],
    [0, 0],
    base,
    top,
    gault,
    [2.6, 9.4].flatMap((x) => [opening(x, 1.02, 0.95, 3.0, 0.1), opening(x, 0.96, 4.42, 6.2, 0.1)]),
    plain
  )
  const back = grade(3, -deep - 0.5) + 0.12
  brick(
    k,
    [w - 0.05, -deep],
    [0, -deep],
    base,
    top,
    gault,
    [
      ...[8, 11.6].map((x) => opening(x, 0.96, 4.42, 6.2, 0.1)),
      opening(11.6, 1.02, 0.95, 3.0, 0.1),
      opening(8.1, 1.0, back, 2.7, 0.14),
    ],
    (o) => (o.sill === back ? door(k, o, 'enamel:#22262a') : plain(o))
  )
  cornice(k, [0, 0], [w, 0], over, over)
  cornice(k, [w, 0], [w, -deep], 0, over)
  cornice(k, [w, -deep], [0, -deep], 0, over)
  cornice(k, [0, -deep], [0, 0], 0, 0)
  // Two parallel piles joined by a range along the front. The inner slopes
  // meet in a lead valley that drains to the college side.
  const l = -over - 0.04,
    r = w + over + 0.04,
    n = over + 0.04,
    f = -deep - over - 0.04,
    eave = top + 0.09,
    crest = eave + 1.95
  const arm = 9.3
  hip(k, [l, l + arm, n, f], eave, crest)
  hip(k, [r - arm, r, n, f], eave, crest)
  hip(k, [l, r, n, n - arm], eave, crest)
  // Pale ridge and hip rolls.
  const ridge = (a: Point, b: Point) => k.rod(...a, ...b, 0.075, 'slate:#77787b', 6)
  const h = arm / 2,
    c: Point[] = [
      [l + h, crest, n - h],
      [r - h, crest, n - h],
      [l + h, crest, f + h],
      [r - h, crest, f + h],
    ]
  ridge(c[0], c[1])
  ridge(c[0], c[2])
  ridge(c[1], c[3])
  ridge([l, eave, n], c[0])
  ridge([r, eave, n], c[1])
  ridge([l, eave, f], c[2])
  ridge([r, eave, f], c[3])
  for (const [z, high] of [
    [-4.1, 10.1],
    [-8.9, 9.95],
  ]) {
    villaStack(k, w - 1.75, z, high, [buff, buff])
    villaStack(k, 1.75, z, high, [buff, buff])
  }
  // Two stone steps to the front door.
  k.box(6.9, (ground - 0.1 + foot) / 2, 0.25, 2.0, foot - ground + 0.1, 0.5, stone)
  flight(k, 6.9, 2.3, 0.5, foot - 0.17, ground, 0.3, stone)
  k.at(0, ground, 0, 0, () =>
    creeper(
      k,
      8.15,
      w + 0.15,
      4.15,
      [opening(9.55, 1.06, 0.95, 3.1), opening(11.9, 1.06, 0.95, 3.1)],
      foliage('#6c8b3a')
    )
  )
}

/** The lower range along Parker Street and the rebuilt piece beside the blind gable. */
function wings(k: Kit, base: number, grade: (x: number, z: number) => number) {
  const n = -12.5,
    f = -22,
    r = 13.1,
    l = 7.5,
    mid = 10.2,
    low = 5.3,
    crest = 6.85,
    face = { ...sixes, sill }
  brick(
    k,
    [r, n],
    [r - 0.1, f],
    base,
    low,
    sooty,
    [
      opening(1.75, 0.86, 3.35, 4.75, 0.1),
      opening(5.0, 0.86, 3.45, 4.85, 0.1),
      opening(8.55, 0.95, 3.35, 4.95, 0.1),
      opening(1.65, 1.05, 1.1, 2.55, 0.1),
      opening(5.0, 0.95, 1.6, 2.6, 0.1),
      opening(8.6, 1.05, grade(13, -21.5) + 0.02, 2.45, 0.5),
    ],
    (o) => {
      if (o.depth === 0.5) {
        panel(k, o.x, (o.sill + o.head) / 2, -0.49, o.w, o.head - o.sill, 'enamel:#22262a', 0.6)
        return
      }
      houseSash(k, o, face)
      flatArch(k, o, 0.25, 0.11, arches)
    }
  )
  wall(k, [r, n], [r - 0.1, f], (s) => {
    // The waste pipe slopes across the wall to a downpipe.
    k.rod(-s / 2 + 3.0, 2.75, 0.08, -s / 2 + 6.6, 3.2, 0.08, 0.045, pipe, 6)
    k.box(-s / 2 + 3.0, 2.0, 0.08, 0.09, 1.8, 0.09, pipe)
    k.box(0, low + 0.02, 0.16, s, 0.1, 0.11, pipe)
  })
  const ridge = (y: number): Point => [mid, crest, y]
  slope(k, slate, [r + 0.14, low, n], [r + 0.04, low, f - 0.1], ridge(f - 0.1), ridge(n + 0.6))
  slope(k, slate, [l - 0.14, low, n], [l - 0.14, low, f - 0.1], ridge(f - 0.1), ridge(n + 0.6))
  k.box(mid, crest + 0.02, (n + f) / 2, 0.2, 0.08, n - f, 'slate:#6f7072')
  brick(
    k,
    [l, f],
    [l, n],
    base,
    low,
    gault,
    [2, 7].flatMap((x) => [opening(x, 0.95, 1, 2.6, 0.1), opening(x, 0.9, 3.4, 4.9, 0.1)]),
    (o) => houseSash(k, o, face)
  )
  // Pale brick gable over the lower roof beyond it.
  gable(
    k,
    [r - 0.1, f],
    [l, f],
    base,
    [
      [0, low],
      [r - 0.1 - mid, crest],
      [r - 0.1 - l, low],
    ],
    'stock:#e0d3b4'
  )
  stack(k, [mid, -17.4], [0.95, 1.1], 5.9, 8.5, sooty, [buff, buff, buff], 0.55)
  stack(k, [mid, -20.4], [0.8, 1.5], 5.9, 8.95, sooty, [buff, buff, buff, buff], 0.55)
  // Outshut on the college side under a continued slope.
  const o = -17.55
  slope(k, slate, [l - 0.1, 4.3, o], [l - 0.1, 4.3, f], [5.9, 3.5, f], [5.9, 3.5, o])
  brick(k, [6.0, f], [6.0, o], base, 3.52, gault, [opening(2.2, 0.95, 1, 2.4, 0.1)], (q) =>
    houseSash(k, q, face)
  )
  gable(
    k,
    [6.0, o],
    [l, o],
    base,
    [
      [0, 3.5],
      [1.5, 4.3],
    ],
    gault
  )
  // Rebuilt range: mixed brick, brown casement, slates falling to the street.
  const e = -29.82,
    s = 9.62,
    q = 5.52,
    front = 4.95,
    rear = 5.7
  wall(k, [s, f], [s - 0.1, e], (long) => {
    const holes = [
      opening(1.9, 1.05, 3.0, 4.35, 0.1),
      opening(5.6, 1.05, 3.0, 4.35, 0.1),
      opening(1.9, 0.95, grade(10, -24) + 0.06, 2.2, 0.12),
    ]
    brick(k, [-long / 2, 0], [long / 2, 0], base, front, mixed, holes, (h) => {
      if (h.sill > 1) return casement(k, h)
      door(k, h, 'enamel:#33251e', { light: 0.3, bars: 1, frame: '#4a3024' })
    })
    speckle(k, long, 0.15, () => 2.9, 811, 0.12)
    speckle(k, long, 4.62, () => front - 0.05, 97, 0.12)
    k.box(0, front - 0.06, 0.1, long, 0.2, 0.2, '#3b2c24')
    k.box(0, front + 0.05, 0.23, long, 0.1, 0.1, pipe)
  })
  slope(
    k,
    slate,
    [s + 0.2, front + 0.02, f],
    [s + 0.1, front + 0.02, e],
    [q - 0.1, rear, e],
    [q - 0.1, rear, f]
  )
  brick(
    k,
    [q, e],
    [q, f],
    base,
    rear,
    mixed,
    [1.8, 5.8].flatMap((x) => [opening(x, 1.05, 1, 2.2, 0.1), opening(x, 1.05, 3.6, 4.8, 0.1)]),
    (h) => casement(k, h)
  )
  gable(
    k,
    [s - 0.1, e],
    [q, e],
    base,
    [
      [0, front],
      [s - 0.1 - q, rear],
    ],
    mixed
  )
  gable(
    k,
    [q, f],
    [s, f],
    base,
    [
      [0, rear],
      [s - q, front],
    ],
    mixed
  )
}

/** Low walls, piers, hedge, shrubs and gravel of the garden towards Parker’s Piece. */
function garden(k: Kit, site: Feature) {
  const at = frontFrame(site.points, lodge.edge)
  const brickwork = weathered
  terrain(k, () => {
    // A boundary wall in lengths that follow the ground, with a coping.
    const run = (line: Vec2[], high: number, thick: number, tint = brickwork, cap = true) => {
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]],
          n = Math.max(1, Math.ceil(length(a, b) / 3))
        for (let j = 0; j < n; j++) {
          const mix = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
          wall(k, mix(j / n), mix((j + 1) / n), (w) => {
            k.box(0, high / 2 - 0.1, 0, w + 0.01, high + 0.2, thick, tint)
            if (cap) k.box(0, high + 0.03, 0, w + 0.02, 0.07, thick + 0.06, coping)
          })
        }
      }
    }
    const map = (line: Vec2[]) => line.map(([x, z]) => at(x, z))
    run(map(lodge.low), wallHeights.garden, 0.23)
    for (const p of lodge.piers) {
      const [x, z] = at(...p)
      k.box(x, wallHeights.pier / 2 - 0.1, z, 0.46, wallHeights.pier + 0.2, 0.46, brickwork, 0, Math.PI / 6)
      k.box(x, wallHeights.pier + 0.04, z, 0.56, 0.1, 0.56, coping, 0, Math.PI / 6)
    }
    run(hedgeLine(), 0.5, 0.24)
    run(streetWall.low, wallHeights.low, 0.23)
    run(streetWall.high, wallHeights.high, 0.23)
    run(streetWall.rest, wallHeights.high, 0.23)
    const [a, b] = streetWall.door
    // Boarded green door flush with the street face.
    wall(k, a, b, (w) => {
      k.box(0, 1.03, 0.02, w, 2.06, 0.08, 'enamel:#1f6a50')
      for (let i = 1; i < 6; i++) k.box((i / 6 - 0.5) * w, 1.03, 0.061, 0.014, 2.0, 0.006, '#0f3a2b')
      k.box(0, 2.16, 0, w, 0.2, 0.23, brickwork)
      k.box(0, wallHeights.high + 0.03, 0, w, 0.07, 0.29, coping)
      // Frame, latch and a stone threshold.
      for (const s of both) k.box(s * (w / 2 - 0.04), 1.03, 0.065, 0.08, 2.06, 0.03, 'enamel:#184f3d')
      k.box(0, 2.02, 0.065, w, 0.08, 0.03, 'enamel:#184f3d')
      k.ball(w * 0.33, 1.0, 0.09, 0.035, 0.035, 0.035, '#b59a55')
      k.box(0, 0.01, 0.06, w, 0.1, 0.2, coping)
    })
    // Gravel entrance and the walk to the front steps.
    const ring = (points: Vec2[]) => points.map(([x, z]) => at(x, z))
    k.convexGround(
      ring([
        [10.2, 0.35],
        [10.2, 4.4],
        [12.45, 4.4],
        [13.6, 0.35],
      ]),
      0.03,
      'aggregate:#d3c19b'
    )
    k.convexGround(
      ring([
        [6.1, 0.9],
        [6.1, 2.1],
        [10.2, 2.1],
        [10.2, 0.9],
      ]),
      0.03,
      'aggregate:#d3c19b'
    )
    k.convexGround(
      ring([
        [-0.6, -13.4],
        [-0.6, -12.5],
        [13.8, -12.5],
        [13.8, -13.4],
      ]),
      0.02,
      'pavement:#a9a294'
    )
    k.convexGround(
      ring([
        [13.2, -31],
        [13.2, -12.4],
        [15.2, -12.4],
        [15.8, -31],
      ]),
      0.02,
      'pavement:#a9a294'
    )
    k.convexGround(
      ring([
        [9.7, -30.4],
        [9.7, -22.1],
        [13.2, -22.1],
        [13.2, -30.4],
      ]),
      0.02,
      'pavement:#a9a294'
    )
  })
}

/** Plants stay rigid, each on its own ground height. */
function planting(k: Kit, site: Feature, grade: (x: number, z: number) => number) {
  const rose = foliage('#66843f'),
    dull = foliage('#5a7340'),
    beech = foliage('#6f9145')
  const beds: [number, number, number, number, Foliage][] = [
    // Roses and shrubs stand half a metre above the wall, thickest at the south end.
    [-1.5, 3.2, 2.1, 1.95, dull],
    [0.3, 3.35, 1.7, 1.45, rose],
    [1.7, 3.3, 1.6, 1.3, rose],
    [3.0, 3.4, 1.7, 1.4, dull],
    [4.4, 3.3, 1.6, 1.3, rose],
    [5.7, 3.4, 1.6, 1.2, rose],
    [7.2, 3.3, 1.7, 1.45, rose],
    [8.7, 3.4, 1.7, 1.3, dull],
    [1, 2.1, 1.3, 1, dull],
    [3.8, 2.2, 1.4, 0.95, rose],
    [0.6, 0.9, 1.0, 1.3, dull],
    [5.2, 0.75, 0.9, 0.8, rose],
    [-1.5, 1.4, 1.6, 1.9, dull],
  ]
  beds.forEach(([x, z, w, h, look], i) =>
    leafyShrub(k, [x, grade(x, z) - 0.02, z], w, h, look, { seed: i * 1.7, cards: Math.round(24 * w * h) })
  )
  // Cream and pink roses over the low wall.
  for (let i = 0; i < 44; i++) {
    const [x, z, w, h] = beds[i % 8],
      a = i * 2.4
    k.ball(
      x + Math.cos(a) * w * 0.4,
      grade(x, z) + h * (0.84 + 0.14 * Math.sin(i)),
      z + Math.sin(a) * w * 0.4,
      0.055,
      0.05,
      0.055,
      i % 3 ? '#efe6bb' : '#e3b3b5'
    )
  }
  // Clipped beech on the low wall at the corner of the two streets.
  const at = frontFrame(site.points, lodge.edge),
    a = at(0, 0),
    ux = at(1, 0),
    c = ux[0] - a[0],
    s = ux[1] - a[1]
  const local = ([x, z]: Vec2): Vec2 => [(x - a[0]) * c + (z - a[1]) * s, (z - a[1]) * c - (x - a[0]) * s]
  const line = hedgeLine().map(local)
  for (let i = 1; i < line.length; i++)
    wall(k, line[i - 1], line[i], (w) => {
      const mid: Vec2 = [(line[i - 1][0] + line[i][0]) / 2, (line[i - 1][1] + line[i][1]) / 2],
        g = grade(...mid) + 0.52,
        h = wallHeights.hedge - 0.52
      k.box(0, g + h / 2 - 0.05, 0, w - 0.1, h - 0.18, 0.34, beech.core)
      const n = Math.round(w * 62)
      for (let j = 0; j < n; j++) {
        const t = (j * 0.6180339887) % 1,
          v = (j * 0.7548776662) % 1,
          over = j % 5 === 0,
          side = j % 2 ? 1 : -1,
          x = (t - 0.5) * (w + 0.1),
          y = over ? g + h - 0.16 : g + v * (h - 0.12),
          z = over ? (v - 0.5) * 0.44 : side * 0.17,
          turn = Math.sin(j * 7.3) * 1.2,
          size = 0.3 + ((j * 0.31) % 1) * 0.12,
          bright = (0.78 + 0.3 * v) * (beech.light ?? 1)
        leafCard(
          k,
          (across, up) => {
            const p = across * size * 0.34,
              q = (up - 0.3) * size
            return over
              ? [x + p, y + q * 0.55, z + q * Math.sin(turn) * 0.6]
              : [
                  x + p * Math.cos(turn) + q * Math.sin(turn),
                  y + q * Math.cos(turn) * 0.9,
                  z + side * (0.02 + 0.13 * up),
                ]
          },
          beech.tints[j % beech.tints.length],
          [0.6 * bright, 1.05 * bright]
        )
      }
    })
}

export function parkLodge(k: Kit, site: Feature) {
  const p = site.points
  if (k.scope === 'district') {
    apron(k, p[5], p[6])
    apron(k, p[7], p[8])
    garden(k, site)
  }
  onFront(k, site, lodge.edge, (w, base, grade) => {
    villa(k, w, base, grade)
    wings(k, base, grade)
    if (k.scope !== 'district') return
    planting(k, site, grade)
    const [a, b] = lodge.rail,
      g = Math.min(grade(...a), grade(...b))
    railings(k, a, b, g + 0.05, 1.25)
  })
  return true
}
