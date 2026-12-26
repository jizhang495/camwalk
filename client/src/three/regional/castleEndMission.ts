import { archLine, archRing, plate, reveal, ribbon, type Arch, type Pt } from './bodleyMasonry'
import { cut } from './cutLetters'
import { coat } from './homeFinish'
import { both, crestOf, mews, range, ridges, roofLevel, roofs, type Hole, type P2, type V3 } from './honeyMews'
import { pitch, plinth, stack } from './magdaleneVillage'
import { pantileUV } from './placeParts'
import { missionDoor, missionLevel } from './castlePoundPlan'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'

// Castle End Mission and Working Men's Institute of 1884, now the Cambridge Chinese Christian
// Church. Red brick with bands of limestone, a hall whose end is cut into three facets under
// one steep roof, and a lower part of two storeys along Pound Hill.
//
// The frame runs along the long side to Pound Hill from the corner over the foundation stone,
// with z towards the street. Heights are above one level of the sea.
export const brick = coat('brick:#9a5c45').tint,
  tiles = 'pantile:#756b63',
  crest = 'matte:#5b524b',
  gault = coat('gault:#ab9668').tint
const stone = 'portland:#ead9ae',
  pale = 'portland:#f1ead8',
  sunk = '#7f6d4b',
  blue = '#577a9e',
  black = '#26282c',
  glass = 'glass:#39444c',
  white = '#e9e9e4'
export const eaves = 4.85
const hall = { ridge: 10.3, apex: [0.6, -4.6] as P2, end: 10 },
  low = { pitch: 0.895, long: 18.46 }

/** Interlocking concrete tiles, one roll of the scan for each. */
export const tiled = (k: Kit, points: V3[], tint: string, under?: string) => {
  const proxy = Object.create(k) as Kit
  proxy.tri = (a, b, c, t, uv, shade) => k.tri(a, b, c, t, t === tint ? uv?.map(([u, v]) => pantileUV(u / 0.3, v)) : uv, shade)
  pitch(proxy, points, tint, under)
}

type Teeth = { half: number; from: number; to: number; step?: number; out?: [number, number] }
/** Stepped edge of the stones beside an opening, going up on the right-hand side. */
const teeth = ({ half, from, to, step = 0.27, out = [0.15, 0.31] }: Teeth): P2[] => {
  const n = Math.max(1, Math.round((to - from) / step))
  return Array.from({ length: n }, (_, i): P2[] => {
    const x = half + out[(i + 1) % 2]
    return [
      [x, from + ((to - from) * i) / n],
      [x, from + ((to - from) * (i + 1)) / n],
    ]
  }).flat()
}
const mirror = (x: number, line: P2[]): P2[] => line.map(([u, v]): P2 => [x - u, v]).reverse()
const right = (x: number, line: P2[]): P2[] => line.map(([u, v]): P2 => [x + u, v])

/** Stone round a window: stepped jambs, and a lintel which rises to a low point in the band. */
function dressing(k: Kit, { x, y, w, h }: Hole, band?: [number, number], peak = 0) {
  const top = y + h
  const side = teeth({ half: w / 2, from: y, to: top })
  if (!band) {
    for (const line of [side, null])
      plate(k, line ? [[x + w / 2, y], ...right(x, side), [x + w / 2, top]] : [[x - w / 2, top], ...mirror(x, side), [x - w / 2, y]], [], 0.012, stone)
    return
  }
  const far = w / 2 + 0.31
  const outer: P2[] = [...right(x, side), [x + far, top], [x + far, band[1]], [x + w / 2 + 0.1, band[1]], [x, peak], [x - w / 2 - 0.1, band[1]], [x - far, band[1]], [x - far, top], ...mirror(x, side)]
  plate(k, [[x + w / 2, y], ...outer, [x - w / 2, y], [x - w / 2, top], [x + w / 2, top]], [], 0.012, stone)
}
/** Level band of stone between places on a wall, leaving out the dressings of the openings. */
function bands(k: Kit, x0: number, x1: number, [lo, hi]: [number, number], gaps: P2[] = [], z = 0.012) {
  let from = x0
  for (const [a, b] of [...gaps, [x1, x1] as P2]) {
    if (a > from + 0.01) plate(k, [[from, lo], [a, lo], [a, hi], [from, hi]], [], z, stone)
    from = b
  }
}
/** Blue timber lights. With `sashes` each has a white casement with one bar. */
function lights(k: Kit, { x, y, w, h }: Hole, n: number, sashes: boolean) {
  const z = -0.1
  k.box(x, y + h / 2, z - 0.03, w, h, 0.012, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.035), y + h / 2, z, 0.07, h, 0.08, blue)
    k.box(x, y + h / 2 + s * (h / 2 - 0.035), z, w - 0.14, 0.07, 0.08, blue)
  }
  const one = (w - 0.14) / n
  for (let i = 0; i < n; i++) {
    const c = x - w / 2 + 0.07 + one * (i + 0.5)
    if (i) k.box(c - one / 2, y + h / 2, z + 0.002, 0.065, h - 0.14, 0.084, blue)
    if (!sashes) continue
    const iw = one - 0.065,
      ih = h - 0.14
    for (const s of both) {
      k.box(c + s * (iw / 2 - 0.022), y + h / 2, z - 0.008, 0.044, ih, 0.05, white)
      k.box(c, y + h / 2 + s * (ih / 2 - 0.022), z - 0.008, iw - 0.088, 0.044, 0.05, white)
    }
    k.box(c, y + h * 0.54, z - 0.012, iw - 0.088, 0.024, 0.036, white)
  }
  // Weathered sill with a pale apron under it
  k.box(x, y - 0.02, 0.0, w + 0.06, 0.05, 0.16, pale)
}
/** Two rows of bricks set at an angle, with plain courses over and between them. */
function cogs(k: Kit, x0: number, x1: number) {
  const n = Math.round((x1 - x0) / 0.225)
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i + 0.5) * (x1 - x0)) / n
    k.box(x, 4.225, 0.0, 0.105, 0.075, 0.105, brick, 0, Math.PI / 4)
    k.box(x + 0.02, 4.415, 0.03, 0.12, 0.075, 0.1, brick)
  }
  k.box((x0 + x1) / 2, 4.3, 0.035, x1 - x0, 0.07, 0.11, brick)
  k.box((x0 + x1) / 2, 4.49, 0.05, x1 - x0, 0.07, 0.14, brick)
  k.box((x0 + x1) / 2, 4.57, 0.07, x1 - x0, 0.09, 0.18, brick)
}
const headBand: P2 = [3.65, 3.9],
  sillBand: P2 = [1.72, 1.97]
function pipe(k: Kit, x: number, top: number, foot: number) {
  k.box(x, top - 0.12, 0.1, 0.2, 0.2, 0.16, black)
  k.rod(x, top - 0.2, 0.09, x, foot, 0.09, 0.05, black, 8)
  for (let y = foot + 0.5; y < top - 0.5; y += 1.7) k.box(x, y, 0.045, 0.16, 0.06, 0.09, black)
}

/** Scrolled strap hinge of the oak doors, from the jamb inwards. */
function hinge(k: Kit, x: number, y: number, turn: 1 | -1, z: number) {
  k.box(x + turn * 0.26, y, z + 0.012, 0.5, 0.05, 0.02, black)
  k.box(x + turn * 0.5, y, z + 0.012, 0.085, 0.085, 0.02, black, 0, 0, Math.PI / 4)
  const curl = (cx: number, cy: number, r: number, from: number, to: number) =>
    ribbon(k, Array.from({ length: 8 }, (_, i): Pt => {
      const t = from + ((to - from) * i) / 7
      return [cx + turn * r * Math.cos(t), cy + r * Math.sin(t)]
    }), 0.028, z, z + 0.022, black)
  for (const s of both) {
    curl(x + turn * 0.12, y + s * 0.13, 0.1, s * -1.6, s * 2.9)
    curl(x + turn * 0.36, y + s * 0.075, 0.06, s * -2.2, s * 2.1)
  }
}
/** The cut corner: a pointed door in a lettered stone arch, up three steps. */
function entrance(k: Kit, w: number, foot: number, ground: (u: number, v: number) => number) {
  const x = w / 2,
    a: Arch = { x, w: 1.5, sill: missionDoor.sill, spring: 1.85, apex: 3.15 },
    splay = 0.17,
    ring = 0.6
  plate(k, [[0, foot], [w, foot], [w, eaves], [0, eaves]], [archRing(a, splay, 0)], 0, brick)
  // Jambs, sill band and arch in one face
  const side: P2[] = teeth({ half: 0.75 + splay, from: a.sill, to: sillBand[0], out: [0.13, 0.27] })
  const arc = archLine(a, ring, 9),
    inner = archLine(a, splay, 9).reverse()
  plate(k, [[x + 0.75 + splay, a.sill], ...right(x, side), [x + 0.75 + ring, sillBand[0]], ...arc, [x - 0.75 - ring, sillBand[0]], ...mirror(x, side), [x - 0.75 - splay, a.sill], ...inner], [], 0.012, stone)
  bands(k, 0, w, sillBand, [[x - 0.75 - ring, x + 0.75 + ring]])
  bands(k, 0, w, headBand, [], 0.018)
  reveal(k, archRing(a, splay, 0), archRing(a, 0, 0), 0.012, 0.3, stone, 0.7)
  // Hood mould with its stops, and an inner roll
  const hood = archLine(a, 0.26, 9)
  ribbon(k, hood, 0.075, 0, 0.09, 'portland:#a8987a')
  for (const s of both) k.ball(x + s * (0.75 + 0.26), a.spring - 0.05, 0.06, 0.075, 0.075, 0.07, 'portland:#a8987a')
  ribbon(k, archLine(a, 0.07, 9), 0.05, -0.2, -0.08, stone)
  // Words in relief on a sunk ground
  const r = 0.75,
    c = ((a.apex - a.spring) ** 2 - r * r) / (2 * r),
    base = r + c + 0.35
  const words = (text: string, from: number, to: number, hand: 1 | -1) => {
    const mid = (from + to) / 2,
      at = (u: number, v: number, z: number): V3 => {
        const t = mid - (hand * u) / (base + 0.075),
          d = base + v
        return [x + hand * (d * Math.cos(t) - c), a.spring + d * Math.sin(t), z]
      }
    const long = Math.abs(to - from) * (base + 0.075),
      n = 10
    for (let i = 0; i < n; i++) {
      const [l, m] = [(i / n - 0.5) * long, ((i + 1) / n - 0.5) * long]
      k.tri(at(l, -0.02, 0.02), at(m, -0.02, 0.02), at(m, 0.17, 0.02), sunk)
      k.tri(at(l, -0.02, 0.02), at(m, 0.17, 0.02), at(l, 0.17, 0.02), sunk)
    }
    cut(k, text, long - 0.1, 0.13, '#dccda4', (u, v) => at(u, v + 0.01, 0.028), 0.15)
  }
  words('INSTITUTE 1884', 0.2, 1.02, 1)
  words('WORKING·MENS', 0.2, 1.02, -1)
  plate(k, [[x - 1.12, 3.67], [x + 1.12, 3.67], [x + 1.12, 3.87], [x - 1.12, 3.87]], [], 0.026, sunk)
  cut(k, 'CASTLE END MISSION AND', 2.1, 0.14, '#dccda4', (u, v) => [x + u, 3.7 + v, 0.034], 0.15)
  // Oak leaves
  const z = -0.29
  plate(k, archRing(a, 0.01, 0), [], z, '#42362c')
  for (let i = 1; i < 12; i++) {
    const u = x - 0.75 + i * 0.125,
      top = a.spring + Math.sqrt(Math.max(0, (r + c) ** 2 - (Math.abs(u - x) + c) ** 2))
    k.box(u, (a.sill + top) / 2, z + 0.002, i === 6 ? 0.022 : 0.01, top - a.sill, 0.012, i === 6 ? '#1f1915' : '#2f261f')
  }
  for (const s of both) for (const y of [a.sill + 0.42, 1.98]) hinge(k, x + s * 0.73, y, s === 1 ? -1 : 1, z)
  k.cyl(x - 0.09, 1.28, z + 0.03, 0.06, 0.06, 0.03, black, 12, Math.PI / 2)
  k.box(x - 0.09, 1.19, z + 0.035, 0.03, 0.14, 0.03, black)
  k.box(x, 4.08, 0.1, 0.32, 0.15, 0.2, '#c9c3d6')
  k.box(x, 4.17, 0.09, 0.26, 0.05, 0.18, '#e6e4ea')
  // Steps with stone treads, the pier beside them and a black rail
  const { left, steps, pier, rail, rise } = missionDoor
  let near = 0
  steps.forEach((out, i) => {
    const l = left + 0.3 * i,
      hi = a.sill - i * rise,
      lo = ground(x, out) - 0.3,
      deep = out - near,
      [cx, cz, wide] = [x + (pier.from - l) / 2, (near + out) / 2, l + pier.from]
    k.box(cx, (lo + hi - 0.07) / 2, cz, wide, hi - 0.07 - lo, deep, brick)
    k.box(cx, hi - 0.035, cz + 0.015, wide + 0.03, 0.07, deep + 0.03, 'portland:#b3aa98')
    near = out
  })
  const [l, m] = [x + pier.from, x + pier.to],
    cap = 'plaster:#d8d2c4'
  k.box((l + m) / 2, (foot + pier.top) / 2, pier.out / 2, m - l, pier.top - foot, pier.out, brick)
  // Rounded cap, limewashed
  const curve = Array.from({ length: 9 }, (_, i): P2 => [l - 0.02 + ((m - l + 0.04) * i) / 8, pier.top + 0.09 + 0.2 * Math.sin((Math.PI * i) / 8) ** 0.7]),
    face: P2[] = [[l - 0.02, pier.top], [m + 0.02, pier.top], ...curve.slice().reverse()]
  plate(k, face, [], pier.out + 0.02, cap)
  curve.slice(1).forEach(([u, v], i) => {
    const [e, f] = curve[i],
      z1 = pier.out + 0.02
    k.tri([e, f, z1], [u, v, z1], [u, v, 0], cap, [[e, z1], [u, z1], [u, 0]])
    k.tri([e, f, z1], [u, v, 0], [e, f, 0], cap, [[e, z1], [u, 0], [e, 0]])
  })
  for (const [u, t] of [[l - 0.02, -1], [m + 0.02, 1]])
    k.at(u, 0, t < 0 ? 0 : pier.out + 0.02, (t * Math.PI) / 2, () => plate(k, [[0, pier.top], [pier.out + 0.02, pier.top], [pier.out + 0.02, pier.top + 0.09], [0, pier.top + 0.09]], [], 0, cap))
  const g = ground(x + rail, near + 0.05)
  k.rod(x + rail, g - 0.1, near + 0.05, x + rail, g + 0.98, near + 0.05, 0.026, black, 8)
  k.rod(x + rail, g + 0.98, near + 0.05, x + rail, 1.35, 0.1, 0.026, black, 8)
  k.ball(x + rail, 1.35, 0.08, 0.05, 0.05, 0.05, black)
}
/** The facet with the foundation stone. */
function cornerStone(k: Kit, x: number) {
  plate(k, [[x - 0.56, 1.06], [x + 0.56, 1.06], [x + 0.56, 1.69], [x - 0.56, 1.69]], [], 0.014, 'portland:#f0e4c4')
  const line = (text: string, w: number, y: number, h = 0.062) => cut(k, text, w, h, '#6a5836', (u, v) => [x + u, y + v, 0.02], 0.16)
  line('THIS MEMORIAL STONE', 1.02, 1.595)
  line('WAS LAID ON', 0.56, 1.5)
  line('MARCH 6TH 1884', 0.84, 1.405)
  line('BY', 0.1, 1.31)
  line('PROFESSOR JAMES STUART', 1.06, 1.21)
  line('OF TRINITY COLLEGE', 0.98, 1.11)
  // White plate with four lobes
  for (const [u, v] of [[0.06, 0], [-0.06, 0], [0, 0.07], [0, -0.07]]) k.cyl(x - 1.05 + u, 1.03 + v, 0.012, 0.075, 0.075, 0.02 + v * 0.03, '#d6d8d8', 12, Math.PI / 2)
}
/** Board of the church, as it hung in July 2024. */
function board(k: Kit, x: number) {
  const purple = '#4a3b93',
    yellow = '#f0e11e',
    y = 2.98
  k.box(x, y, 0.045, 1.2, 0.98, 0.03, purple)
  const at = (text: string, u: number, v: number, w: number, h: number, ink: string, weight = 700) =>
    k.sign(x + u, y + v, 0.064, w, h, text, purple, ink, 0, { weight, font: '"Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif', height: 0.92 })
  const arc = [...'劍橋華人基督教會']
  arc.forEach((ch, i) => {
    const t = (i - 3.5) / 3.5
    at(ch, t * 0.42, 0.41 - 0.13 * t * t, 0.105, 0.1, yellow)
  })
  k.box(x, y + 0.09, 0.064, 0.05, 0.38, 0.008, '#f2f2f4')
  k.box(x, y + 0.15, 0.0645, 0.24, 0.05, 0.008, '#f2f2f4')
  at('Cambridge Chinese Christian Church', 0, -0.2, 1.1, 0.085, yellow)
  at('剑桥华人基督教会', 0, -0.31, 0.66, 0.085, '#f2f2f4')
  at('Est. 1997 成立', 0, -0.42, 0.22, 0.04, '#d8d8e4', 500)
  for (const s of both) for (const t of both) k.cyl(x + s * 0.55, y + t * 0.44, 0.064, 0.012, 0.012, 0.01, '#c9cacc', 8, Math.PI / 2)
}

/** The long side: three tall windows of the hall, then the side door and two rows of casements. */
function longSide(k: Kit, w: number, grade: (x: number) => number, big: Hole[], lower: Hole[], upper: Hole[]) {
  const ring = (list: Hole[]): P2[] => list.map(({ x, w }) => [x - w / 2 - 0.31, x + w / 2 + 0.31])
  for (const h of big) {
    dressing(k, h, headBand, 4.12)
    lights(k, h, 4, false)
  }
  bands(k, 0, 9.8, headBand, ring(big))
  cogs(k, 0.02, hall.end - 0.1)
  for (const h of lower) {
    dressing(k, h, [2.88, 3.1], 3.32)
    lights(k, h, 4, true)
  }
  for (const h of upper) {
    dressing(k, h)
    lights(k, h, h.w < 1.4 ? 3 : 4, true)
  }
  bands(k, 9.98, w, [3.42, 3.7])
  // Corbels between the upper windows
  const edges = [9.98, ...upper.flatMap(({ x, w }) => [x - w / 2 - 0.32, x + w / 2 + 0.32]), w]
  for (let i = 0; i < edges.length; i += 2) if (edges[i + 1] - edges[i] > 0.3) cogs(k, edges[i], edges[i + 1])
  // Side door in a pointed stone frame
  const a: Arch = { x: 11, w: 0.78, sill: grade(11) + 0.06, spring: 1.75, apex: 2.62 },
    side: P2[] = teeth({ half: 0.39, from: a.sill, to: 1.72, out: [0.16, 0.26] })
  plate(k, [[11.39, a.sill], ...right(11, side), [11.39 + 0.26, 1.72], ...archLine(a, 0.32, 7), [11 - 0.65, 1.72], ...mirror(11, side), [11 - 0.39, a.sill], ...archLine(a, 0, 7).reverse()], [], 0.013, stone)
  reveal(k, archRing(a, 0, 0), archRing(a, 0, 0), 0.012, 0.24, stone, 0.62)
  plate(k, archRing(a, 0.01, 0), [], -0.22, '#241f1c')
  for (let i = 1; i < 6; i++) k.box(11 - 0.39 + i * 0.13, (a.sill + 2.2) / 2, -0.218, 0.01, 2.2 - a.sill, 0.01, '#14110f')
  k.box(11, a.sill - 0.05, 0.02, 1.2, 0.1, 0.3, 'portland:#b3aa98')
  k.box(11, 2.98, 0.09, 0.2, 0.12, 0.18, '#d9dadb')
  bands(k, 9.98, w, [2.88, 3.1], ring(lower), 0.016)
  bands(k, 0, 9.8, sillBand)
  bands(k, 9.98, w, [1.5, 1.74], [[11 - 0.65, 11 + 0.65]])
  // Notice in a glazed case
  k.box(12.12, 2.24, 0.05, 0.44, 0.58, 0.08, '#2c211c')
  k.box(12.12, 2.24, 0.094, 0.34, 0.48, 0.006, 'glass:#7f7a72')
  k.box(12.12, 2.2, 0.099, 0.22, 0.32, 0.006, '#c65a4e')
  board(k, 8.33)
  pipe(k, 0.12, 4.75, grade(0.12))
  pipe(k, 9.86, 4.75, grade(9.86))
}

export function mission(k: Kit, site: Feature) {
  mews(k, site, 4, missionLevel, (s) => {
    const p = site.points.map(s.local),
      { foot } = s
    const far = (i: number) => {
      const [a, b] = [p[i], p[(i + 1) % p.length]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      return Math.abs((b[0] - a[0]) * (hall.apex[1] - a[1]) - (b[1] - a[1]) * (hall.apex[0] - a[0])) / d
    }
    // Every facet climbs to the same point, so each has a pitch of its own.
    const side = (i: number): [number, number] => [eaves, (hall.ridge - eaves) / far(i)]
    const back: P2 = [hall.end, p[6][1] + ((p[0][1] - p[6][1]) * (p[6][0] - hall.end)) / (p[6][0] - p[0][0])]
    const big = range([p[4], [hall.end, 0], back, p[0], p[1], p[2], p[3]], [side(4), 'gable', side(6), side(0), side(1), side(2), side(3)], 0.16, 0.12)
    const small = range([[hall.end, 0], p[5], p[6], back], [[eaves, low.pitch], 'gable', [eaves, low.pitch], 'open'], 0.16, 0.14)
    const all = [big, small]

    // Long side
    const tall: Hole[] = [1.62, 4.02, 6.42].map((x) => ({ x, y: 1.97, w: 1.42, h: 1.65 })),
      lower: Hole[] = [13.55, 16.55].map((x) => ({ x, y: 1.74, w: 1.66, h: 1.1 })),
      upper: Hole[] = [
        { x: 11, y: 3.7, w: 1.1, h: 0.92 },
        { x: 13.55, y: 3.7, w: 1.66, h: 0.92 },
        { x: 16.55, y: 3.7, w: 1.66, h: 0.92 },
      ]
    s.wall({ a: p[4], b: p[5], top: eaves, tint: brick, holes: [...tall, ...lower, ...upper, { x: 11, y: foot + 0.05, w: 0.78, h: 2.62 - foot - 0.05, deep: 0 }], lining: stone }, (w, grade) => {
      longSide(k, w, grade, tall, lower, upper)
      k.at(w / 2, 0, 0, 0, () => plinth(k, w, foot, (x) => grade(x + w / 2), 0.32, brick, 0.05))
    })
    // Facet with the foundation stone
    const wide = Math.hypot(p[4][0] - p[3][0], p[4][1] - p[3][1]),
      front: Hole = { x: wide / 2 + 0.1, y: 1.97, w: 1.72, h: 1.65 }
    s.wall({ a: p[3], b: p[4], top: eaves, tint: brick, holes: [front], lining: stone }, (w, grade) => {
      dressing(k, front, headBand, 4.14)
      bands(k, 0, w, headBand, [[front.x - 1.17, front.x + 1.17]])
      bands(k, 0, w, sillBand)
      k.box(front.x, 1.85, 0.03, 1.8, 0.23, 0.03, pale)
      lights(k, front, 4, false)
      cogs(k, 0.02, w - 0.02)
      cornerStone(k, front.x)
      k.at(w / 2, 0, 0, 0, () => plinth(k, w, foot, (x) => grade(x + w / 2), 0.3, brick, 0.05))
      k.box(front.x - 0.5, grade(1) + 0.42, 0.004, 0.24, 0.15, 0.02, '#2b2623')
    })
    // Door
    const door = Math.hypot(p[3][0] - p[2][0], p[3][1] - p[2][1])
    const turn = yawOf(p[2], p[3])
    k.at(p[2][0], 0, p[2][1], turn, () => {
      entrance(k, door, foot, (u, v) => s.ground(p[2][0] + u * Math.cos(turn) + v * Math.sin(turn), p[2][1] - u * Math.sin(turn) + v * Math.cos(turn)))
      cogs(k, 0.02, door - 0.02)
    })
    // Window beside the iron hall
    const next = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]),
      south: Hole = { x: next / 2 + 0.35, y: 1.97, w: 1.55, h: 1.65 }
    s.wall({ a: p[1], b: p[2], top: eaves, tint: brick, holes: [south], lining: stone }, (w) => {
      dressing(k, south, headBand, 4.12)
      bands(k, 0, w, headBand, [[south.x - 1.085, south.x + 1.085]])
      bands(k, 0, w, sillBand)
      lights(k, south, 4, false)
      cogs(k, 0.02, w - 0.02)
      pipe(k, 0.5, 4.75, foot)
    })
    s.wall({ a: p[0], b: p[1], top: eaves, tint: brick })
    s.wall({ a: p[6], b: p[0], top: crestOf(all, p[6], p[0], eaves), tint: gault })
    // Gable: gault brick with red corners, bands and verges
    const attic: Hole[] = [
      { x: 2.2, y: 4.42, w: 0.98, h: 1.0 },
      { x: 6.85, y: 4.42, w: 0.72, h: 1.0 },
    ]
    const top = crestOf([small], p[5], p[6])
    s.wall({ a: p[5], b: p[6], top, tint: gault, holes: attic, lining: brick }, (w) => {
      for (const h of attic) {
        plate(k, [[h.x - h.w / 2 - 0.24, h.y - 0.32], [h.x + h.w / 2 + 0.24, h.y - 0.32], [h.x + h.w / 2 + 0.24, h.y + h.h + 0.24], [h.x - h.w / 2 - 0.24, h.y + h.h + 0.24]], [[[h.x - h.w / 2, h.y], [h.x + h.w / 2, h.y], [h.x + h.w / 2, h.y + h.h], [h.x - h.w / 2, h.y + h.h]]], 0.012, brick)
        k.box(h.x, h.y + h.h / 2, -0.09, h.w, h.h, 0.012, glass)
        for (const t of both) {
          k.box(h.x + t * (h.w / 2 - 0.035), h.y + h.h / 2, -0.06, 0.07, h.h, 0.07, white)
          k.box(h.x, h.y + h.h / 2 + t * (h.h / 2 - 0.035), -0.06, h.w - 0.14, 0.07, 0.07, white)
        }
        k.box(h.x, h.y + h.h / 2, -0.058, 0.07, h.h - 0.14, 0.07, white)
        k.box(h.x, h.y - 0.03, 0.02, h.w + 0.1, 0.06, 0.18, white)
      }
      const flat = (l: number, r: number, y0: number, y1: number, z = 0.01) => plate(k, [[l, y0], [r, y0], [r, y1], [l, y1]], [], z, brick)
      for (let i = 0; i < 16; i++) {
        const y = foot + i * 0.36,
          d = i % 2 ? 0.34 : 0.23,
          end = Math.min(y + 0.36, eaves + 0.05)
        if (end - y < 0.02) continue
        flat(0, d, y, end)
        flat(w - d, w, y, end)
      }
      for (const y of [2.2, 3.86]) flat(0.36, w - 0.36, y, y + 0.16)
      // Red bricks along both slopes
      const peak = top.reduce((m, q) => (q[1] > m[1] ? q : m))
      for (const [a, b] of [[top[0], peak], [peak, top[top.length - 1]]])
        plate(k, [[a[0], a[1] - 0.42], [b[0], b[1] - 0.42], b, a], [], 0.014, brick)
    })
    // Brick between the two roofs
    s.wall({ a: [hall.end + 0.03, -0.12], b: [hall.end + 0.03, back[1] + 0.12], from: 4.6, top: crestOf([big], [hall.end + 0.03, -0.12], [hall.end + 0.03, back[1] + 0.12]), tint: brick })

    roofs(k, all, tiles, black, tiled)
    const apex = hall.apex
    ridges(k, all, [[apex, [hall.end + 0.1, apex[1]]], [[hall.end + 0.15, -4.75], [p[5][0] + 0.12, -4.75]]], crest)
    const out = (i: number): P2 => {
      const [x, z] = big.ring[i]
      return [x + (apex[0] - x) * 0.004, z + (apex[1] - z) * 0.004]
    }
    // Hips of the three facets
    ridges(k, all, [[apex, out(0)], [apex, out(6)], [apex, out(5)], [apex, out(4)]], crest)
    k.ball(apex[0], hall.ridge + 0.02, apex[1], 0.16, 0.12, 0.16, 'plaster:#b9aa86')
    // Lead beside the higher roof
    for (const [a, b] of [[-0.1, -4.7], [-9.3, -4.75]]) {
      const x = hall.end + 0.2
      k.rod(x, roofLevel([small], x, a) + 0.03, a, x, roofLevel([small], x, b) + 0.03, b, 0.045, 'metal:#c3c7ca', 5)
    }

    // Stacks
    stack(k, 10, -3.95, 0.92, 1.6, 8, 11.5, brick, { cap: brick })
    k.box(10, 10.0, -3.95, 1.0, 0.09, 1.68, 'metal:#aeb2b4')
    stack(k, 14.5, -4.75, 1.0, 0.62, 8.6, 9.95, brick, { pots: 2, pot: '#a2573c' })
    k.box(14.5, 9.12, -4.75, 1.1, 0.07, 0.74, 'metal:#c3c7ca')
    // Broad breast behind the iron hall, whose tiled shoulder narrows it to the shaft
    const [x, z] = [3.7, -9.15]
    k.box(x, (3 + 5.9) / 2, z, 1.35, 2.9, 0.85, brick)
    for (const t of both) {
      const c: V3[] = [[x + t * 0.69, 5.86, z + 0.44], [x + t * 0.69, 5.86, z - 0.44], [x + t * 0.36, 6.75, z - 0.4], [x + t * 0.36, 6.75, z + 0.4]]
      const f = t > 0 ? c : [c[1], c[0], c[3], c[2]]
      k.tri(f[0], f[1], f[2], 'slate:#8b6a56', [[0, 0], [0.88, 0], [0.84, 0.95]])
      k.tri(f[0], f[2], f[3], 'slate:#8b6a56', [[0, 0], [0.84, 0.95], [0.04, 0.95]])
    }
    for (const t of both) {
      const q: P2[] = [[-0.69, 5.86], [0.69, 5.86], [0.36, 6.75], [-0.36, 6.75]]
      k.at(x, 0, z + t * 0.42, t > 0 ? 0 : Math.PI, () => plate(k, q, [], 0, brick))
    }
    k.box(x, 7.15, z, 0.7, 1.6, 0.8, brick)
    k.box(x, 7.55, z, 0.76, 0.08, 0.86, brick)
    k.box(x, 7.98, z, 0.78, 0.14, 0.88, brick)
    k.box(x, 8.07, z, 0.66, 0.04, 0.76, 'stone:#8d867a')
  })
}
