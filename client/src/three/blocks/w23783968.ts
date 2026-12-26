import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onLine, plane, side, type Item } from '../regional/catharineParts'
import { buff, copper, copperRoof, glassDoor, panelWhite, steel, steelLight } from '../regional/clareCastleEnd'
import { onFront, verge, wall, type Bands, type Site } from '../regional/gwydirParts'
import { flat, sheet, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// Castle End, students' rooms by David Roberts, 1957-58, on the edge of the green of Castle
// Court. Ten saw teeth of glass and brick face south, so that each room has the sun.
// Seen: the teeth in summer 2025, https://stories.clare.cam.ac.uk/ClareNews2025-hidden-gem-clare/ ,
// with the grey frames of the refurbishment of 2008, and the south end with its balcony on
// 31 March 2000, http://www.cambridge2000.com/cambridge2000/html/0003/P3310420.html , when
// the frames were white.
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the side to Magrath Avenue with its two stair towers, and the east wall of the
// south wing. No photograph shows them.
const bands: Bands = [[99, buff]],
  storey = 2.75,
  pitch = 0.24,
  edge: [Vec2, Vec2] = [
    [-103.9, -899.8],
    [-142.7, -943.4],
  ]

function block(k: Kit, s: Site) {
  const { ring: p } = s,
    y = s.grade(27, -10),
    first = y + 0.55
  const roof = (z: number) => y + 11.6 - pitch * z
  const at = ([x, z]: Vec2): Point => [x, roof(z) + 0.06, z]
  const to = (a: Vec2, b: Vec2, items: Item[] = [], fit?: (w: number) => void, base?: number) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      tops: Vec2[] = [
        [0, roof(a[1])],
        [w, roof(b[1])],
      ]
    side(k, s, a, b, { tops, bands, items, base }, () => {
      verge(k, [[-0.08, tops[0][1] + 0.1], [w + 0.08, tops[1][1] + 0.1]], 0.06, copper, 0.2, 0.3) // prettier-ignore
      fit?.(w)
    })
  }
  const floors = [0, 1, 2, 3]
  // Each tooth: a pier, a column of glass under a white panel, and brick crossed by grey bands.
  const tooth = (a: Vec2, b: Vec2, pier: number, wide: number) =>
    to(
      a,
      b,
      floors.map((i) => steelLight(pier + wide / 2, wide, first + i * storey, first + i * storey + 2.5)),
      (w) => {
        const [l, r] = [pier, pier + wide],
          top = (x: number) => roof(a[1] + ((b[1] - a[1]) * x) / w) - 0.08,
          foot = first + 3 * storey + 2.5,
          z = 0.012
        k.tri([l, foot, z], [r, foot, z], [r, top(r), z], panelWhite)
        k.tri([l, foot, z], [r, top(r), z], [l, top(l), z], panelWhite)
        for (const i of [1, 2, 3]) k.box((l + w) / 2, first + i * storey - 0.13, 0.0, w - l, 0.22, 0.05, steel)
        k.box((l + r) / 2, first - 0.13, 0, wide, 0.24, 0.05, steel)
        k.box((l + w) / 2, y - 0.4, 0.0, w - l, 1.4, 0.03, '#4a3b36')
      }
    )
  for (let i = 1; i < 21; i++) {
    const [a, b] = [p[i], p[i + 1]]
    if (i % 2) to(a, b)
    else tooth(a, b, 0.36, 1.95)
  }
  tooth(p[0], p[1], 0.3, 0.95)
  // West corner beside the south wing: a narrow column of glass.
  to(p[21], p[22], floors.map((i) => steelLight(2.5, 1.2, first + i * storey, first + i * storey + 2.5))) // prettier-ignore
  // Above the roof of the south wing.
  to(p[22], p[26], [], undefined, y + 6.5)
  to(p[26], p[27])
  to(p[27], p[28], floors.map((i) => steelLight(2.2, 1.1, first + i * storey + 0.7, first + i * storey + 2.2, [0.8, 0.5]))) // prettier-ignore
  to(p[28], p[29])
  // Side to Magrath Avenue, with two stair towers.
  const windows = (w: number, n: number) =>
    Array.from({ length: n }, (_, i) => ((i + 0.5) * w) / n).flatMap((x) =>
      floors.map((f) => steelLight(x, 1.15, first + f * storey + 0.75, first + f * storey + 2.2, [0.85, 0.5]))
    )
  const strips = (w: number) => {
    for (const i of [1, 2, 3]) k.box(w / 2, first + i * storey - 0.13, 0, w, 0.2, 0.04, steel)
    k.box(w / 2, y - 0.5, 0, w, 1.2, 0.03, '#4a3b36')
  }
  const [q29, q30, q31, q32, q33, q34, q35, q36, q37, q38] = p.slice(29)
  to(q29, q30, windows(15.5, 6), strips)
  to(q33, q34, windows(12, 5), strips)
  to(q37, q38, windows(17.7, 7), strips)
  for (const [a, b, c, d] of [
    [q30, q31, q32, q33],
    [q34, q35, q36, q37],
  ]) {
    to(a, b)
    to(b, c, [
      glassDoor(1.5, 1.5, s.grade(b[0] + 1.5, b[1] + 0.6) + 2.25, 2),
      steelLight(4.6, 1.5, first + 0.4, roof(b[1]) - 0.9, [1, 1, 1, 1, 1, 1, 1, 1], 2),
    ]) // prettier-ignore
    to(c, d)
  }
  to(q38, p[39], [2.2, 6.2].flatMap((x) => floors.map((f) => steelLight(x, 1.1, first + f * storey + 0.7, first + f * storey + 2.2, [0.85, 0.5])))) // prettier-ignore
  to(p[39], p[0])

  // One copper plane falls towards Magrath Avenue.
  const flap = (...c: Vec2[]) => plane(k, s, flat(copperRoof), y + 11.6, ...c.map(at))
  const a = p[21],
    z28 = p[28][1]
  flap([a[0], 0.15], [0, 0.15], p[28], [a[0], z28])
  flap([a[0], z28], p[28], p[26], p[22], a)
  flap([a[0], 0.15], [58.4, 0.15], [58.36, -7], [a[0], -7])
  flap([50.5, -7], [58.36, -7], p[39], p[0], [50.5, -7.76])
  for (let i = 2; i < 21; i += 2) flap(p[i - 1], p[i], p[i + 1])
  for (let i = 3; i < 21; i += 2)
    flap(p[i], [p[i][0], -6.9], [p[Math.min(i + 2, 21)][0], -6.9], p[Math.min(i + 2, 21)])
  for (const [l, r] of [
    [q30, q32],
    [q34, q36],
  ])
    flap([l[0], 0.1], [l[0], r[1] + 0.1], [r[0], r[1] + 0.1], [r[0], 0.1])
  // Standing seams.
  for (let x = 5; x < 58; x += 1.8) {
    const [f, n] = [-6.8, 0.1]
    k.box(x, (roof(f) + roof(n)) / 2 + 0.09, (f + n) / 2, 0.05, 0.06, Math.hypot(n - f, roof(f) - roof(n)), '#7fae9d', Math.atan(pitch)) // prettier-ignore
  }
  for (const x of [12, 26, 39.5]) {
    k.box(x, roof(-3.4) + 0.5, -3.4, 1.5, 1.2, 1.1, buff.tint)
    k.box(x, roof(-3.4) + 1.14, -3.4, 1.7, 0.1, 1.3, '#8b8f90')
  }
}

/** The low wing at the south end, with a balcony towards the green. */
function southWing(k: Kit, s: Site) {
  const { width: w, ring: p } = s
  const y = s.grade(4, 0.7) + 0.05,
    eaves = y + 8.1,
    crest = y + 9.35,
    back = -14.45,
    floor = y + 2.75
  const white = '#e8e8e3'
  side(k, s, [0, 0], [w, 0], {
    tops: [
      [0, eaves],
      [w / 2, crest],
      [w, eaves],
    ],
    bands,
    items: [
      {
        from: 1.75,
        to: 3.95,
        top: y + 2.55,
        deep: 0.1,
        paint: (kit, o) => {
          kit.box(o.x, (o.low + o.top) / 2, -0.07, 2.2, o.top - o.low, 0.05, white)
          for (const t of [-1, 1]) {
            sheet(kit, o.x + t * 0.52 - 0.36, o.x + t * 0.52 + 0.36, y + 1.6, y + 2.4, -0.035, 'glass:#46525a')
            kit.box(o.x + t * 0.12, y + 1.1, -0.02, 0.03, 0.2, 0.05, '#9a9c9c')
          }
          kit.box(o.x, (o.low + o.top) / 2, -0.03, 0.05, o.top - o.low, 0.05, '#c9c9c3')
        },
      },
      steelLight(2.85, 2.2, y + 2.75, y + 5.35, [1, 1], 1),
      steelLight(2.6, 1.2, y + 6.85, y + 8.0, [1]),
      steelLight(6.3, 1.2, y + 6.85, y + 8.0, [1]),
      steelLight(6.5, 1.2, y + 4.1, y + 5.3, [1]),
      steelLight(6.5, 1.2, y + 1.0, y + 2.2, [1]),
    ],
  }, () => {
    k.box(2.85, y + 5.5, 0.0, 2.2, 0.26, 0.05, steel)
    verge(k, [[-0.3, eaves + 0.02], [w / 2, crest + 0.22], [w + 0.3, eaves + 0.02]], 0.05, copper, 0.24, 0.3) // prettier-ignore
  }) // prettier-ignore
  const bay = 2.4
  const across = Array.from({ length: 5 }, (_, i) => 1.9 + i * bay)
  side(k, s, p[23], [0, 0], {
    tops: eaves,
    bands,
    items: [
      ...across.map((x) => steelLight(x, 1.7, floor + 0.12, floor + 2.5, [1.6, 0.6], 2)),
      ...across.map((x) => steelLight(x, 1.7, y + 6.3, y + 7.6, [0.8, 0.5], 1)),
      ...across.slice(0, 4).map((x) => steelLight(x, 1.7, y + 0.5, y + 2.3, [1, 0.6], 2)),
    ],
  }) // prettier-ignore
  side(k, s, p[25], p[26], {
    tops: eaves,
    bands,
    items: across.flatMap((x) => [y + 0.6, y + 3.4, y + 6.1].map((v) => steelLight(x - 0.4, 1.3, v, v + 1.6, [0.9, 0.5]))),
  }) // prettier-ignore
  wall(k, s, p[22], p[23], { tops: eaves, bands })
  // Gable at the back, seen over the corner beside the long block.
  wall(k, s, [w, back + 0.05], [0, back + 0.05], { tops: [[0, eaves], [w / 2, crest], [w, eaves]], bands, base: eaves - 0.5 }) // prettier-ignore
  // Copper roof, wide over the balcony.
  const over = 0.45,
    lean = (crest - eaves) / (w / 2)
  for (const t of [-1, 1]) {
    const x = w / 2 + t * (w / 2 + over),
      e = eaves - over * lean + 0.12
    plane(k, s, flat(copperRoof), e, [x, e, 0.2], [x, e, back], [w / 2, crest + 0.12, back], [w / 2, crest + 0.12, 0.2]) // prettier-ignore
    k.box(x - t * over * 0.5, e - 0.08, back / 2 + 0.1, over, 0.1, -back + 0.2, '#5a4a3e')
    k.box(x, e - 0.04, back / 2 + 0.1, 0.12, 0.14, -back + 0.24, copper)
  }
  k.cyl(-0.1, y + 4, 0.1, 0.055, 0.055, 8, '#6fa593', 8)
  // Balcony: a concrete floor on tapered brackets and a black rail.
  const out = 2.45,
    from = -0.15,
    to = back + 1.6
  k.box(-out / 2, floor - 0.12, (from + to) / 2, out, 0.2, from - to, '#c4c1b7')
  for (let z = from - 0.3; z > to; z -= bay)
    k.box(-out / 2 + 0.15, floor - 0.3, z, out - 0.3, 0.22, 0.22, '#b6b3a9')
  const rail = '#1d2022'
  for (const v of [0.12, 1.02]) {
    k.box(-out + 0.06, floor + v, (from + to) / 2, 0.05, 0.05, from - to, rail)
    k.box(-out / 2, floor + v, from - 0.05, out - 0.1, 0.05, 0.05, rail)
    k.box(-out / 2, floor + v, to + 0.05, out - 0.1, 0.05, 0.05, rail)
  }
  for (let z = from - 0.06; z > to; z -= 0.16) k.box(-out + 0.06, floor + 0.56, z, 0.02, 0.9, 0.02, rail)
  for (let x = -out + 0.2; x < -0.05; x += 0.16)
    for (const z of [from - 0.05, to + 0.05]) k.box(x, floor + 0.56, z, 0.02, 0.9, 0.02, rail)
}

export default {
  id: 'w23783968',
  name: 'Castle End',
  partOf: 'w137995633',
  view: [-137.5, -899.5, -127.4, -914, 6],
  wall: buff.tint,
  roof: copperRoof,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 40) return false
    onLine(k, b, ...edge, (s) => block(k, s))
    onFront(k, b, 24, (s) => southWing(k, s))
    return true
  },
} satisfies BuildingDetail
