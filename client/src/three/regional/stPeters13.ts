import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { kerbside } from './castleEndGround'
import { aprons, gardenWall, gardenWallHigh } from './castleRowPlan'
import { brickRun, roofOf } from './castleRowParts'
import { archBricks, downpipe, side, type Item } from './catharineParts'
import { sash, type Opening, type Site } from './gwydirParts'
import { coat, dim, sheet, type Coat, type Point } from './homeFinish'

// 13 and 13a St Peter's Street, a pair of houses by Keith Garbett, 1979: mixed stock
// brick, dark timber windows, round-topped lead dormers, and a low part between two
// gabled ranges. With their garage and the wall of the garden.
// Seen: http://www.cambridge2000.com/cambridge2000/html/2013/P21660215e.html (16 February
// 2013, both fronts, the south-east gable and the garage) and
// https://www.rightmove.co.uk/properties/89738928 (June 2026, all from the air).
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the openings of the garden sides and of the wall between house and garden.
const stock = coat('gault:#b39a6c'),
  slate = coat('slate:#4b4d4f'),
  lead = '#a3acb1',
  timber = '#241f1d',
  tan = '#6b431f',
  blue = '#4b4746',
  orange = '#a4551f'
const wall: [number, Coat][] = [[99, stock]]
type Hole = [number, number, number, number]
const hole = (o: Item): Hole => [o.from, o.to, o.low ?? -99, o.top]

/** Burnt, orange and pale bricks scattered through the stock brick. */
function mixed(k: Kit, w: number, low: number, high: number | ((x: number) => number), holes: Hole[], seed: number) {
  const top = typeof high === 'number' ? high : Math.max(high(0), high(w / 2), high(w))
  const rows = Math.floor((top - low) / 0.075)
  for (let j = 0; j < rows; j++)
    for (let i = 0; i * 0.225 < w - 0.3; i++) {
      const n = Math.sin(i * 12.9898 + j * 78.233 + seed) * 43758.5453,
        r = n - Math.floor(n)
      if (r > 0.17) continue
      const x = 0.05 + i * 0.225 + (j % 2) * 0.112,
        y = low + j * 0.075
      if (typeof high !== 'number' && y > high(x + 0.1) - 0.2) continue
      if (holes.some(([a, b, c, d]) => x > a - 0.28 && x < b + 0.06 && y > c - 0.2 && y < d + 0.24)) continue
      sheet(k, x, x + 0.21, y + 0.006, y + 0.067, 0.004, ['#7d6a52', '#c08a58', '#cbb287', '#8d7654', '#c69a68'][Math.floor(r * 29)]) // prettier-ignore
    }
}
/** Dark window of small panes with a blue brick sill and head. */
const panes = (at: number, w: number, low: number, top: number, look: { frame?: string; lights?: number; rows?: number; net?: boolean; round?: boolean } = {}): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  arch: look.round ? w / 2 - 0.02 : undefined,
  lining: timber,
  paint: (k, o, own) => {
    sash(k, o, { frame: look.frame ?? timber, lights: look.lights ?? 5, rows: look.rows ?? 2, glass: look.net ? 'glass:#a39f94' : undefined }) // prettier-ignore
    if (look.round) archBricks(k, o, w / 2 - 0.02, own, 0.2)
    else {
      k.box(o.x, o.top + 0.05, 0.03, o.w + 0.08, 0.1, 0.09, look.frame ?? timber)
      bricksUp(k, o.x, o.top + 0.155, o.w + 0.2, 0.012)
    }
    k.box(o.x, o.low - 0.03, 0.05, o.w + 0.06, 0.05, 0.15, look.frame ?? timber)
    bricksUp(k, o.x, o.low - 0.11, o.w + 0.16, 0.05)
  },
}) // prettier-ignore
function bricksUp(k: Kit, x: number, y: number, w: number, out: number) {
  const n = Math.round(w / 0.08)
  for (let i = 0; i < n; i++) k.box(x + ((i + 0.5) / n - 0.5) * w, y, out / 2, w / n - 0.01, 0.105, out + 0.02, i % 4 ? blue : dim(blue, 1.3)) // prettier-ignore
}
function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}
/** Barrel dormer of lead with a fan of glass, standing on the head of the wall. */
function barrel(k: Kit, x: number, y: number, r: number, deep: number, frame: string) {
  const n = 14,
    ring = (R: number, i: number): Vec2 => [x - Math.cos((i / n) * Math.PI) * R, y + Math.sin((i / n) * Math.PI) * R]
  for (let i = 0; i < n; i++) {
    const [a, b] = [ring(r + 0.14, i), ring(r + 0.14, i + 1)],
      [c, d] = [ring(r - 0.02, i), ring(r - 0.02, i + 1)],
      z = 0.16
    // Barrel, its rolled front edge and the pale rim round the glass.
    quad(k, [a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], -deep], [a[0], a[1], -deep], dim(lead, 0.94 + 0.05 * (i % 2)))
    quad(k, [c[0], c[1], z], [d[0], d[1], z], [b[0], b[1], z], [a[0], a[1], z], '#bcc4c7')
    quad(k, [d[0], d[1], z], [c[0], c[1], z], [c[0], c[1], 0.02], [d[0], d[1], 0.02], '#8a9094')
    const [e, f] = [ring(r - 0.1, i), ring(r - 0.1, i + 1)]
    k.tri([x, y, 0.035], [f[0], f[1], 0.035], [e[0], e[1], 0.035], 'glass:#3b4148')
    k.rod(c[0], c[1], 0.05, d[0], d[1], 0.05, 0.05, frame, 5)
  }
  for (const t of [1, 2, 3, 4]) {
    const a = (t / 5) * Math.PI
    k.rod(x - Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42, 0.05, x - Math.cos(a) * (r - 0.05), y + Math.sin(a) * (r - 0.05), 0.05, 0.02, frame, 4) // prettier-ignore
  }
  for (let i = 0; i < 8; i++) {
    const [p, q] = [i, i + 1].map((j): Vec2 => [x - Math.cos((j / 8) * Math.PI) * r * 0.42, y + Math.sin((j / 8) * Math.PI) * r * 0.42]) // prettier-ignore
    k.rod(p[0], p[1], 0.05, q[0], q[1], 0.05, 0.02, frame, 4)
  }
  k.box(x, y + 0.02, 0.06, 2 * r + 0.05, 0.09, 0.14, frame)
}

/** One of the two houses. Its party wall lies at 0 for no. 13 and at the full width for 13a. */
export function garbett(k: Kit, s: Site, a: boolean) {
  const w = s.width,
    y = s.grade(a ? 1.5 : 1.2, 0.6),
    ring = s.ring,
    e = y + 5.9,
    top = y + 7.75,
    m = -3.7,
    z1 = -7.2,
    z2 = -12.6,
    // Rear corners at the outer side and at the party wall.
    far: Vec2 = a ? ring[2] : ring[1],
    party: Vec2 = a ? ring[1] : ring[2]
  const out = (z: number): Vec2 => (a ? [(far[0] * z) / far[1], z] : [w + ((far[0] - w) * z) / far[1], z]),
    mid = (z: number): Vec2 => (a ? [w + ((party[0] - w) * z) / party[1], z] : [(party[0] * z) / party[1], z])
  /** Wall from A to B seen from outside, turned round for the house on the other hand. */
  const face = (p: Vec2, q: Vec2, spec: Parameters<typeof side>[4], fit?: (w: number) => void) => side(k, s, p, q, spec, fit) // prettier-ignore
  const front = a
    ? [
        panes(1.5, 1.05, y + 2.05, y + 3.25, { net: true, frame: '#3b2a1f' }),
        panes(3.12, 1.08, y + 2.05, y + 3.3, { net: true }),
        panes(1.55, 1.15, y + 4.15, y + 5.7, { lights: 5 }),
      ]
    : [panes(1.12, 1.2, y + 2.08, y + 3.35, { net: true }), panes(1.18, 1.35, y + 4.2, y + 5.78, { lights: 5 })]
  face([0, 0], [w, 0], { tops: e, bands: wall, items: front }, () => {
    mixed(k, w, y - 0.3, e - 0.15, front.map(hole), a ? 11 : 5)
    if (a) barrel(k, 1.55, e - 0.02, 0.72, 1.7, tan)
    else barrel(k, 1.18, e - 0.02, 0.84, 1.95, timber)
    downpipe(k, a ? 0.1 : w - 0.1, y, e - 0.1, 0.07, '#17181a', 0.045)
    // Cable across both houses, and vents low in the wall.
    k.box(w / 2, y + 3.72, 0.02, w, 0.025, 0.025, '#2c2a28')
    k.box(w / 2, y + 0.16, 0.006, 0.45, 0.14, 0.015, '#9a6a48')
    if (a) {
      k.cyl(1.52, y + 1.42, 0.03, 0.29, 0.29, 0.05, '#23262b', 20, Math.PI / 2)
      k.cyl(1.52, y + 1.42, 0.058, 0.25, 0.25, 0.012, '#3a3f47', 20, Math.PI / 2)
    }
    if (!a) k.box(w - 0.28, y + 3.55, 0.1, 0.2, 0.16, 0.24, '#e8e6df', 0.2)
    k.box(w / 2, y + 1.62, 0.07, w - 0.6, 0.035, 0.035, '#8f9da6')
    if (!a) for (const x of [2.0, 2.2]) k.box(x, y + 1.15, 0.07, 0.03, 0.9, 0.03, '#8f9da6')
  })
  const gable = (n: number): Vec2[] => (a ? [[0, e], [n + m, top], [n, e]] : [[0, e], [-m, top], [n, e]]) // prettier-ignore
  const sideItems: Item[] = a
    ? [
        {
          from: 3.6,
          to: 5.2,
          top: y + 2.55,
          deep: 0.2,
          arch: 0.7,
          paint: (kit, o, own) => {
            leaves(kit, o, '#7c4a24')
            archBricks(kit, o, 0.7, own, 0.215)
          },
        },
        panes(5.6, 0.62, y + 4.4, y + 5.9, { lights: 3, round: true }),
      ]
    : [panes(1.7, 0.6, y + 4.35, y + 5.9, { lights: 3, round: true })]
  const line = gable(-z1),
    up = (x: number) => {
      const t = a ? -z1 - x : x
      return t < -m ? e + ((top - e) * t) / -m : top - ((top - e) * (t + m)) / (-z1 + m)
    }
  const fit = () => {
    mixed(k, -z1, y - 0.1, up, sideItems.map(hole), a ? 21 : 31)
    const at = a ? -z1 - 4.2 : 4.2
    k.cyl(at, y + 6.7, 0.012, 0.22, 0.22, 0.05, timber, 18, Math.PI / 2)
    k.cyl(at, y + 6.7, 0.04, 0.17, 0.17, 0.02, 'glass:#4a525b', 18, Math.PI / 2)
  }
  if (a) face(out(z1), [0, 0], { tops: line, bands: wall, items: sideItems }, fit)
  else face([w, 0], out(z1), { tops: line, bands: wall, items: sideItems }, fit)
  // Low part between the ranges, falling from the party wall.
  const low = y + 4.7,
    crest = y + 6.55
  const midItems: Item[] = a
    ? [
        { from: 1.9, to: 2.8, top: y + 2.1, deep: 0.12, lining: timber, paint: (kit, o) => leaves(kit, o, '#2d2724') },
        panes(4.0, 1.1, y + 1.0, y + 2.2),
      ]
    : [panes(1.2, 0.6, y + 2.9, y + 4.3, { lights: 3, round: true }), panes(3.0, 0.5, y + 3.0, y + 4.2, { lights: 2 }), panes(4.2, 0.5, y + 3.0, y + 4.2, { lights: 2 })] // prettier-ignore
  const fitMid = (n: number) => {
    mixed(k, n, y, low - 0.15, midItems.map(hole), a ? 41 : 51)
    barrel(k, n / 2, low - 0.02, 0.7, 1.9, a ? tan : timber)
    k.box(n / 2, low + 0.03, 0.02, n, 0.07, 0.26, '#2a2b2c')
  }
  if (a) face(out(z2), out(z1), { tops: low, bands: wall, items: midItems }, fitMid)
  else face(out(z1), out(z2), { tops: low, bands: wall, items: midItems }, fitMid)
  const lay = roofOf(k, s, slate, low)
  const [q1, q2, r1, r2] = [out(z1), out(z2), mid(z1), mid(z2)]
  if (a) lay([q2[0] - 0.12, low, z2], [q1[0] - 0.12, low, z1], [r1[0], crest, z1], [r2[0], crest, z2])
  else lay([q1[0] + 0.12, low, z1], [q2[0] + 0.12, low, z2], [r2[0], crest, z2], [r1[0], crest, z1])
  // Backs of the two ranges above the low part.
  const [b1, b2] = a ? [mid(z1), out(z1)] : [out(z1), mid(z1)]
  face(b1, b2, { tops: e, bands: wall, base: low - 0.1 })
  const re = y + 5.6,
    rt = y + 7.9,
    rm = -15.4
  const [c1, c2] = a ? [out(z2), mid(z2)] : [mid(z2), out(z2)]
  face(c1, c2, { tops: re, bands: wall, base: low - 0.1 })
  // Rear range.
  const [g1, g2] = a ? [far, out(z2)] : [out(z2), far],
    long = Math.hypot(g2[0] - g1[0], g2[1] - g1[1]),
    crown = a ? -far[1] + rm : z2 - rm,
    rearLine: Vec2[] = [[0, re], [crown, rt], [long, re]], // prettier-ignore
    rearItems = a
      ? [{ from: 1.9, to: 3.7, top: y + 2.9, deep: 0.2, arch: 0.8, paint: (kit: Kit, o: Opening, own: Coat) => { leaves(kit, o, '#7c4a24'); archBricks(kit, o, 0.8, own, 0.215) } }] // prettier-ignore
      : [panes(2.9, 0.9, y + 3.2, y + 4.6, { lights: 4 })]
  const upRear = (x: number) => (x < crown ? re + ((rt - re) * x) / crown : rt - ((rt - re) * (x - crown)) / (long - crown)) // prettier-ignore
  face(g1, g2, { tops: rearLine, bands: wall, items: rearItems }, () => mixed(k, long, y + 0.3, upRear, rearItems.map(hole), a ? 61 : 71)) // prettier-ignore
  const [h1, h2] = a ? [party, far] : [far, party],
    span = Math.hypot(h2[0] - h1[0], h2[1] - h1[1]),
    behind = [panes(span / 2, 1.3, y + 3.9, y + 5.45), panes(span / 2, 1.7, y + 0.95, y + 2.4)]
  face(h1, h2, { tops: re, bands: wall, items: behind }, () => {
    mixed(k, span, y + 0.3, re - 0.15, behind.map(hole), a ? 81 : 91)
    barrel(k, span / 2, re - 0.02, 0.74, 1.6, a ? tan : timber)
    k.box(span / 2, re + 0.0, 0.22, span, 0.1, 0.1, '#1d1f20')
  })
  // Slates over both ranges, with the party side running on over the neighbour's.
  const range = (z0: number, zm: number, zn: number, ev: number, tp: number) => {
    const o = 0.16,
      l = (z: number) => (a ? out(z)[0] - 0.05 : mid(z)[0]),
      r = (z: number) => (a ? mid(z)[0] : out(z)[0] + 0.05),
      tiles = roofOf(k, s, slate, ev)
    const p: Point[] = [
      [l(z0), ev - 0.02, z0 + o],
      [r(z0), ev - 0.02, z0 + o],
      [r(zm), tp, zm],
      [l(zm), tp, zm],
    ]
    tiles(...p)
    tiles([r(zn), ev - 0.02, zn - o], [l(zn), ev - 0.02, zn - o], [l(zm), tp, zm], [r(zm), tp, zm])
    k.rod(l(zm), tp + 0.02, zm, r(zm), tp + 0.02, zm, 0.08, '#3d3f41', 6)
    k.box((l(z0) + r(z0)) / 2, ev - 0.03, z0 + o + 0.04, r(z0) - l(z0), 0.1, 0.11, '#1d1f20')
  }
  range(0, m, z1, e, top)
  range(z2, rm, far[1], re, rt)
  if (!a) {
    // Two steel flues by the ridge and a brick stack over the low part.
    for (const [x, z] of [[w - 0.95, m + 0.25], [w - 0.3, m - 0.3]]) { // prettier-ignore
      k.cyl(x, top + 0.25, z, 0.09, 0.09, 0.9, '#b9bec0', 10)
      k.cyl(x, top + 0.76, z, 0.13, 0.13, 0.12, '#d2d6d7', 10)
    }
    const [x, z] = out(-10.9)
    k.box(x - 0.75, y + 5.9, z, 0.62, 2.5, 0.62, 'gault:#a98a5c')
    k.box(x - 0.75, y + 7.18, z, 0.7, 0.1, 0.7, '#8c7450')
    k.cyl(x - 0.75, y + 7.4, z, 0.12, 0.12, 0.36, '#c5c9ca', 10)
  }
}
/** Pair of boarded timber leaves filling an opening. */
function leaves(k: Kit, o: Opening, tint: string) {
  const h = o.top - o.low
  k.box(o.x, o.low + h / 2, -o.deep - 0.03, o.w, h, 0.05, tint)
  const n = Math.round(o.w / 0.13)
  for (let i = 1; i < n; i++) k.box(o.x - o.w / 2 + (i * o.w) / n, o.low + h / 2, -o.deep, 0.012, h, 0.012, dim(tint, i === Math.round(n / 2) ? 0.3 : 0.62)) // prettier-ignore
  k.box(o.x + 0.12, o.low + 1.05, -o.deep + 0.03, 0.04, 0.16, 0.05, '#c7b98f')
}

/** Garage beside no. 13, with its brick pier and the tall gate to the yard. */
export function garage13(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(1.4, 0.6),
    [p0, p1, p2, p3, p4] = s.ring,
    head = y + 2.12,
    tiles = coat('plain:#55443c')
  const big: Item = {
    from: 0.22,
    to: 2.72,
    top: head,
    deep: 0.3,
    lining: '#7e4119',
    paint: (kit, o) => {
      const h = o.top - o.low,
        z = -o.deep
      for (const t of [-1, 1]) {
        const x = o.x + (t * o.w) / 4,
          half = o.w / 2 - 0.02
        kit.box(x, o.low + h / 2, z - 0.03, half, h, 0.05, orange)
        for (let i = 1; i < 9; i++) kit.box(x - half / 2 + (i * half) / 9, o.low + h * 0.38, z, 0.01, h * 0.68, 0.01, dim(orange, 0.55)) // prettier-ignore
        for (const u of [-1, 1]) kit.box(x + (u * half) / 2 - u * 0.05, o.low + h / 2, z + 0.01, 0.1, h, 0.03, dim(orange, 1.08)) // prettier-ignore
        for (const v of [0.06, h * 0.74, h - 0.06]) kit.box(x, o.low + v, z + 0.012, half, 0.12, 0.032, dim(orange, 1.05)) // prettier-ignore
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 2; j++) sheet(kit, x - half / 2 + 0.13 + i * ((half - 0.26) / 4), x - half / 2 + 0.09 + (i + 1) * ((half - 0.26) / 4), o.low + h * 0.79 + j * 0.17, o.low + h * 0.79 + 0.14 + j * 0.17, z + 0.004, 'glass:#2e3338') // prettier-ignore
      }
      kit.box(o.x, o.low + h * 0.42, z + 0.03, 0.05, 0.2, 0.04, '#d8cfae')
      kit.box(o.x, o.top + 0.0, 0.02, o.w + 0.2, 0.1, 0.1, '#8c481b')
    },
  }
  const e = y + 2.5
  side(k, s, [0, 0], p0, { tops: e, bands: wall, items: [big] }, () => {
    mixed(k, w, y, e - 0.3, [hole(big)], 101)
    k.box(w / 2, head + 0.24, 0.16, w + 0.3, 0.3, 0.06, orange)
    k.box(w / 2, head + 0.12, 0.12, w + 0.3, 0.05, 0.16, '#8c481b')
  })
  const ridge = y + 3.55,
    back = y + 2.95
  const n0 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
  side(k, s, p0, p1, { tops: [[0, e], [3.7, ridge], [n0, back + 0.2]], bands: wall }) // prettier-ignore
  side(k, s, p1, p2, { tops: back + 0.2, bands: wall })
  side(k, s, p2, p3, { tops: back, bands: wall })
  side(k, s, p3, p4, { tops: back, bands: wall })
  const n1 = Math.hypot(p4[0], p4[1])
  side(k, s, p4, [0, 0], { tops: [[0, back], [n1 - 5.5, back + 0.2], [n1 - 3.7, ridge], [n1, e]], bands: wall }) // prettier-ignore
  const lay = roofOf(k, s, tiles, e),
    at = (z: number, right: boolean): number => (right ? p0[0] + ((p1[0] - p0[0]) * z) / p1[1] : (p4[0] * z) / p4[1])
  lay([-0.05, e - 0.02, 0.26], [w + 0.15, e - 0.02, 0.26], [at(-3.7, true) + 0.1, ridge, -3.7], [at(-3.7, false), ridge, -3.7]) // prettier-ignore
  lay([p1[0] + 0.1, back + 0.2, p1[1]], [at(-5.5, false), back + 0.2, -5.5], [at(-3.7, false), ridge, -3.7], [at(-3.7, true) + 0.1, ridge, -3.7]) // prettier-ignore
  k.tri([at(-5.5, false), back + 0.16, -5.5], [p2[0], back + 0.16, p2[1]], [p3[0], back - 0.02, p3[1]], '#75787a')
  k.tri([at(-5.5, false), back + 0.16, -5.5], [p3[0], back - 0.02, p3[1]], [p4[0], back - 0.02, p4[1]], '#75787a')
  k.box(-0.02, (e + ridge) / 2 + 0.06, -1.75, 0.2, 0.05, 4.1, lead, Math.atan2(ridge - e, 3.96))
}

/** Brick wall of the garden on its mapped line, with the timber gate beside the garage. */
export function yardWall(k: Kit) {
  kerbside(k, aprons.garbett.line, aprons.garbett.roads)
  const cream = coat('gault:#ad9468')
  gardenWall.slice(1).forEach((q, i) => {
    const p = gardenWall[i],
      n = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (i !== 4) return void terrain(k, () => brickRun(k, p, q, gardenWallHigh, 0.215, cream, '#7b6a50'))
    // Boarded leaves close the last opening.
    const steps = Math.max(1, Math.round(n / 1.2))
    terrain(k, () =>
      k.at(p[0], 0, p[1], yawOf(p, q), () => {
        for (let j = 0; j < steps; j++) {
          const x = ((j + 0.5) / steps) * n
          k.box(x, gardenWallHigh / 2 + 0.05, 0, n / steps - 0.02, gardenWallHigh + 0.1, 0.09, orange)
          for (const t of [-1, 1])
            for (let b = 0; b < 8; b++) k.box(x + ((b + 0.5) / 8 - 0.5) * (n / steps), gardenWallHigh / 2 + 0.05, t * 0.047, 0.01, gardenWallHigh, 0.012, dim(orange, 0.6)) // prettier-ignore
          k.box(x, gardenWallHigh + 0.12, 0, n / steps, 0.06, 0.13, dim(orange, 0.8))
        }
      })
    )
  })
}
