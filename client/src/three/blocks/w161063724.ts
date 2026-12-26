import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { gateTower } from '../regional/jesusGatehouse'
import { gateApron } from '../regional/jesusGround'
import {
  along,
  archLine,
  both,
  copingTop,
  courtEdge,
  courtHole,
  courtLead,
  courtLight,
  courtParapet,
  courtPipe,
  courtQuoins,
  courtRoof,
  courtSlate,
  courtStack,
  courtStone,
  courtString,
  courtWall,
  courtWorn,
  haunches,
  level,
  lift,
  moulding,
  overhead,
  parapetString,
  plinthCourse,
  roundDoor,
  sheet,
  stepParapet,
  storeys,
  tudorBrown,
  tudorPatch,
  wall,
  type CourtLight,
} from '../regional/jesusWork'
import { porchCorner } from '../regional/jesusRingsPlan'
import type { BuildingDetail } from './types'

// Gatehouse and south range of Outer Court, Jesus College. The gate tower
// was begun about 1500 under Bishop Alcock. West of it stands the former
// grammar school of 1503–7 with a storey of 1718, burnt in 1950 and restored
// the year after. The wing to the east belongs to the Master’s Lodge and has
// a bay and porch of 1886 by R. H. Carpenter. The low porter’s lodge beside
// the Chimney is modern.
// https://www.geograph.org.uk/photo/8222015 (26 December 2025, the whole front)
// https://www.geograph.org.uk/photo/8222017 (26 December 2025, the tower)
// https://commons.wikimedia.org/wiki/File:Olympus_digital_camera_(8575168211).jpg (18 March 2013)
// https://commons.wikimedia.org/wiki/File:Cambridge._Jesus_College,_Bird's_Eye_View_(3611517396).jpg
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// The ground floor of the lodge wing, its court side and the roof slopes are
// estimates. The court front follows the bays that the Royal Commission lists.
const small: [number, number] = [3, 6]
const row = (
  xs: number[],
  [sill, h]: readonly [number, number],
  arch = false,
  more: Partial<CourtLight> = {}
): CourtLight[] => xs.map((x) => ({ x, sill, h, arch, panes: small, ...more }))
const ground: readonly [number, number] = [1.15, 1.55],
  first: readonly [number, number] = [4.2, 1.68],
  top: readonly [number, number] = [7.3, 1.52]
/** Strings below the first floor and over its windows. */
const strings = [3.88, 6.55]

function school(k: Kit, site: Feature, a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
  courtEdge(k, site, a, b, (w, base) => {
    const bays = [2.7, 6, 9.3, 12.55, 15.85, 19.9]
    courtWall(k, w, base, level(w, parapetString), tudorBrown, [
      ...row(bays.slice(0, 5), ground),
      ...row(bays, first),
      ...row(bays, top, true),
    ])
    plinthCourse(k, w, base)
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch })
    courtQuoins(k, 0, 1, 0.8, copingTop - 0.15)
    for (const x of [4.35, 10.9, 17.9]) courtPipe(k, x, x > 17 ? 2.8 : base)
  })
  courtEdge(k, site, c, d, (w, base, step) => {
    // Seven openings a floor. The second and sixth are doorways of about 1570.
    const bays = Array.from({ length: 7 }, (_, i) => 1.62 + 3.14 * i),
      doors = [bays[1], bays[5]]
    courtWall(
      k,
      w,
      base,
      level(w, parapetString),
      tudorBrown,
      [
        ...row([bays[0]], ground, false, { lights: 1 }),
        ...row([bays[2], bays[3], bays[4], bays[6]], ground),
        ...row(bays, first, true),
        ...row(bays, top, true),
      ],
      doors.map((x) => roundDoor.hole(x, base, step(x)))
    )
    for (const x of doors) roundDoor(k, x, base, step(x), tudorBrown)
    plinthCourse(
      k,
      w,
      base,
      doors.map((x): Vec2 => [x - 0.86, x + 0.86])
    )
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch })
    courtQuoins(k, w, -1, 0.8, copingTop - 0.15)
    for (const x of [6.3, 15.8]) courtPipe(k, x, base)
  })
  // The end of 1718 with its low gable.
  courtEdge(k, site, d, a, (w, base) => {
    const line: Vec2[] = [
        [0, copingTop],
        [w / 2, copingTop + 0.72],
        [w, copingTop],
      ],
      bays = [w * 0.29, w * 0.71]
    courtWall(k, w, base, level(w, parapetString), tudorBrown, [
      ...row(bays, ground),
      ...row(bays, first),
      ...row(bays, top, true),
    ])
    plinthCourse(k, w, base)
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch, top: line, ends: [0.08, 0.08] })
    courtQuoins(k, 0, 1, 0.8, copingTop - 0.15)
    courtQuoins(k, w, -1, 0.8, copingTop - 0.15)
  })
  overhead(k, site, () => courtRoof(k, [a, b, c, d], 10.95, { eave: 10.15 }))
}

/** Two-storey canted bay of the lodge, with stepped battlements. */
function bay(k: Kit, base: number) {
  const [l, r, out] = [1.4, 6.3, 0.95],
    p: Vec2[] = [
      [l, 0],
      [l + out, out],
      [r - out, out],
      [r, 0],
    ]
  for (let i = 1; i < p.length; i++) {
    const [a, z] = p[i - 1],
      [b, v] = p[i],
      w = Math.hypot(b - a, v - z),
      front = i === 2
    k.at(a, 0, z, Math.atan2(z - v, b - a), () => {
      const lights = front ? 4 : 1,
        open = front ? w - 0.3 : 0.62
      const row = ([sill, h]: Vec2): CourtLight => ({
        x: w / 2,
        sill,
        h,
        w: open,
        lights,
        jamb: 0.14,
        hood: 'none',
        sash: true,
        panes: [3, 3],
      })
      const set = [row([0.95, 2.05]), row([4.1, 2.08])]
      wall(k, w, base, level(w, 6.72), courtStone, set.map(courtHole))
      for (const o of set) courtLight(k, o, courtStone)
      courtString(k, w, 3.75, [], { h: 0.16, out: 0.08 })
      courtString(k, w, 6.72, [], { h: 0.16, out: 0.12 })
      const m = w / 2
      const line: Vec2[] = front
        ? [
            [0, 7.42],
            [0.3, 7.42],
            [0.3, 7.12],
            [0.85, 7.12],
            [0.85, 7.4],
            [m - 0.42, 7.4],
            [m - 0.42, 7.66],
          ]
        : [
            [0, 7.42],
            [0.3, 7.42],
            [0.3, 7.12],
            [m, 7.12],
          ]
      stepParapet(k, 6.72, [...line, ...line.map(([x, y]): Vec2 => [w - x, y]).reverse()], {
        thick: 0.24,
        string: false,
        low: 6.7,
      })
      // Shafts with carved caps on every angle.
      for (const x of [0, w]) {
        k.cyl(x, (base + 6.5) / 2, 0.01, 0.1, 0.1, 6.5 - base, courtStone, 8)
        k.cyl(x, 6.42, 0.02, 0.15, 0.1, 0.2, courtStone, 8)
      }
    })
  }
  k.tri([l, 6.9, 0], [l + out, 6.9, out], [r - out, 6.9, out], courtLead)
  k.tri([l, 6.9, 0], [r - out, 6.9, out], [r, 6.9, 0], courtLead)
}

function lodgeWing(k: Kit, site: Feature, a: Vec2, b: Vec2, c: Vec2, d: Vec2, porch: Vec2[]) {
  const sash = { sash: true, panes: [3, 3] as [number, number] }
  courtEdge(k, site, a, b, (w, base) => {
    courtWall(k, w, base, level(w, parapetString), tudorBrown, [
      ...row([7.27], ground, false, sash),
      ...row([7.27], first, false, sash),
      ...row([2.4, 4.9, 7.27], top, true, { panes: small }),
    ])
    plinthCourse(k, w, base, [[1.3, 6.4]])
    for (const y of strings) courtString(k, w, y, [[1.4, 6.3]])
    courtParapet(k, w, { brick: tudorPatch, ends: [0, -0.1] })
    courtPipe(k, 6.42, base)
    bay(k, base)
  })
  courtEdge(k, site, c, d, (w, base) => {
    // Most of the lights on this side are stopped up.
    const bays = [1.5, 4.1, 6.7],
      blind = 'plaster:#c9bda4'
    courtWall(k, w, base, level(w, parapetString), tudorBrown, [
      ...row([bays[1]], ground),
      ...row([bays[0]], ground, false, { blind }),
      ...row([bays[1], bays[2]], first, true, { blind }),
      ...row([bays[0]], first, true),
      ...row([bays[0], bays[2]], top, true, { blind }),
      ...row([bays[1]], top, true),
    ])
    plinthCourse(k, w, base)
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch })
    courtPipe(k, 2.8, base)
  })
  // Both sides run on until they meet the roof of the cloister range.
  overhead(k, site, () => {
    const [s, n] = [along(a, b, 10.4), along(d, c, 10.4)],
      ridge = 11.15
    courtRoof(k, [a, s, n, d], ridge, { eave: 10.15 })
    // Two last triangles make the valleys on the slope of the library.
    const end: Vec2 = [(s[0] + n[0]) / 2, (s[1] + n[1]) / 2],
      far = along([(a[0] + d[0]) / 2, (a[1] + d[1]) / 2], end, 12.5)
    for (const e of [s, n]) {
      k.tri(lift(e, 10.17), lift(far, ridge), lift(end, ridge), courtSlate)
      k.tri(lift(e, 10.17), lift(end, ridge), lift(far, ridge), courtSlate)
    }
    courtStack(k, 415.2, -565.4, 9.6, 14.1, { size: 1.0, yaw: -0.12, pots: 4 })
  })
  entrance(k, site, porch)
}

/** Three-storey porch in the angle of the lodge, with a door on its cut corner. */
function entrance(k: Kit, site: Feature, [p, q, r]: Vec2[]) {
  const { left, cut } = porchCorner,
    ring: Vec2[] = [p, along(p, q, left), along(q, r, cut), r],
    crown = 10.95
  for (let i = 1; i < ring.length; i++)
    courtEdge(k, site, ring[i - 1], ring[i], (w, base, step) => {
      const m = w / 2,
        face = i === 2,
        lights = face ? 2 : 1,
        more = { lights, panes: small, jamb: face ? 0.2 : 0.13, ...(face ? {} : { w: 0.36 }) }
      const set: CourtLight[] = [
        ...row([m], [7.35, 1.45], true, more),
        ...row([m], [4.2, 1.6], false, { ...more, hood: 'none' as const }),
        ...(face ? [] : row([m], [1.3, 1.4], false, { ...more, hood: 'none' as const })),
      ]
      const door = { half: 0.55, spring: 1.75, rise: 0.42 },
        hole = { x: m, w: 1.7, low: base, high: 2.5 }
      wall(k, w, base, level(w, 9.55), tudorBrown, [...set.map(courtHole), ...(face ? [hole] : [])])
      for (const o of set) courtLight(k, o, tudorBrown)
      if (face) {
        const floor = step(m),
          at = (g: number) => archLine({ ...door, spring: door.spring + floor }, base, g)
        k.at(m, 0, 0, 0, () => {
          moulding(k, [at(0.3), at(0.2), at(0.1), at(0)], [0.03, 0.03, -0.12, -0.3], courtStone)
          k.box(0, 1.15 + floor, -0.32, 1.12, 2.3, 0.05, 'matte:#59442f')
          for (let j = -3; j < 4; j++) k.box(j * 0.16, 1.1 + floor, -0.285, 0.02, 2.2, 0.02, '#3e2f22')
          k.box(0, floor - 0.06, 0.12, 1.5, 0.12, 0.8, 'portland:#b9ad96')
          k.ball(0.38, 1.05 + floor, -0.26, 0.035, 0.035, 0.03, '#2a2622')
        })
        haunches(k, m, at(0.3), 2.5, courtStone)
      }
      for (const y of [3.88, 7.0]) courtString(k, w, y, face && y < 3 ? [[0, w]] : [])
      const half: Vec2[] = face
        ? [
            [0, crown - 0.1],
            [0.34, crown - 0.1],
            [0.34, crown - 0.5],
            [m - 0.62, crown - 0.5],
            [m - 0.62, crown - 0.22],
            [m - 0.3, crown - 0.22],
            [m - 0.3, crown + 0.05],
          ]
        : [
            [0, crown - 0.1],
            [Math.min(0.25, m * 0.7), crown - 0.1],
            [Math.min(0.25, m * 0.7), crown - 0.5],
            [m, crown - 0.5],
          ]
      stepParapet(k, 9.55, [...half, ...half.map(([x, y]): Vec2 => [w - x, y]).reverse()], { thick: 0.3 })
      for (const s of both) courtQuoins(k, s < 0 ? 0 : w, -s, base, 9.45, 0.016)
    })
  overhead(k, site, () => {
    // The last corner stands against the lodge.
    const roof = [...ring, site.points[11]].map((v) => lift(v, 10.1))
    for (let i = 2; i < roof.length; i++) k.tri(roof[0], roof[i - 1], roof[i], courtLead)
  })
}

/** Low porter’s lodge between the garden and the Chimney. */
function porters(k: Kit, site: Feature, ring: Vec2[]) {
  const brick = tudorPatch,
    high = 2.85
  for (let i = 1; i < ring.length; i++)
    courtEdge(k, site, ring[i - 1], ring[i], (w, base) => {
      const light: CourtLight[] =
        i === 1
          ? [{ x: w * 0.45, sill: 1.05, h: 0.95, lights: 2, panes: [2, 3], hood: 'none', jamb: 0.12 }]
          : []
      courtWall(k, w, base, level(w, high - 0.12), brick, light)
      sheet(k, [w, 2.4, -0.3], [0, 2.4, -0.3], [0, high - 0.12, -0.3], [w, high - 0.12, -0.3], brick)
      k.box(w / 2, high - 0.07, -0.15, w + 0.08, 0.12, 0.42, courtWorn)
      k.box(w / 2, high - 0.18, 0.01, w, 0.07, 0.1, brick)
    })
  overhead(k, site, () => {
    const [a, b, c, d] = ring.map((p) => lift(p, 2.52))
    sheet(k, a, b, c, d, courtLead)
  })
}

export default {
  id: 'w161063724',
  name: 'Jesus College Gatehouse',
  aliases: [
    'Jesus College',
    'Jesus College Porters’ Lodge',
    'The Chimney',
    'Outer Court',
    'First Court, Jesus College',
  ],
  view: [397.6, -539, 403.8, -561.2, 7],
  wall: tudorBrown,
  mass: (k, b) => {
    const p = b.points
    gateTower(k, b, [p[5], p[6], p[15], p[16]])
    school(k, b, p[19], p[4], p[17], p[18])
    lodgeWing(k, b, p[7], p[8], p[13], p[14], [p[8], p[9], p[10]])
    porters(k, b, [p[0], p[1], p[2], p[3]])
    gateApron(k)
    return true
  },
} satisfies BuildingDetail
