import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  arcadeHead,
  arcadeLevel,
  arch,
  centreArch,
  courtLevel,
  middle,
  walkDeep,
  walkEnd,
  westBays,
  westFront,
  throughWest,
} from './johnsThirdPlan'
import {
  architrave,
  boarded,
  honey,
  ketton,
  lightOf,
  mould,
  opening,
  pierced,
  plum,
  spandrels,
  stained,
  strings,
  type Sash,
} from './johnsThirdWork'
import { hole, sheet, weathered, type Hole } from './magdaleneCourt'

// The arcade and the frontispiece of the west range of Third Court, 1669–73.
// Both are in metres along the court front from the south range, with z = 0 at
// the wall and the heights counted from the court. The view of 10 February
// 2018 gives the sizes, and the Royal Commission names the carvings.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_University_of_Cambridge,_Cambridge,_England_(40307565245).jpg
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge_third_court_02.JPG
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
const both = [-1, 1]
// The walk lies in deep shade behind the arches.
const cream = '#a89e89',
  dado = 'enamel:#2a2b2e',
  carved = 'portland:#a09480',
  relief = 'portland:#bdb19a'
const round = (half: number) => ({ rise: half, crown: 0 })

/** Round arch through a wall: both faces, the soffit, an archivolt and its imposts. */
export function roundArch(
  k: Kit,
  x: number,
  base: number,
  {
    half,
    spring,
    front = 0,
    back,
    tone = ketton,
  }: { half: number; spring: number; front?: number; back: number; tone?: string }
) {
  const w = 2 * half,
    top = spring + half
  const line = opening(w, base, top, 0, round(half))
  spandrels(k, x, line, top, front, tone)
  mould(k, x, [line, line], [front, back], tone)
  const head = (grow: number) => opening(w, spring, top, grow, round(half))
  mould(
    k,
    x,
    [head(0.24), head(0.24), head(0.2), head(0.06), head(0.05), head(0)],
    [front, front + 0.045, front + 0.07, front + 0.055, front + 0.03, front + 0.03],
    tone
  )
  for (const s of both) {
    // Imposts return into the arch on both jambs.
    k.box(
      x + s * (half + 0.12),
      spring - 0.045,
      (front + back) / 2 + 0.03,
      0.34,
      0.09,
      front - back + 0.1,
      tone
    )
    k.box(
      x + s * (half + 0.12),
      spring - 0.12,
      (front + back) / 2 + 0.015,
      0.29,
      0.06,
      front - back + 0.05,
      stained
    )
  }
  // The scrolled keystone reaches up to the architrave.
  const y = top + 0.19
  k.box(x, y, front + 0.075, 0.2, 0.42, 0.13, tone)
  for (const s of both) k.box(x + s * 0.075, y + 0.03, front + 0.1, 0.055, 0.4, 0.13, honey)
  k.rod(x - 0.12, y + 0.17, front + 0.13, x + 0.12, y + 0.17, front + 0.13, 0.055, honey, 8)
  k.rod(x - 0.1, y - 0.17, front + 0.12, x + 0.1, y - 0.17, front + 0.12, 0.045, honey, 8)
}

const entablature: [number, number, number, string][] = [
  [3.15, 0.11, 0.03, ketton],
  [3.26, 0.13, 0.05, ketton],
  [3.39, 0.35, 0.025, honey],
  [3.74, 0.06, 0.08, ketton],
  [3.8, 0.1, 0.16, ketton],
  [3.9, 0.07, 0.21, stained],
  [3.97, 0.04, 0.2, weathered],
]
/** Tuscan pilaster on the line between two bays. */
function pilaster(k: Kit, x: number, base: number, floor: number, z = 0) {
  const w = 0.44
  k.box(x, (base + 2.9) / 2, z + 0.02, w, 2.9 - base, 0.13, ketton)
  k.box(x, floor + 0.1, z + 0.035, w + 0.1, 0.2, 0.18, stained)
  k.box(x, floor + 0.25, z + 0.03, w + 0.06, 0.08, 0.15, ketton)
  k.box(x, 2.8, z + 0.03, w + 0.03, 0.035, 0.14, ketton)
  k.box(x, 2.94, z + 0.035, w + 0.04, 0.09, 0.15, ketton)
  k.box(x, 3.02, z + 0.045, w + 0.1, 0.07, 0.18, ketton)
  k.box(x, 3.1, z + 0.055, w + 0.15, 0.1, 0.2, honey)
}
const floorAt = (x: number) => arcadeLevel(x) - courtLevel

/** The open walk with its two faces, ceiling, doors and back wall. */
export function arcade(k: Kit, base: number) {
  const { half, spring, back } = arch
  const plain = westBays[0]
  const [left, right] = [middle.x - middle.half, middle.x + middle.half]
  for (const [from, to, bays] of [
    [plain.w, left, westBays.slice(1, 7)],
    [right, westFront.w, westBays.slice(7)],
  ] as const) {
    const holes = bays.map((b): Hole => ({ x: b.x, w: 2 * half, low: base, high: spring + half }))
    pierced(k, from, to, base, 3.16, 0, ketton, holes)
    // The inner face is plastered.
    k.at(0, 0, back, Math.PI, () =>
      pierced(
        k,
        -Math.min(to, walkEnd),
        -from,
        base,
        arcadeHead,
        0,
        cream,
        holes.filter((h) => h.x < walkEnd).map((h) => ({ ...h, x: -h.x }))
      )
    )
    for (const bay of bays) {
      roundArch(k, bay.x, base, { half, spring, back })
      if (bay.x > walkEnd) continue
      const line = opening(2 * half, base, spring + half, 0, round(half))
      k.at(0, 0, back, Math.PI, () => spandrels(k, -bay.x, line, spring + half, 0, cream))
    }
    const lines = bays.map((b) => b.x - b.w / 2)
    if (from > 5) lines.push(westFront.w - 0.23)
    for (const x of lines) pilaster(k, Math.max(from + 0.2, x), base, floorAt(x))
    if (from < 5) pilaster(k, left - 0.18, base, floorAt(left))
    strings(k, from, to, entablature, [
      ...lines.slice(from > 5 ? 0 : 1).map((x): Vec2 => [x, 0.46]),
      ...bays.map((b): Vec2 => [b.x, 0.2]),
    ])
  }
  // The end bay to the south is plain brick below the same string.
  strings(k, 0, plain.w, entablature)

  // Behind the arches: plaster over a black dado, dark doors and stair foots.
  const [s, n] = throughWest.map(
    (p) => (p[0] - westFront.a[0]) * westFront.u[0] + (p[1] - westFront.a[1]) * westFront.u[1]
  )
  const doors: [x: number, stairs: boolean][] = [
    [westBays[5].x + 0.45, false],
    [westBays[4].x - 0.35, true],
    [westBays[2].x, false],
    [westBays[7].x + 0.05, false],
    [westBays[8].x - 0.45, true],
    [westBays[11].x + 0.3, false],
  ]
  k.at(0, 0, -walkDeep, 0, () => {
    const cut = doors.map(([x]): Hole => ({ x, w: 0.98, low: base, high: 2.12 }))
    pierced(k, plain.w, s, base, arcadeHead, 0, cream, cut)
    pierced(k, n, walkEnd, base, arcadeHead, 0, cream, cut)
    for (const [from, to] of [
      [plain.w, s],
      [n, walkEnd],
    ]) {
      const marks = [
        from,
        ...doors
          .filter(([x]) => x > from && x < to)
          .sort((a, b) => a[0] - b[0])
          .flatMap(([x]) => [x - 0.58, x + 0.58]),
        to,
      ]
      for (let i = 1; i < marks.length; i += 2) {
        const [a, b] = [marks[i - 1], marks[i]]
        const y = (floorAt(a) + floorAt(b)) / 2
        if (b > a) k.box((a + b) / 2, y + 0.08, 0.005, b - a, 0.5, 0.05, dado)
      }
    }
    for (const [x, stairs] of doors) {
      const y = floorAt(x)
      for (const u of both) {
        k.box(x + u * 0.54, (y + 2.18) / 2, 0.01, 0.1, 2.18 - y, 0.09, stairs ? cream : dado)
        const deep = stairs ? 1.4 : 0.2
        k.at(x + u * 0.49, 0, u < 0 ? 0 : -deep, u * (-Math.PI / 2), () =>
          pierced(k, 0, deep, base, 2.12, 0, cream, [])
        )
      }
      k.box(x, 2.16, 0.01, 1.18, 0.09, 0.09, stairs ? cream : dado)
      if (stairs) {
        k.box(x, 1, -1.42, 1, 2.6, 0.04, '#28231f')
        for (let i = 0; i < 6; i++)
          k.box(x, y + 0.09 + i * 0.18, -0.35 - i * 0.2, 0.98, 0.18, 0.24, 'portland:#8e8371')
        k.box(x, 2.13, -0.7, 0.98, 0.04, 1.4, cream)
      } else {
        k.box(x, (y + 2.12) / 2, -0.16, 0.98, 2.12 - y, 0.05, dado)
        for (const u of both)
          for (const [v, h] of [
            [0.45, 0.62],
            [1.42, 0.9],
          ])
            k.box(x + u * 0.22, y + v, -0.128, 0.31, h, 0.02, '#3b3d41')
        k.ball(x + 0.37, y + 0.98, -0.1, 0.035, 0.035, 0.03, 'metal:#9b8d63')
      }
    }
  })
  // The ceiling, and the ends of the walk.
  for (const [from, to] of [
    [plain.w, left + 1.2],
    [right - 1.2, walkEnd],
  ])
    sheet(
      k,
      [from, arcadeHead, -walkDeep],
      [to, arcadeHead, -walkDeep],
      [to, arcadeHead, back],
      [from, arcadeHead, back],
      '#d6d0c8'
    )
  k.at(plain.w, 0, back, Math.PI / 2, () => pierced(k, 0, walkDeep + back, base, arcadeHead, 0, cream, []))
  k.at(walkEnd, 0, -walkDeep, -Math.PI / 2, () =>
    pierced(k, 0, walkDeep + back, base, arcadeHead, 0, '#c2bcae', [])
  )
  // The last arch to the north is filled with brick around a door of its own.
  const end = westBays[13],
    step = floorAt(end.x)
  const door = opening(0.94, step, 2.36, 0, round(0.47)),
    rim = opening(0.94, step, 2.36, 0.21, round(0.47))
  const infill = 'stock:#ee9a80'
  k.box(end.x, (base + 2.9) / 2, -0.52, 2 * half + 0.1, 2.9 - base, 0.06, '#191817')
  pierced(k, end.x - half, end.x + half, base, 2.86, -0.3, infill, [
    { x: end.x, w: 0.94, low: base, high: 2.36 },
  ])
  spandrels(k, end.x, door, 2.36, -0.3, infill)
  mould(k, end.x, [rim, door], [-0.294, -0.294], 'stock:#f0a188')
  mould(k, end.x, [door, door], [-0.3, -0.46], infill)
  boarded(k, end.x, step, door, -0.45)
}

// Low relief from a few rounded pieces. Each carving is centred on its shield.
function cartouche(k: Kit, x: number, y: number, z: number) {
  k.at(x, y, z, 0, () => {
    // The shield of the College: quarterly France and England in a bordure.
    k.box(0, 0.08, 0.05, 0.46, 0.46, 0.12, relief)
    k.cyl(0, -0.14, 0.05, 0.23, 0.23, 0.12, relief, 16, Math.PI / 2)
    k.box(0, -0.32, 0.05, 0.16, 0.16, 0.11, relief, 0, 0, Math.PI / 4)
    k.box(0, 0.02, 0.115, 0.02, 0.56, 0.014, stained)
    k.box(0, 0.03, 0.115, 0.4, 0.02, 0.014, stained)
    for (const u of both)
      for (const v of both)
        for (const t of [-0.05, 0.05]) k.box(u * 0.1 + t, 0.03 + v * 0.13, 0.115, 0.04, 0.065, 0.03, carved)
    for (const s of both) {
      // Curling leatherwork at the sides.
      k.rod(s * 0.27, 0.34, 0.06, s * 0.31, -0.02, 0.05, 0.06, relief, 8)
      k.rod(s * 0.31, -0.02, 0.05, s * 0.2, -0.36, 0.06, 0.055, relief, 8)
      k.ball(s * 0.36, 0.36, 0.08, 0.1, 0.1, 0.08, relief)
      k.ball(s * 0.39, 0.06, 0.07, 0.08, 0.1, 0.07, carved)
      k.ball(s * 0.3, -0.3, 0.07, 0.08, 0.1, 0.07, relief)
      k.ball(s * 0.13, -0.47, 0.06, 0.08, 0.08, 0.06, carved)
      // Thick garlands of fruit fall from the shoulders and run out to the pedestals.
      for (let i = 0; i < 17; i++) {
        const t = i / 16,
          q = 1 - t
        const at = (a: number, b: number, c: number, d: number) =>
          q * q * q * a + 3 * q * q * t * b + 3 * q * t * t * c + t * t * t * d
        const u = at(0.36, 0.6, 0.5, 1.2),
          v = at(0.34, 0.12, -0.46, -0.5)
        const r = 0.05 + 0.045 * Math.sin(Math.PI * Math.min(1, 0.25 + 0.75 * t))
        for (const e of both) {
          const lift = 0.02 * ((i * 5 + (e > 0 ? 3 : 0)) % 4)
          const [x, y] = [s * (u + e * r * 0.62), v + e * r * 0.55]
          k.cyl(
            x,
            y,
            0.05 + lift,
            r * 0.5,
            r,
            0.12,
            (i + (e > 0 ? 1 : 0)) % 3 ? relief : carved,
            7,
            Math.PI / 2
          )
        }
      }
    }
    k.ball(0, -0.52, 0.06, 0.09, 0.07, 0.06, relief)
    // The demi-eagle rises from the crown with both wings raised.
    k.box(0, 0.4, 0.07, 0.4, 0.09, 0.15, relief)
    for (const u of [-0.14, 0, 0.14]) k.box(u, 0.47, 0.09, 0.07, 0.07, 0.1, carved)
    k.ball(0, 0.63, 0.1, 0.1, 0.17, 0.1, relief)
    k.ball(0, 0.83, 0.13, 0.062, 0.075, 0.075, relief)
    k.cyl(0, 0.82, 0.21, 0.005, 0.035, 0.08, carved, 6, Math.PI / 2)
    for (const s of both)
      for (let i = 0; i < 5; i++) {
        // Five feathers overlap from the breast to the tip.
        const lean = 0.06 + i * 0.1,
          l = 0.42 - i * 0.035,
          x = 0.09 + i * 0.036
        k.box(
          s * (x + (Math.sin(lean) * l) / 2),
          0.52 + (Math.cos(lean) * l) / 2,
          0.075 - i * 0.012,
          0.055,
          l,
          0.05,
          i % 2 ? carved : relief,
          0,
          0,
          -s * lean
        )
      }
  })
}
function lozenge(k: Kit, x: number, y: number, z: number) {
  k.at(x, y, z, 0, () => {
    k.box(0, 0, 0.0, 1.42, 0.84, 0.05, relief)
    k.box(0, -0.05, 0.05, 0.36, 0.36, 0.12, relief, 0, 0, Math.PI / 4)
    k.box(0, -0.05, 0.115, 0.3, 0.02, 0.012, stained, 0, 0, Math.PI / 4)
    k.box(0, -0.05, 0.115, 0.3, 0.02, 0.012, stained, 0, 0, -Math.PI / 4)
    for (const [u, v] of [
      [0, 0.06],
      [0, -0.16],
      [-0.11, -0.05],
      [0.11, -0.05],
    ])
      k.box(u, v, 0.115, 0.045, 0.065, 0.03, carved)
    // Crown over the lozenge.
    k.box(0, 0.27, 0.07, 0.22, 0.05, 0.12, carved)
    for (const u of [-0.08, 0, 0.08]) k.ball(u, 0.34, 0.07, 0.04, 0.06, 0.05, relief)
    for (const s of both) {
      // Yales rampant: a deep chest, bent hind legs, a goat's head and long horns.
      k.rod(s * 0.42, -0.26, 0.07, s * 0.27, 0.12, 0.09, 0.075, relief, 8)
      k.ball(s * 0.28, 0.11, 0.09, 0.085, 0.1, 0.08, relief)
      k.rod(s * 0.27, 0.14, 0.09, s * 0.24, 0.27, 0.1, 0.045, relief, 7)
      k.ball(s * 0.21, 0.3, 0.11, 0.075, 0.045, 0.045, relief)
      k.rod(s * 0.25, 0.32, 0.1, s * 0.36, 0.42, 0.08, 0.018, carved, 6)
      k.rod(s * 0.24, 0.32, 0.1, s * 0.13, 0.42, 0.08, 0.018, carved, 6)
      k.rod(s * 0.27, 0.08, 0.11, s * 0.13, 0.02, 0.12, 0.032, relief, 6)
      k.rod(s * 0.29, 0.02, 0.11, s * 0.17, -0.08, 0.12, 0.032, relief, 6)
      k.rod(s * 0.4, -0.22, 0.09, s * 0.29, -0.3, 0.11, 0.045, relief, 6)
      k.rod(s * 0.29, -0.3, 0.11, s * 0.33, -0.41, 0.09, 0.03, relief, 6)
      k.rod(s * 0.44, -0.24, 0.06, s * 0.47, -0.41, 0.07, 0.035, relief, 6)
      k.rod(s * 0.45, -0.2, 0.05, s * 0.56, -0.02, 0.05, 0.018, carved, 6)
      for (const [u, v] of [
        [0.56, 0.02],
        [0.62, -0.22],
        [0.6, 0.26],
        [0.5, 0.36],
      ])
        k.ball(s * u, v, 0.05, 0.085, 0.075, 0.05, carved)
    }
    k.rod(-0.5, -0.42, 0.08, 0.5, -0.42, 0.08, 0.04, carved, 6)
  })
}
/** Urns with a cloth gathered over them. */
function urn(k: Kit, x: number, y: number, z: number) {
  k.at(x, y, z, 0, () => {
    k.box(0, 0.05, 0, 0.3, 0.1, 0.3, stained)
    k.cyl(0, 0.17, 0, 0.17, 0.09, 0.16, carved, 10)
    k.cyl(0, 0.4, 0, 0.22, 0.17, 0.3, carved, 10)
    k.cyl(0, 0.6, 0, 0.1, 0.22, 0.12, carved, 10)
    k.cyl(0, 0.7, 0, 0.13, 0.1, 0.09, relief, 10)
    k.ball(0, 0.78, 0, 0.1, 0.06, 0.1, carved)
    for (let i = 0; i < 6; i++) {
      const t = -1.25 + i * 0.5
      k.rod(
        0.09 * Math.sin(t),
        0.62,
        0.09 * Math.cos(t),
        0.22 * Math.sin(t),
        0.27,
        0.22 * Math.cos(t),
        0.032,
        relief,
        6
      )
    }
  })
}
const panelled = (k: Kit, x: number, y: number, z: number, w: number, h: number) => {
  k.box(x, y, z, w, h, 0.3, ketton)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.05), y, z + 0.155, 0.045, h - 0.1, 0.03, honey)
    k.box(x, y + s * (h / 2 - 0.07), z + 0.155, w - 0.06, 0.045, 0.03, honey)
  }
}

export function frontispiece(k: Kit, base: number) {
  const { x: c, half, out } = middle
  const floor = floorAt(c)
  k.at(c, 0, out, 0, () => {
    const l = -half,
      r = half
    // Ground stage: ashlar with a little brick between the outer quoins.
    const a = centreArch
    pierced(k, l, r, base, 3.16, 0, ketton, [{ x: 0, w: 2 * a.half, low: base, high: a.spring + a.half }])
    roundArch(k, 0, base, { half: a.half, spring: a.spring, back: arch.back - out })
    for (const s of both) {
      k.at(s < 0 ? l : r, 0, s < 0 ? arch.back - out : 0, (s * Math.PI) / 2, () => {
        pierced(k, 0, out - arch.back, base, 3.16, 0, ketton, [])
        pierced(k, s < 0 ? -arch.back : 0, s < 0 ? out - arch.back : out, 3.9, 10.4, 0, plum, [])
        pierced(
          k,
          s < 0 ? -arch.back - 0.36 : 0,
          s < 0 ? out - arch.back : out + 0.36,
          10.3,
          11.75,
          0,
          plum,
          []
        )
      })
      for (let i = 0; i < 5; i++) {
        const y = 0.22 + i * 0.62
        k.box(s * (half - 0.2), y, -0.045, 0.24, 0.3, 0.1, 'stock:#e0ac98')
      }
      // Attached columns.
      const x = s * 1.38
      k.box(x, (base + floor + 0.2) / 2, 0.08, 0.52, floor + 0.2 - base, 0.36, stained)
      k.cyl(x, floor + 0.25, 0.08, 0.24, 0.255, 0.1, ketton, 18)
      k.cyl(x, (floor + 0.3 + 2.86) / 2, 0.08, 0.185, 0.215, 2.56 - floor, ketton, 18)
      k.cyl(x, 2.78, 0.08, 0.205, 0.205, 0.04, ketton, 18)
      k.cyl(x, 2.96, 0.08, 0.26, 0.19, 0.12, ketton, 18)
      k.box(x, 3.07, 0.08, 0.54, 0.13, 0.42, honey)
      // Pilaster strips at the outer corners.
      k.box(s * (half - 0.09), (floor + 3.1) / 2, 0.015, 0.2, 3.1 - floor, 0.06, ketton)
    }
    strings(
      k,
      l,
      r,
      entablature,
      [
        [-1.38, 0.46],
        [1.38, 0.46],
        [0, 0.22],
      ],
      0.24
    )

    // The three upper stages narrow by a hand's width at each cornice.
    const stages: [low: number, high: number, half: number][] = [
      [3.98, 7.35, half - 0.08],
      [7.5, 10.3, half - 0.12],
      [10.3, 11.55, half - 0.16],
    ]
    const first: Sash = { x: 0, sill: 5.4, h: 1.5, transom: 1.0, w: 1.14 },
      second: Sash = { x: 0, sill: 8.62, h: 1.04, w: 1.16 }
    const windows = [first, second].map((o) => hole(lightOf(o)))
    stages.forEach(([low, high, h], i) => {
      pierced(k, -h, h, low, high + 0.1, 0, plum, i < 2 ? [windows[i]] : [])
      // Stone and brick alternate up the corners.
      const n = Math.round((high - low) / 0.31)
      for (const s of both)
        for (let j = 0; j < n; j++)
          if (j % 2 === 0)
            k.box(
              s * (h - 0.2),
              low + ((high - low) * (j + 0.5)) / n,
              -0.04,
              0.42,
              (high - low) / n + 0.05,
              0.13,
              j % 4 ? ketton : i % 2 ? 'portland:#d9bfa4' : honey
            )
      // A narrow strip of stone runs up each outer edge.
      for (const s of both) k.box(s * (h - 0.06), (low + high) / 2, -0.05, 0.13, high - low, 0.12, ketton)
    })
    architrave(k, first, plum)
    architrave(k, second, plum)

    // Second stage: pedestals, slim pilasters with oval panels, and scrolls.
    cartouche(k, 0, 4.62, 0.03)
    for (const s of both) {
      const x = s * 1.35
      panelled(k, x, 4.68, -0.02, 0.4, 1.36)
      k.box(x, 5.4, 0.0, 0.52, 0.09, 0.4, stained)
      k.box(s * (half - 0.32), 4.68, -0.03, 0.4, 1.3, 0.16, ketton)
      k.box(x, 6.3, 0.02, 0.3, 1.72, 0.16, ketton)
      k.box(x, 5.52, 0.03, 0.38, 0.14, 0.2, honey)
      k.box(x, 7.2, 0.04, 0.38, 0.12, 0.2, honey)
      k.box(x, 7.1, 0.03, 0.34, 0.05, 0.18, ketton)
      // Oval panel in a studded frame.
      k.at(x, 6.36, 0.1, 0, () => {
        const oval = (t: number, r: number): Vec2 => [r * Math.sin(t), (r + 0.11) * Math.cos(t)]
        for (let i = 0; i < 14; i++) {
          const [t, v] = [i, i + 1].map((n) => (n * Math.PI) / 7)
          const [a, b] = [oval(t, 0.185), oval(v, 0.185)]
          k.rod(...a, 0.02, ...b, 0.02, 0.05, carved, 6)
          k.box(...oval((t + v) / 2, 0.225), 0.045, 0.05, 0.05, 0.06, relief, 0, 0, -t)
        }
        k.ball(0, 0, 0.0, 0.165, 0.27, 0.05, relief)
      })
      // Eared architrave, spreading at the foot between two rolled scrolls.
      k.box(s * 0.84, 6.74, 0.02, 0.2, 0.52, 0.1, ketton)
      k.box(s * 0.94, 6.5, 0.02, 0.08, 0.1, 0.11, honey)
      const flank: [number, number, number][] = [[0.7, 5.43, 0.05], [0.91, 5.43, 0.05], [0.8, 6.5, 0.05], [0.7, 6.5, 0.05]] // prettier-ignore
      const [a, b, c, d] =
        s > 0 ? flank : flank.map(([u, v, z]): [number, number, number] => [-u, v, z]).reverse()
      sheet(k, a, b, c, d, 'portland:#d3bb9c')
      k.at(s * 1.05, 5.62, 0.05, 0, () => {
        k.cyl(0, 0, 0, 0.175, 0.175, 0.1, carved, 18, Math.PI / 2)
        for (let i = 0; i < 11; i++) {
          // The scroll winds inwards by one turn and a half.
          const [t, v] = [i, i + 1].map((n) => 0.5 + n * 0.86),
            [q, m] = [i, i + 1].map((n) => 0.155 - n * 0.0115)
          k.rod(
            s * q * Math.cos(t),
            q * Math.sin(t),
            0.055,
            s * m * Math.cos(v),
            m * Math.sin(v),
            0.055,
            0.022,
            relief,
            5
          )
        }
        k.ball(0, 0, 0.06, 0.035, 0.035, 0.035, relief)
      })
      // Roses at the head of the window.
      k.cyl(s * 0.6, 7.0, 0.07, 0.08, 0.08, 0.05, relief, 10, Math.PI / 2)
      k.ball(s * 0.6, 7.0, 0.1, 0.035, 0.035, 0.03, carved)
    }
    k.box(0, 7.13, 0.0, 1.62, 0.3, 0.1, ketton)
    k.box(0, 4.68, -0.04, 1.6, 1.3, 0.1, plum)
    strings(k, -half + 0.06, half - 0.06, [
      [5.32, 0.05, 0.08, ketton],
      [5.37, 0.06, 0.13, stained],
    ])
    strings(
      k,
      -half + 0.06,
      half - 0.06,
      [
        [7.26, 0.08, 0.05, ketton],
        [7.34, 0.06, 0.1, ketton],
        [7.4, 0.09, 0.19, ketton],
        [7.49, 0.06, 0.23, stained],
      ],
      [
        [-1.35, 0.36],
        [1.35, 0.36],
      ]
    )
    // Pediment over the window.
    k.tri([-0.95, 7.55, 0.1], [0.95, 7.55, 0.1], [0, 8.12, 0.1], honey)
    for (const s of both) {
      const turn = Math.atan2(0.57, 0.95)
      k.box(s * 0.475, 7.86, 0.1, 1.2, 0.1, 0.36, ketton, 0, 0, -s * turn)
      k.box(s * 0.475, 7.925, 0.11, 1.24, 0.04, 0.42, weathered, 0, 0, -s * turn)
    }

    // Third stage: the Lancastrian rose to the south and the portcullis.
    for (const s of both) {
      const x = s * 1.35
      panelled(k, x, 8.02, -0.03, 0.38, 0.86)
      k.box(x, 8.52, -0.0, 0.5, 0.09, 0.36, stained)
      k.box(s * (half - 0.35), 8.02, -0.03, 0.38, 0.86, 0.14, ketton)
      k.box(x, 9.3, 0.0, 0.29, 1.48, 0.16, ketton)
      k.box(x, 8.63, 0.02, 0.36, 0.12, 0.2, honey)
      k.box(x, 9.9, 0.02, 0.34, 0.05, 0.18, ketton)
      k.box(x, 10.0, 0.03, 0.38, 0.12, 0.2, honey)
    }
    k.at(-1.35, 9.4, 0.1, 0, () => {
      for (let i = 0; i < 5; i++) {
        const t = (i * 2 * Math.PI) / 5
        k.ball(0.13 * Math.sin(t), 0.13 * Math.cos(t), 0.02, 0.095, 0.095, 0.045, carved)
        k.ball(0.065 * Math.sin(t + 0.63), 0.065 * Math.cos(t + 0.63), 0.06, 0.055, 0.055, 0.035, relief)
      }
      k.ball(0, 0, 0.09, 0.04, 0.04, 0.03, honey)
    })
    k.at(1.35, 9.4, 0.12, 0, () => {
      for (const v of [-0.17, -0.085, 0, 0.085, 0.17]) {
        k.box(v, 0, 0, 0.032, 0.42, 0.04, carved)
        k.box(0, v, 0.012, 0.42, 0.032, 0.04, carved)
        k.box(v, -0.23, 0, 0.022, 0.05, 0.03, carved)
      }
      for (const s of both) k.rod(s * 0.22, 0.19, 0, s * 0.22, -0.24, 0, 0.014, relief, 6)
    })
    k.box(0, 8.02, -0.04, 1.6, 0.86, 0.1, plum)
    strings(
      k,
      -half + 0.1,
      half - 0.1,
      [
        [9.98, 0.1, 0.04, ketton],
        [10.08, 0.1, 0.03, honey],
        [10.18, 0.05, 0.08, ketton],
        [10.23, 0.09, 0.17, ketton],
        [10.32, 0.06, 0.22, stained],
      ],
      [
        [-1.35, 0.34],
        [1.35, 0.34],
        [0, 1.5],
      ]
    )

    // Attic: the arms of the Foundress between two draped urns.
    lozenge(k, 0, 10.92, 0.08)
    for (const s of both) urn(k, s * 1.32, 10.38, 0.13)
    strings(
      k,
      -half + 0.12,
      half - 0.12,
      [
        [11.46, 0.06, 0.06, ketton],
        [11.52, 0.08, 0.16, ketton],
        [11.6, 0.06, 0.24, stained],
      ],
      [[0, 1.5]]
    )

    // The segmental pediment is broken around a ball on a pedestal.
    const wide = half + 0.05,
      rise = 1.3
    const radius = (wide * wide + rise * rise) / (2 * rise)
    const crown = (x: number) => 11.66 + rise - radius + Math.sqrt(radius * radius - x * x)
    // The cornice stops short of the ball, and the wall below has a hollow at each side of the pedestal.
    const inner = 0.31,
      hollow = 0.56
    for (const s of both) {
      const n = 9
      for (let i = 0; i < n; i++) {
        const p = inner + ((wide - inner) * i) / n,
          q = inner + ((wide - inner) * (i + 1)) / n
        const [x, v] = s > 0 ? [p, q] : [-q, -p]
        const turn = Math.atan2(crown(v) - crown(x), v - x),
          run = Math.hypot(crown(v) - crown(x), v - x)
        k.box((x + v) / 2, (crown(x) + crown(v)) / 2 - 0.05, -0.02, run + 0.05, 0.09, 0.5, ketton, 0, 0, turn)
        k.box((x + v) / 2, (crown(x) + crown(v)) / 2 - 0.13, -0.05, run + 0.05, 0.09, 0.36, honey, 0, 0, turn)
        k.box((x + v) / 2, (crown(x) + crown(v)) / 2 + 0.03, 0, run + 0.05, 0.09, 0.66, stained, 0, 0, turn)
        const [a, b] = [Math.max(p, hollow), Math.max(q, hollow)]
        if (b - a < 1e-3) continue
        const [l, r] = s > 0 ? [a, b] : [-b, -a]
        sheet(k, [l, 11.64, 0.06], [r, 11.64, 0.06], [r, crown(r), 0.06], [l, crown(l), 0.06], ketton)
        sheet(k, [r, 11.64, -0.3], [l, 11.64, -0.3], [l, crown(l), -0.3], [r, crown(r), -0.3], ketton)
      }
      // The edge of the hollow, and a small volute on the pedestal.
      k.box(s * (hollow - 0.01), 12.5, -0.12, 0.05, 0.62, 0.36, honey)
      k.box(s * 0.4, 11.94, -0.12, 0.36, 0.6, 0.36, ketton)
      k.cyl(s * 0.3, 12.42, 0.03, 0.075, 0.075, 0.18, stained, 12, Math.PI / 2)
    }
    k.box(0, 11.72, -0.42, 2 * half - 0.2, 0.06, 0.8, weathered)
    panelled(k, 0, 12.14, -0.02, 0.44, 0.96)
    k.box(0, 12.64, -0.08, 0.6, 0.09, 0.42, stained)
    k.box(0, 12.72, -0.08, 0.36, 0.08, 0.34, stained)
    k.cyl(0, 12.8, -0.08, 0.07, 0.12, 0.1, stained, 10)
    k.ball(0, 13.03, -0.08, 0.21, 0.21, 0.21, stained)
    // Weather-vane.
    const iron = 'metal:#3b3e40'
    k.rod(0, 13.2, -0.08, 0, 14.15, -0.08, 0.018, iron, 6)
    for (const s of both) {
      k.rod(0, 13.45, -0.08, s * 0.12, 13.56, -0.08, 0.012, iron, 5)
      k.rod(s * 0.12, 13.56, -0.08, 0, 13.68, -0.08, 0.012, iron, 5)
    }
    k.box(0.05, 13.92, -0.08, 0.3, 0.1, 0.012, iron)
    k.ball(0, 14.17, -0.08, 0.03, 0.03, 0.03, 'metal:#c9ab5a')
  })
  // Close the back of the raised attic above the roof.
  k.at(c, 0, -0.36, Math.PI, () => pierced(k, -half + 0.16, half - 0.16, 9.9, 11.7, 0, plum, []))
}

/** Four-centred arch across the gap that lights the library, altered by James Essex in 1777. */
export function screenArch(k: Kit, from: number, to: number) {
  const jamb = 0.34,
    w = to - from - 2 * jamb,
    x = (from + to) / 2
  const low = 4.0,
    top = 9.42,
    spring = 8.05
  const head = { rise: top - spring, crown: 0.12 }
  const front = -0.02,
    back = -0.52
  const line = opening(w, low, top, 0, head, 9)
  const hole: Hole = { x, w, low, high: top }
  pierced(k, from, to, low, 9.78, front, ketton, [hole])
  spandrels(k, x, line, top, front, ketton)
  mould(k, x, [line, line], [front, back], ketton)
  k.at(0, 0, back, Math.PI, () => {
    pierced(k, -to, -from, low, 9.78, 0, plum, [{ ...hole, x: -x }])
    spandrels(k, -x, line, top, 0, plum)
  })
  const ring = (grow: number) => opening(w, spring, top, grow, head, 9)
  mould(
    k,
    x,
    [ring(0.2), ring(0.2), ring(0.13), ring(0)],
    [front, front + 0.06, front + 0.075, front + 0.03],
    honey
  )
  // Sunk spandrels in a raised frame.
  for (const s of both) {
    k.box(x + s * (w / 2 + 0.2), 8.95, front + 0.02, 0.09, 1.55, 0.05, honey)
    // The old keystones turned on their sides serve as imposts.
    const u = x + s * (w / 2 - 0.02)
    k.box(u, spring - 0.02, -0.18, 0.46, 0.14, 0.66, ketton)
    k.box(u, spring + 0.09, -0.18, 0.54, 0.08, 0.74, stained)
    k.rod(u - s * 0.18, spring - 0.13, 0.12, u - s * 0.18, spring - 0.13, -0.5, 0.075, honey, 9)
    k.rod(u + s * 0.12, spring - 0.12, 0.13, u + s * 0.12, spring - 0.12, -0.5, 0.055, honey, 9)
    k.box(u + s * 0.02, spring - 0.19, 0.06, 0.3, 0.1, 0.14, carved)
  }
  k.box(x, 9.7, front + 0.02, to - from - 0.1, 0.09, 0.05, honey)
  // Scrolled keystone.
  k.box(x, 9.5, front + 0.08, 0.34, 0.5, 0.2, ketton)
  k.rod(x - 0.2, 9.7, front + 0.2, x + 0.2, 9.7, front + 0.2, 0.09, honey, 10)
  k.rod(x - 0.17, 9.22, front + 0.17, x + 0.17, 9.22, front + 0.17, 0.075, honey, 10)
  for (const s of [-0.11, 0, 0.11]) k.box(x + s, 9.46, front + 0.19, 0.045, 0.4, 0.05, stained)
  // The sill slopes out over the arcade entablature.
  k.box(x, 4.1, -0.2, w + 0.1, 0.34, 0.6, 'portland:#a09680', 0.22)
}
