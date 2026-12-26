import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { type Kit, terrain } from '../kit'
import { hedge } from '../regional/emmanuelNewCourt'
import {
  bladedWindow,
  blade,
  brick,
  cladding,
  cladWall,
  clerestoryLights,
  coping,
  dark,
  facing,
  fin,
  flat,
  glass,
  joinery,
  lay,
  narrowLight,
  pale,
  plainDoor,
  plantLouvre,
  seam,
  seams,
  sheeted,
  upright,
  zinc,
} from '../regional/westRoadMusic'
import {
  board,
  canopy,
  hall,
  hallCentre,
  hallTurn,
  hoop,
  hoops,
  piers,
  yew,
  yewSize,
} from '../regional/westRoadMusicPlan'
import { walkHeight } from '../walkHeight'
import { masonry, opening, type Opening } from './botolphMasonry'
import type { BuildingDetail } from './types'

// West Road Concert Hall and the Faculty of Music, by Sir Leslie Martin with
// Colen Lumley and Ivor Richards, opened in 1977–8. Cowper Griffith added the
// Centre for Music and Science along the west side in 2001–2. The view on the
// hall's own page shows the east front, those of 2000 and 2003 the north-west,
// and a Selwyn College aerial of 2017 the roofs. Levels follow the 2022 surface.
// https://www.westroad.org/about
// https://cambridge2000.com/cambridge2000/html/0007/P7071622.html
// https://www.cambridge2000.com/cambridge2000/html/2003/P31310652.html
// https://www.sel.cam.ac.uk/node/5626
// The south front, the west recess, the north windows and the light well are estimates.
const rim = 5.15,
  inner = 2.85,
  eave = 2.9,
  step = 3.55
const top = 12.8,
  // Foot and head of the two slopes, west and then east.
  slopes = { west: [6.65, 11.4], east: [6.9, 11.6], ridge: [-7.3, 4.4] }
const fascia = 2.3,
  fins = 11.2

const model: BuildingDetail = {
  id: 'w112682562',
  name: 'West Road Concert Hall',
  aliases: ['Faculty of Music', 'Music Faculty, University of Cambridge', 'Centre for Music and Science'],
  view: [-663, 156.5, -675.6, 166, 5],
  eaves: rim,
  roofRise: 0,
  mass(k, site) {
    const p = site.points,
      level = foundationLevel(site)
    const base = (a: Vec2, b: Vec2) => (k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base)
    const c = Math.cos(hallTurn),
      s = Math.sin(hallTurn)
    const q = p.map(([x, z]): Vec2 => {
      const dx = x - hallCentre[0],
        dz = z - hallCentre[1]
      return [dx * c - dz * s, dx * s + dz * c]
    })
    const between = (a: Vec2, b: Vec2, axis: 0 | 1, t: number) =>
      a[1 - axis] + ((b[1 - axis] - a[1 - axis]) * (t - a[axis])) / (b[axis] - a[axis])
    /** Mapped wall lines where they cross a line of the plan. */
    const east = (v: number): Vec2 => [between(q[1], q[2], 1, v), v],
      north = (u: number): Vec2 => [u, between(q[2], q[3], 0, u)],
      west = (v: number): Vec2 => [between(q[7], q[0], 1, v), v]

    k.at(hallCentre[0], 0, hallCentre[1], hallTurn, () => {
      auditorium(k)

      // Roofs fall inwards from the outer walls to a flat gutter round the hall.
      const wide = 7.55,
        deep = 8
      const ne: Vec2 = [q[2][0] - wide, north(q[2][0] - wide)[1] + deep],
        se: Vec2 = [east(20.4)[0] - wide, 20.4],
        nw: Vec2 = [4.6, north(4.6)[1] + deep]
      const eastFall = (u: number, v: number) => rim - ((east(v)[0] - u) * (rim - inner)) / wide
      const northFall = (u: number, v: number) => rim - ((v - north(u)[1]) * (rim - inner)) / deep
      const southFall = (_: number, v: number) => rim - ((27.2 - v) * (rim - inner)) / 6.8
      const westFall = (u: number) => rim - ((u + 21.2) * (rim - inner)) / 7.2
      const corner = east(27.2)
      sheeted(k, [q[2], corner, se, ne], eastFall, 'u')
      sheeted(k, [q[2], north(4.6), nw, ne], northFall, 'v')
      sheeted(k, [[-21.2, 27.2], corner, se, [-14, 20.4]], southFall, 'v')
      sheeted(
        k,
        [
          [-21.2, 5.4],
          [-21.2, 27.2],
          [-14, 20.4],
          [-14, 5.4],
        ],
        westFall,
        'u'
      )
      // The sheet stops just inside the end wall, so that its edge cannot show through.
      sheeted(
        k,
        [
          [-21.2, -12.68],
          [-21.2, 5.4],
          [-16.35, 5.4],
          [-16.35, -12.68],
        ],
        westFall,
        'u'
      )
      for (const [a, b] of [
        [q[2], ne],
        [corner, se],
        [
          [-21.2, 27.2],
          [-14, 20.4],
        ],
      ] as Vec2[][])
        k.rod(a[0], rim + 0.01, a[1], b[0], inner + 0.01, b[1], 0.03, seam, 5)
      const deck = (u: number, v: number, U: number, V: number, y: number, tint = flat) =>
        lay(
          k,
          [
            [u, v],
            [U, v],
            [U, V],
            [u, V],
          ],
          () => y,
          tint
        )
      lay(k, [[11.2, nw[1]], ne, se, [11.2, 20.4]], () => inner, flat)
      deck(4.6, nw[1], 11.2, hall.north, inner)
      deck(-14, hall.south, 11.2, 14.6, inner)
      deck(-14, 14.6, -6.9, 20.4, inner)
      deck(-0.5, 14.6, 11.2, 20.4, inner)
      deck(-14, 5.4, -13.4, hall.south, inner)

      // A small open court lights the rooms south of the hall.
      const well: Vec2[] = [
        [-6.9, 14.6],
        [-0.5, 14.6],
        [-0.5, 20.4],
        [-6.9, 20.4],
      ]
      for (const [i, j] of [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
      ]) {
        upright(k, well[i], well[j], -0.2, inner, brick)
        facing(k, well[i], well[j], (w) => {
          k.box(0, 1.35, 0.02, w - 1.4, 1.7, 0.06, joinery)
          for (const t of [-1, 0, 1])
            k.box((t * (w - 1.4)) / 3, 1.35, 0.05, (w - 1.4) / 3 - 0.12, 1.55, 0.03, glass)
        })
      }

      // North block: one sheet rises towards the hall and stops at a flat roof.
      const rake = (_: number, v: number) => 5.6 + ((v + 26.8) * 1.5) / 7.5
      sheeted(k, [q[3], north(4.6), [4.6, -19.3], [-12.14, -19.3]], rake, 'v')
      upright(k, [-12.14, -19.3], [4.6, -19.3], 4.95, rake(0, -19.3))
      upright(k, [4.6, -19.3], north(4.6), [inner - 0.1, 5], [rake(0, -19.3), rake(0, north(4.6)[1])])
      deck(-12.4, -19.3, 4.6, hall.north, 5)
      upright(k, [4.6, hall.north], [4.6, -19.3], inner - 0.1, 5, brick)
      upright(k, [-12.14, -19.5], [-12.4, hall.north], 3.8, 5, brick)

      // Brick store in the north-west corner, with a flat roof behind a parapet.
      lay(k, [q[4], q[5], [-16.3, -12.7], [-12.1, -12.7]], () => 3.9, flat)
      upright(k, [-16, -12.7], [-16, -19.3], 3.85, 5, brick)
      upright(k, [-16, -19.25], [-12.1, -19.25], 3.85, 5, brick)
      upright(k, [-16.3, -15.87], [-16.3, -12.7], 2.3, 5, brick)
      k.box(-16.15, 5.04, -16.15, 0.42, 0.09, 6.95, coping)
      k.box(-14.25, 5.04, -19.4, 4.25, 0.09, 0.42, coping)

      // Music and Science: a lean-to, a clerestory and a second step to the hall.
      const lean = (u: number, v: number) => step - ((-21.2 - u) * (step - eave)) / (-21.2 - west(v)[0])
      const nLean = (_: number, v: number) => step - ((-12.7 - v) * (step - eave)) / 3.15
      const mid: Vec2 = [-21.2, -12.7]
      sheeted(k, [q[7], q[6], [-16.3, -12.7], mid], nLean, 'v')
      sheeted(k, [q[7], mid, [-21.2, hall.south], west(hall.south)], lean, 'u')
      k.rod(q[7][0], eave + 0.02, q[7][1], mid[0], step + 0.02, mid[1], 0.03, seam, 5)
      upright(k, [-16.3, -12.7], mid, 3.45, rim)
      upright(k, [-21.2, -12.5], [-16.35, -12.5], [rim - 0.1, 3.5], rim)
      k.box(-18.75, rim + 0.02, -12.6, 5, 0.07, 0.3, zinc)
      facing(k, [-16.3, -12.7], mid, () => clerestoryLights(k, 0.85, 3.98, 4.84, 3, 0.68))
      upright(k, mid, [-21.2, hall.south], 3.45, rim)
      facing(k, mid, [-21.2, hall.south], () => {
        for (const x of [-4.4, 1]) clerestoryLights(k, x, 4.05, 4.75, 4, 0.92)
      })
      const second = (u: number) => 4.95 + (u + 16.35) * 0.254
      sheeted(
        k,
        [
          [-16.35, -12.7],
          [-16.35, 5.4],
          [-13.4, 5.4],
          [-13.4, -12.7],
        ],
        second,
        'u'
      )
      sheeted(
        k,
        [
          [-13.4, -12.7],
          [-13.4, -7.8],
          [-12.4, -7.8],
          [-12.4, -12.7],
        ],
        second,
        'u'
      )
      upright(k, [-16.35, -12.7], [-16.35, 5.4], 3.5, 4.95)
      upright(k, [-16.35, 5.4], [-13.4, 5.4], inner - 0.1, [4.95, second(-13.4)])
      upright(k, [-12.4, -12.7], [-16.35, -12.7], 3.8, [second(-12.4), 4.95])

      // The recess is open to the ground between the two west ranges.
      const foot = base(p[7], p[0]),
        open = 19.6
      upright(k, west(hall.south), [-21.2, hall.south], foot, [eave, step], brick)
      upright(k, [-21.2, hall.south], [-21.2, open], foot, step, brick)
      upright(k, [-21.2, hall.south], [-21.2, open], step, rim)
      upright(k, [-21.2, open], west(open), foot, [3.9, eave], brick)
      facing(k, [-21.2, hall.south], [-21.2, open], () => plainDoor(k, -1.2, -0.02, 1.7, 2.15))

      // South-west and south ranges: the same lean-to and clerestory.
      const high = 3.9
      const swLean = (u: number, v: number) => high - ((-21.2 - u) * (high - eave)) / (-21.2 - west(v)[0])
      const sLean = (u: number, v: number) =>
        high - ((v - 27.2) * (high - eave)) / (between(q[0], q[1], 0, u) - 27.2)
      sheeted(k, [q[0], [-21.2, 27.2], [-21.2, open], west(open)], swLean, 'u')
      sheeted(k, [q[0], q[1], corner, [-21.2, 27.2]], sLean, 'v')
      k.rod(q[0][0], eave + 0.02, q[0][1], -21.2, high + 0.02, 27.2, 0.03, seam, 5)
      upright(k, [-21.2, open], [-21.2, 27.2], high - 0.1, rim)
      upright(k, [-21.2, 27.2], corner, high - 0.1, rim)
      facing(k, [-21.2, 27.2], corner, (w) => {
        for (let i = 0; i < 5; i++) clerestoryLights(k, ((i + 0.5) / 5 - 0.5) * (w - 3), 4.24, 4.86, 4, 0.92)
      })
      // Thin metal edge along the highest line of each range.
      k.box(-21.13, rim + 0.02, 7.25, 0.24, 0.07, 40, zinc)
      facing(k, [-21.2, 27.2], corner, (w) => k.box(0, rim + 0.02, -0.07, w, 0.07, 0.24, zinc))
    })

    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length],
        low = base(a, b)
      facing(k, a, b, (w) => {
        const lip = (l: number, r: number, y: number, deep = 0.3) =>
          k.box((l + r) / 2, y, 0.05 - deep / 2 + 0.03, r - l, 0.09, deep, zinc)
        if (i === 0) skirt(k, w, low, 12, true)
        else if (i === 1) eastFront(k, w, low)
        else if (i === 2) {
          const turn = 16.4 - w / 2,
            m = (turn + w / 2) / 2,
            e = (turn - w / 2) / 2
          k.at(e, 0, 0, 0, () => {
            const strips = [-4.6, -0.7, 3.2].map((x) => opening(x, 3.2, 1.98, 2.33, 0.12))
            masonry(k, 16.4, low, 2.35, brick, strips)
            strips.forEach((o) => stripLight(k, o))
            cladWall(k, 16.4, [2.35, rim], [3.6, 3.62], [])
            k.box(0, 3.72, 0.026, 16.4, 0.02, 0.02, seam)
          })
          k.at(m, 0, 0, 0, () => {
            const r = w - 16.4
            masonry(k, r, low, 3.2, brick)
            cladWall(k, r, [3.2, 5.62], [4, 4.02], [])
          })
          lip(-w / 2, turn, rim + 0.03)
          lip(turn, w / 2, 5.64)
        } else if (i === 3) {
          masonry(k, w, low, 3.2, brick)
          const y = (t: number) => 5.62 + t * 1.46
          k.tri([-w / 2, 3.2, 0.02], [w / 2, 3.2, 0.02], [w / 2, y(1), 0.02], cladding)
          k.tri([-w / 2, 3.2, 0.02], [w / 2, y(1), 0.02], [-w / 2, y(0), 0.02], cladding)
          for (let j = 0; j <= 12; j++)
            k.box(
              (j / 12 - 0.5) * (w - 0.03),
              (3.2 + y(j / 12)) / 2,
              0.032,
              0.024,
              y(j / 12) - 3.2,
              0.026,
              seam
            )
          k.rod(-w / 2, y(0) + 0.02, 0.02, w / 2, y(1) + 0.02, 0.02, 0.05, zinc, 6)
        } else if (i === 4) masonry(k, w, low, 5, brick)
        else if (i === 5) {
          masonry(k, w, low, 5, brick)
          plainDoor(k, -0.35, -0.02, 2.1, 2.9)
          k.box(1.25, 2.35, 0.03, 0.26, 0.34, 0.03, 'enamel:#2d5f9a')
        } else if (i === 6) {
          const slots = [-1, 1].map((t) => opening(t * (w / 2 - 0.2), 0.34, low, fascia, 0.35))
          masonry(k, w, low, fascia, brick, slots, '#3c4041')
          for (const { x } of slots) k.box(x, (fascia + low) / 2, -0.36, 0.36, fascia - low, 0.03, dark)
          for (const x of [-2.7, 0.15, w / 2 - 0.58]) pier(k, x, low)
          edge(k, 0, w)
        } else {
          // The recess leaves a gap between Music and Science and the south-west block.
          const n = hall.south - q[7][1],
            m = 19.6 - q[7][1]
          k.at((n - w) / 2, 0, 0, 0, () => skirt(k, n, low, 8, false))
          k.at(m / 2, 0, 0, 0, () => skirt(k, w - m, low, 4, true))
        }
      })
    })
    if (k.scope === 'district') setting(k, p[1], p[2], level)
    return true
  },
}
export default model

/** The zinc hall over brick walls, with seven fins on each long slope. */
function auditorium(k: Kit) {
  const { west: W, east: E, north: N, south: S } = hall,
    [l, r] = slopes.ridge,
    long = S - N
  const [w0, w1] = slopes.west,
    [e0, e1] = slopes.east
  const wSlope = (u: number) => w0 + ((u - W) * (w1 - w0)) / (l - W),
    eSlope = (u: number) => e0 + ((E - u) * (e1 - e0)) / (E - r)
  sheeted(
    k,
    [
      [W, N],
      [W, S],
      [l, S],
      [l, N],
    ],
    wSlope,
    'u',
    0.5
  )
  sheeted(
    k,
    [
      [r, N],
      [r, S],
      [E, S],
      [E, N],
    ],
    eSlope,
    'u',
    0.5
  )
  lay(
    k,
    [
      [l, N],
      [r, N],
      [r, S],
      [l, S],
    ],
    () => top,
    pale
  )
  const light = 'metal:#b3babc'
  upright(k, [l, N], [l, S], w1, top, light, 0.5)
  upright(k, [r, S], [r, N], e1, top, light, 0.5)
  for (const u of [l, r]) k.box(u, top + 0.05, (N + S) / 2, 0.3, 0.16, long + 0.2, light)
  for (const v of [N, S]) k.box((l + r) / 2, top + 0.05, v, r - l + 0.2, 0.16, 0.3, light)
  for (let i = 1; i < hall.bays; i++) {
    const v = N + (i * long) / hall.bays
    fin(k, v, [W, w0], [l, w1], fins)
    fin(k, v, [E, e0], [r, e1], fins)
  }

  // Both ends stand upright, with two level joints across the sheets.
  const zincFoot = 6.2
  for (const [v, side] of [
    [N, -1],
    [S, 1],
  ]) {
    const face = (a: number, b: number, h: [number, number]) =>
      side > 0
        ? upright(k, [a, v], [b, v], zincFoot, h, cladding, 0.55)
        : upright(k, [b, v], [a, v], zincFoot, [h[1], h[0]], cladding, 0.55)
    face(W, l, [w0, w1])
    face(l, r, [top, top])
    face(r, E, [e1, e0])
    const across = (y: number, a: number, b: number) =>
      k.box((a + b) / 2, y, v + side * 0.014, b - a, 0.024, 0.03, seam)
    across(8.45, W + ((8.45 - w0) * (l - W)) / (w1 - w0), E - ((8.45 - e0) * (E - r)) / (e1 - e0))
    across(10.6, W + ((10.6 - w0) * (l - W)) / (w1 - w0), E - ((10.6 - e0) * (E - r)) / (e1 - e0))
    k.box((W + E) / 2, zincFoot, v + side * 0.03, E - W + 0.1, 0.08, 0.12, zinc)
    for (const [u, y0, U, y1] of [
      [W, w0, l, w1],
      [E, e0, r, e1],
    ])
      k.rod(u, y0 + 0.02, v, U, y1 + 0.02, v, 0.05, zinc, 6)
  }
  upright(k, [-13.4, S], [E, S], inner - 0.1, zincFoot, brick)
  upright(k, [4.6, N], [W, N], 4.9, zincFoot, brick)
  upright(k, [E, N], [4.6, N], inner - 0.1, zincFoot, brick)
  facing(k, [W, S], [E, S], () => {
    for (const x of [-2, 1.35]) plantLouvre(k, x, 2.5, 6.45, 8.35)
  })

  // West wall: a zinc box gutter to the north, then the brick stands forward.
  upright(k, [W, N], [W, -7.8], 3.8, 5.4, brick)
  k.box(W - 0.3, 5.86, (N - 7.8) / 2, 0.7, 0.66, 7.1, zinc)
  k.box(W - 0.12, 5.42, (N - 7.8) / 2, 0.36, 0.3, 7.1, cladding)
  upright(k, [W, -7.8], [-13.4, -7.8], 3.8, zincFoot, brick)
  upright(k, [-13.4, -7.8], [-13.4, S], inner - 0.1, zincFoot, brick)
  lay(
    k,
    [
      [-13.4, -7.8],
      [W, -7.8],
      [W, S],
      [-13.4, S],
    ],
    () => zincFoot,
    zinc
  )
  upright(k, [W, N], [W, S], zincFoot - 0.05, w0 + 0.02)
  k.box(-13.36, zincFoot + 0.03, (S - 7.8) / 2, 0.24, 0.08, S + 7.8, zinc)

  // East gutter over the lower range.
  lay(
    k,
    [
      [E, N],
      [11.2, N],
      [11.2, S],
      [E, S],
    ],
    () => 6.8,
    flat
  )
  upright(k, [11.2, S], [11.2, N], inner - 0.1, 6.8, brick)
  upright(k, [11.2, N], [E, N], inner - 0.1, 6.8, brick)
  upright(k, [E, S], [11.2, S], inner - 0.1, 6.8, brick)
  k.box(11.12, 6.84, (N + S) / 2, 0.3, 0.1, long + 0.1, zinc)
}

const pier = (k: Kit, x: number, low: number) =>
  k.box(x, (fascia + low) / 2, 0.035, 0.38, fascia - low, 0.1, brick)

/** Deep seamed fascia over a low brick wall. */
function edge(k: Kit, x: number, w: number) {
  k.box(x, (fascia + eave) / 2 + 0.005, 0.01, w + 0.16, eave - fascia + 0.07, 0.24, cladding)
  const n = Math.max(1, Math.round(w / 0.6))
  for (let i = 0; i <= n; i++)
    k.box(x + (i / n - 0.5) * w, (fascia + eave) / 2, 0.138, 0.024, eave - fascia, 0.03, seam)
  k.box(x, eave + 0.05, 0.02, w + 0.2, 0.05, 0.3, zinc)
}

/** Brick bays under the lean-to, with or without tall narrow lights. */
function skirt(k: Kit, w: number, low: number, bays: number, lit: boolean) {
  const bay = w / bays
  const holes: Opening[] = lit
    ? Array.from({ length: bays }, (_, i) => opening((i + 0.5) * bay - w / 2, 0.75, 0.25, fascia - 0.02, 0.17))
    : []
  masonry(k, w, low, fascia, brick, holes)
  for (const o of holes) narrowLight(k, o.x, o.sill, o.head, o.w)
  for (let i = 0; i <= bays; i++) pier(k, (i / bays - 0.5) * (w - 0.38), low)
  edge(k, 0, w)
}

function stripLight(k: Kit, { x, w, sill, head }: Opening) {
  k.box(x, (sill + head) / 2, -0.11, w, head - sill, 0.04, glass)
  k.box(x, sill + 0.02, -0.03, w, 0.05, 0.14, coping)
  for (const s of [-1, 0, 1])
    k.box(x + (s * (w - 0.05)) / 2, (sill + head) / 2, -0.07, 0.05, head - sill, 0.06, blade)
}

function eastFront(k: Kit, w: number, low: number) {
  const x = (s: number) => s - w / 2,
    brickTop = 2.35
  const door = opening(canopy.middle, 3.3, low, 2.3, 0.5),
    strip = opening(x(57.7), 3.8, 1.98, 2.33, 0.12)
  masonry(k, w, low, brickTop, brick, [door, strip])
  stripLight(k, strip)
  // The brickwork stands a little forward from here to the corner of West Road.
  k.box(x(55.2), (brickTop + low) / 2, 0.03, 0.7, brickTop - low, 0.09, brick)

  // Glazed entrance in the shade of the canopy.
  k.at(door.x, 0, 0, 0, () => {
    k.box(0, 1.12, -0.47, 3.3, 2.44, 0.05, glass)
    for (const u of [-1.6, -0.86, 0, 0.86, 1.6]) k.box(u, 1.12, -0.42, u ? 0.08 : 0.12, 2.36, 0.09, blade)
    for (const y of [0.06, 2.02, 2.27]) k.box(0, y, -0.42, 3.3, y > 2.2 ? 0.08 : 0.07, 0.08, blade)
    for (const u of [-0.13, 0.13]) k.rod(u, 0.85, -0.34, u, 1.35, -0.34, 0.017, 'metal:#c1c5c5', 6)
    k.box(0, low / 2 - 0.01, -0.2, 3.3, -low + 0.02, 0.6, 'stone:#a8a297')
  })

  // The south end follows the lean-to and stands against the Pendlebury Library.
  const lean = 7.05
  k.tri([x(0), brickTop, 0.02], [x(lean), brickTop, 0.02], [x(lean), 3.9, 0.02], cladding)
  k.tri([x(0), brickTop, 0.02], [x(lean), 3.9, 0.02], [x(0), eave, 0.02], cladding)
  const upper = w - lean
  k.at(lean / 2, 0, 0, 0, () => {
    // Windows share the pitch of the fins. A blank corner ends the row in the north.
    const gaps = Array.from({ length: 9 }, (_, i) => ({ x: upper / 2 - 6 - 1.45 - i * 3.5, w: 2.9 }))
    cladWall(k, upper, [brickTop, rim], [2.8, 4.6], gaps)
    for (const g of gaps) bladedWindow(k, g, 2.8, 4.6)
    k.box(upper / 2 - 2.95, 3.68, 0.026, 5.9, 0.02, 0.02, seam)
    k.box(0, rim + 0.03, -0.07, upper + 0.08, 0.09, 0.3, zinc)
    k.box(0, brickTop, 0.03, upper, 0.05, 0.12, zinc)
  })
}

/** Canopy, paving, cycle hoops, name board and hedge outside the east front. */
function setting(k: Kit, a: Vec2, b: Vec2, level: number) {
  facing(k, a, b, () => {
    const { middle: m, reach, width, low, high } = canopy
    const ground = (u: number, v: number) => k.ground(u, v) - level
    terrain(k, () => {
      const stone = 'flags:#a39a8b'
      k.convexGround(
        [
          [m - 3.1, 0.06],
          [m - 3.1, 6.1],
          [17.3, 6.9],
          [17.3, 0.06],
        ],
        0.012,
        stone
      )
    })
    k.box(m, (low + high) / 2 + 0.06, reach / 2, width, high - low - 0.12, reach, cladding)
    k.box(m, high + 0.01, reach / 2 + 0.01, width + 0.06, 0.06, reach + 0.06, zinc)
    // The fascia flares out to a thin lip above the soffit.
    k.box(m, low + 0.06, reach / 2 + 0.05, width + 0.2, 0.11, reach + 0.1, zinc)
    k.box(m, low - 0.01, reach / 2, width - 0.1, 0.05, reach - 0.1, 'matte:#c8a883')
    for (const s of [-1, 1])
      for (let i = 1; i < 8; i++)
        k.box(
          m + s * (width / 2 + 0.005),
          (low + high) / 2 + 0.08,
          (i * reach) / 8,
          0.02,
          high - low - 0.2,
          0.024,
          seam
        )
    for (let i = 1; i < 9; i++)
      k.box(
        m + (i / 9 - 0.5) * width,
        (low + high) / 2 + 0.08,
        reach + 0.005,
        0.024,
        high - low - 0.2,
        0.02,
        seam
      )
    for (const [u, v] of piers) {
      const g = ground(u, v) - 0.12
      k.box(u, (g + low) / 2, v, canopy.pier, low - g, canopy.pier, brick)
    }
    // Black lamps lean out from the heads of the outer piers.
    for (const s of [-1, 1]) {
      const u = m + s * (width / 2 - 0.5)
      k.box(u, 3.12, reach - 0.02, 0.32, 0.16, 0.24, 'enamel:#25282a', 0.5)
      k.rod(u, 3.2, reach - 0.2, u, 3.2, reach - 0.05, 0.025, 'enamel:#25282a', 6)
    }
    for (const [u, v] of hoops) {
      const g = ground(u, v),
        h = hoop.high + g,
        r = hoop.reach / 2
      for (const s of [-1, 1]) k.rod(u, g - 0.05, v + s * r, u, h, v + s * r, 0.027, 'enamel:#e4e5e1', 6)
      for (const y of [h, h - 0.38]) k.rod(u, y, v - r - 0.02, u, y, v + r + 0.02, 0.027, 'enamel:#e4e5e1', 6)
    }
  })

  const [x, z] = board.at,
    g = walkHeight(x, z) - level
  k.at(x, g, z, board.yaw, () => {
    const mid = (board.low + board.high) / 2,
      h = board.high - board.low,
      post = 'enamel:#30363a'
    for (const s of [-1, 1])
      k.box((s * (board.wide + 0.13)) / 2, board.high / 2 - 0.05, 0, 0.13, board.high + 0.1, 0.13, post)
    k.box(0, mid, 0, board.wide, h, 0.07, 'enamel:#c9c9c6')
    const ink = '#33373a',
      style = { font: 'Arial, Helvetica, sans-serif', weight: 400, pixelsPerMetre: 260 }
    k.sign(0, board.high - 0.24, 0.042, 2.2, 0.23, 'West Road Concert Hall', 'transparent', ink, 0, style)
    k.sign(0, board.high - 0.43, 0.042, 1.7, 0.22, '& Faculty of Music', 'transparent', ink, 0, style)
    // Notice case with a pale sheet behind glass.
    k.box(0, mid - 0.2, 0.06, 1.35, 0.92, 0.07, 'metal:#8d8f8d')
    k.box(0, mid - 0.2, 0.09, 1.2, 0.77, 0.03, 'glass:#a7bcc0')
    k.sign(0, board.low + 0.16, 0.042, 1.15, 0.13, 'UNIVERSITY OF CAMBRIDGE', 'transparent', ink, 0, {
      ...style,
      font: 'Georgia, serif',
      pixelsPerMetre: 420,
    })
  })
  terrain(k, () => hedge(k, yew[0], yew[1], yewSize.high, yewSize.deep - 0.1, 2562, 0.24))
}
