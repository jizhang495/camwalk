import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { face, gable, masonry, slope } from '../regional/barnabasChurch'
import { flags, kerbside, pave } from '../regional/castleEndGround'
import {
  brick,
  faience,
  gap,
  gothic,
  pier,
  plinth,
  quoins,
  worn,
  type Gothic,
} from '../regional/castleStreetGothic'
import { churchKerb, churchPoint, churchRails, kerbHeight, railHeight } from '../regional/castleStreetPlan'
import type { P3 } from '../regional/placeParts'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Castle Street Methodist Church and Sunday School by A. F. Scott & Son of
// Norwich, 1914. Grade II, https://historicengland.org.uk/listing/the-list/list-entry/1096102
// Freeland Rees Roberts moved the entrance to a glazed link in the yard in 2010.
//
// Seen, all at https://www.geograph.org.uk/photo/ : church and tower 7906716
// (28 July 2023), 7796883 (27 April 2024) and 5905579 (24 August 2018), car park
// side 5342396 (10 December 2016), hall and yard 7797440 (28 April 2024) and
// 5342387 (10 December 2016).
// Measured: plan, ridges and eaves in the Environment Agency 1 m height survey
// flown on 11 December 2019. The widths along the front come from the
// perspective of photograph 7906716.
// Estimates: the height of the tower (the survey misses it), the yard sides,
// everything towards St Peter's Street and simplified tracery.
const slate = 'slate:#8a9198',
  steel = '#2e3233',
  plate = 'glass:#354153',
  iron = 'enamel:#20231f',
  blue = '#3f5266',
  lead = 'metal:#8d949a',
  base = -1.3

// Metres along the front from the hall, then back from the street. The side
// walls lean a few degrees towards the car park, as on the map.
const P = (x: number, d: number): Vec2 => [x + (0.085 - 0.0009 * x) * d, -d]
const at = (x: number, d: number, y: number): P3 => {
  const [u, v] = P(x, d)
  return [u, y, v]
}
const box = (w: number, from: number, to: number): Vec2[] => [
  [0, from],
  [w, from],
  [w, to],
  [0, to],
]
function wall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  top: number | Vec2[],
  lights: Gothic[] = [],
  more?: (w: number) => void,
  foot = base
) {
  face(k, a, b, (w) => {
    const ring: Vec2[] = typeof top === 'number' ? box(w, foot, top) : [[0, foot], [w, foot], ...top]
    masonry(k, ring, lights.map(gap), brick)
    for (const o of lights) gothic(k, o)
    more?.(w)
  })
}
const band = (k: Kit, from: number, to: number, y: number, h = 0.16, d = 0.12) =>
  k.box((from + to) / 2, y, d / 2 - 0.02, to - from, h, d, faience)
/** Dark brick below a band of faience, broken for doors. */
function foot(k: Kit, w: number, doors: Vec2[] = []) {
  const edges = [0, ...doors.flat(), w]
  for (let i = 0; i < edges.length; i += 2) {
    const [l, r] = [edges[i], edges[i + 1]]
    k.box((l + r) / 2, (1.2 + base) / 2, 0.02, r - l, 1.2 - base, 0.08, plinth)
    band(k, l, r, 1.26, 0.2)
  }
}
/** Coping stones down both sides of a gable, over kneelers. */
const coped = (k: Kit, points: Vec2[]) => gable(k, points, { finish: worn, depth: 0.42, thick: 0.24 })

/** Slopes each side of a ridge that runs back from the street. */
function roof(
  k: Kit,
  [l, r]: Vec2,
  mid: number,
  [front, b]: Vec2,
  [left, right]: Vec2,
  ridge: number,
  beside = front
) {
  const over = 0.28
  for (const [x, eaves, s] of [
    [l, left, -1],
    [r, right, 1],
  ]) {
    // The tower takes the front of the right slope.
    const a = s < 0 ? front : beside
    const drop = ((ridge - eaves) / Math.abs(x - mid)) * over
    slope(k, [at(x + s * over, a, eaves - drop), at(x + s * over, b, eaves - drop), at(mid, b, ridge), at(mid, a, ridge)], slate) // prettier-ignore
    if (a > front) {
      const y = ridge - ((ridge - eaves) * (tower.l - mid)) / (x - mid)
      slope(k, [at(tower.l, front, y), at(tower.l, a, y), at(mid, a, ridge), at(mid, front, ridge)], slate) // prettier-ignore
    }
    k.rod(...at(x + s * (over + 0.05), a, eaves - drop - 0.02), ...at(x + s * (over + 0.05), b, eaves - drop - 0.02), 0.055, iron, 6) // prettier-ignore
  }
  k.rod(...at(mid, front, ridge + 0.03), ...at(mid, b, ridge + 0.03), 0.09, 'brick:#8d5648', 6)
}
/** Small blocks under the eaves. */
const dentils = (k: Kit, w: number, y: number) => {
  for (let x = 0.15; x < w; x += 0.32) k.box(x, y, 0.07, 0.13, 0.14, 0.16, worn)
}

const hall = { l: 0.5, r: 9.4, mid: 4.95, back: 15, eaves: 3.9, ridge: 8.3 }
function hallFront(k: Kit, grade: (x: number) => number) {
  const w = hall.r - hall.l,
    m = w / 2,
    step = grade(hall.l + m) + 0.08
  const side = (x: number): Gothic => ({ x, sill: 1.5, apex: 3.62, w: 0.95, splay: 0.2, lights: 2 })
  wall(
    k,
    P(hall.l, 0),
    P(hall.r, 0),
    [
      [w, hall.eaves],
      [m, hall.ridge + 0.1],
      [0, hall.eaves],
    ],
    [
      { x: m, sill: 3.35, apex: 6.25, w: 1.38, splay: 0.24, lights: 3 },
      side(m - 2.62),
      side(m + 2.62),
      { x: m, sill: step, apex: 2.72, w: 1.14, splay: 0.22, door: blue },
    ],
    () => {
      foot(k, w, [[m - 0.85, m + 0.85]])
      coped(k, [[0, hall.eaves], [m, hall.ridge + 0.1], [w, hall.eaves]]) // prettier-ignore
      // Pierced panel in the point of the gable.
      band(k, m - 0.5, m + 0.5, hall.ridge - 0.72, 0.1, 0.08)
      for (const s of [-1, 1])
        k.box(m + s * 0.22, hall.ridge - 0.36, 0.02, 0.07, 0.72, 0.06, faience, 0, 0, s * 0.66)
      for (const s of [-1, 0, 1]) k.box(m + s * 0.28, 1.35, -0.2, 0.025, 2.4, 0.03, '#2f3f50')
      k.box(m + 0.38, 1.15, -0.17, 0.05, 0.2, 0.08, iron)
      k.box(m, step - 0.12, 0.2, 1.7, 0.24, 0.5, faience)
      for (const x of [0.02, w - 0.02]) pier(k, x, 0.52, [[1.5, 0.5], [3.3, 0.3]], base) // prettier-ignore
      // Notice of 2024. The two lines are legible in photograph 7797440.
      k.box(w - 0.75, 2.3, 0.07, 1.02, 1.55, 0.06, '#f1efe9')
      k.sign(w - 0.75, 2.9, 0.104, 1.0, 0.33, 'CASTLE STREET', '#b5262d', '#ffffff', 0, { font: 'Arial,sans-serif', height: 0.36, border: false }) // prettier-ignore
      for (const [i, text] of ['Where all', 'are welcome,', 'all the time'].entries())
        k.sign(w - 0.75, 2.6 - i * 0.18, 0.104, 0.94, 0.17, text, '#f1efe9', '#303234', 0, { font: 'Arial,sans-serif', height: 0.8, border: false }) // prettier-ignore
    }
  )
}
function hallSides(k: Kit) {
  const { l, r, mid, back, eaves, ridge } = hall
  roof(k, [l, r], mid, [0.1, back], [eaves, eaves], ridge - 0.25)
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r
    const [a, b] = s < 0 ? [P(l, back), P(l, 0)] : [P(r, 0), P(r, back)]
    const depth = [5.1, 8.7, 12.3],
      places = depth.map((d) => (s < 0 ? back - d : d))
    const w = length(a, b)
    // Three windows rise through the eaves, each under a gable of its own.
    const top: Vec2[] = []
    for (const m of [...places].sort((p, q) => q - p))
      top.push([m + 1.15, eaves], [m + 1.15, eaves + 0.5], [m, eaves + 1.75], [m - 1.15, eaves + 0.5], [m - 1.15, eaves]) // prettier-ignore
    wall(
      k,
      a,
      b,
      [[w, eaves], ...top, [0, eaves]],
      places.map((m) => ({ x: m, sill: 1.55, apex: 4.6, w: 1.4, splay: 0.2, lights: 3 })),
      () => {
        foot(k, w)
        for (const m of places) {
          gable(k, [[m - 1.15, eaves + 0.5], [m, eaves + 1.75], [m + 1.15, eaves + 0.5]], { finish: worn, depth: 0.34, thick: 0.18 }) // prettier-ignore
          for (const t of [-1, 1]) pier(k, m + t * 1.42, 0.36, [[1.4, 0.42], [3.2, 0.24]], base) // prettier-ignore
        }
      }
    )
    const pitch = (ridge - 0.25 - eaves) / (mid - l)
    for (const d of depth) {
      const inner = (y: number) => x - (s * (y - eaves)) / pitch
      for (const t of [-1, 1]) {
        const low = eaves + 0.45,
          high = eaves + 1.7
        slope(k, [at(x, d + t * 1.15, low), at(inner(low), d + t * 1.15, low), at(inner(high), d, high), at(x, d, high)], slate) // prettier-ignore
      }
    }
  }
  // Porch under a lean-to in the yard, with its door to the church.
  const out = r + 1.05
  wall(
    k,
    P(out, 0.7),
    P(out, 3.1),
    2.95,
    [{ x: 1.2, sill: 0.1, apex: 2.5, w: 1.1, splay: 0.2, door: blue }],
    (w) => {
      for (const x of [0.02, w - 0.02]) quoins(k, x, 0, 2.8, x < 1 ? 1 : -1)
    }
  )
  wall(k, P(r, 0.7), P(out, 0.7), [[1.05, 2.95], [0, 4]]) // prettier-ignore
  wall(k, P(out, 3.1), P(r, 3.1), [[1.05, 4], [0, 2.95]]) // prettier-ignore
  slope(k, [at(out + 0.2, 0.55, 2.78), at(out + 0.2, 3.25, 2.78), at(r, 3.25, 4), at(r, 0.55, 4)], slate)
}

const nave = { l: 14.5, r: 24.85, mid: 18.9, back: 18.6, left: 5.9, right: 5.5, ridge: 10.6 },
  tower = { l: 21.9, r: 25.1, d: 3.2, band: 7.7, top: 11.45 }
function churchFront(k: Kit, grade: (x: number) => number) {
  const l = 14.6,
    w = tower.l - l,
    m = nave.mid - l,
    door = grade(l + m) + 0.2
  const lancet = (x: number): Gothic => ({ x, sill: 1.55, apex: 3.6, w: 0.46, splay: 0.2 })
  wall(
    k,
    P(l, 0),
    P(tower.l, 0),
    [
      [w, 7.85],
      [m, 10.95],
      [0, 6.6],
    ],
    [{ x: m - 0.3, sill: 4.62, apex: 8.3, w: 2.65, splay: 0.42, lights: 5 }, lancet(1.05), lancet(6.35)],
    () => {
      foot(k, w)
      coped(k, [[0, 6.6], [m, 10.95], [w, 7.85]]) // prettier-ignore
      band(k, m - 0.55, m + 0.45, 10.0, 0.1, 0.08)
      for (const s of [-1, 1]) k.box(m + s * 0.2 - 0.03, 10.38, 0.02, 0.07, 0.8, 0.06, faience, 0, 0, s * 0.72)
      // Cross on the point of the gable.
      k.box(m, 11.25, -0.14, 0.4, 0.4, 0.4, worn)
      k.box(m, 11.85, -0.14, 0.13, 1.0, 0.13, worn)
      k.box(m, 12.05, -0.14, 0.52, 0.14, 0.13, worn)
      for (const [u, v] of [[-0.26, 12.05], [0.26, 12.05], [0, 12.33]]) k.ball(m + u, v, -0.14, 0.11, 0.11, 0.09, worn) // prettier-ignore
      for (const [x, foot] of [
        [0.12, 6.3],
        [w - 0.28, 6.9],
      ]) {
        pier(k, x, 0.56, [[3.05, 0.55], [foot, 0.38]], base) // prettier-ignore
        // Pinnacle with four small gables under a finial.
        k.box(x, foot + 0.85, 0.16, 0.58, 1.5, 0.56, faience)
        k.cyl(x, foot + 2.05, 0.16, 0.06, 0.4, 0.95, faience, 4, 0, Math.PI / 4)
        for (const y of [foot + 0.1, foot + 1.58]) k.box(x, y, 0.16, 0.68, 0.12, 0.66, worn)
        k.box(x, foot + 2.6, 0.16, 0.24, 0.2, 0.24, worn)
      }
    }
  )
  porch(k, l + m - 0.3, door)
}
function porch(k: Kit, x: number, door: number) {
  const w = 3.7,
    out = 0.62,
    top = 4.05
  k.at(x - w / 2, 0, out, 0, () => {
    const arch: Gothic = { x: w / 2, sill: door, apex: 3.2, w: 1.62, splay: 0.46, door: plate }
    masonry(k, box(w, base, top), [gap(arch)], brick)
    gothic(k, arch)
    foot(k, w, [[w / 2 - 1.35, w / 2 + 1.35]])
    for (const s of [-1, 1]) {
      // Carved corners above the arch and a narrow pier at each side.
      const u = w / 2 + s * 1.36
      k.box(u - s * 0.05, (3 + top) / 2 - 0.1, 0.02, 0.62, top - 3.2, 0.05, faience)
      k.box(w / 2 + s * 0.72, top - 0.27, 0.02, 0.8, 0.4, 0.05, faience)
      k.box(u, 2.3, 0.05, 0.12, 3.3, 0.12, worn)
      quoins(k, s < 0 ? 0 : w, 1.4, 3.75, -s)
    }
    k.box(w / 2, top + 0.02, -out / 2 + 0.06, w + 0.24, 0.12, out + 0.24, worn)
    k.box(w / 2, top + 0.28, -out / 2 + 0.02, w, 0.42, out + 0.04, faience)
    k.box(w / 2, top + 0.54, -out / 2 + 0.06, w + 0.24, 0.12, out + 0.24, worn)
    for (const u of [-1.55, -0.5, 0.5, 1.55]) k.box(w / 2 + u, top + 0.28, 0.06, 0.18, 0.26, 0.08, worn)
    // Glass doors in a dark steel frame, set back in the arch.
    for (const u of [-0.8, 0, 0.8]) k.box(w / 2 + u, (door + 2.5) / 2, -0.32, 0.05, 2.5 - door, 0.05, steel)
    for (const y of [door + 0.05, 2.35]) k.box(w / 2, y, -0.32, 1.62, 0.07, 0.05, steel)
    for (const s of [-1, 1]) k.box(w / 2 + s * 0.09, door + 1.05, -0.27, 0.025, 0.5, 0.03, 'metal:#b9bcbc')
    for (const [i, d] of [0.75, 0.38].entries())
      k.box(w / 2, door - 0.09 - i * 0.18 - 0.4, d / 2 - 0.25, 2.5 - i * 0.05 + 0.4 * i, 0.98, d + 0.3 * i + 0.3, faience) // prettier-ignore
    // Lit box above the left side of the arch, 2023 and 2024.
    k.box(0.85, top + 0.36, 0.26, 0.92, 0.46, 0.12, '#dcdcd8')
    k.sign(0.85, top + 0.36, 0.326, 0.88, 0.42, 'Methodist Church', '#f6f4ee', '#2b2b2b', 0, { font: 'Arial,sans-serif', height: 0.34, border: false }) // prettier-ignore
  })
  for (const s of [-1, 1])
    k.at(x + (s * w) / 2, 0, s < 0 ? 0 : out, (s * Math.PI) / 2, () =>
      masonry(k, box(out, base, top), [], brick)
    )
}

function towerWalls(k: Kit) {
  const { l, r, d, band: mid, top } = tower,
    w = r - l
  const belfry: Gothic = { x: w / 2, sill: 7.95, apex: 10.55, w: 1.42, splay: 0.28, lights: 2 }
  const lancet = (x: number): Gothic => ({ x, sill: 3.95, apex: 6.6, w: 0.56, splay: 0.22 })
  const crown = (n: number) => {
    // Moulded cornice, pierced parapet and square corner posts.
    for (const [y, h, out] of [[top + 0.07, 0.16, 0.2], [top + 0.2, 0.12, 0.3]]) k.box(n / 2, y, 0, n + out * 1.6, h, out * 1.6, worn) // prettier-ignore
    k.box(n / 2, top + 0.36, -0.12, n, 0.2, 0.26, faience)
    k.box(n / 2, top + 1.14, -0.12, n, 0.18, 0.3, worn)
    const span = n - 1.0,
      bays = 5
    for (let i = 0; i <= bays; i++) k.box(0.5 + (i * span) / bays, top + 0.75, -0.12, 0.12, 0.66, 0.2, faience)
    for (let i = 0; i < bays; i++) {
      const u = 0.5 + ((i + 0.5) * span) / bays,
        h = span / bays / 2
      for (const s of [-1, 1]) k.box(u + s * h * 0.62, top + 0.97, -0.12, h * 0.95, 0.09, 0.19, faience, 0, 0, -s * 0.72) // prettier-ignore
    }
  }
  const string = () => {
    k.box(w / 2, mid, 0.05, w + 0.16, 0.2, 0.2, worn)
    for (let x = 0.1; x < w; x += 0.27) k.box(x, top - 0.06, 0.08, 0.11, 0.12, 0.14, worn)
  }
  wall(k, P(l, 0), P(r, 0), top, [belfry, lancet(w / 2 - 0.05)], () => {
    foot(k, w)
    string()
    crown(w)
    pier(k, w - 0.3, 0.6, [[4.4, 0.42], [mid + 0.1, 0.32], [10.6, 0.2]], base) // prettier-ignore
    quoins(k, 0.02, mid + 0.2, top - 0.2, 1)
    // Notice boards. The congregation's own board is left blank.
    k.box(1.42, 3.15, 0.07, 1.2, 0.72, 0.08, '#1c2450')
    k.box(1.42, 2.1, 0.07, 1.2, 1.3, 0.08, '#b8bcbd')
    k.box(1.42, 2.1, 0.115, 1.08, 1.18, 0.02, '#e9e8e2')
    for (const [x, y, a, b] of [[1.15, 2.42, 0.4, 0.3], [1.65, 2.3, 0.38, 0.5], [1.2, 1.88, 0.5, 0.42]]) k.box(x, y, 0.13, a, b, 0.012, '#cfd3d3') // prettier-ignore
  })
  wall(k, P(r, 0), P(r, d), top, [belfry, { ...lancet(w / 2 - 0.1), sill: 3.3, apex: 5.95 }], () => {
    foot(k, d)
    string()
    crown(d)
    pier(k, 0.3, 0.6, [[4.4, 0.3], [mid + 0.1, 0.22], [10.6, 0.14]], base) // prettier-ignore
    pier(k, d - 0.28, 0.5, [[4.4, 0.3], [6.6, 0.2]], base) // prettier-ignore
    quoins(k, d - 0.02, mid + 0.2, top - 0.2, -1)
  })
  for (const [a, b] of [[P(r, d), P(l, d)], [P(l, d), P(l, 0)]]) // prettier-ignore
    wall(k, a, b, top, [belfry], () => {
      string()
      crown(length(a, b))
      for (const s of [0, 1]) quoins(k, s ? d - 0.02 : 0.02, mid + 0.2, top - 0.2, s ? -1 : 1)
    }, 5) // prettier-ignore
  for (const [x, y] of [
    [l, 0],
    [r, 0],
    [r, d],
    [l, d],
  ]) {
    const [u, v] = P(x + (x === l ? 0.18 : -0.18), y ? y - 0.18 : 0.18)
    k.box(u, top + 0.86, v, 0.58, 1.2, 0.58, faience)
    k.box(u, top + 1.5, v, 0.7, 0.13, 0.7, worn)
    k.cyl(u, top + 1.63, v, 0.08, 0.44, 0.16, worn, 4, 0, Math.PI / 4)
  }
  slope(k, [at(l, 0, top + 0.28), at(r, 0, top + 0.28), at(r, d, top + 0.28), at(l, d, top + 0.28)], lead)
}

function naveSides(k: Kit) {
  const { l, r, mid, back, left, right, ridge } = nave
  // The ridge starts behind the front gable. The tower stands in the corner.
  roof(k, [l, r], mid, [0.2, back], [left, right], ridge, tower.d)
  // Car park side: a glazed door below a small window, then five bays.
  const run = back - tower.d,
    bay = (i: number) => 3.5 + i * 2.72
  wall(
    k,
    P(r, tower.d),
    P(r, back),
    right,
    [
      ...Array.from({ length: 5 }, (_, i): Gothic => ({ x: bay(i), sill: 1.5, apex: 4.55, w: 1.5, splay: 0.22, lights: 3 })), // prettier-ignore
      { x: 0.98, sill: 2.75, apex: 4.55, w: 0.95, splay: 0.18, lights: 2 },
      { x: 0.98, sill: 0.05, apex: 2.5, w: 0.98, splay: 0.12, door: plate },
    ],
    (w) => {
      foot(k, w, [[0.35, 1.6]])
      dentils(k, w, right - 0.36)
      for (let i = 0; i < 6; i++) pier(k, Math.min(w - 0.25, bay(i) - 1.36), 0.46, [[2.5, 0.62], [4.1, 0.36]], base) // prettier-ignore
      k.box(0.98, 1.15, -0.13, 0.06, 2.1, 0.05, steel)
    }
  )
  // Yard side. The front lies behind the low block with the flat roof.
  wall(
    k,
    P(l, back),
    P(l, 0),
    left,
    [4.9, 8.2].map((d): Gothic => ({ x: back - d, sill: 1.6, apex: 4.6, w: 1.5, splay: 0.22, lights: 3 })),
    (w) => {
      foot(k, w)
      dentils(k, w, left - 0.36)
      for (const d of [3.5, 6.55, 10]) pier(k, back - d, 0.46, [[2.5, 0.6], [4.4, 0.34]], base) // prettier-ignore
    }
  )
  // Low block between the front and the yard.
  const [a, b] = [13.25, 3.1]
  const cornice = (w: number) => {
    k.box(w / 2, 4.15, 0.06, w + 0.12, 0.2, 0.2, worn)
    band(k, 0, w, 3.55, 0.12)
    foot(k, w)
  }
  wall(k, P(a, 0.3), P(14.7, 0.3), 4.3, [{ x: 0.85, sill: 1.6, apex: 3.2, w: 0.34, splay: 0.14 }], (w) => {
    cornice(w)
    pier(k, 0.24, 0.44, [[2.4, 0.42], [3.4, 0.26]], base) // prettier-ignore
  })
  wall(k, P(a, b), P(a, 0.3), 4.3, [], cornice)
  wall(k, P(l, b), P(a, b), 4.3, [], cornice)
  slope(k, [at(a, 0.3, 4.24), at(14.7, 0.3, 4.24), at(14.7, b, 4.24), at(a, b, 4.24)], lead)
  // Gable towards St Peter's Street, over the lower end block.
  wall(
    k,
    P(r, back),
    P(l, back),
    [
      [r - l, left],
      [r - mid, ridge + 0.3],
      [0, right],
    ],
    [],
    (w) => {
      coped(k, [[0, right], [r - mid, ridge + 0.3], [w, left]]) // prettier-ignore
    }
  )
}

/** Rooms towards St Peter's Street and the glazed link across the yard, on the mapped outline. */
function rear(k: Kit, q: Vec2[]) {
  // Two floors behind the hall.
  const front = P(0.2, hall.back),
    right = P(10.2, hall.back),
    t = (10.2 - q[4][0]) / (q[3][0] - q[4][0]),
    end: Vec2 = [10.2, q[4][1] + t * (q[3][1] - q[4][1])]
  const peak = (a: Vec2, b: Vec2, f: number): Vec2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  const near = peak(front, right, 0.5),
    far = peak(q[4], end, 0.5),
    eaves = 6.2,
    ridge = 9.7
  const gableTop = (a: Vec2, b: Vec2): Vec2[] => [[length(a, b), eaves], [length(a, b) / 2, ridge + 0.25], [0, eaves]] // prettier-ignore
  const three = (x: number, sill: number, apex: number): Gothic => ({ x, sill, apex, w: 1.35, splay: 0.2, lights: 3 }) // prettier-ignore
  wall(k, front, right, gableTop(front, right), [], (w) => coped(k, gableTop(front, right).reverse()), 3)
  wall(
    k,
    end,
    q[4],
    gableTop(end, q[4]),
    [three(2.3, 1.2, 3.5), three(6.6, 1.2, 3.5), three(4.45, 4.9, 7.4)],
    (w) => {
      foot(k, w)
      coped(k, gableTop(end, q[4]).reverse())
    }
  )
  wall(k, q[4], front, eaves, [], (w) => foot(k, w))
  wall(k, right, end, eaves, [], undefined, 3)
  for (const [a, b, s] of [[front, q[4], -1], [right, end, 1]] as [Vec2, Vec2, number][]) // prettier-ignore
    slope(k, [[a[0] + s * 0.25, eaves - 0.17, a[1]], [b[0] + s * 0.25, eaves - 0.17, b[1]], [far[0], ridge, far[1]], [near[0], ridge, near[1]]], slate) // prettier-ignore
  k.rod(near[0], ridge + 0.03, near[1], far[0], ridge + 0.03, far[1], 0.09, 'brick:#8d5648', 6)
  const stack = peak(near, far, 0.75)
  k.box(stack[0] + 2.6, 8.6, stack[1], 0.7, 3.4, 0.5, brick)
  k.box(stack[0] + 2.6, 10.3, stack[1], 0.84, 0.14, 0.64, worn)

  // The link. Dark steel frames from floor to roof, with the doors in the middle.
  const [a, b] = [P(hall.r, 12), P(nave.l, 12)]
  face(k, a, b, (w) => {
    k.box(w / 2, 2.95, -0.04, w, 5.9 - 0.1, 0.05, plate)
    const n = 5
    for (let i = 0; i <= n; i++) k.box((i * w) / n, 2.9, 0.02, 0.08, 5.8, 0.12, steel)
    for (const y of [0.08, 2.45, 3.35, 5.75]) k.box(w / 2, y, 0.02, w, y > 5 ? 0.35 : 0.1, 0.12, steel)
    for (const s of [-1, 1]) k.box(w / 2 + s * 0.14, 1.1, 0.1, 0.03, 0.6, 0.04, 'metal:#b9bcbc')
    k.box(w / 2, 2.92, 0.05, w / n, 0.74, 0.05, '#4d5355')
    k.box(w / 2, (base - 0.02) / 2, 0.02, w, -base, 0.2, worn)
  })
  const flat = 5.92,
    top = ([x, z]: Vec2): P3 => [x, flat, z]
  slope(k, [a, b, P(nave.l, 16), P(hall.r, 16)].map(top), lead)
  slope(k, [P(hall.r, 16), P(nave.l, 16), P(nave.l, 18.7), q[2], end].map(top), lead)
  slope(k, [end, q[2], q[3]].map(top), lead)
  wall(k, q[2], q[3], flat + 0.2)
  wall(k, q[3], end, flat + 0.2, [], (w) => {
    foot(k, w)
    for (const x of [w * 0.3, w * 0.72]) k.box(x, 2.3, 0.01, 0.9, 1.5, 0.05, plate)
  })
  wall(k, q[1], q[2], flat + 0.2)

  // End block of the church, under a lower roof.
  const low = 5.3,
    high = 9.2,
    m0 = peak(P(nave.r, nave.back), P(nave.l, nave.back), 0.5),
    m1 = peak(q[9], q[0], 0.5)
  wall(k, q[8], q[9], low, [], (w) => {
    foot(k, w)
    dentils(k, w, low - 0.36)
    k.box(w / 2, 2.6, 0.01, 0.95, 1.6, 0.05, plate)
  })
  wall(
    k,
    q[9],
    q[0],
    [
      [length(q[9], q[0]), low],
      [length(q[9], q[0]) / 2, high + 0.3],
      [0, low],
    ],
    [three(2.1, 1.3, 3.7), three(6, 1.3, 3.7), three(4.05, 4.6, 7.2)],
    (w) => {
      // prettier-ignore
      foot(k, w)
      coped(k, [[0, low], [w / 2, high + 0.3], [w, low]]) // prettier-ignore
    }
  )
  wall(k, q[0], q[1], low, [], (w) => foot(k, w))
  for (const [p, r, s] of [[q[8], q[9], 1], [q[1], q[0], -1]] as [Vec2, Vec2, number][]) // prettier-ignore
    slope(k, [[p[0] + s * 0.25, low - 0.2, p[1]], [r[0] + s * 0.25, low - 0.2, r[1]], [m1[0], high, m1[1]], [m0[0], high, m0[1]]], slate) // prettier-ignore
  k.rod(m0[0], high + 0.03, m0[1], m1[0], high + 0.03, m1[1], 0.09, 'brick:#8d5648', 6)
}

function rails(k: Kit, a: Vec2, b: Vec2, foot: number, h: number) {
  const w = length(a, b),
    n = Math.max(1, Math.round(w / 1.9))
  // Short lengths follow the slope of the pavement.
  for (let i = 0; i < n; i++) {
    const mid = (i + 0.5) / n
    k.at(a[0] + (b[0] - a[0]) * mid, foot, a[1] + (b[1] - a[1]) * mid, yawOf(a, b), () => {
      const bay = w / n
      for (const y of [0.12, h - 0.16]) k.box(0, y, 0, bay + 0.02, 0.045, 0.02, iron)
      const m = Math.max(2, Math.round(bay / 0.135))
      for (let j = 0; j < m; j++) k.box((j / m - 0.5) * bay, h / 2, 0, 0.02, h, 0.02, iron)
      // Open standards with a square of cut iron at the top.
      if (i % 2 === 0 && bay > 1.2) {
        for (const s of [-1, 1]) k.box(-bay / 2 + s * 0.14, (h + 0.3) / 2, 0, 0.035, h + 0.3, 0.035, iron)
        for (const y of [h + 0.28, h - 0.06]) k.box(-bay / 2, y, 0, 0.32, 0.035, 0.035, iron)
        for (const s of [-1, 1]) k.box(-bay / 2, h + 0.11, 0, 0.36, 0.025, 0.02, iron, 0, 0, s * 0.8)
      }
    })
  }
}
function ground(k: Kit) {
  const strip = churchPoint
  kerbside(k, [strip(0, 1.15), strip(25.7, 1.15), strip(29.15, 1.5), strip(39.7, 1.95)], ['w148815865', 'w1426200051'], flags, 7) // prettier-ignore
  // Flags inside the railings and through the yard, tarmac in the car park.
  pave(k, [strip(0, 1.15), strip(0, 0), strip(25.2, 0), strip(25.7, 1.15)], -0.03, flags)
  pave(k, [strip(...P(hall.r, 0)), strip(...P(hall.r, 12)), strip(...P(nave.l, 12)), strip(...P(nave.l, 0))], -0.03, flags) // prettier-ignore
  pave(
    k,
    [
      [-263.6, -848.4],
      [-278.3, -837.1],
      [-281.6, -831.9],
      [-289, -836.9],
      [-297.3, -842.6],
      [-293.5, -845.1],
      [-284.9, -851.7],
      [-273.5, -859.3],
      [-271.8, -860.6],
      [-265.2, -852.4],
      [-264.2, -849.1],
    ],
    -0.03,
    'asphalt:#a7a49e'
  )
  terrain(k, () => {
    for (const points of churchRails) points.slice(1).forEach((b, i) => rails(k, points[i], b, 0, railHeight))
    churchKerb.slice(1).forEach((b, i) => {
      const a = churchKerb[i],
        w = length(a, b),
        n = Math.max(1, Math.round(w / 2.2))
      for (let j = 0; j < n; j++) {
        const f = (j + 0.5) / n
        k.at(a[0] + (b[0] - a[0]) * f, 0, a[1] + (b[1] - a[1]) * f, yawOf(a, b), () => {
          k.box(0, kerbHeight / 2 - 0.2, 0, w / n + 0.03, kerbHeight + 0.4, 0.32, 'stock:#c8b48f')
          k.box(0, kerbHeight + 0.03, 0, w / n + 0.03, 0.08, 0.4, worn)
        })
      }
      rails(k, a, b, kerbHeight + 0.05, 0.85)
    })
  })
}

function paint(k: Kit, site: Feature) {
  const p = site.points,
    [x, z] = p[5],
    yaw = yawOf(p[5], p[6]),
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  const local = p.map(([u, v]): Vec2 => [(u - x) * c - (v - z) * s, (u - x) * s + (v - z) * c])
  const level = foundationLevel(site),
    grade = (u: number) => (k.scope === 'district' ? walkHeight(...churchPoint(u, 0.8)) - level : 0)
  k.at(x, 0, z, yaw, () => {
    hallFront(k, grade)
    hallSides(k)
    churchFront(k, grade)
    towerWalls(k)
    naveSides(k)
    rear(k, local)
  })
}

const model: BuildingDetail = {
  id: 'w166383909',
  name: 'Castle Street Methodist Church',
  aliases: ['Methodist church', 'Castle Street Methodist'],
  view: [-250.5, -851.5, -259.8, -844.1, 5],
  wall: brick,
  roof: slate,
  eaves: 5.7,
  roofRise: 4.9,
  mass(k, site) {
    if (site.points.length !== 10) return false
    paint(k, site)
    if (k.scope === 'district') ground(k)
    return true
  },
}
export default model
