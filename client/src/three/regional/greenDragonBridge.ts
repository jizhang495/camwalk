import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import type { regionalDeck } from './bridgeDecks'
import { bridgePoint, bridgeYaw, northPier, southPier } from './places/plans/greenDragonGarden'

type Point = [number, number, number]
type Deck = NonNullable<ReturnType<typeof regionalDeck>>

// Green Dragon Bridge, w4008103. The span was repainted green in 2014.
// https://www.cambridge2000.com/cambridge2000/html/2014/P60819076.html
// https://www.geograph.org.uk/photo/6754243
// https://www.geograph.org.uk/photo/6071595
// https://cambridgeppf.org/wp-content/uploads/2025/04/chestertonferrylaneconservationareaphotosurvey.pdf#page=29
const green = 'enamel:#1a5044'
const lip = 'enamel:#2a6254'
const shade = 'metal:#183b33'
const white = 'render:#d8d9d4'
const foot = 'castConcrete:#888778'

function girder(
  k: Kit,
  a: number,
  y: number,
  b: number,
  h: number,
  z: number,
  high: number,
  deep: number,
  colour: string
) {
  const run = b - a,
    rise = h - y
  k.box(
    (a + b) / 2,
    (y + h) / 2,
    z,
    Math.hypot(run, rise) + 0.009,
    high,
    deep,
    colour,
    0,
    0,
    Math.atan2(rise, run)
  )
}

// Follow the actual edges, including both bends in the southern ramp.
// Keep the width of the walking surface and the rail collider unchanged.
function railing(k: Kit, a: Point, b: Point, over: boolean, last: boolean) {
  const w = Math.hypot(b[0] - a[0], b[2] - a[2])
  const dy = b[1] - a[1]
  const yaw = yawOf([a[0], a[2]], [b[0], b[2]])
  k.at(a[0], a[1], a[2], yaw, () => {
    girder(k, 0, -0.068, w, dy - 0.068, 0, 0.345, 0.19, over ? green : white)
    girder(k, 0, 1.088, w, dy + 1.088, 0, 0.069, 0.079, lip)
    const bays = Math.ceil(w / 1.78)
    const n = bays * Math.max(1, Math.ceil(w / (bays * (over ? 0.158 : 0.215))))
    for (let i = 0; i < n + (last ? 1 : 0); i++) {
      const thick = i % (n / bays) === 0
      const size = thick ? 0.052 : 0.024
      k.box((i / n) * w, (i / n) * dy + 0.593, 0, size, 0.997, size, thick ? green : shade)
    }
  })
}

function lantern(k: Kit) {
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      k.rod(s * 0.222, 0, t * 0.222, s * 0.157, 0.946, t * 0.157, 0.026, green, 5)
      k.rod(s * 0.214, 0.12, t * 0.214, -s * 0.16, 0.874, t * 0.16, 0.016, lip, 5)
      k.rod(s * 0.214, 0.12, t * 0.214, s * 0.16, 0.874, -t * 0.16, 0.016, lip, 5)
    }
  }
  k.box(0, 0.949, 0, 0.41, 0.054, 0.41, green)
  k.cyl(0, 1.043, 0, 0.103, 0.176, 0.157, shade, 8)
  k.cyl(0, 1.294, 0, 0.186, 0.098, 0.382, 'glass:#dde1d4', 8)
  k.cyl(0, 1.558, 0, 0.039, 0.241, 0.16, shade, 8)
  k.ball(0, 1.681, 0, 0.056, 0.075, 0.056, shade)
}

function abutment(k: Kit, x: number, deck: number) {
  for (const s of [-1, 1]) {
    const z = s * 1.687
    k.box(x, 0.432, z, 1.5, 0.916, 1.074, foot)
    k.box(x, (deck + 2.134) / 2, z, 1.46, deck + 0.37, 1.06, white)
    k.box(x, deck + 1.685, z, 1.42, 0.899, 0.974, white)
    k.box(x, deck + 2.215, z, 1.172, 0.174, 0.866, white)
    k.box(x, deck + 2.31, z, 1.174, 0.054, 0.872, 'castConcrete:#c9cabf')
    if (x === northPier && s < 0) k.at(x, deck + 2.331, z, 0, () => lantern(k))
  }
  // Bear on the piers from the outside of each deck rail.
  k.box(x, deck - 0.411, 0, 1.11, 0.484, 4.078, white)
  // Conduit and small cabinet on the garden face in Geograph 6754243.
  if (x === northPier) {
    const zinc = 'metal:#76776d'
    k.box(x - 0.231, 1.984, 2.252, 0.273, 0.46, 0.13, 'metal:#999c94')
    k.box(x - 0.231, 1.157, 2.233, 0.036, 1.26, 0.037, zinc)
    k.box(x + 0.41, 2.563, 2.233, 0.034, 1.645, 0.037, zinc)
    k.box(x + 0.093, 1.749, 2.233, 0.646, 0.034, 0.037, zinc)
    k.box(x - 0.429, 1.047, 2.231, 0.202, 0.278, 0.031, 'enamel:#b99744')
  }
}

// The garden side of the Water Street approach has white piers around
// a closed timber screen. The common towpath passes under the other end.
function screen(k: Kit, level: (u: number) => number) {
  for (const s of [-1, 1]) {
    const z = s * 1.232
    const bays = [2.5, 8.3, 13.84, 18.06, 21.43, northPier - 0.642]
    for (const [i, x] of bays.entries()) {
      const y = level(x)
      if (i < bays.length - 1) {
        k.box(x, (y + 0.452) / 2, z, 0.392, y + 1.594, 0.253, white)
        k.box(x, y + 1.074, z, 0.361, 0.113, 0.246, white)
      }
      if (!i) continue
      const a = bays[i - 1]
      girder(k, a, level(a) - 0.176, x, y - 0.176, z, 0.281, 0.189, white)
      const n = Math.ceil((x - a) / 0.227)
      for (let j = 0; j < n; j++) {
        const u = a + ((j + 0.5) * (x - a)) / n
        const h = level(u) - 0.217
        k.box(u, h / 2, z, (x - a) / n - 0.008, h, 0.122, j % 3 ? '#53493e' : '#493f37')
      }
    }
  }
}

function bowstring(k: Kit, level: (u: number) => number) {
  const start = northPier + 0.565
  const end = southPier - 0.565
  const count = 12
  for (const u of [start, end]) k.box(u, level(u) + 0.003, 0, 0.096, 0.012, 2.29, 'metal:#a6a497')
  const station = (i: number) => start + ((end - start) * i) / count
  const arch = (i: number) => level(station(i)) + 0.244 + 3.488 * (1 - ((2 * i) / count - 1) ** 2)
  for (let i = 0; i < count; i++) {
    const a = station(i),
      b = station(i + 1)
    const l = level(a),
      r = level(b)
    const top = arch(i),
      next = arch(i + 1)
    // Only the full-height bays have a transverse upper tie.
    if (top - l > 2.69) k.box(a, top - 0.147, 0, 0.138, 0.154, 2.771, green)
    for (const s of [-1, 1]) {
      const z = s * 1.407
      girder(k, a, l - 0.101, b, r - 0.101, z, 0.363, 0.177, green)
      girder(k, a, l + 0.083, b, r + 0.083, z, 0.039, 0.467, lip)
      girder(k, a, l - 0.25, b, r - 0.25, z, 0.047, 0.456, shade)
      if (i) {
        k.box(a, (top + l) / 2, z, 0.158, top - l, 0.18, green)
        k.box(a, l + 0.12, z + s * 0.086, 0.281, 0.312, 0.042, lip)
      }
      if (i < 8) girder(k, a, l + 0.106, b, next - 0.081, z, 0.108, 0.106, green)
      if (i >= 4) girder(k, a, top - 0.081, b, r + 0.106, z + s * 0.035, 0.108, 0.106, green)
      for (const j of [i, i + 0.5]) {
        const x = station(j),
          u = station(j + 0.5)
        const y = arch(j),
          h = arch(j + 0.5)
        girder(k, x, y, u, h, z, 0.305, 0.179, green)
        for (const dy of [-0.153, 0.153]) girder(k, x, y + dy, u, h + dy, z, 0.041, 0.278, dy < 0 ? shade : lip)
      }
    }
  }
}

export function greenDragonBridge(k: Kit, deck: Deck) {
  const length = Math.hypot(35.5, 54.3)
  const level = (u: number) => {
    // The way runs from Stourbridge Common towards the pub.
    const d = length - u
    const strip = deck.find((part) => part.end >= d)!
    return strip.a[1] + ((strip.d[1] - strip.a[1]) * (d - strip.start)) / (strip.end - strip.start)
  }
  for (const strip of deck) {
    const { a, b, c, d, start, end } = strip
    const over = start >= 0 && end <= length + 0.01
    railing(k, a, d, over, strip === deck.at(-1))
    railing(k, b, c, over, strip === deck.at(-1))
  }
  const [x, z] = bridgePoint(0, 0)
  k.at(x, 0, z, bridgeYaw, () => {
    screen(k, level)
    for (const u of [northPier, southPier]) abutment(k, u, level(u))
    bowstring(k, level)
  })
}
