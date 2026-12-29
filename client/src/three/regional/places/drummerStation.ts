import { riverDatum } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { drummerApron } from '../drummerApron'
import { drummerBerths } from '../drummerBerths'
import { drummerCrowns } from '../drummerCrowns'
import { strip } from '../madingleyRoad'
import { parkedDecker } from '../parkedDecker'
import type { Place } from '../placePainters'
import { pave, sheet, type P3 } from '../placeParts'
import {
  at,
  backR,
  bays,
  end,
  kerbAt,
  kerbR,
  masts,
  pitch,
  postR,
  railR,
  rearOffset,
  screens,
  seatR,
  southScreen,
  yaw,
} from './plans/drummerStation'

// Drummer Street Bus Station from North Court, N Chadwick, 3 October 2020.
// https://www.geograph.org.uk/photo/6922945
// The EA 1 m composite gives a nearly level roof at 16.64 m OD over
// the stands, falling to 16.48 towards Christ's Pieces. Local clearance
// increases by about half a metre northwest along the platform.
const roof = 16.64 - riverDatum
const plum = 'enamel:#503437',
  iron = 'metal:#493338',
  alloy = 'metal:#97958c',
  black = 'enamel:#282c2b',
  yellow = 'enamel:#d2aa32',
  pane = 'plateGlass:#53645f'

function platform(k: Kit) {
  const blocks = 'flags:#d0be93'
  // The entrance fans out from w196737894. Leave the mapped asphalt
  // promenade w465404852 visible between the two paved strips.
  const near = 19.39,
    far = 21
  pave(k, [at(0, 12.4), kerbAt(6.5), kerbAt(8.1), at(8.1, near)], -0.01, blocks)
  pave(
    k,
    [at(8.1, far), at(11.9, backR(11.9) + 0.19), at(63.5, backR(63.5) + 0.19), at(66.35, far)],
    -0.012,
    blocks
  )
  const row = [8.1, 10.5, 64.5, 66.9]
  const lip = row.map(kerbAt)
  const high = [-0.01, 0.018, 0.018, -0.01]
  const p = (s: number, r: number, h: number): P3 => {
    const [x, z] = at(s, r)
    return [x, h, z]
  }
  // Follow the slope across to the public path, meeting the apron at
  // both ends. These shallow lips leave the normal walking floor intact.
  strip(k, lip, 0, 0.18, high, high, 'stone:#b4a582')
  const paint = high.map((h) => h + 0.004)
  strip(k, lip, 0.024, 0.137, paint, paint, 'marking:#d3aa43')
  for (let i = 1; i < row.length; i++) {
    const a = row[i - 1],
      b = row[i]
    const l = kerbR(a),
      r = kerbR(b)
    k.groundWall(p(a, l, -0.01), p(a, l, high[i - 1]), p(b, r, high[i]), p(b, r, -0.01), 'stone:#857865')
    const front = p(a, l + 0.18, high[i - 1]),
      outer = p(b, r + 0.18, high[i])
    const back = p(a, near, -0.015),
      next = p(b, near, -0.015)
    k.tri(front, back, next, blocks)
    k.tri(front, next, outer, blocks)
  }
}

// The pale roof rolls down into a continuous smoky band on the park side.
// Estimate its radius and rib pitch from the exposed section beyond the
// nearest bus. The sheets above and the lights below it are see-through.
const head = -2.89,
  radius = 1.85,
  ribs = 14
const section: Vec2[] = [
  [-0.18, 0],
  [rearOffset - radius, -0.16],
  ...Array.from({ length: 6 }, (_, i): Vec2 => {
    const a = ((i + 1) * Math.PI) / 12
    return [rearOffset - radius * (1 - Math.sin(a)), -0.16 - radius * (1 - Math.cos(a))]
  }),
  [rearOffset, head],
]
const corner = (s: number, [r, h]: Vec2): P3 => [s, h, kerbR(s) + r]

/** One rigid 12.3 m module, with lighter ribs between the main trusses. */
function cover(k: Kit, from: number, last: boolean) {
  const to = from + pitch
  for (let i = 1; i < section.length; i++) {
    const a = section[i - 1],
      b = section[i]
    sheet(
      k,
      [corner(from, a), corner(from, b), corner(to, b), corner(to, a)],
      i === 1 ? 'plateGlass:#ddd8c3' : i === section.length - 1 ? pane : 'glass:#465653'
    )
    const depth = b[0] - a[0],
      drop = a[1] - b[1]
    const angle = Math.atan2(drop, depth),
      span = Math.hypot(depth, drop)
    for (let j = 0; j < (last ? ribs + 1 : ribs); j++) {
      const s = from + (j * pitch) / ribs
      const strong = j % ribs === 0
      k.box(
        s,
        (a[1] + b[1]) / 2,
        kerbR(s) + (a[0] + b[0]) / 2,
        strong ? 0.17 : 0.073,
        strong ? 0.21 : 0.106,
        span + 0.018,
        strong ? plum : iron,
        angle
      )
    }
  }
  // Glazing bars and the rolled steel fascia, following the slight skew
  // of the roof relative to the footway.
  const s = (from + to) / 2,
    z = kerbR(s)
  const run = (offset: number, y: number, h: number, d: number, finish: string) =>
    k.box(s, y, z + offset, pitch * Math.hypot(1, 0.01), h, d, finish, 0, -Math.atan(0.01))
  run(-0.18, -0.057, 0.186, 0.072, plum)
  run(-0.18, -0.145, 0.031, 0.132, iron)
  for (let i = 1; i <= 8; i++) run(i * 1.1, -0.047 - i * 0.0195, 0.069, 0.066, iron)
  run(rearOffset, -2.13, 0.072, 0.095, iron)
  run(rearOffset, head + 0.105, 0.066, 0.092, iron)
  run(rearOffset, head, 0.15, 0.17, alloy)
  run(4.5, -0.35, 0.11, 0.25, plum)
  for (let j = 0; j < ribs; j++) {
    const x = from + ((j + 0.5) * pitch) / ribs
    k.box(x, -0.215, postR(x), 0.058, 0.245, 0.19, iron)
  }
}

function mast(k: Kit, s: number) {
  const r = postR(s),
    base = k.ground(s, r) - roof
  // Two narrow uprights joined over the roof, a socket at paving level
  // and two shallow chords under the cantilever.
  for (const side of [-1, 1]) {
    const x = s + side * 0.133
    k.box(x, (base + 3.04) / 2, r, 0.124, 3.14 - base, 0.19, plum)
    k.rod(x, 3.08, r, s, 3.3, r, 0.065, plum, 6)
    k.box(x, -0.212, r - 0.145, 0.055, 0.69, 0.114, iron)
  }
  k.box(s, base + 0.057, r, 0.47, 0.16, 0.34, iron)
  k.box(s, base + 0.26, r, 0.38, 0.43, 0.205, plum)
  k.box(s, 2.88, r, 0.432, 0.109, 0.22, iron)
  k.box(s, -0.485, r, 0.55, 0.106, 0.59, iron)
  for (const side of [-1, 1]) {
    k.box(s + side * 0.18, -0.374, r - 0.095, 0.103, 0.143, 9.07, iron)
    k.rod(s, 2.88, r, s, side > 0 ? -0.15 : 0, r + side * 4.24, 0.023, iron, 5)
    // Open web between the two chords, with splayed knees at the mast.
    k.box(s, -0.68, r + side * 0.465, 0.145, 0.118, 1.1, plum, -side * 0.605)
    for (let j = 0; j < 5; j++) {
      const offset = side * (0.46 + 0.871 * j)
      k.box(s, -0.246 - 0.01 * offset, r + offset, 0.41, 0.292, 0.062, plum, side * 0.52)
    }
  }
}

// The lower screens stop short of one another for an exit to the park
// behind each pair of benches. Measure each end down from the transom.
function rear(k: Kit, [a, b]: Vec2) {
  const low = (s: number) => k.ground(s, backR(s)) - roof + 0.064
  const point = (s: number, h: number): P3 => [s, h, backR(s)]
  const count = Math.round((b - a) / 1.17)
  for (let i = 0; i <= count; i++) {
    const s = a + (i * (b - a)) / count,
      h = low(s) - 0.135
    k.box(s, (head + h) / 2, backR(s), 0.065, head - h, 0.082, iron)
  }
  // Divide the glazing at its kick plate and safety strip, without
  // coplanar overlays. Only the top edge stays level along the stand.
  const band = (from: number, to: number | null, tint: string) =>
    sheet(
      k,
      [
        point(a, low(a) + from),
        point(a, to == null ? head : low(a) + to),
        point(b, to == null ? head : low(b) + to),
        point(b, low(b) + from),
      ],
      tint
    )
  band(0, 0.21, black)
  band(0.21, 0.872, pane)
  band(0.872, 0.914, yellow)
  band(0.914, null, pane)
  const mid = a + ((b - a) * 0.5) / count
  k.box(mid, low(mid) + 1.29, backR(mid), 0.52, 0.28, 0.026, yellow)
  k.box(mid, low(mid) + 1.32, backR(mid), 0.38, 0.043, 0.035, black)
}

// The 2020 view identifies stand 11. The neighbouring case has two
// coloured timetable panels. Leave service text and other stands blank.
function routeCase(k: Kit, first: boolean) {
  k.box(-0.27, 1.403, -0.039, 0.456, 0.541, 0.068, alloy)
  panel(k, -0.27, 1.403, -0.077, 0.41, 0.49, 'matte:#dedcd2')
  for (const [i, stripe] of ['enamel:#43748d', 'enamel:#9a433f'].entries()) {
    const y = 1.603 - i * 0.23
    panel(k, -0.27, y, -0.081, 0.41, 0.089, stripe)
    for (let j = 0; j < 3; j++) {
      const w = j === 2 ? 0.23 : 0.33
      panel(k, -0.085 - w / 2, y - 0.071 - j * 0.04, -0.081, w, 0.013, 'matte:#737a79')
    }
  }
  if (!first) return
  k.box(0.184, 1.407, -0.04, 0.296, 0.505, 0.065, 'matte:#e3e1d5')
  panel(k, 0.184, 1.609, -0.076, 0.296, 0.099, yellow)
  k.sign(0.184, 1.356, -0.081, 0.259, 0.269, '11', 'transparent', '#252626', Math.PI, {
    font: 'Arial,sans-serif',
    weight: 700,
    border: false,
    height: 1.08,
    pixelsPerMetre: 640,
  })
}

function endScreen(k: Kit) {
  const floor = k.ground(southScreen, postR(southScreen))
  rigid(k, floor, () =>
    k.at(southScreen, 0, postR(southScreen), 0, () => {
      k.box(0, 1.15, 0, 1.68, 1.98, 0.018, pane)
      for (const x of [-0.81, 0.81]) {
        k.box(x, 1.081, 0, 0.089, 2.252, 0.123, alloy)
        k.box(x, 0.1, 0, 0.12, 0.24, 0.14, iron)
      }
      k.box(0, 0.18, 0, 1.61, 0.112, 0.086, black)
      k.box(0, 0.94, 0, 1.61, 0.096, 0.048, alloy)
      k.box(0, 2.16, 0, 1.72, 0.121, 0.138, alloy)
      k.box(0, 1.42, 0, 0.92, 0.818, 0.093, iron)
      panel(k, 0, 1.42, -0.05, 0.841, 0.743, 'matte:#dcd9c8')
    })
  )
}

function boarding(k: Kit, centre: number, first: boolean) {
  // Short glazed windbreaks and open gates on the loading side.
  const s = centre - 1.15
  k.at(s, 0, postR(s), 0, () => {
    k.box(0, 1.14, 0, 2.63, 1.94, 0.016, pane)
    for (const x of [-1.3, 0, 1.3]) k.box(x, 1.04, 0, 0.072, 2.22, 0.09, iron)
    k.box(0, 0.16, 0, 2.66, 0.144, 0.073, black)
    k.box(0, 2.12, 0, 2.66, 0.115, 0.146, alloy)
    k.box(0, 0.842, 0, 2.66, 0.061, 0.021, yellow)
    // Keep the inlays flat against their cases while the feet follow the paving.
    rigid(k, k.ground(0, 0), () => {
      k.box(0.83, 1.407, 0, 0.336, 0.275, 0.025, yellow)
      panel(k, 0.83, 1.45, -0.015, 0.203, 0.043, black)
      k.box(-0.952, 1.407, 0, 0.146, 0.231, 0.025, 'matte:#d1cec2')
      routeCase(k, first)
    })
  })
  // Rail and feet stay behind the kerb. The opening between successive
  // rails is more than four metres, clear of each windbreak's return.
  const x = centre - 1.38
  k.at(x, 0, railR(x), 0, () => {
    for (const u of [-1, 1]) {
      k.cyl(u, 0.441, 0, 0.036, 0.046, 1.03, black, 7)
      k.cyl(u, 0.078, 0, 0.067, 0.083, 0.19, black, 7)
    }
    k.box(0, 0.93, 0, 2.1, 0.081, 0.072, black)
    k.box(0, 0.315, 0, 2.05, 0.042, 0.04, black)
  })
  k.at(centre, 0, seatR(centre), 0, () => {
    for (const u of [-0.74, 0.74]) {
      k.box(u, 0.193, 0, 0.076, 0.485, 0.376, black)
      k.box(u, 0.598, 0.189, 0.055, 0.455, 0.062, black)
    }
    for (const r of [-0.166, -0.01, 0.146]) k.box(0, 0.456, r, 2.02, 0.053, 0.137, 'enamel:#39383c')
    k.box(0, 0.699, 0.151, 2.02, 0.209, 0.054, black)
    k.box(0, 0.821, 0.15, 2.02, 0.037, 0.055, yellow)
  })
}

export default {
  *paint(k) {
    drummerCrowns(k)
    yield
    drummerApron(k)
    yield
    terrain(k, () => platform(k))
    yield
    for (const berth of drummerBerths) {
      parkedDecker(k, berth)
      yield
    }
    const [x, z] = at(0, 0)
    k.at(x, 0, z, yaw, () => endScreen(k))
    for (const s of masts) {
      rigid(k, roof, () =>
        k.at(x, 0, z, yaw, () => {
          mast(k, s)
          if (s < end) cover(k, s, s === masts[3])
        })
      )
      yield
    }
    for (const [i, s] of bays.entries()) {
      rigid(k, roof, () => k.at(x, 0, z, yaw, () => rear(k, screens[i])))
      terrain(k, () => k.at(x, 0, z, yaw, () => boarding(k, s, i === 0)))
      yield
    }
  },
} satisfies Place
