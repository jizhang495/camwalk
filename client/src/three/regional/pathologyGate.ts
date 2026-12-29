import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { alongParts, sheet, type P3 } from './placeParts'
import { gateCentre, gateTurn, gateWings } from './places/plans/pathologyGarden'
import { offset } from './stationVillaParts'
import { arch, bar } from './stoneYardParts'

// The Tennis Court Road entrance to Pathology, University of Cambridge.
// Smb1001, 19 March 2022. The closed gates are shown folded into the garden.
// https://commons.wikimedia.org/wiki/File:Fence_and_gates_to_Downing_Site,_Tennis_Court_Road,_Cambridge.jpg
const iron = 'enamel:#303237',
  stock = 'stock:#a5a6a7:#736c60:0.78',
  stone = 'stone:#b6aea2'
type Wing = (typeof gateWings)[number]

// A beaten C-scroll. Mirror about its back for the paired scrolls in the
// standards and use it at a smaller scale between the two lock rails.
function scroll(k: Kit, x: number, y: number, w: number, h: number) {
  const curve: Vec2[] = [
    [0.61, 0.31],
    [0.49, 0.32],
    [0.53, 0.24],
    [0.65, 0.16],
    [0.87, 0.18],
    [1, 0.36],
    [0.88, 0.51],
    [0.56, 0.55],
    [0.23, 0.45],
    [0.05, 0.25],
    [0, 0],
    [0.05, -0.25],
    [0.23, -0.45],
    [0.56, -0.55],
    [0.88, -0.51],
    [1, -0.36],
    [0.87, -0.18],
    [0.65, -0.16],
    [0.53, -0.24],
    [0.49, -0.32],
    [0.61, -0.31],
  ]
  // The small curls are two-sided strips in the plane of the thicker bars.
  bar(
    k,
    curve.map(([u, v]) => [x + w * u, y + h * v]),
    0.013,
    0,
    0,
    iron
  )
}

function finial(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.025, z, 0.05, 0.032, 0.05, iron, 6)
  k.cyl(x, y + 0.086, z, 0.022, 0.05, 0.072, iron, 6)
  k.cyl(x, y + 0.184, z, 0.001, 0.033, 0.124, iron, 6)
}

function gateway(k: Kit) {
  // A shallow span with inward-facing scrolls. The pendant visible through
  // this opening hangs from the existing porch of D017-A.
  bar(k, arch(0, 2.4, 0.81, 0.58, 10, true), 0.025, 0.021, 0.042, iron)
  for (const s of [-1, 1]) {
    const centre = s * 1.14
    k.box(centre, 0.15, 0, 0.42, 0.61, 0.35, stock)
    k.box(centre, 0.541, 0, 0.43, 0.172, 0.422, stone)
    for (const dx of [-0.185, -0.046, 0.046, 0.185]) {
      const w = Math.abs(dx) > 0.1 ? 0.034 : 0.018
      k.box(centre + dx, 1.56, 0, w, 1.9, w, iron)
    }
    for (const y of [0.66, 0.94, 2.19, 2.48]) k.box(centre, y, 0, 0.418, 0.026, 0.048, iron)
    for (const d of [-1, 1]) {
      for (const y of [0.8, 2.335]) scroll(k, centre + d * 0.047, y, d * 0.127, 0.236)
      scroll(k, centre + d * 0.014, 2.575, d * 0.142, 0.153)
      scroll(k, centre + d * 0.014, 2.725, d * 0.08, 0.126)
      // Smaller opposed curls run down the spine and turn back to meet
      // the top and foot rails. A collar binds the double standard.
      scroll(k, centre + d * 0.043, 2.331, -d * 0.042, 0.167)
      for (const y of [0.683, 2.474]) k.box(centre + d * 0.185, y, 0, 0.053, 0.064, 0.06, iron)
    }
    k.box(centre, 2.186, 0, 0.148, 0.041, 0.055, iron)
    k.box(centre, 2.64, 0, 0.029, 0.32, 0.029, iron)
    finial(k, centre, 2.8, 0)
    k.box(s * 0.876, 2.455, 0, 0.175, 0.032, 0.04, iron)
    k.cyl(s * 0.81, 2.407, 0, 0.045, 0.02, 0.066, iron, 6)
    scroll(k, s * 0.17, 2.921, s * 0.104, 0.166)
  }
}

function leaf(k: Kit, { hinge: [x, z], tip: [u, v] }: Wing) {
  const w = Math.hypot(u - x, v - z)
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    // The two leaves dip towards the meeting stile. Long strap hinges carry
    // the lower rails clear of the stone on the garden side.
    const top = (t: number) => 1.95 + 0.405 * (1 - Math.sqrt(1 - (1 - t) ** 2))
    const profile: Vec2[] = []
    for (let i = 0; i <= 7; i++) {
      const t = i / 7,
        y = top(t)
      profile.push([w * t, y])
      const d = i === 0 || i === 7 ? 0.032 : 0.019
      k.box(w * t, (y + 0.12) / 2, 0, d, y - 0.12, d, iron)
      k.cyl(w * t, y + 0.069, 0, 0.001, 0.022, 0.14, iron, 4)
      if (i < 7) k.box(w * (t + 1 / 14), 0.505, 0, 0.015, 0.77, 0.015, iron)
    }
    bar(k, profile, 0.026, 0.022, 0.044, iron)
    for (const h of [0.115, 0.886, 1.056]) k.box(w / 2, h, 0, w, 0.028, 0.042, iron)
    for (const t of [1, 3, 5]) {
      for (const side of [-1, 1]) scroll(k, (w * t) / 7, 0.97, side * 0.118, 0.13)
    }
    k.box(w - 0.044, 0.98, 0, 0.098, 0.15, 0.056, iron)
  })
  for (const y of [0.7, 2.2]) {
    k.cyl(x, y, z, 0.037, 0.037, 0.09, iron, 6)
    k.box(x, y, z / 2, 0.065, 0.038, -z, iron)
  }
}

// Keep the bed joints level and the metre UVs continuous around each curved
// return. A single stone coping follows the mitres and overhangs both sides.
function cheek(k: Kit, line: Vec2[]) {
  const edge = (points: Vec2[], bottom: number, top: number, finish: string) => {
    let u = 0
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [X, Z] = points[i]
      const next = u + Math.hypot(X - x, Z - z)
      k.tri([x, bottom, z], [X, bottom, Z], [X, top, Z], finish, [
        [u, bottom],
        [next, bottom],
        [next, top],
      ])
      k.tri([x, bottom, z], [X, top, Z], [x, top, z], finish, [
        [u, bottom],
        [next, top],
        [u, top],
      ])
      u = next
    }
  }
  const outer = offset(line, 0.2),
    inner = offset(line, -0.2)
  edge(offset(line, 0.166), -0.16, 0.43, stock)
  edge(offset(line, -0.166).reverse(), -0.16, 0.43, stock)
  edge(outer, 0.43, 0.6, stone)
  edge([...inner].reverse(), 0.43, 0.6, stone)
  const cap = ([x, z]: Vec2): P3 => [x, 0.6, z]
  for (let i = 1; i < line.length; i++) {
    sheet(k, [outer[i - 1], outer[i], inner[i], inner[i - 1]].map(cap), stone)
  }
}

// In the long runs the upright is two crossed strips, as on the neighbouring
// Tennis Court Road rail. Reserve the turned finials for the heavier posts.
function fence(k: Kit, w: number, post: boolean, last: boolean) {
  const n = Math.max(2, Math.round(w / 0.144))
  const l = -w / 2,
    r = w / 2
  for (const y of [0.7, 2.208]) k.box(0, y, 0, w, 0.026, 0.032, iron)
  for (let i = 0; i <= n; i++) {
    const x = l + (i * w) / n
    if ((i === 0 && post) || (i === n && last)) {
      k.box(x, 1.415, 0, 0.044, 1.65, 0.044, iron)
      finial(k, x, 2.24, 0)
    } else if (i !== n) {
      for (const [a, b] of [
        [0.01, 0],
        [0, 0.01],
      ]) {
        k.tri([x - a, 0.6, -b], [x + a, 0.6, b], [x + a, 2.27, b], iron)
        k.tri([x - a, 0.6, -b], [x + a, 2.27, b], [x - a, 2.27, -b], iron)
      }
      k.tri([x - 0.022, 2.265, 0], [x + 0.022, 2.265, 0], [x, 2.37, 0], iron)
    }
  }
}

function fittings(k: Kit) {
  // Dark letter box on the sweep. The projecting slot has a small rain hood.
  k.at(1.8, 1.35, 0.165, -0.19, () => {
    k.box(0, 0, 0, 0.535, 0.731, 0.22, 'enamel:#444449')
    k.box(0, 0.38, 0, 0.55, 0.041, 0.253, iron, 0.15)
    k.box(0, 0.045, 0.117, 0.37, 0.151, 0.023, 'enamel:#54545a')
    k.box(0, 0.066, 0.132, 0.305, 0.053, 0.008, '#101012')
    k.box(0, 0.105, 0.143, 0.353, 0.02, 0.07, iron, 0.17)
    k.box(0, -0.19, 0.117, 0.31, 0.294, 0.018, iron)
    k.box(0, -0.19, 0.129, 0.272, 0.254, 0.014, 'enamel:#3e4045')
  })
  k.at(3.38, 1.58, 0.815, 0.038, () => {
    const blue = '#526075',
      cream = '#edeadf'
    k.box(0, 0, 0, 0.67, 0.229, 0.048, iron)
    k.box(0, 0, 0.026, 0.65, 0.209, 0.006, 'enamel:#b4b3a8')
    k.box(0, 0, 0.031, 0.632, 0.191, 0.006, 'enamel:' + blue)
    const serif = { font: 'Georgia, serif', weight: 600, height: 0.8, pixelsPerMetre: 520 }
    k.sign(0, 0.026, 0.036, 0.582, 0.049, 'UNIVERSITY OF CAMBRIDGE', 'transparent', cream, 0, serif)
    k.sign(0, -0.026, 0.036, 0.509, 0.057, 'Department of Pathology', 'transparent', cream, 0, serif)
  })
}

export function* pathologyGate(k: Kit) {
  const [x, z] = gateCentre
  const level = k.ground(x, z)
  const local = (paint: () => void) => k.at(x, 0, z, gateTurn, paint)
  rigid(k, level, () => local(() => gateway(k)))
  yield
  for (const wing of gateWings) {
    rigid(k, level, () => local(() => leaf(k, wing)))
    yield
    // The gate frame stays level. The return lowers gently towards the
    // pavement before meeting the long stretch of rail on either side.
    terrain(k, () =>
      local(() => {
        const { line, side } = wing
        cheek(k, side > 0 ? line : [...line].reverse())
        for (let i = 1; i < line.length; i++) {
          const [a, b] = line[i - 1],
            [u, v] = line[i]
          const width = Math.hypot(u - a, v - b)
          k.at((a + u) / 2, 0, (b + v) / 2, Math.atan2(b - v, u - a), () =>
            fence(k, width, i === line.length - 1, false)
          )
        }
        if (side > 0) fittings(k)
      })
    )
    yield
    yield* alongParts(k, wing.tail, 3.5, (w, _i, last) => {
      k.box(0, 0.135, 0, w, 0.59, 0.332, stock)
      k.box(0, 0.515, 0, w, 0.17, 0.39, stone)
      fence(k, w, true, last)
    })
  }
}
