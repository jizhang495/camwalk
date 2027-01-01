import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { pitch, plate, rect } from '../regional/magdaleneRiver'
import {
  bedRing,
  courtEdge,
  hedge,
  hotelFits,
  hotelId,
  northBow,
  piers,
  southBow,
  tables,
  undercroft,
  yard,
} from '../regional/quaysideLanePlan'
import {
  coping,
  deck,
  dim,
  glazedFront,
  lining,
  louvre,
  mapPoint,
  pane,
  pave,
  sides,
  soffit,
  steel,
  steelWindow,
  uprightWord,
  windowWall,
  zinc,
  zincDark,
  zincFace,
  zincSlope,
  type Light,
} from '../regional/quaysideLaneParts'
import { axes } from '../regional/quaysidePlan'
import { along } from '../regional/wallFrame'
import { foliage, leafyShrub } from '../plants'
import { oscarsCambridge } from './oscarsCambridge'
import type { BuildingDetail } from './types'

// Wilde Aparthotel and Park Street car park, by Studio Moren for Marick, built by
// Gilbert-Ash and finished in June 2025 on the site of the car park of 1963.
// https://gilbert-ash.com/projects/hotels-leisure/park-street-staycity-aparthotel-cambridge
// https://studiomoren.co.uk/work/wilde-aparthotel-by-staycity-cambridge
// Both pages show the fronts to Round Church Street and Park Street, the mouth of the car
// park and New Jordan's Yard in the summer of 2025. The height survey of 2022 shows the
// old car park, so every height comes from the number of storeys: 3.65 m to the first
// floor and 2.75 m from there on. The backs towards Portugal Place, Blackmoor Head Yard
// and Jordan's Yard have not been photographed. Their windows and heights are estimates.
const brown = 'stock:#cbbda6',
  soldier = 'stock:#b6a792',
  buff = 'stock:#faf1dc',
  buffSoldier = 'stock:#e6dbc5',
  stone = 'portland:#efe3cf',
  render = 'matte:#e6e4dd',
  greyRender = 'matte:#b9bfc4',
  cream = 'matte:#e6d6a2',
  roofing = 'matte:#5f6569'
const first = 3.65,
  sills = [4.75, 7.5, 10.25],
  /** Parapets of the front to Park Street, of the higher ranges and of the brick bays. */
  low = 10,
  high = 12.7,
  bays = 13.4,
  top = 15.7,
  crown = 15.95,
  ridge = 13.5,
  garden = 9.5

/** Where the lines AB and CD meet, with AB moved in by a distance. */
function meet(a: Vec2, b: Vec2, by: number, c: Vec2, d: Vec2, then = 0): Vec2 {
  const p = axes(a, b),
    q = axes(c, d),
    [x, z] = p.map([0, by]),
    [u, v] = q.map([0, then]),
    [e, f] = [(b[0] - a[0]) / p.w, (b[1] - a[1]) / p.w],
    [g, h] = [(d[0] - c[0]) / q.w, (d[1] - c[1]) / q.w],
    t = ((u - x) * h - (v - z) * g) / (e * h - f * g)
  return [x + e * t, z + f * t]
}
const light = (x: number, sill: number, w = 1.42, h = 1.5): Light => ({ x, sill, w, h })
/** Rows of equal windows at the middles given. */
const grid = (xs: number[], rows: number[], w: number, h: number) =>
  rows.flatMap((sill) => xs.map((x) => light(x, sill, w, h)))

/** Wall along a curve on the map, with courses that run on round it. */
function curved(k: Kit, line: Vec2[], bottom: number, head: number, tint: string) {
  let s = 0
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]],
      e = s + Math.hypot(b[0] - a[0], b[1] - a[1])
    k.tri(mapPoint(a, bottom), mapPoint(b, bottom), mapPoint(b, head), tint, [
      [s, bottom],
      [e, bottom],
      [e, head],
    ])
    k.tri(mapPoint(a, bottom), mapPoint(b, head), mapPoint(a, head), tint, [
      [s, bottom],
      [e, head],
      [s, head],
    ])
    s = e
  }
}

/** One of three brick bays on Round Church Street, with its zinc attic. */
function brickBay(k: Kit, l: number, r: number, base: number, clear: boolean) {
  const c = (l + r) / 2
  const lights = sills.slice(0, 2).flatMap((sill): Light[] => [
    { ...light(l + 1.6, sill), panel: { l: l + 0.28, r: l + 2.34, foot: sill - 0.72 } },
    { ...light(r - 1.6, sill), panel: { l: r - 2.34, r: r - 0.28, foot: sill - 0.72 } },
  ])
  const shops = [
      [l + 0.9, c - 0.15],
      [c + 0.15, r - 0.9],
    ],
    frame = rect(l + 1.6, 10.28, r - 1.6, bays - 0.2)
  windowWall(k, rect(l, base, r, bays), lights, buff, {
    cuts: [...shops.map(([a, b]) => rect(a, 0, b, 3.5)), frame],
    soldier: buffSoldier,
  })
  for (const [a, b] of shops) glazedFront(k, { l: a, r: b, foot: 0, top: 3.5, panes: 1, clear }, buff)
  k.box(c, 1.75, 0.02, 0.24, 3.5, 0.12, stone)
  // Every second header of the middle strip stands out of the wall.
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 27; j++) {
      // The brick wall itself closes the back of each header.
      const x = l + 2.62 + (i * (r - l - 5.24)) / 8,
        y = 3.95 + j * 0.2,
        tint = j % 7 === i % 5 ? buffSoldier : buff
      pane(k, x - 0.055, y - 0.033, x + 0.055, y + 0.033, 0.06, tint)
      lining(k, x - 0.055, y - 0.033, x + 0.055, y + 0.033, 0, 0.06, tint)
    }
  // Stone frame of the third floor, with slats above its two windows.
  lining(k, l + 1.6, 10.28, r - 1.6, bays - 0.2, 0, -0.06, buff)
  k.at(0, 0, -0.06, 0, () => {
    windowWall(k, frame, [light(l + 2.75, 10.42), light(r - 2.75, 10.42)], stone, {})
    for (const s of [l + 1.72, c + 0.2])
      for (let i = 0; i < 10; i++) k.box(s + i * 0.205, 12.6, 0.06, 0.075, 1.12, 0.13, stone)
  })
  k.box(c, (10.05 + bays) / 2, 0.03, 0.2, bays - 10.05, 0.16, stone)
  k.box(c, 10.02, 0.04, r - l - 0.7, 0.07, 0.14, steel)
  k.box(c, bays + 0.06, -0.12, r - l + 0.08, 0.14, 0.4, stone)
  k.box(c, bays - 0.02, -0.7, r - l, 0.06, 1, roofing)
  // Returns beside the stone bays.
  along(k, [r, 0], [r, -1.15], (w) => pane(k, 0, base, w, bays, 0, buff))
  along(k, [l, -1.15], [l, 0], (w) => pane(k, 0, base, w, bays, 0, buff))
  // The attic behind the coping has long dark slots.
  k.box(c, (bays + crown) / 2, -1.75, r - l, crown - bays, 1.2, zinc)
  for (const s of sides) k.box(c + s * 1.75, 14.35, -1.15, 3, 0.62, 0.04, 'glass:#2c343a')
  k.box(c, 14.72, -1.08, r - l - 0.4, 0.08, 0.2, zincDark)
  for (let i = 0; i <= 14; i++) k.box(l + ((r - l) * i) / 14, 15.36, -1.13, 0.022, 1.15, 0.03, zinc)
  k.box(c, crown + 0.02, -1.7, r - l + 0.1, 0.08, 1.35, zincDark)
}

/** Ribbed stone bay between the brick ones: slot windows above a gate or a shop window. */
function stoneBay(k: Kit, l: number, r: number, kind: 'gate' | 'shop', base: number) {
  const w = r - l,
    x = (l + r) / 2,
    z = -0.35,
    xs = [l + w * 0.37, l + w * 0.65]
  k.at(0, 0, z, 0, () => {
    windowWall(k, rect(l, first, r, 9.6), grid(xs, [4.75, 7.5], 0.56, 1.5), stone, { reveal: 0.14 })
    for (const t of [0.03, 0.22, 0.51, 0.8, 0.97])
      k.box(l + w * t, (first + 9.6) / 2, 0.06, 0.1, 9.6 - first, 0.13, stone)
    k.box(x, 9.64, -0.24, w, 0.13, 0.82, stone)
    k.box(x, first + 0.04, 0.05, w, 0.12, 0.14, stone)
    if (kind === 'shop') glazedFront(k, { l: l + 0.015, r: r - 0.015, foot: 0, top: first, panes: 1 }, steel)
    else {
      k.box(x, 1.45, -0.18, w, 2.9, 0.06, 'enamel:#2c3338')
      for (let i = 0; i < w / 0.17; i++) k.box(l + 0.06 + i * 0.17, 1.45, -0.1, 0.075, 2.9, 0.1, steel)
      k.box(x, 3.28, -0.1, w, 0.76, 0.16, louvre)
      k.box(x, 2.92, -0.05, w, 0.08, 0.14, steel)
    }
    pane(k, l, base, r, 0.02, 0, 'flags:#b9b4aa')
  })
  // Two storeys of zinc above it, the upper one on a slope.
  const back = -0.95,
    kink = 12.35
  const upper = xs.map((c) => light(c, 9.95, 0.54, 1.45))
  zincFace(k, l, 9.6, r, kink, back, upper)
  zincSlope(k, [l, kink, back], [r, kink, back], [r, crown, -2.1], [l, crown, -2.1])
  k.box(x, 13.45, back - 0.42, w * 0.62, 1.75, 0.95, zinc)
  for (const c of xs) steelWindow(k, light(c, 12.75, 0.54, 1.3), back + 0.07)
  k.box(x, crown + 0.02, -2.05, w, 0.08, 0.3, zincDark)
}

/** Dark dormer with a tall window, upright from the parapet. X is its middle. */
function dormer(k: Kit, x: number, foot: number, z = -0.12, w = 1.9, h = 2.55) {
  k.box(x, foot + h / 2, z - 1.05, w, h, 2.1, zinc)
  k.box(x, foot + h + 0.03, z - 1.02, w + 0.1, 0.08, 2.2, zincDark)
  k.box(x, foot + h / 2 + 0.1, z + 0.005, w - 0.24, h - 0.4, 0.03, zincDark)
  steelWindow(k, light(x, foot + 0.35, w - 0.38, h - 0.55), z + 0.045, { curtain: 1 })
}
/** Leaning roof light on a slope from Z0 at Y0 to Z1 at Y1. */
function roofLight(k: Kit, x: number, y0: number, z0: number, y1: number, z1: number) {
  const t = 0.52,
    lean = Math.atan2(z0 - z1, y1 - y0)
  k.box(x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + 0.04, 0.86, 1.62, 0.1, steel, -lean)
  k.box(x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + 0.085, 0.7, 1.46, 0.05, 'glass:#7c93a3', -lean)
}

function nameplate(k: Kit, x: number, y: number) {
  k.box(x, y, 0.03, 0.5, 0.5, 0.05, '#141617')
  k.sign(x, y, 0.058, 0.44, 0.2, 'Wilde', 'transparent', '#e9e7e2', 0, { border: false, height: 0.8 })
}

// The clear panes frame the four enclosed hotel corridors over the
// public passage. Nothing occupies the 3 m walking height below.
// https://studiomoren.co.uk/work/wilde-aparthotel-by-staycity-cambridge
const crossings = [first, 6.4, 9.15, 11.9]
function link(k: Kit, w: number) {
  const b = undercroft.clear + 0.02,
    t = 15.2
  pane(k, 0, b, w, t, -0.12, 'plateGlass:#638ea5')
  pane(k, 0, b, w, first - 0.28, -0.197, louvre)
  for (const x of [0.05, w / 2, w - 0.05]) k.box(x, (b + t) / 2, -0.05, 0.067, t - b, 0.14, steel)
  for (const y of [b + 0.12, ...crossings, t - 0.66, t - 0.06])
    k.box(w / 2, y, -0.05, w - 0.1, 0.07, 0.13, steel)
  for (const y of crossings) {
    k.box(w / 2, y - 0.15, -0.14, w, 0.235, 0.081, louvre)
    k.box(w / 2, y - 0.285, -0.054, w, 0.039, 0.13, steel)
  }
}

function upperPassages(k: Kit, ring: Vec2[]) {
  const [a, b, c, d] = ring
  const x = (a[0] + b[0] + c[0] + d[0]) / 4,
    z = (a[1] + b[1] + c[1] + d[1]) / 4
  const inside = ring.map(
    ([u, v], i): Vec2 => [u + 0.048 * (ring[3 - i][0] - u), v + 0.048 * (ring[3 - i][1] - v)]
  )
  for (const y of crossings) {
    deck(k, inside, y, '#cabfaf')
    soffit(k, inside, y - 0.25, '#393630')
  }
  soffit(k, inside, 15.09, '#393630')
  for (const y of [6.15, 8.9, 11.65, 15.09])
    for (const s of sides)
      k.cyl(
        x + s * 0.125 * (b[0] + c[0] - a[0] - d[0]),
        y - 0.006,
        z + s * 0.125 * (b[1] + c[1] - a[1] - d[1]),
        0.045,
        0.045,
        0.012,
        '!#ffedc7',
        6
      )
  for (const [l, r] of [
    [a, d],
    [b, c],
  ])
    along(k, l, r, (run) => {
      for (const y of crossings) {
        const clear = y === crossings[3] ? 3.19 : 2.5
        k.box(run / 2, y + clear / 2, 0, run, clear, 0.105, '#7a9566')
        k.box(run / 2, y + 1.17, 0, 1.45, 2.32, 0.115, '#373135')
      }
    })
}

function carPark(k: Kit, w: number, base: number) {
  const xs = [1.4, 4.35, 7.2, 10.05],
    [l, r] = [3, 10.1]
  const lights = sills.flatMap((sill) =>
    xs.map(
      (x, i): Light => ({
        ...light(x, sill, i > 2 ? 1.25 : 1.42),
        panel: { l: x - 0.71 - (i % 2 ? 0.35 : 0), r: x + 0.71 + (i % 2 ? 0 : 0.35), foot: sill - 0.8 },
      })
    )
  )
  windowWall(k, rect(0, base, w, high), lights, brown, { cuts: [rect(l, base + 0.01, r, 2.65)], soldier })
  // The mouth goes back into the dark behind its barriers.
  lining(k, l, base + 0.01, r, 2.65, 0, -1.5, 'stock:#8d7a68')
  k.box((l + r) / 2, 1.2, -1.5, r - l, 3.4, 0.05, '#1d1f21')
  k.box((l + r) / 2, 2.5, -0.12, r - l - 0.1, 0.12, 0.05, '#c23a30')
  for (const x of [l + 0.35, (l + r) / 2, r - 0.35]) k.box(x, 0.55, -0.4, 0.3, 1.15, 0.4, 'enamel:#d9b23a')
  for (const s of [0, 1]) k.box(l + 1.95 + s * 3.4, 0.98, -0.3, 2.9, 0.1, 0.06, '#e9e7e2')
  for (const s of [0, 1])
    for (let i = 0; i < 4; i++) k.box(l + 0.95 + s * 3.4 + i * 0.7, 0.98, -0.27, 0.3, 0.102, 0.03, '#c23a30')
  // A brick pier stands out beside it, and the board above.
  k.box(1.5, 1.7, 0.08, 2.95, 4.4, 0.16, brown)
  k.box(1.5, 3.95, 0.09, 3.02, 0.12, 0.24, soldier)
  k.box(6.7, 3.14, 0.05, 5.2, 0.84, 0.08, '#1578ae')
  const words = { border: false, font: 'Arial,Helvetica,sans-serif', pixelsPerMetre: 200 }
  k.sign(6.7, 3.37, 0.096, 3.6, 0.3, 'Welcome to', 'transparent', '#ffffff', 0, {
    ...words,
    height: 0.86,
    weight: 600,
  })
  k.sign(6.7, 3, 0.096, 3.7, 0.42, 'Park Street Car Park', 'transparent', '#ffffff', 0, {
    ...words,
    height: 0.86,
  })
  for (const s of sides) {
    k.box(6.7 + s * 2.22, 3.14, 0.093, 0.58, 0.58, 0.012, '#ffffff')
    k.box(6.7 + s * 2.22, 3.14, 0.097, 0.52, 0.52, 0.012, '#1578ae')
    k.sign(6.7 + s * 2.22, 3.14, 0.106, 0.46, 0.46, 'P', 'transparent', '#ffffff', 0, {
      ...words,
      height: 0.86,
    })
  }
  k.box(w - 0.75, 1.25, 0.03, 1, 2.4, 0.06, louvre)
}

/** Pale granite from the walls to the kerbs, and the drive to the car park. */
function pavements(k: Kit, P: Vec2[]) {
  const granite = 'flags:#dcd5c8'
  const strip = (a: Vec2, b: Vec2, out: number, l = -0.4, r = 0.4) => {
    const f = axes(a, b)
    // Short pieces follow the ground.
    const n = Math.ceil(f.w / 8)
    for (let i = 0; i < n; i++) {
      const [s, e] = [l + ((f.w + r - l) * i) / n, l + ((f.w + r - l) * (i + 1)) / n]
      pave(k, [f.map([s, 0.1]), f.map([e, 0.1]), f.map([e, -out]), f.map([s, -out])], granite)
    }
  }
  strip(P[4], P[5], 4.2)
  strip(P[6], P[7], 6.8, 0, 0)
  pave(
    k,
    [P[5], P[6], [140.3, -561], [151, -562.5], [153.5, -567.5], [148.6, -577], axes(P[6], P[7]).map([0, -6.8])],
    granite
  )
  pave(k, [P[7], P[8], P[9], P[10], [141.8, -601.3]], granite)
  pave(k, [P[10], P[11], [140.2, -611.4], [141.8, -601.3]], granite)
  pave(k, [P[11], P[12], [125.4, -625.4], [140, -625.2], [140.2, -611.4]], granite)
  pave(k, [P[0], P[1], P[2], [103, -556], [94.5, -556], [88.6, -560]], granite)
  // Asphalt under the barriers of the car park.
  const mouth = axes(P[11], P[12])
  pave(
    k,
    [mouth.map([3, 0]), mouth.map([10.1, 0]), mouth.map([10.1, 1.5]), mouth.map([3, 1.5])],
    'asphalt:#a5a29b'
  )
}

function courtGround(k: Kit) {
  if (k.scope === 'building') return
  const { from, to } = undercroft,
    at = (s: number, d: number) => yard.map([s, d])
  const tint = 'flags:#d9cfba'
  terrain(k, () => {
    k.convexGround([at(from, -0.4), at(to, -0.4), courtEdge(to), courtEdge(from)], 0.02, tint)
    k.convexGround(
      [courtEdge(-5.5), courtEdge(12.4), at(12.65, 25.8), at(-6.4, 24.5), at(-6.75, 23.3)],
      0.02,
      tint
    )
    k.convexGround([at(-6.6, 24.4), at(12.65, 25.7), at(-2.3, 34), at(-2.1, 38.5), at(-6, 38.5)], 0.02, tint)
    // Planted bed in a corten edge along the north-west wall, with a timber bench before it.
    const [a, b, c, d] = bedRing()
    for (const [p, q] of [
      [b, c],
      [c, d],
      [d, a],
    ])
      along(k, p, q, (w) => k.box(w / 2, 0.27, 0, w, 0.56, 0.05, 'matte:#6f4a35'))
    k.convexGround([a, b, c, d], 0.45, '#5a4a3a')
    along(k, d, c, (w) => {
      for (let i = 0; i < 4; i++) k.box(w / 2, 0.45, 0.1 + i * 0.09, w - 0.4, 0.05, 0.075, 'matte:#a9774a')
      for (let i = 0; i < 5; i++) k.box(0.5 + ((w - 1) * i) / 4, 0.21, 0.24, 0.06, 0.42, 0.3, steel)
    })
    along(k, hedge[0], hedge[1], (w) => {
      k.box(w / 2, 0.26, 0, w, 0.52, 0.8, 'matte:#6f4a35')
      k.box(w / 2, 0.98, 0, w - 0.1, 0.95, 0.66, 'foliage:#55713d')
    })
    tables.forEach(([x, z], i) => {
      // Tightly folded ochre and ivory bands above the tables in the
      // architects' courtyard photograph. The table bases are unchanged.
      k.cyl(x, 1.61, z, 0.027, 0.027, 3.22, 'matte:#8a6a48', 8)
      for (let n = 0; n < 8; n++) {
        const r = 0.342 - n * 0.034
        k.cyl(x, 1.855 + 0.171 * n, z, r - 0.034, r, 0.171, n % 2 ? '#be843e' : '#f2e9d8', 8)
      }
      k.box(x, 0.73, z, 0.72, 0.04, 0.72, 'matte:#9a6a42', 0, i * 0.4)
      for (let j = 0; j < 3; j++) {
        const t = i * 0.4 + (j * Math.PI * 2) / 3,
          [u, v] = [x + Math.cos(t) * 0.72, z + Math.sin(t) * 0.72]
        k.at(u, 0, v, -t, () => {
          k.box(0, 0.44, 0, 0.42, 0.05, 0.42, '#3b3029')
          k.box(0.182, 0.684, 0, 0.039, 0.438, 0.365, '#4a3b30')
          k.box(0.182, 0.914, 0, 0.044, 0.034, 0.421, '#986a46')
          for (const s of sides) {
            k.box(0.182, 0.689, 0.191 * s, 0.035, 0.446, 0.028, '#88593a')
            k.box(0.019, 0.674, 0.193 * s, 0.313, 0.027, 0.029, '#986a46')
            k.box(-0.132, 0.564, 0.193 * s, 0.025, 0.21, 0.024, '#2b2521')
            for (const q of sides) k.box(s * 0.17, 0.21, q * 0.17, 0.03, 0.42, 0.03, '#2b2521')
          }
        })
      }
    })
  })
  const [a, , c, d] = bedRing()
  const greens = [foliage('#6d8c4a'), foliage('#5b7a46'), foliage('#83994f')]
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7,
      x = d[0] + (c[0] - d[0]) * t + (a[0] - d[0]) * 0.55,
      z = d[1] + (c[1] - d[1]) * t + (a[1] - d[1]) * 0.55
    leafyShrub(k, [x, 0.52, z], 1.06, 0.77 + (i % 3) * 0.12, greens[i % 3], { seed: i, sides: 5, cards: 30 })
    // Two young trees in the existing raised bed. Keep the walkway and
    // the timber bench along its front free below the crowns.
    if (i === 1 || i === 5) {
      const y = i === 1 ? 1.84 : 2.02
      k.rod(x, 0.48, z, x + 0.048, y + 0.46, z, 0.038, '#655442', 6)
      for (const s of sides)
        k.rod(x + 0.028, y - 0.43, z, x + s * 0.292, y + 0.42, z - s * 0.208, 0.019, '#776144', 5)
      leafyShrub(k, [x + 0.046, y, z], 1.31, 1.86, greens[(i % 2) + 1], { seed: 16 + i, sides: 6, cards: 46 })
    }
  }
}

const model: BuildingDetail = {
  id: hotelId,
  name: 'Wilde Aparthotel, Park Street',
  aliases: ['Park Street Car Park', 'New Jordan’s Yard', "Oscar's at Wilde", 'Wilde Cambridge City Centre'],
  view: [151.5, -556.5, 139.6, -567.6, 6.5],
  wall: brown,
  roof: zinc,
  eaves: low,
  mass(k, site) {
    const P = site.points,
      H = site.holes?.[0]
    if (!hotelFits || P.length !== 15 || H?.length !== 7) return false
    const [A, B, C, D, E, F, G] = H,
      base = k.scope === 'building' ? -0.12 : -0.5,
      { from, to, walk, first: one, second: two, clear } = undercroft,
      at = (s: number, d: number) => yard.map([s, d])
    const front = axes(P[4], P[5]),
      R1 = front.map([31.1, 0]),
      R2 = front.map([31.1, 17])

    // Round Church Street.
    along(k, P[4], R1, () => {
      const runs = [0, 3.2, 10.7, 13.4, 20.9, 23.6, 31.1]
      for (let i = 0; i < 6; i++)
        if (i % 2) brickBay(k, runs[i], runs[i + 1], base, i === 5)
        else stoneBay(k, runs[i], runs[i + 1], i === 4 ? 'shop' : 'gate', base)
      // Black hanging sign on the middle bay.
      k.box(17.15, 4.75, 0.55, 0.12, 2.6, 0.72, '#141617')
      for (const y of [3.7, 5.8]) k.box(17.15, y, 0.12, 0.05, 0.05, 0.3, steel)
      for (const s of sides)
        k.at(17.15 + s * 0.065, 4.75, 0.55, (s * Math.PI) / 2, () =>
          uprightWord(k, 0, 0, -0.07, 1.9, 0.56, 'Wilde')
        )
      for (const x of [10.4, 30.65]) nameplate(k, x, 1.55)
    })
    // Its west side: grey render against the neighbour, a ribbed return at the corner.
    along(k, P[2], P[3], (w) => pane(k, 0, base, w, 9.6, 0, greyRender))
    along(k, P[2], P[3], (w) => zincFace(k, 0, 9.6, w, crown, 0))
    along(k, P[3], P[4], (w) => {
      pane(k, 0, base, w - 1.6, 9.6, 0, greyRender)
      pane(k, w - 1.6, base, w - 0.35, 9.6, 0, stone)
      for (let i = 0; i < 4; i++) k.box(w - 1.55 + i * 0.38, 4.8, 0.05, 0.1, 9.6, 0.12, stone)
      k.box(w - 1, 9.64, -0.02, 1.35, 0.13, 0.26, stone)
      plate(
        k,
        [
          [0, 9.6],
          [w - 0.95, 9.6],
          [w - 0.95, 12.35],
          [w - 2.1, crown],
          [0, crown],
        ],
        [],
        zinc
      )
      for (let i = 0; i < 25; i++) k.box(0.3 + i * 0.52, 12.7, 0.012, 0.022, 6.2, 0.03, zinc)
    })
    // The end above the lower range on Park Street.
    along(k, R1, R2, (w) => {
      pane(k, 0, low - 0.2, 4.2, bays, 0, buff)
      k.box(2.1, bays + 0.06, -0.12, 4.2, 0.14, 0.4, stone)
      zincFace(k, 4.2, low - 0.2, w, bays, 0)
      zincFace(k, 1.15, bays, w, crown, -0.02)
      k.cyl(3.6, 11.9, 0.09, 0.05, 0.05, 3, zincDark, 7)
      k.box(3.6, 13.1, 0.12, 0.24, 0.3, 0.2, zincDark)
    })
    deck(k, [front.map([0, 2.1]), front.map([31.1, 2.1]), R2, E, F, P[2], P[3]], crown, roofing)
    coping(k, [E, F], crown - 0.04, zincDark, 0.3, 0.12)
    // Plant behind louvres, and a guard rail along the edge.
    k.at(
      ...(([x, z]): [number, number, number] => [x, crown, z])(front.map([14, 9])),
      Math.atan2(0.574, 0.818),
      () => {
        k.box(0, 0.65, 0, 15, 1.3, 5, zincDark)
        for (let i = 0; i < 8; i++) k.box(0, 0.12 + i * 0.16, 0, 15.06, 0.05, 5.06, zinc)
        for (const s of [-1, 1]) {
          k.rod(-14, 1.05, s * 6, 16, 1.05, s * 6, 0.024, 'metal:#c6cbce', 6)
          for (let i = 0; i <= 10; i++)
            k.rod(-14 + i * 3, 0, s * 6, -14 + i * 3, 1.05, s * 6, 0.02, 'metal:#c6cbce', 6)
        }
      }
    )

    // Park Street. A pale pier divides the two fronts.
    along(k, R1, P[5], (w) => {
      pane(k, 0, 3.5, w, low, -0.05, stone)
      glazedFront(k, { l: 0.05, r: w - 0.05, foot: 0, top: 3.5, panes: 1, clear: true }, steel)
      k.box(w / 2, base / 2, -0.1, w, -base + 0.02, 0.2, 'flags:#b9b4aa')
    })
    along(k, P[5], P[6], (w) => {
      const lights = sills.slice(0, 2).map(
        (sill): Light => ({
          ...light(2.95, sill, 1.65, 1.6),
          panel: { l: 0.45, r: 3.8, foot: sill - 0.8 },
        })
      )
      windowWall(k, rect(0, base, w, low), lights, brown, { cuts: [rect(0.35, 0, w, 3.5)], soldier })
      // The brick frame around the doors takes two fifths of the splay.
      // The wide lounge light next to it has no intervening mullion.
      // https://www.cambridge2000.com/cambridge2000/html/2025/P71010802o.html
      const left = 1.163,
        right = 4.277
      glazedFront(k, { l: 0.35, r: left, foot: 0, top: 3.5, panes: 1 }, steel)
      glazedFront(k, { l: left, r: right, foot: 0, top: 3.5, panes: 1, door: 0, clear: true }, steel)
      glazedFront(k, { l: right, r: w - 0.02, foot: 0, top: 3.5, panes: 1, clear: true }, steel)
      for (const x of [left, right]) k.box(x, 1.32, -0.02, 0.274, 2.65, 0.4, brown)
      k.box(2.72, 2.531, -0.02, 3.388, 0.238, 0.4, brown)
      for (const x of [1.994, 3.446]) k.box(x, 1.167, -0.197, 0.061, 2.334, 0.065, steel)
      k.box(1.163, 1.182, 0.185, 0.143, 0.231, 0.031, '#2b2827')
      k.box(1.163, 1.174, 0.203, 0.078, 0.069, 0.01, '#b9b09b')
      uprightWord(k, 6.35, 7.2, 0.02, 3.7, 1.18, 'Wilde')
    })
    k.at(P[6][0], 0, P[6][1], 0, () => k.box(0, 1.75, 0, 0.24, 3.5, 0.24, steel))
    along(k, P[6], southBow[0], (w) => {
      const xs = Array.from({ length: 8 }, (_, i) => 1.18 + i * 3.74)
      const upper = sills.slice(0, 2).flatMap((sill) =>
        xs.map(
          (x, i): Light => ({
            ...light(x, sill),
            panel: { l: x - 0.71 - (i % 2 ? 0.38 : 0), r: x + 0.71 + (i % 2 ? 0 : 0.38), foot: sill - 0.8 },
          })
        )
      )
      const ground = xs.slice(1, 7).map((x) => ({ ...light(x, 0.85, 1.42, 2.36), clear: true }))
      windowWall(k, rect(0, base, w, low), [...upper, ...ground], brown, {
        cuts: [rect(0.05, 0, 2.1, 3.5), rect(26.2, 0, w, 3.5)],
        soldier,
      })
      glazedFront(k, { l: 0.05, r: 2.1, foot: 0, top: 3.5, panes: 1, clear: true }, brown)
      glazedFront(k, { l: 26.2, r: w, foot: 0, top: 3.5, panes: 1 }, brown)
      // Recessed strips divide the front above the ground floor.
      for (let i = 1; i < 8; i += 2) k.box(xs[i] + 1.87, 6.7, 0.012, 0.05, 6.1, 0.03, soldier)
    })
    curved(k, southBow, 3.5, low, brown)
    const wrap = (line: Vec2[], head: number) => {
      for (let i = 0; i + 1 < line.length; i++)
        along(k, line[i], line[i + 1], (w) => {
          k.box(w / 2, 1.4, -0.24, w + 0.1, 2.9, 0.02, dim)
          k.box(w / 2, head - 0.36, -0.14, w + 0.06, 0.72, 0.16, louvre)
          k.box(w / 2, 0.06, -0.12, w + 0.06, 0.4, 0.2, steel)
        })
    }
    wrap(southBow, 3.5)
    // The end beside the way in is a brick gable.
    const e6 = (by: number, c: Vec2, d: Vec2, then = 0) => meet(P[6], P[7], by, c, d, then)
    const U0 = meet(P[4], P[5], 2.6, R1, R2),
      U1 = meet(P[4], P[5], 2.6, P[5], P[6], 2.6),
      U2 = meet(P[5], P[6], 2.6, P[6], P[7], 2.6),
      U3 = e6(2.6, P[7], P[8]),
      V1 = e6(8, R1, R2),
      V2 = e6(8, P[7], P[8])
    const bowEnd = southBow[southBow.length - 1]
    along(k, bowEnd, P[8], (w) => {
      const f = axes(bowEnd, P[8]),
        u = f.local(U3)[0],
        v = f.local(V2)[0]
      windowWall(
        k,
        [
          [0, base],
          [w, base],
          [w, high],
          [v, high],
          [v, ridge],
          [u, ridge],
          [0, low],
        ],
        grid([w - 1.5], [1.2, ...sills], 0.95, 1.55),
        brown,
        { cuts: [rect(0.02, 0, 2.5, 3.5)] }
      )
      glazedFront(k, { l: 0.02, r: 2.5, foot: 0, top: 3.5, panes: 2 }, brown)
      zincFace(k, v, high, w, top, -0.02)
    })
    // Zinc slopes, dormers and roof lights over the parapet.
    coping(k, [R1, P[5], P[6], ...southBow], low - 0.02, zincDark, 0.42, 0.2, 0.08)
    const slope = (a: Vec2, b: Vec2, c: Vec2, d: Vec2, y0: number, y1: number) =>
      zincSlope(k, mapPoint(a, y0), mapPoint(b, y0), mapPoint(c, y1), mapPoint(d, y1))
    slope(R1, P[5], U1, U0, low + 0.1, ridge)
    slope(P[5], P[6], U2, U1, low + 0.1, ridge)
    slope(P[6], southBow[0], U3, U2, low + 0.1, ridge)
    for (let i = 0; i + 1 < southBow.length; i++)
      pitch(
        k,
        [mapPoint(southBow[i], low + 0.1), mapPoint(southBow[i + 1], low + 0.1), mapPoint(U3, ridge)],
        zinc
      )
    along(k, P[6], P[7], () => {
      for (let i = 0; i < 4; i++) dormer(k, 1.35 + i * 7.6, low + 0.1)
      for (let i = 0; i < 4; i++) roofLight(k, 5 + i * 7.3, low + 0.1, 0, ridge, -2.6)
    })
    deck(k, [U0, U1, U2, U3, V2, V1], ridge, roofing)
    along(k, V1, V2, (w) => zincFace(k, 0, ridge, w, top, 0))
    deck(k, [V1, V2, P[8], C, D, E, R2], top, roofing)
    coping(k, [V1, V2], top - 0.05, zincDark, 0.3, 0.12)

    // The court side of the same range, with one front of cream frames.
    along(k, C, D, (w) => {
      pane(k, 0, base, w, high, 0, buff)
      zincFace(k, 0, high, w, top, 0)
    })
    along(k, D, E, (w) => {
      const split = 6,
        attic = [4.7, 8.2, 11.7, 15.2].map((x) => light(x, 13.15, 1.02, 1.75))
      windowWall(k, rect(0, base, split, high), grid([4.7], sills, 1.02, 1.65), buff, {
        reveal: 0.12,
        cuts: [rect(3.93, 0, 5.47, 2.81)],
      })
      glazedFront(k, { l: 3.93, r: 5.47, foot: 0, top: 2.81, panes: 2, band: 0, clear: true }, buff)
      uprightWord(k, 1.75, 8.6, 0.01, 3.1, 1, 'Wilde', false)
      k.box(2.7, 1.15, 0.03, 1.05, 2.3, 0.06, '#565d62')
      nameplate(k, 1.6, 1.6)
      const xs = [8.2, 11.7, 15.2]
      windowWall(k, rect(split, base, w, high), grid(xs, sills, 1.02, 1.65), render, {
        cuts: [rect(7.3, 0, 14.6, 3)],
        reveal: 0.12,
      })
      glazedFront(k, { l: 7.3, r: 14.6, foot: 0, top: 3, panes: 6, door: 3, band: 0.4, clear: true }, steel)
      const rows = [3.4, 6.35, 9.1, high - 0.1]
      for (const y of rows) k.box((split + w) / 2, y, 0.07, w - split, 0.17, 0.16, cream)
      const posts = [split + 0.08, ...xs.flatMap((x) => [x - 0.72, x + 0.72]), w - 0.08]
      for (const x of posts) k.box(x, (3.4 + high) / 2, 0.075, 0.15, high - 3.4, 0.17, cream)
      // Brick fills the panels of the top row.
      for (let i = 0; i < posts.length; i += 2)
        k.box(
          (posts[i] + posts[i + 1]) / 2,
          10.85,
          0.02,
          posts[i + 1] - posts[i] - 0.15,
          3.3,
          0.05,
          'stock:#9a7a68'
        )
      zincFace(k, 0, high, w, top, 0, attic)
    })
    coping(k, [C, D, E], top - 0.05, zincDark, 0.3, 0.12)
    along(k, E, F, (w) => {
      const xs = [1.8, 5.2, 8.7, 12.2]
      windowWall(k, rect(0, base, w, high), grid(xs, [1.1, ...sills], 1.02, 1.65), brown, { reveal: 0.12 })
      zincFace(
        k,
        0,
        high,
        w,
        crown,
        0,
        xs.map((x) => light(x, 13.15, 1.02, 1.75))
      )
    })

    // The link over the way in from Park Street.
    along(k, B, C, (w) => link(k, w))
    along(k, P[8], P[9], (w) => link(k, w))
    upperPassages(k, [B, C, P[8], P[9]])
    deck(k, [B, C, P[8], P[9]], 15.2, roofing)
    soffit(k, [B, C, P[8], P[9]], clear, 'matte:#d5d1c6')
    along(k, P[8], C, (w) => {
      pane(k, 0, base, w, clear + 0.05, 0, brown)
      pane(k, 0, 15.2, w, top, 0, zinc)
    })
    along(k, B, P[9], (w) => {
      pane(k, 0, base, w, clear + 0.05, 0, render)
      pane(k, 0, 15.2, w, top, 0, zinc)
    })

    // North range, with the car park below it.
    const bowN = northBow[northBow.length - 1],
      X1 = at(-24, 38),
      X2 = at(-18.2, 38),
      X3 = at(-18.2, 0),
      W1 = meet(P[10], P[11], 1.7, P[9], P[10])
    along(k, P[9], northBow[0], (w) => {
      windowWall(k, rect(0, base, w, high), grid([1.6, 4.6], [1.2, ...sills], 0.95, 1.55), brown, {
        cuts: [rect(w - 2.4, 0, w, 3.5)],
      })
      glazedFront(k, { l: w - 2.4, r: w, foot: 0, top: 3.5, panes: 2 }, brown)
      // The zinc ends where the slope over the curved corner begins.
      const q = axes(P[9], northBow[0]).local(W1)[0]
      plate(
        k,
        [
          [0, high],
          [w, high],
          [q, top],
          [0, top],
        ],
        [],
        zinc,
        -0.02
      )
      for (let i = 0; i * 0.5 < q; i++) k.box(i * 0.5, (high + top) / 2, -0.008, 0.022, top - high, 0.03, zinc)
    })
    curved(k, northBow, 3.5, high, brown)
    wrap(northBow, 3.5)
    along(k, bowN, P[11], (w) => {
      const lights = sills.map(
        (sill): Light => ({
          ...light(1.15, sill, 1.65, 1.6),
          panel: { l: 0.25, r: 2.05, foot: sill - 0.8 },
        })
      )
      windowWall(k, rect(0, base, w, high), lights, brown, { cuts: [rect(0, 0, 2.9, 3.5)], soldier })
      glazedFront(k, { l: 0, r: 2.9, foot: 0, top: 3.5, panes: 2, door: 1 }, brown)
      uprightWord(k, 4.7, 9.4, 0.02, 3.5, 1.12, 'Wilde')
      k.box(3.7, 2.35, 0.02, 0.56, 0.72, 0.03, '#1578ae')
      for (const s of sides) {
        k.cyl(3.7 + s * 0.12, 2.5, 0.036, 0.095, 0.095, 0.012, '#ffffff', 16, Math.PI / 2)
        k.cyl(3.7 + s * 0.12, 2.5, 0.04, 0.07, 0.07, 0.012, '#1578ae', 16, Math.PI / 2)
      }
      ;['Cycle', 'Parking'].forEach((word, i) =>
        k.sign(3.7, 2.27 - i * 0.16, 0.04, 0.52, 0.16, word, 'transparent', '#ffffff', 0, {
          border: false,
          font: 'Arial,Helvetica,sans-serif',
          height: 0.86,
          pixelsPerMetre: 300,
        })
      )
    })
    along(k, P[11], P[12], (w) => carPark(k, w, base))
    along(k, P[12], X1, (w) => {
      windowWall(k, rect(0, base, w, high), grid([2.4, 5.8, 9.2, 12.6], [1.3, ...sills], 1.02, 1.5), brown)
      k.cyl(0.4, high / 2, 0.08, 0.05, 0.05, high - 0.3, zincDark, 7)
    })
    const W2 = meet(P[10], P[11], 1.7, P[11], P[12], 1.7),
      W3 = meet(P[11], P[12], 1.7, P[12], P[13], 1.7),
      W4 = meet(P[12], P[13], 1.7, X1, X2)
    coping(k, [...northBow, P[11], P[12], X1], high - 0.02, zincDark, 0.42, 0.2, 0.08)
    slope(bowN, P[11], W2, W1, high + 0.1, top)
    slope(P[11], P[12], W3, W2, high + 0.1, top)
    slope(P[12], X1, W4, W3, high + 0.1, top)
    for (let i = 0; i + 1 < northBow.length; i++)
      pitch(
        k,
        [mapPoint(northBow[i], high + 0.1), mapPoint(northBow[i + 1], high + 0.1), mapPoint(W1, top)],
        zinc
      )
    along(k, P[11], P[12], () => {
      dormer(k, 4.35, high + 0.1, -0.12, 1.9, 2.4)
      roofLight(k, 7.9, high + 0.1, 0, top, -1.7)
    })
    along(k, bowN, P[11], () => {
      dormer(k, 1.15, high + 0.1, -0.12, 1.9, 2.4)
      roofLight(k, 4.6, high + 0.1, 0, top, -1.7)
    })
    deck(k, [P[1], P[2], F, G, A, B, P[9], W1, W2, W3, W4, X2, X3], top, roofing)
    along(k, F, P[2], (w) => pane(k, 0, top, w, crown, 0, zinc))

    // Towards Jordan's Yard the first floor stands on two piers over the way in.
    along(k, P[1], P[2], (w) => {
      windowWall(k, rect(0, clear, w, high), grid([1.9, 5.1, 8.3, 11.5], sills, 1.02, 1.55), brown)
      pane(k, 0, base, from, clear, 0, brown)
      pane(k, to, base, w, clear, 0, brown)
      k.box((from + to) / 2, clear + 0.12, 0.02, to - from, 0.28, 0.1, steel)
      for (const { s, d, size } of piers) k.box(s, clear / 2 + base / 2, -d, size, clear - base, size, brown)
      zincFace(
        k,
        0,
        high,
        w,
        top,
        0,
        [1.9, 8.3].map((x) => light(x, 13.15, 1.02, 1.6))
      )
    })
    along(k, F, G, (w) => {
      const f = axes(F, G),
        cut = [two[1], two[0], one[1], one[0]].map((s) => f.local(courtEdge(s))[0]),
        xs = [2.2, 6, 9.8, 13.6, 16.4]
      windowWall(k, rect(0, clear, w, high), grid(xs, sills, 1.02, 1.65), brown, { reveal: 0.12 })
      pane(k, 0, base, cut[0], clear, 0, brown)
      pane(k, cut[1], base, cut[2], clear, 0, brown)
      windowWall(k, rect(cut[3], base, w, clear), [light(cut[3] + 1.9, 1, 1.9, 1.5)], brown)
      for (const [a, b] of [
        [cut[0], cut[1]],
        [cut[2], cut[3]],
      ])
        k.box((a + b) / 2, clear + 0.12, 0.02, b - a, 0.28, 0.1, steel)
      zincFace(
        k,
        0,
        high,
        w,
        top,
        0,
        xs.map((x) => light(x, 13.15, 1.02, 1.75))
      )
    })
    soffit(k, [at(from, 0), at(to, 0), courtEdge(to), courtEdge(from)], clear, 'matte:#d5d1c6')
    const wallTo = (a: Vec2, b: Vec2, tint: string) =>
      along(k, a, b, (w) => pane(k, 0, base, w, clear, 0, tint))
    wallTo(courtEdge(from), at(from, 0), render)
    wallTo(at(to, 0), courtEdge(to), render)
    wallTo(at(one[1], walk), at(two[0], walk), render)
    wallTo(at(two[0], walk), courtEdge(two[0]), brown)
    wallTo(courtEdge(one[1]), at(one[1], walk), brown)
    for (const s of [3, 9.1])
      for (const d of [1.5, 5, 8.5])
        k.cyl(
          ...(at(s, d).flatMap((v, i) => (i ? [clear - 0.02, v] : [v])) as [number, number, number]),
          0.12,
          0.12,
          0.04,
          '!#ffeccb',
          10
        )
    // North-west side of the court: buff, brown and white in turn.
    along(k, G, A, (w) => {
      const xs = [1.8, 5.6, 9.4]
      windowWall(k, rect(0, base, w, high), grid(xs, [1.95, ...sills], 1.02, 1.5), buff, { reveal: 0.12 })
      zincFace(
        k,
        0,
        high,
        w,
        top,
        0,
        xs.map((x) => light(x, 13.15, 1.02, 1.75))
      )
    })
    along(k, A, B, (w) => {
      const split = 6.7
      windowWall(k, rect(0, base, split, high), grid([1.5, 5.2], [1.95, ...sills], 1.02, 1.5), brown, {
        reveal: 0.12,
      })
      windowWall(
        k,
        rect(split, base, w, high),
        [...grid([8.8, 10.2], [...sills], 0.72, 1.5), light(9.5, 0.45, 2.2, 1.7)],
        render,
        {
          reveal: 0.12,
        }
      )
      zincFace(
        k,
        0,
        high,
        w,
        top,
        0,
        [1.5, 5.2, 8.8, 10.2].map((x) => light(x, 13.15, x > 6 ? 0.72 : 1.02, 1.75))
      )
    })
    coping(k, [F, G, A, B], top - 0.05, zincDark, 0.3, 0.12)
    coping(k, [P[1], P[2]], top - 0.05, zincDark, 0.3, 0.12)

    // Lower range towards the gardens of Portugal Place.
    const rows = [1.3, 4.45, 7.2]
    along(k, X1, P[13], (w) =>
      windowWall(k, rect(0, base, w, garden), grid([2.2, 6, 9.8, 13.6, 17.2], rows, 1.02, 1.5), brown)
    )
    along(k, P[13], P[14], (w) =>
      windowWall(
        k,
        rect(0, base, w, garden),
        grid([2.6, 6.8, 11, 15.2, 19.4, 23.6, 26.8], rows, 1.02, 1.5),
        brown
      )
    )
    along(k, P[14], P[0], (w) =>
      windowWall(k, rect(0, base, w, garden), grid([2.4, 6.4, 10.4, 14.4], rows, 1.02, 1.5), brown)
    )
    along(k, P[0], P[1], (w) => {
      windowWall(k, rect(0, base, w, garden), grid([2, 5, 8], rows.slice(1), 1.02, 1.5), brown)
      k.box(5, 1.2, 0.03, 2.2, 2.5, 0.06, louvre)
    })
    deck(k, [P[13], P[14], P[0], P[1], X3, X2, X1], garden - 0.15, roofing)
    coping(k, [X1, P[13], P[14], P[0], P[1]], garden - 0.02, zincDark, 0.42, 0.14)
    for (const [a, b] of [
      [X1, X2],
      [X2, X3],
      [X3, P[1]],
    ])
      along(k, a, b, (w) => {
        const xs = Array.from({ length: Math.floor(w / 3.8) }, (_, i) => 1.9 + i * 3.8)
        pane(k, 0, garden - 0.2, w, high, 0, brown)
        for (const x of xs) steelWindow(k, light(x, sills[2], 1.02, 1.5), 0.05)
        zincFace(
          k,
          0,
          high,
          w,
          top,
          0,
          xs.slice(1).map((x) => light(x, 13.15, 1.02, 1.6))
        )
        k.box(w / 2, top + 0.01, -0.1, w, 0.12, 0.3, zincDark)
      })
    oscarsCambridge(k, P, H)
    pavements(k, P)
    courtGround(k)
    return true
  },
}
export default model
