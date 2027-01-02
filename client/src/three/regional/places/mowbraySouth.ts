import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { roadStencil } from '../../roadStencil'
import { panel } from '../../wallPanel'
import { atFront, side } from '../bartonCloseParts'
import { raisedFootway } from '../footways'
import { dashes, zebra, zigzag } from '../laidPavement'
import { strip } from '../madingleyRoad'
import { streetParking } from '../parking'
import { beacon, column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { glazed, pave } from '../placeParts'
import { strip as band } from '../ruralParts'
import { paintYard } from '../yardParts'
import { arms, columns, court, roundabout, warning } from './plans/mowbraySouth'

// David Howard, 9 Aug 2020 https://www.geograph.org.uk/photo/6564545
// John Sutton, 7 Aug 2020 https://www.geograph.org.uk/photo/6563290
// Sandy Gerrard, 2 June 2025 https://www.geograph.org.uk/photo/8231311
// The cycle track, zebra and chevron blocks have persisted. The cones and
// construction fences of June 2025 were temporary. Kerb widths, paving,
// stencil positions and heights of signs are estimates from these views.
const red = 'asphalt:#b36a64'
const lane = 'asphalt:#989796'
const line = 'marking:#ebe7dc'
const kerb = 'stone:#bbb4ab'
const dark = '#292d31'
const steel = 'metal:#82878b'
const white = 'render:#e5e4de'

// Beyond the city edge on the east side. These lengths are scenery on
// the same fall as the raised tarmac, with gaps at the drives.
const eastVerges = [
  [0, 6.45, 21.28],
  [0, 32.44, 37.12],
  [0, 42.13, 44.72],
  [1, 10.34, 16.93],
  [1, 21.34, 31.08],
  [1, 37.94, 56.52],
  [1, 75.1, 93.6],
  [1, 98.7, 113.78],
  [2, 6.85, 15.27],
  [2, 23.11, 31.48],
  [2, 38.08, 46.79],
  [2, 54.72, 64.4],
  [2, 70.41, 82.55],
  [2, 90.5, 100.26],
  [2, 106.25, 117.52],
  [2, 123.21, 134.09],
  [3, 11.53, 23.3],
  [4, 3.18, 13.7],
]

// The four short ring ways meet on bends. Draw the two continuous edges
// as one circuit in the ground below so no radial joints cut the lane.
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { d, half } = section
  if (roundabout.includes(f.id)) return
  if (f.tags.highway === 'cycleway') {
    if (f.id === 'w832691534') return
    // The mapped links run right to the road centre. End the red surface
    // where the ramp merges with the nearside lane.
    const inbound = f.id === 'w835078947' || f.id === 'w835078946' || f.id === 'w834776085'
    const outbound =
      f.id === 'w832780893' || f.id === 'w832780896' || f.id === 'w832780898' || f.id === 'w832780895'
    const first = inbound && i === 0
    const last = outbound && i === f.points.length - 2
    const from = first ? 0.9 : 0
    const to = last ? 0.1 : 1
    band(k, section, -0.93, 0.93, red, -0.005, from, to)
    if (i > 0 && i < f.points.length - 2) {
      for (const side of [-1, 1]) band(k, section, side * 0.93, side * 1.064, kerb, 0.011)
    }
    return
  }
  if (f.id === 'w833581035') {
    // The main road has worn cycle margins, no centre paint. Keep the
    // raised footways and their profiles, dropped across side streets.
    streetParking(k, f.id, i)
    if (i === 1) lanePlate(k)
    for (const [segment, from, to] of eastVerges)
      if (segment === i)
        band(k, section, half + 0.17, half + 2.904, 'grass:#b3c985', [0.0432, 0.0618], from / d, to / d)
    band(k, section, -half, half, lane, -0.009)
    for (const s of [-1, 1]) {
      raisedFootway(f, i, s, section, k)
      const r = s * 2.91
      const margin = i === 2 ? 4 : 0
      band(
        k,
        section,
        r - 0.048,
        r + 0.048,
        'marking:#d8d5c9',
        -0.002,
        margin / d,
        1 - (i === 1 || i === 2 || i === 4 ? 4 : 0) / d
      )
    }
    return
  }
  // The pedestrian paths are separately mapped. Flat colours and shallow
  // kerbs leave the existing walking and cycling surfaces continuous.
  band(k, section, -half, half, lane, -0.011)
  if (f.id === 'w437192879') return
  const endsAtRing = f.id === 'w833581034'
  const t = endsAtRing ? 0 : 13 / d,
    u = endsAtRing ? 1 - 13 / d : 1
  for (const s of [-1, 1]) {
    const r = s * half
    band(k, section, r, r + s * 0.13, kerb, -0.007, t, u)
  }
}

const cx = 2142.8,
  cz = 2749.8
const orbit = (radius: number, angle: number): Vec2 => [
  cx + radius * Math.sin(angle),
  cz - radius * Math.cos(angle),
]
// Median radius of w832691534, 19.62 m. A continuous arc follows the
// mapped path through its longest chords. Leave breaks at all entries.
function cycleRing(k: Kit) {
  const arc = (a: number, b: number, r: number) => {
    const n = Math.ceil((b - a) / 3)
    return Array.from({ length: n + 1 }, (_, i) => orbit(r, ((a + ((b - a) * i) / n) * Math.PI) / 180))
  }
  terrain(k, () => {
    strip(k, arc(0, 360, 19.62).slice(0, -1), -1.21, 1.21, -0.003, -0.003, red, true)
    for (const [a, b] of [
      [44, 59],
      [108, 186],
      [287, 352],
    ])
      strip(k, arc(a, b, 20.89), -0.082, 0.082, 0.012, 0.012, kerb)
    for (const [a, b] of [
      [37, 65],
      [97, 196],
      [231, 247],
      [282, 359],
    ]) {
      const verge = arc(a, b, 16.88)
      strip(k, verge, -1.42, 1.41, -0.007, -0.007, 'grass:#a5ae78')
      strip(k, verge, -1.57, -1.41, 0.009, 0.019, kerb)
      strip(k, verge, 1.4, 1.56, 0.019, 0.009, kerb)
      // High in the June 2025 photograph. Keep the tips off the track.
      const pick = rng(305 + a)
      const count = Math.ceil((b - a) * 4.93)
      for (let i = 0; i < count; i++) {
        const [x, z] = orbit(15.75 + pick(2.19), ((a + pick(b - a)) * Math.PI) / 180)
        const h = 0.135 + pick(0.233)
        const tint = pick() > 0.81 ? '#c9b376' : pick() > 0.52 ? '#93a755' : '#99a963'
        rigid(k, k.ground(x, z), () =>
          clump(k, [x, -0.043, z], h, 0.58 + pick(0.28), tint, {
            seed: pick(6.28),
            light: 1.26,
            cards: 4,
          })
        )
      }
    }
  })
}

function island(k: Kit) {
  // Flush overrun edge, raised bed of rough grass. Chevron tips point
  // clockwise in the traffic direction. No access into the central bed.
  const edge = Array.from({ length: 96 }, (_, i) => orbit(11.99, (i * Math.PI) / 48))
  terrain(k, () => {
    strip(k, edge, -3.38, 4.11, -0.008, -0.008, lane, true)
    strip(k, edge, 4.09, 4.23, -0.012, 0.022, kerb, true)
    strip(k, edge, 4.23, 4.25, 0.022, 0.089, kerb, true)
    strip(k, edge, 4.25, 6.46, 0.089, 0.51, 'setts:#fff9e9', true)
    for (let i = 0; i < 2; i++) {
      const upper = i === 0
      const marks = Array.from({ length: 72 }, (_, j) => orbit(7.74 - (upper ? 0 : 1.11), (j * Math.PI) / 36))
      strip(k, marks, -0.012, 0.025, upper ? 0.093 : 0.295, upper ? 0.093 : 0.295, '#aeaa9d', true)
    }
    for (let i = 0; i < 26; i++) {
      const a = (i * 2 * Math.PI) / 26
      const points = [orbit(7.7, a), orbit(6.65, a + 0.081), orbit(5.56, a)]
      strip(k, points, -0.199, 0.199, [0.118, 0.331, 0.534], [0.118, 0.331, 0.534], 'setts:#3c3934')
    }
    const rim = Array.from({ length: 48 }, (_, i) => orbit(5.54, (i * Math.PI) / 24))
    k.convexGround(rim.reverse(), 0.514, 'grass:#9c955d')
  })
  for (const a of [0.3, 1.44, 3.72, 4.58]) {
    stand(k, orbit(5.2, a), Math.PI - a, () => {
      k.cyl(0, 0.91, 0, 0.046, 0.056, 1.94, steel, 8)
      k.cyl(0, 1.68, 0.072, 0.367, 0.367, 0.052, steel, 20, Math.PI / 2)
      k.cyl(0, 1.68, 0.106, 0.346, 0.346, 0.027, '#235299', 20, Math.PI / 2)
      k.box(0.005, 1.68, 0.13, 0.47, 0.063, 0.017, line)
      for (const s of [-1, 1]) k.box(-0.154, 1.68 + s * 0.064, 0.131, 0.19, 0.06, 0.018, line, 0, 0, -s * 0.785)
    })
  }
}

function crossing(k: Kit, { at, half, yaw, beacons, track, cycle }: (typeof arms)[number]) {
  const surface = (a: number, b: number, y: number, finish: string) => {
    pave(k, [at(-1.38, a), at(1.38, a), at(1.38, b), at(-1.38, b)], y, finish)
  }
  surface(-half, half, -0.0068, 'asphalt:#777474')
  zebra(k, at(0, -half + 0.19), at(0, half - 0.19), 2.62)
  for (const s of [-1, 1]) {
    surface(s * half, s * (track - 1.07), -0.004, 'pavement:#d19d8d')
    zebra(k, at(0, s * (track - 0.93)), at(0, s * (track + 0.93)), 2.36)
    // The curved edge of the ring is slightly further inland at the kerb.
    const outer = cycle + (s < 0 ? 0.76 : 0.6)
    for (const r of [-0.91, 0.91]) dashes(k, [at(cycle + r, 0), at(outer + r, half * s)], 0.36, 0.34, 0.31)
    dashes(k, [at(-1.93, 0), at(-1.93, s * (half - 0.08))], 0.48, 0.32, 0.15)
    zigzag(k, [at(-2.47, s * (half - 0.47)), at(-12.13, s * (half - 0.47))], 0.215)
  }
  zigzag(k, [at(-2.47, 0), at(-12.13, 0)], 0.18)
  beacons.forEach((p) => beacon(k, p, yaw))
}

// On the red track the bicycle is across the direction of travel.
// The arrow points around the clockwise circuit.
function stencil(k: Kit, at: Vec2, yaw: number) {
  const [x, z] = at
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      roadStencil(k, true, 0.004)
      k.box(0, 0.004, -0.746, 0.111, 0.004, 0.58, line)
      k.tri([-0.282, 0.006, -0.964], [0.282, 0.006, -0.964], [0, 0.006, -1.41], line)
    })
  )
}

function bicycle(k: Kit, ink: string, paper: string) {
  const spoke = (x: number, y: number, u: number, v: number) => k.rod(x, y, 0.024, u, v, 0.024, 0.011, ink, 5)
  for (const s of [-1, 1]) {
    k.cyl(s * 0.131, 0, 0.009, 0.062, 0.062, 0.013, ink, 12, Math.PI / 2)
    k.cyl(s * 0.131, 0, 0.021, 0.046, 0.046, 0.011, paper, 12, Math.PI / 2)
    spoke(0.021, 0, 0.06 * s, 0.11)
    spoke(0.131 * s, 0, 0.06 * s, 0.115)
    k.box(0.071 * s, 0.131, 0.026, 0.05, 0.014, 0.012, ink)
  }
  spoke(-0.061, 0.11, 0.069, 0.11)
  spoke(0.131, 0, 0.021, 0)
}

// Geograph 7723221. Mount the lane plate on the existing lamp standard.
function lanePlate(k: Kit) {
  const blue = 'enamel:#20559f',
    white = '#efece3'
  stand(k, [2200.5, 2548.34], -0.296, () => {
    k.box(-0.084, 2.346, 0.057, 0.659, 0.348, 0.024, white)
    k.box(-0.084, 2.346, 0.074, 0.628, 0.316, 0.012, blue)
    k.box(0.081, 2.346, 0.086, 0.033, 0.319, 0.006, white)
    k.at(-0.157, 2.293, 0.084, 0, () => bicycle(k, white, blue))
    k.cyl(0, 0.281, 0, 0.072, 0.074, 0.52, dark, 10)
  })
}

// Pedal-cycle warning sign beside the flats, 23 February 2024 and
// 20 June 2025. No advertising or temporary traffic management.
function warningSign(k: Kit) {
  const enamel = '#e9e8e0'
  stand(k, warning, Math.PI - 0.31, () => {
    k.cyl(0, 1.5, 0, 0.041, 0.046, 3.23, steel, 8)
    for (const [r, z, tint] of [
      [0.48, 0.049, '#ab302e'],
      [0.356, 0.058, enamel],
    ] as const) {
      k.tri([-0.866 * r, 2.92 - r / 2, z], [0.866 * r, 2.92 - r / 2, z], [0, 2.92 + r, z], tint)
    }
    k.at(0, 2.855, 0.062, 0, () => bicycle(k, dark, enamel))
    k.box(0, 2.413, 0.052, 0.736, 0.454, 0.041, dark)
    k.box(0, 2.413, 0.076, 0.703, 0.42, 0.015, enamel)
    const print = { font: 'Arial,sans-serif', weight: 700, border: false }
    for (const [i, text] of ['Pedestrian', '& Cycle', 'Crossing'].entries())
      k.sign(0, 2.54 - 0.124 * i, 0.087, i === 1 ? 0.45 : 0.62, 0.103, text, 'transparent', dark, 0, print)
  })
}

// A long, flat roof and a taller circular stair at the roundabout.
// North return: https://www.geograph.org.uk/photo/5348393 (13 April 2017).
// https://www.geograph.org.uk/photo/7714533 (23 February 2024) and
// https://www.geograph.org.uk/photo/8077624 (20 June 2025) confirm the dark
// ground storey, recessed corner glazing and staggered balcony parapets.
// EA 2019 last returns give 8.7 m and 10 m. Rear openings are estimates.
const stone = 'concreteBlock:#55575a'
const frame = 'metal:#424549'
function flats(k: Kit, site: Feature) {
  atFront(k, site, 7, () => {
    // Front runs south, the north return faces back along Mowbray Road.
    const pane = (x: number, y: number, w: number, h: number, lights = 2) =>
      glazed(k, x, y, w, h, { frame, glass: 'glass:#52616b', lights, sill: '' })
    const block = (
      from: number,
      to: number,
      front: number,
      back: number,
      base: number,
      top: number,
      tint: string
    ) =>
      k.box((from + to) / 2, (base + top) / 2, -(front + back) / 2, to - from, top - base, back - front, tint)
    const floors = [0.04, 2.87, 5.77]
    for (const [i, y] of floors.entries()) {
      const finish = i ? white : stone
      const bottom = i ? y : -0.37
      const top = floors[i + 1] ?? 8.51
      // Keep the corner open under a continuous canopy. Glazing returns
      // along both inner faces behind the dark supports.
      block(0, 26.25, 5.21, 11.74, bottom, top, finish)
      block(0.96, 8.34, 1.42, 5.21, bottom, top, finish)
      block(8.34, 13.13, 0.02, 5.21, bottom, top, finish)
      block(13.13, 26.25, 1.33, 5.21, bottom, top, finish)
      side(k, [0, 11.74], [0, 5.21], () => {
        if (i) pane(1.69, y + 0.95, 1.63, 1.32)
        pane(4.61, y + 0.95, 1.74, 1.32)
      })
      side(k, [0.96, 5.21], [0.96, 1.42], () => pane(2.04, y + 0.09, 3.28, 2.45, 3))
      k.at(0.96, 0, -1.42, 0, () => {
        pane(0.98, y + 0.1, 1.91, 2.42)
        pane(5.28, y + 0.1, 2.46, 2.42, 3)
      })
      k.at(0, 0, -0.02, 0, () => {
        pane(9.6, y + 0.72, 1.4, 1.57)
        pane(11.93, y + 0.85, 1.32, 1.39)
      })
      k.at(0, 0, -1.33, 0, () => {
        pane(14.8, y + 0.29, 1.17, 2.09)
        pane(18.38, y + 0.13, 2.92, 2.38, 3)
        pane(21.05, y + 0.72, 1.53, 1.59)
      })
      side(k, [26.25, 5.11], [26.25, 11.74], () => {
        pane(1.61, y + 0.7, 1.88, 1.42)
        pane(4.94, y + 0.7, 1.88, 1.42)
      })
      side(k, [26.25, 11.74], [0, 11.74], () => {
        for (let j = 0; j < 8; j++) {
          const x = 1.65 + j * 3.26
          panel(k, x, y + 1.54, 0.012, 1.79, 1.48, frame)
          panel(k, x, y + 1.54, 0.021, 1.65, 1.34, 'glass:#505d63')
          panel(k, x, y + 1.54, 0.028, 0.07, 1.34, frame)
        }
      })
      // Corner columns are shared by the returns and the long run.
      for (const x of [0.14, 3.98, 7.97]) k.cyl(x, y + 1.34, -0.16, 0.047, 0.058, 2.89, frame, 7)
      if (i) {
        block(-0.05, 8.44, -0.07, 5.3, y - 0.16, y + 0.1, white)
        block(-0.05, 8.46, -0.069, 0.11, y + 0.09, y + 1.27, white)
        block(-0.05, 0.11, 0.11, 1.74, y + 0.09, y + 1.27, white)
        k.box(0.052, y + 0.685, -3.46, 0.034, 1.15, 3.47, 'plateGlass:#93a2a5')
        for (const d of [1.74, 2.88, 4.03, 5.18]) k.box(0.012, y + 0.67, -d, 0.067, 1.19, 0.053, frame)
        k.box(0.013, y + 1.255, -3.46, 0.078, 0.052, 3.51, frame)
        block(16.25, 20.34, 0.34, 1.35, y - 0.15, y + 0.07, white)
        k.box(18.27, y + 0.63, -0.41, 3.91, 1.08, 0.026, 'plateGlass:#a1adb4')
        k.box(18.27, y + 1.18, -0.41, 4.12, 0.046, 0.068, frame)
        for (const x of [16.29, 17.62, 18.98, 20.26]) k.box(x, y + 0.63, -0.41, 0.051, 1.12, 0.063, frame)
      }
    }
    block(-0.1, 26.35, 1.18, 11.86, 8.51, 8.76, white)
    block(-0.12, 13.24, -0.18, 1.25, 8.51, 8.81, white)
    block(-0.17, 13.28, -0.26, 1.29, 8.81, 8.9, frame)
    block(-0.19, 26.4, 1.14, 11.92, 8.76, 8.84, frame)
    k.cyl(24.71, 4.82, -2.81, 3.01, 3.01, 10.02, white, 26)
    k.cyl(24.71, 9.842, -2.81, 3.06, 3.06, 0.116, frame, 26)
    k.box(0.014, 4.27, -6.02, 0.078, 8.71, 0.093, frame)
  })
}

export default {
  ribbon,
  homes: { w172927800: flats },
  *paint(k) {
    cycleRing(k)
    yield
    island(k)
    yield
    for (const arm of arms) {
      crossing(k, arm)
      yield
    }
    stencil(k, [2127.35, 2737.74], -0.67)
    stencil(k, [2123.43, 2752.37], 0.04)
    stencil(k, [2159.6, 2759.83], 2.64)
    stencil(k, [2179.52, 2749.75], 1.71)
    yield
    for (const [p, yaw] of columns) column(k, p, yaw, 8.35)
    const [post, angle] = columns[3]
    stand(k, post, angle + Math.PI, () => {
      k.rod(0, 8.3, 0, 0, 8.45, 0.55, 0.026, steel, 6)
      k.box(0, 8.47, 0.78, 0.22, 0.08, 0.56, '#70777a', 0.05)
      k.box(0, 8.427, 0.8, 0.17, 0.012, 0.42, '#e8e4d2', 0.05)
    })
    warningSign(k)
    yield* paintYard(k, court)
  },
} satisfies Place
