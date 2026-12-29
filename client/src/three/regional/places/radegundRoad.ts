import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import {
  beacons,
  dx,
  dz,
  island,
  islands,
  kerb,
  narrows,
  on,
  posts,
  priority,
  schoolLamp,
  signs,
  warning,
  zebra,
} from './plans/radegundRoad'

// Markings and street furniture of Radegund Road, after photographs by John
// Sutton. The lanes at the narrow place by Coleridge Road and the two keep left
// bollards: https://www.geograph.org.uk/photo/5264660 (27 January 2017). The
// one near Suez Road, the oak posts and their red bands:
// https://www.geograph.org.uk/photo/6042070 (2 February 2019). The posts by the
// school: https://www.geograph.org.uk/photo/7929508 (25 November 2024). The blue
// sign: https://www.geograph.org.uk/photo/3225737 (30 October 2012). The give way
// line and its triangle: https://www.geograph.org.uk/photo/5928914 (4 October
// 2018). The zebra with its amber globes, white zigzags and the yellow one by the
// school drive are in the view of 2024 as well.
// The yellow warning board and the sign for priority by Coleridge Road:
// https://www.geograph.org.uk/photo/7830709 (25 July 2024).
// Both narrow places, the give way line and the zebra are placed by sight lines from
// the gables and roofs in these views, which is good to about 4 m. Estimated: where the red surface starts and ends, the length of the dashes,
// the spacing of the posts and the exact place of both islands. The mapped road
// is 5.9 m wide and the real one about 7.5 m, so all lanes are narrower here.
const lane = 1.12,
  red = 'asphalt:#9a6353',
  white = 'marking:#dedcd2',
  yellow = 'marking:#cbb057',
  oak = ['#8d8371', '#978c79', '#82796a'],
  granite = 'stone:#a7a49b'
/** Red surface at either side: from, to. */
const surfaced: [side: -1 | 1, from: number, to: number][] = [
  [-1, 24, 68],
  [1, 24, 74],
  [-1, 212, 262],
  [1, 206, 290],
]
/** Reaches with a dashed edge to the lane. The junctions and the zebra stay open. */
const dashes: Vec2[] = [
  [70, 178],
  [198, 349],
  [374, 478],
]
const turn = Math.atan2(-dz, dx)

/** Flat strip on the road, by metres along it and to the right of its axis. */
function strip(k: Kit, s: number, S: number, r: number, R: number, y: number, finish: string) {
  const point = (a: number, b: number): [number, number, number] => {
    const [x, z] = on(a, b)
    return [x, y, z]
  }
  const [a, b, c, d] = [point(s, r), point(s, R), point(S, R), point(S, r)]
  k.tri(a, b, c, finish)
  k.tri(a, c, d, finish)
}

/** Painted line between two places, by metres along the road and to the right of its axis. */
function line(k: Kit, [s, r]: Vec2, [S, R]: Vec2, wide: number, y: number, finish = white) {
  const d = Math.hypot(S - s, R - r),
    [u, v] = [((R - r) / d) * (wide / 2), ((S - s) / d) * (wide / 2)]
  k.convexGround([on(s - u, r + v), on(S - u, R + v), on(S + u, R - v), on(s + u, r - v)], y, finish)
}

/** Second line which leaves the lane before each island and comes back behind it, with short bars between. */
function tapers(k: Kit) {
  const edge = kerb - 0.24 - lane,
    inner = island.r - island.wide / 2 - 0.08
  for (const [s, r] of islands) {
    const side = Math.sign(r)
    for (const way of [-1, 1]) {
      const [from, to] = [s + way * (island.long / 2 + 0.1), s + way * 11]
      line(k, [from, side * inner], [to, side * (edge - 0.02)], 0.09, 0.002)
      for (const t of [0.14, 0.32]) {
        const a = from + (to - from) * t
        line(k, [a, side * (inner + 0.05)], [a + way * 0.35, side * edge], 0.08, -0.001)
      }
    }
  }
}

/** Double broken line and triangle for whoever comes from the east. */
function giveWay(k: Kit) {
  const s = 72.2
  for (const t of [0, 0.42]) for (const r of [0.2, 0.85]) line(k, [s + t, r], [s + t, r + 0.45], 0.2, -0.002)
  const [near, far, wide] = [s + 2, s + 5.6, 0.62]
  const corners: Vec2[] = [
    [near, 0.82 - wide],
    [near, 0.82 + wide],
    [far, 0.82],
  ]
  corners.forEach((a, i) => line(k, a, corners[(i + 1) % 3], 0.13, -0.002))
}

function crossing(k: Kit) {
  const { s, wide } = zebra
  // Two rows of faded red tiles behind the northern kerb. Continue
  // the crossfall of the five-metre pavement between the grass verges.
  const tile = (u: number, back: number): [number, number, number] => {
    const [x, z] = on(u, -kerb - back)
    return [x, 0.041 + (back * 0.036) / 5, z]
  }
  const left = s - wide / 2,
    right = s + wide / 2
  const a = tile(left, 0.96),
    b = tile(left, 0.16),
    c = tile(right, 0.16),
    d = tile(right, 0.96)
  const pad = 'tactile:#c48977'
  k.tri(a, b, c, pad, [
    [0, 0],
    [0, 2],
    [7, 2],
  ])
  k.tri(a, c, d, pad, [
    [0, 0],
    [7, 2],
    [7, 0],
  ])
  // Bars along the road, then a broken line and three zigzags at either side.
  for (let i = -2; i <= 2; i++)
    strip(k, s - wide / 2, s + wide / 2, i * 1.18 - 0.3, i * 1.18 + 0.3, 0.001, white)
  for (const way of [-1, 1]) {
    const start = s + way * (wide / 2 + 1)
    for (let r = -2.6; r < 2.7; r += 1.04) line(k, [start, r - 0.25], [start, r + 0.25], 0.2, -0.001)
    for (const r of [-kerb + 0.42, 0, kerb - 0.42])
      for (let i = 0; i < 4; i++) {
        const a = start + way * (0.5 + i * 2.1),
          b = i % 2 ? 0.16 : -0.16
        line(k, [a, r + b], [a + way * 2.05, r - b], 0.1, 0.001)
      }
  }
  // Worn red surface at the kerb east of it, and the yellow zigzag before the school drive.
  strip(k, s + 3, s + 12.5, -kerb + 0.22, -kerb + 1.2, -0.004, red)
  const teeth: Vec2[] = Array.from(
    { length: 9 },
    (_, i): Vec2 => [s + 14 + i * 2.3, -kerb + (i % 2 ? 0.45 : 1.25)]
  )
  teeth.slice(1).forEach((b, i) => line(k, teeth[i], b, 0.1, -0.001, yellow))
}

// N Chadwick, 25 June 2021, https://www.geograph.org.uk/photo/7151808.
// On the school side the globe is on a short bracket below the lamp.
function schoolBeacon(k: Kit) {
  const black = 'enamel:#242328',
    grey = 'metal:#a4abad'
  k.cyl(0, 0.36, 0, 0.066, 0.07, 0.84, black, 10)
  for (let i = 0; i < 8; i++) k.cyl(0, 0.92 + i * 0.28, 0, 0.043, 0.043, 0.28, i % 2 ? black : '#eeeede', 10)
  k.cyl(0, (schoolLamp + 3.02) / 2, 0, 0.035, 0.043, schoolLamp - 3.02, grey, 10)
  k.ball(0, schoolLamp, 0.24, 0.12, 0.054, 0.33, grey)
  k.ball(0, schoolLamp - 0.036, 0.27, 0.102, 0.027, 0.26, '#56595c')
  k.cyl(0, 3, 0, 0.057, 0.057, 0.105, black, 10)
  k.box(-0.17, 3, 0, 0.34, 0.04, 0.042, black)
  k.cyl(-0.34, 3.035, 0, 0.074, 0.052, 0.115, black, 10)
  k.ball(-0.34, 3.2, 0, 0.129, 0.129, 0.129, '#ffe385')
}

function beacon(k: Kit) {
  // Black and white bands, wider at the foot, and an amber globe.
  k.cyl(0, 0.3, 0, 0.06, 0.06, 0.62, '#1f2022', 10)
  for (let i = 0; i < 6; i++)
    k.cyl(0, 0.78 + i * 0.36, 0, 0.045, 0.045, 0.36, i % 2 ? '#1f2022' : '#e9e8e2', 10)
  k.cyl(0, 2.79, 0, 0.09, 0.05, 0.06, '#1f2022', 10)
  k.cyl(0, 2.98, 0, 0.13, 0.11, 0.1, '#e09a1e', 14)
  k.ball(0, 2.97, 0, 0.16, 0.16, 0.16, '#efaa2a')
}

/** Upright thing at a place beside the road, with X along it and Z to the right. */
const stand = (k: Kit, [s, r]: Vec2, paint: () => void) => {
  const [x, z] = on(s, r)
  terrain(k, () => k.at(x, 0, z, turn, paint))
}

function bollard(k: Kit, side: number) {
  // Traffic keeps left, so the bright face looks west on the north side.
  const face = side
  const [w, high] = [0.13, 1.02]
  k.box(0, 0.06, 0, island.long, 0.14, island.wide, granite)
  k.box(0, 0.145, 0, 0.42, 0.05, 0.4, '#d6d4cd')
  k.cyl(0, 0.24, 0, 0.05, 0.06, 0.18, '#1c1c1c', 8)
  // A shield with rounded shoulders which runs to a point at its foot.
  const shield = (half: number, foot: number, knee: number, top: number): Vec2[] => [
    [0, foot],
    [half, knee],
    [half, top - 0.06],
    [half - 0.06, top],
    [0.06 - half, top],
    [-half, top - 0.06],
    [-half, knee],
  ]
  const outer = shield(0.18, 0.28, 0.56, 0.13 + high)
  const sheet = (ring: Vec2[], x: number, tint: string) => {
    const to = Math.sign(x)
    for (let i = 2; i < ring.length; i++) {
      const [a, b, c] = [ring[0], ring[i - 1], ring[i]].map(([z, y]): [number, number, number] => [
        x,
        y,
        -to * z,
      ])
      k.tri(a, b, c, tint)
    }
  }
  for (const x of [-w / 2, w / 2]) sheet(outer, x, '#232323')
  outer.forEach(([z, y], i) => {
    const [Z, Y] = outer[(i + 1) % outer.length]
    k.tri([w / 2, y, -z], [-w / 2, y, -z], [-w / 2, Y, -Z], '#232323')
    k.tri([w / 2, y, -z], [-w / 2, Y, -Z], [w / 2, Y, -Z], '#232323')
  })
  sheet(shield(0.145, 0.36, 0.59, 0.09 + high), face * (w / 2 + 0.006), 'enamel:#e8b321')
  for (const t of [-1, 1])
    k.box(-face * (w / 2 + 0.004), 0.13 + high * 0.6, t * 0.075, 0.012, high * 0.56, 0.055, 'enamel:#e8b321')
  k.at(face * (w / 2 + 0.014), 0.13 + high * 0.7, 0, (face * Math.PI) / 2, () => {
    k.cyl(0, 0, 0, 0.12, 0.12, 0.012, 'enamel:#eceae4', 20, Math.PI / 2)
    k.cyl(0, 0, 0.004, 0.108, 0.108, 0.012, 'enamel:#1f58a6', 20, Math.PI / 2)
    // Arrow down to the left of whoever comes towards it.
    k.box(0.005, 0.005, 0.012, 0.022, 0.13, 0.006, '#f1efe9', 0, 0, -Math.PI / 4)
    k.box(-0.022, -0.04, 0.012, 0.075, 0.02, 0.006, '#f1efe9')
    k.box(-0.04, -0.022, 0.012, 0.02, 0.075, 0.006, '#f1efe9')
  })
}

function sign(k: Kit, side: number) {
  k.cyl(0, 1.3, 0, 0.034, 0.034, 2.62, '#8e9493', 10)
  // The north side faces west and the south side east.
  k.at(side * 0.05, 2.3, 0, (side * Math.PI) / 2, () => {
    k.box(0, 0, 0, 0.46, 0.5, 0.014, '#8b8f90')
    k.box(0, 0, 0.009, 0.45, 0.49, 0.006, '#e9ebea')
    k.box(0, 0, 0.0125, 0.425, 0.465, 0.004, 'enamel:#20529c')
    for (const x of [-0.085, 0.085]) {
      k.cyl(x, 0.07, 0.014, 0.062, 0.062, 0.006, '#eef0ee', 16, Math.PI / 2)
      k.cyl(x, 0.07, 0.0165, 0.047, 0.047, 0.006, 'enamel:#20529c', 16, Math.PI / 2)
    }
    k.box(0, 0.12, 0.017, 0.12, 0.014, 0.004, '#eef0ee')
    k.box(-0.035, 0.095, 0.017, 0.014, 0.075, 0.004, '#eef0ee', 0, 0, 0.5)
    k.box(0.06, 0.11, 0.017, 0.014, 0.1, 0.004, '#eef0ee', 0, 0, 0.35)
    for (const x of [-0.13, -0.02, 0.09]) k.box(x, -0.13, 0.017, 0.075, 0.022, 0.004, '#eef0ee', 0, 0, 0.5)
  })
}

const plate = { border: false, font: 'Arial,sans-serif', weight: 700, pixelsPerMetre: 420 }
/** Red triangle with a white field and a black sign in it. */
function triangle(k: Kit, y: number, sign: () => void) {
  const ring = (half: number, z: number, tint: string) => {
    // A little wider than high, with its middle a third of the way up.
    const high = half * 1.732
    k.tri([-half, y - high / 3, z], [half, y - high / 3, z], [0, y + (2 * high) / 3, z], tint)
  }
  ring(0.36, 0.012, 'enamel:#c4272b')
  ring(0.255, 0.016, 'enamel:#f1f0ea')
  sign()
}

/** Yellow board of 2024 by the corner: humps, road narrows, traffic calmed area. */
function warn(k: Kit) {
  k.cyl(0, 1.9, 0, 0.044, 0.044, 3.86, '#8e9493', 10)
  k.at(-0.06, 2.95, 0, -Math.PI / 2, () => {
    k.box(0, 0, -0.006, 0.94, 1.7, 0.016, '#8b8f90')
    k.box(0, 0, 0.004, 0.93, 1.69, 0.008, 'enamel:#e9a21c')
    const ink = '#1d1d1f'
    triangle(k, 0.4, () => {
      k.box(0, 0.31, 0.018, 0.26, 0.018, 0.004, ink)
      k.cyl(0, 0.315, 0.018, 0.1, 0.1, 0.004, ink, 20, Math.PI / 2)
      // Only the crown of the hump shows above its line.
      k.box(0, 0.281, 0.02, 0.28, 0.052, 0.006, 'enamel:#f1f0ea')
    })
    triangle(k, -0.27, () => {
      for (const s of [-1, 1]) {
        k.box(s * 0.075, -0.36, 0.018, 0.022, 0.09, 0.004, ink)
        k.box(s * 0.06, -0.285, 0.018, 0.022, 0.08, 0.004, ink, 0, 0, s * 0.42)
        k.box(s * 0.045, -0.21, 0.018, 0.022, 0.08, 0.004, ink)
      }
    })
    k.box(0, -0.68, 0.012, 0.82, 0.28, 0.006, '#f1f0ea')
    k.sign(0, -0.615, 0.018, 0.76, 0.12, 'Traffic calmed', '#f1f0ea', ink, 0, { ...plate, height: 0.8 })
    k.sign(0, -0.745, 0.018, 0.76, 0.12, 'area', '#f1f0ea', ink, 0, { ...plate, height: 0.8 })
  })
}

/** Priority over oncoming vehicles: white arrow up, small red one down. */
function first(k: Kit) {
  k.cyl(0, 1.45, 0, 0.038, 0.038, 2.94, '#8e9493', 10)
  k.at(-0.055, 2.55, 0, -Math.PI / 2, () => {
    k.box(0, 0, -0.004, 0.66, 0.74, 0.014, '#8b8f90')
    k.box(0, 0, 0.005, 0.65, 0.73, 0.006, '#eceeec')
    k.box(0, 0, 0.009, 0.62, 0.7, 0.004, 'enamel:#20529c')
    k.box(-0.13, -0.06, 0.013, 0.07, 0.4, 0.004, '#eef0ee')
    k.tri([-0.25, 0.1, 0.015], [-0.01, 0.1, 0.015], [-0.13, 0.27, 0.015], '#eef0ee')
    k.box(0.15, 0.02, 0.013, 0.055, 0.22, 0.004, '#cf3036')
    k.tri([0.06, -0.09, 0.015], [0.15, -0.23, 0.015], [0.24, -0.09, 0.015], '#cf3036')
    k.box(0, -0.52, 0, 0.6, 0.27, 0.012, '#f1f0ea')
    for (const [i, text] of ['Priority over', 'oncoming', 'vehicles'].entries())
      k.sign(0, -0.435 - i * 0.082, 0.009, 0.56, 0.08, text, '#f1f0ea', '#1d1d1f', 0, {
        ...plate,
        height: 0.84,
      })
  })
}

const place: Place = {
  *paint(k) {
    for (const [side, from, to] of surfaced) {
      const [edge, line] = [side * (kerb - 0.24), side * (kerb - 0.24 - lane)]
      terrain(k, () => {
        strip(k, from, to, Math.min(edge, line), Math.max(edge, line), -0.004, red)
        // The line beside the red surface is solid and wide.
        strip(k, from, to, line - 0.06, line + 0.06, 0.001, white)
      })
      yield
    }
    for (const side of [-1, 1] as const)
      for (const [from, to] of dashes) {
        const r = side * (kerb - 0.24 - lane)
        terrain(k, () => {
          for (let s = from; s + 1.6 < to; s += 5) {
            if (surfaced.some(([t, a, b]) => t === side && s + 1.6 > a - 0.5 && s < b + 0.5)) continue
            strip(k, s, s + 1.6, r - 0.045, r + 0.045, -0.003, white)
          }
        })
        yield
      }
    terrain(k, () => {
      tapers(k)
      giveWay(k)
      crossing(k)
    })
    yield
    // Yellow lines from the lights at Coleridge Road.
    terrain(k, () => {
      for (const side of [-1, 1])
        for (const inset of [0.1, 0.2]) {
          const r = side * (kerb - inset)
          strip(k, 6, 30, r - 0.025, r + 0.025, -0.003, yellow)
        }
      // A cushion in each narrow place, laid in another tarmac.
      for (const s of narrows) strip(k, s - 1.7, s + 1.7, -0.85, 0.85, -0.004, 'asphalt:#a08a7e')
    })
    yield
    for (const p of islands) stand(k, p, () => bollard(k, Math.sign(p[1])))
    for (const p of beacons) stand(k, p, () => (p[1] < 0 ? schoolBeacon(k) : beacon(k)))
    for (const p of signs) stand(k, p, () => sign(k, Math.sign(p[1])))
    stand(k, warning, () => warn(k))
    stand(k, priority, () => first(k))
    yield
    for (const [i, p] of posts.entries()) {
      stand(k, p, () => {
        const school = p[1] < 0 && p[0] > 353 && p[0] < 375
        const tint = school ? '#a79b8d' : oak[(i * 5) % 3]
        k.box(0, 0.44, 0, 0.145, 1.08, 0.145, tint)
        k.box(0, 0.995, 0, 0.11, 0.04, 0.11, tint)
        if (school) {
          for (const y of [0.85, 0.93]) k.box(0, y, 0, 0.15, 0.018, 0.15, '#554c41')
        } else k.box(0, 0.86, 0, 0.15, 0.03, 0.15, '#a5352b')
      })
      if (i % 24 === 23) yield
    }
  },
}
export default place
