import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import {
  homesBack,
  homesFront,
  homesLong as long,
  porch,
  porches,
  porchLevel,
  rails,
  strip as bed,
  tread,
  treads,
} from '../regional/kingStreetNorthPlan'
import { box, curtains, door, hung, joinery, pierced, pipe, type Hole } from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { cover, strip } from '../regional/wallFrame'
import { elevation, mix, sheet, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// King Street Almshouses, 117 to 127 King Street, of the Knight and Mortlock
// charity. The middle gable bears the date 1880. Three pairs of homes share three
// stepped porches behind a railing.
// https://www.geograph.org.uk/photo/3917010 (11 January 2014, west porch)
// https://www.geograph.org.uk/photo/3951783 (19 February 2014)
// https://www.geograph.org.uk/photo/5277485 (1 October 2016, east porch)
// https://www.geograph.org.uk/photo/5277488 (1 October 2016, middle porch)
// https://www.geograph.org.uk/photo/5716587 (12 November 2017)
// https://www.geograph.org.uk/photo/7651110 (3 March 2023)
// https://www.geograph.org.uk/photo/7807644 (16 July 2023)
// Only the middle porch has inscription slabs. Their text is not legible in these
// views, and the back is an estimate.
const sides = [-1, 1],
  gault = 'stock:#d0c7b1',
  blue = 'stock:#6b7a98',
  soot = 'stock:#8b8478',
  capping = 'stock:#a49c8c',
  red = 'brick:#cf917a',
  stone = 'portland:#c9a878',
  slate = 'slate:#5f6061',
  black = 'enamel:#20211f'
const eaves = 3.6,
  ridge = 6.05,
  deep = 9 - bed,
  middle = deep / 2,
  rise = (ridge - eaves) / middle
/** Distance of the bars. Every hoop spans two gaps, so that neighbours cross. */
const pitch = 0.16

/** Hooped railing on a dwarf wall of dark brick with a rounded top. */
function railing(k: Kit, line: Vec2[], grade: (x: number) => number) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      flat = a[1] === b[1],
      foot = grade((a[0] + b[0]) / 2)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      k.box(0, foot + 0.05, 0, w + 0.2, 0.42, 0.22, blue)
      k.box(0, foot + 0.285, 0, w + 0.23, 0.07, 0.26, blue)
      const low = foot + 0.32,
        spring = foot + 0.72
      for (const y of [low + 0.05, low + 0.3]) k.box(0, y, 0, w, 0.02, 0.026, black)
      const n = Math.max(2, Math.round(w / pitch)),
        p = w / n
      for (let j = 0; j <= n; j++) {
        const x = -w / 2 + p * j
        k.box(x, (low + spring) / 2, 0, 0.013, spring - low, 0.013, black)
        if (j > n - 2) continue
        // A flat bar bent to a half circle over two gaps.
        const arc = (t: number, r: number): Point => [x + p - r * Math.cos(t), spring + r * Math.sin(t), 0]
        for (let m = 0; m < 8; m++) {
          const [s, t] = [(Math.PI * m) / 8, (Math.PI * (m + 1)) / 8]
          sheet(k, arc(s, p - 0.008), arc(t, p - 0.008), arc(t, p + 0.008), arc(s, p + 0.008), black)
        }
      }
      // Stouter posts at the paths.
      if (flat)
        for (const s of sides) {
          k.box(s * (w / 2), foot + 0.6, 0, 0.05, 0.62, 0.05, black)
          k.ball(s * (w / 2), foot + 0.93, 0, 0.035, 0.04, 0.035, black)
        }
    })
  }
}

/** Curved row of bricks on edge round (x, y), from one angle to another. */
function ring(
  k: Kit,
  [x, y, z]: Point,
  r: number,
  high: number,
  n: number,
  from: number,
  to: number,
  thick: number,
  paint: (i: number) => string
) {
  for (let i = 0; i < n; i++) {
    const t = from + ((to - from) * (i + 0.5)) / n,
      w = (2 * (r + high / 2) * Math.sin((to - from) / n / 2)) / 1
    k.box(
      x + (r + high / 2) * Math.sin(t),
      y + (r + high / 2) * Math.cos(t),
      z,
      w * 0.97,
      high,
      thick,
      paint(i),
      0,
      0,
      -t
    )
  }
}

/** Shoulders of the gable: half widths and their tops. */
const steps: [number, number, number][] = [
  [0.8, 1.42, 4.72],
  [0.3, 0.8, 5.3],
  [0, 0.3, 5.84],
]
function gable(k: Kit, x: number, floor: number, date: boolean) {
  const z = 0.1,
    spring = floor + 1.74,
    arch: Hole = {
      x,
      sill: floor - 0.4,
      w: 2 * porch.arch,
      h: spring - floor + 0.4 + porch.arch,
      arch: porch.arch - 0.002,
    }
  // One sheet with the steps cut out, on a body that stands up through the roof.
  const line: Vec2[] = [
    [x - 1.42, eaves - 0.35],
    [x + 1.42, eaves - 0.35],
    [x + 1.42, 4.5],
    [x + 0.8, 4.5],
    [x + 0.8, 5.08],
    [x + 0.3, 5.08],
    [x + 0.3, 5.62],
    [x - 0.3, 5.62],
    [x - 0.3, 5.08],
    [x - 0.8, 5.08],
    [x - 0.8, 4.5],
    [x - 1.42, 4.5],
  ]
  k.at(0, 0, z, 0, () => plate(k, line, [], gault))
  k.box(x, (4.5 + eaves - 0.35) / 2, z - 0.01 - porch.thick / 2, 2.84, 4.85 - eaves, porch.thick, gault)
  k.box(x, 4.79, z - 0.012 - porch.thick / 2, 1.6, 0.58, porch.thick, gault)
  k.box(x, 5.35, z - 0.014 - porch.thick / 2, 0.6, 0.54, porch.thick, gault)
  // Corbels under the kneelers.
  for (const s of sides)
    for (let i = 0; i < 3; i++)
      k.box(
        x + s * (1.3 - i * 0.07),
        eaves - 0.4 - i * 0.11,
        0.05 - i * 0.012,
        0.24 - i * 0.05,
        0.11,
        0.1,
        capping
      )
  for (const [a, b, top] of steps)
    for (const s of a ? sides : [1]) {
      const w = a ? b - a + 0.06 : 0.66,
        u = a ? x + s * ((a + b) / 2) : x
      // Dentils, a red course and a pitched capping.
      k.box(u, top - 0.2, z - porch.thick / 2, w, 0.05, porch.thick + 0.12, red)
      for (let i = 0; i < 5; i++)
        k.box(u + ((i - 2) * (w - 0.08)) / 4, top - 0.25, z + 0.04, 0.055, 0.07, 0.08, soot)
      k.box(u, top - 0.14, z - porch.thick / 2, w + 0.06, 0.08, porch.thick + 0.2, soot)
      const half = porch.thick / 2 + 0.12,
        [l, r] = [u - w / 2 - 0.03, u + w / 2 + 0.03],
        mid = z - porch.thick / 2
      for (const t of sides)
        sheet(
          k,
          [t > 0 ? l : r, top - 0.1, mid + t * half],
          [t > 0 ? r : l, top - 0.1, mid + t * half],
          [t > 0 ? r : l, top + 0.12, mid + t * 0.04],
          [t > 0 ? l : r, top + 0.12, mid + t * 0.04],
          capping
        )
      sheet(
        k,
        [l, top + 0.12, mid + 0.04],
        [r, top + 0.12, mid + 0.04],
        [r, top + 0.12, mid - 0.04],
        [l, top + 0.12, mid - 0.04],
        capping
      )
      for (const [e, t] of [
        [l, -1],
        [r, 1],
      ]) {
        const p: Point = [e, top - 0.1, mid - t * half],
          q: Point = [e, top - 0.1, mid + t * half]
        sheet(k, q, p, [e, top + 0.12, mid - t * 0.04], [e, top + 0.12, mid + t * 0.04], capping)
      }
    }
  // Stone tablet.
  k.box(x, 4.14, z + 0.012, 0.66, 0.54, 0.03, 'portland:#cdb0a0')
  if (date)
    k.sign(x, 4.14, z + 0.03, 0.62, 0.42, '1880', 'transparent', '#7d5f52', 0, {
      border: false,
      weight: 700,
      height: 0.8,
      pixelsPerMetre: 420,
    })
  else {
    // A carved device, too worn in the views to name.
    k.box(x, 4.16, z + 0.03, 0.26, 0.26, 0.014, 'portland:#b59484')
    k.box(x, 4.02, z + 0.03, 0.18, 0.18, 0.014, 'portland:#b59484', 0, 0, Math.PI / 4)
    k.box(x, 4.17, z + 0.04, 0.03, 0.22, 0.012, 'portland:#cdb0a0')
  }
  k.cyl(x + 0.92, 3.75, z + 0.01, 0.1, 0.1, 0.04, black, 12, Math.PI / 2)
  return arch
}

/** Voussoirs, hood mould and toothed quoins round the arch, and the lobby behind it. */
function lobby(k: Kit, x: number, floor: number, base: number) {
  const spring = floor + 1.74,
    R = porch.arch
  ring(k, [x, spring, 0.03], R, 0.27, 17, -Math.PI / 2, Math.PI / 2, 0.08, (i) =>
    i % 2 ? 'stock:#d9ccab' : 'stock:#cbbd9d'
  )
  ring(k, [x, spring, 0.06], R + 0.28, 0.08, 15, -Math.PI / 2, Math.PI / 2, 0.14, () => capping)
  ring(k, [x, spring - 0.05, 0.02], R + 0.52, 0.2, 11, -0.62, 0.62, 0.06, (i) =>
    i % 2 ? red : 'brick:#c07f69'
  )
  for (const s of sides) {
    k.box(x + s * (R + 0.32), spring - 0.05, 0.07, 0.13, 0.12, 0.16, capping)
    for (let i = 0, y = base; y < spring - 0.02; i++) {
      const top = Math.min(spring, y + 0.235),
        w = i % 2 ? 0.2 : 0.33
      k.box(x + s * (R + w / 2 - 0.004), (y + top) / 2, 0.012, w, top - y, 0.05, i % 3 ? blue : 'stock:#5e6c8a')
      y = top
    }
  }
  // Side walls, floor and ceiling of the lobby, wider than the arch.
  const L = porch.lobby,
    back = -porch.deep,
    head = floor + 2.5,
    inner = -0.24
  for (const s of sides) {
    // Each wall is painted in its own plane, so that the courses run level.
    const side = (u: number, near: number, far: number, high: number, tint: string) =>
      k.at(u, 0, (near + far) / 2, (-s * Math.PI) / 2, () => {
        const half = (near - far) / 2
        plate(
          k,
          [
            [-half, base],
            [half, base],
            [half, high],
            [-half, high],
          ],
          [],
          tint
        )
      })
    side(x + s * (R - 0.008), 0.01, inner, spring, blue)
    side(x + s * L, inner, back, head, 'stock:#8f8877')
    sheet(
      k,
      [x + s * R, base, inner],
      [x + s * L, base, inner],
      [x + s * L, head, inner],
      [x + s * R, head, inner],
      gault,
      0.5
    )
  }
  k.at(0, 0, inner, 0, () =>
    // The wall over the arch, seen from within.
    plate(
      k,
      [
        [x - R, spring],
        [x - R, head],
        [x + R, head],
        [x + R, spring],
        ...Array.from({ length: 7 }, (_, i): Vec2 => {
          const t = Math.PI / 2 - (Math.PI * (i + 1)) / 8
          return [x + R * Math.sin(t), spring + R * Math.cos(t)]
        }),
      ],
      [],
      'stock:#8f8877'
    )
  )
  k.box(x, head + 0.03, (inner + back) / 2, 2 * L, 0.06, inner - back, '#7d7a72')
  sheet(k, [x - L, base, back], [x + L, base, back], [x + L, head, back], [x - L, head, back], gault, 0.55)
  k.box(x, floor - 0.05, (back + 0.02) / 2, 2 * L, 0.1, -back, 'brick:#c88a76')
  // Two front doors side by side, in blue with white frames, as in 2023.
  for (const s of sides) {
    const u = x + s * 0.43
    door(k, u, floor - 0.08, 0.76, floor + 2.02, '#1b3462', { z: back + 0.08, frame: joinery })
    k.box(u, floor + 1.62, back + 0.12, 0.3, 0.42, 0.02, 'glass:#4b5560')
  }
}

/** Stack with a square foot, a grooved shaft and a corbelled head. */
function chimney(k: Kit, x: number, z: number) {
  k.box(x, 6.25, z, 0.98, 1.6, 0.98, gault)
  k.box(x, 7.08, z, 0.86, 0.1, 0.86, capping)
  k.cyl(x, 7.55, z, 0.44, 0.44, 0.95, gault, 8, 0, Math.PI / 8)
  for (let i = 0; i < 4; i++) k.at(x, 0, z, (i * Math.PI) / 2, () => k.box(0, 7.5, 0.4, 0.2, 0.86, 0.12, soot))
  for (const [y, w] of [
    [7.98, 0.94],
    [8.07, 1.04],
    [8.17, 1.14],
  ])
    k.box(x, y, z, w, 0.1, w, soot)
  k.box(x, 8.32, z, 0.98, 0.2, 0.98, soot)
  k.box(x, 8.45, z, 0.84, 0.08, 0.84, capping)
  for (const s of sides) k.cyl(x + s * 0.2, 8.7, z, 0.11, 0.14, 0.46, '#c2a178', 8)
}

export default {
  id: 'w136342051',
  name: 'King Street Almshouses',
  aliases: ['Knight and Mortlock Almshouses', 'King Street 117 to 127'],
  view: [608.6, -388.4, 607.6, -393.2, 2.9],
  wall: gault,
  roof: slate,
  mass(k, site) {
    const [a, b] = homesFront,
      [d, c] = homesBack,
      floor = k.scope === 'district' ? porchLevel - foundationLevel(site) : 0.3
    elevation(k, site, a, b, (w, base, grade) => {
      // Everything below stands behind the railing.
      k.at(0, 0, -bed, 0, () => {
        const windows = porches.flatMap((u) =>
          [-2.75, 2.75].map((s): Hole => ({ x: u + s, sill: 1.22, w: 1.12, h: 1.86 }))
        )
        const arches = porches.map((u, i) => gable(k, u, floor, i === 1))
        pierced(k, box(w, base, eaves), [...windows, ...arches], gault, 0.24)
        for (const u of porches) lobby(k, u, floor, base)
        for (const o of windows) {
          // Cream sashes with net curtains, in the views of 2017 and 2023.
          hung(k, o, 2, 1, { paint: '#ece3cd', sill: '#eceae2' })
          curtains(k, o)
          k.box(o.x, 1.06, 0.012, 1.3, 0.22, 0.03, blue)
        }
        // Yellow stone from each window to the porch, a dentil course and red bricks under the gutter.
        const parts = porches.flatMap((u): Vec2[] => [
          [u - 3.5, u - 1.42],
          [u + 1.42, u + 3.5],
        ])
        for (const [l, r] of parts) k.box((l + r) / 2, 3.2, 0.016, r - l, 0.24, 0.036, stone)
        const runs = [-w / 2, ...porches.flatMap((u) => [u - 1.42, u + 1.42]), w / 2]
        for (let i = 0; i < runs.length; i += 2) {
          const [l, r] = [runs[i], runs[i + 1]],
            m = (l + r) / 2
          k.box(m, 3.37, 0.02, r - l, 0.05, 0.05, red)
          const n = Math.round((r - l) / 0.2)
          for (let j = 0; j < n; j++) k.box(l + ((r - l) * (j + 0.5)) / n, 3.435, 0.045, 0.1, 0.075, 0.09, soot)
          k.box(m, 3.51, 0.05, r - l, 0.075, 0.12, capping)
          k.box(m, eaves - 0.02, 0.2, r - l, 0.1, 0.13, black)
        }
        // Band of engineering brick along the foot of the wall, open at the arches.
        let from = -w / 2
        for (const to of [...porches, w / 2 + porch.arch + 0.33]) {
          const end = to - porch.arch - 0.33
          k.box((from + end) / 2, (base + 0.94) / 2, 0.012, end - from, 0.94 - base, 0.03, blue)
          from = to + porch.arch + 0.33
        }
        // Slabs beside the middle porch.
        for (const s of sides) {
          k.box(s * 1.5, 2.36, 0.012, 0.76, 1.24, 0.03, '#77736a')
          k.box(s * 1.5, 2.36, 0.022, 0.68, 1.16, 0.03, 'matte:#3e4247')
          for (let i = 0; i < 9; i++)
            k.box(s * 1.5, 2.83 - i * 0.118, 0.0385, 0.5 - (i % 3) * 0.05, 0.022, 0.003, '#5b6066')
        }
        for (const s of sides) pipe(k, (s * w) / 6 - 0.2, 0.3, 3.5)
        for (const s of sides) pipe(k, s * (w / 2 - 0.25), 0.3, 3.5)
        // Roof in two slopes, broken only by the porch gables, with a short ridge behind each of these.
        const roof = coat(slate),
          drop = eaves + 0.02 - 0.26 * rise
        for (let i = 0; i < runs.length; i += 2)
          cover(
            k,
            [
              [runs[i], drop, 0.26],
              [runs[i + 1], drop, 0.26],
              [runs[i + 1], eaves + 0.02 + 0.2 * rise, -0.2],
              [runs[i], eaves + 0.02 + 0.2 * rise, -0.2],
            ],
            roof
          )
        for (const u of porches)
          for (const s of sides)
            cover(
              k,
              [
                [u + s * 1.36, 4.05, -0.2],
                [u + s * 1.36, 4.05, -(4.05 - eaves) / rise],
                [u, 5.1, -(5.1 - eaves) / rise],
                [u, 5.1, -0.2],
              ],
              roof
            )
        for (const x of [-w / 6, w / 6, w / 2 - 0.55]) chimney(k, x, -middle)
      })
      // Gravel, the tiled path with its steps, and the railing.
      for (const [l, r] of [
        [-w / 2, porches[0] - porch.path],
        [porches[0] + porch.path, porches[1] - porch.path],
        [porches[1] + porch.path, porches[2] - porch.path],
        [porches[2] + porch.path, w / 2],
      ])
        k.box((l + r) / 2, grade((l + r) / 2) + 0.05, -bed / 2 - 0.02, r - l, 0.3, bed - 0.06, 'matte:#5d574c')
      for (const u of porches) {
        const foot = grade(u),
          each = (floor - foot) / treads
        for (let i = 0; i < treads; i++) {
          const top = foot + each * (i + 1),
            front = i ? -tread * i : 0.06
          k.box(
            u,
            top - each / 2 - 0.12,
            (front - bed) / 2,
            2 * porch.path - 0.02,
            each + 0.24,
            bed + front,
            'brick:#a8705d'
          )
          k.box(u, top - 0.02, front - 0.02, 2 * porch.path - 0.01, 0.045, 0.06, 'brick:#bb8069')
        }
      }
      for (const line of rails) railing(k, line, grade)
    })
    // The rear wall, with plain windows.
    elevation(k, site, c, d, (w, base, grade) => {
      const windows = porches.flatMap((u) =>
          [-4.1, -1.5, 1.5, 4.1].map((s): Hole => ({ x: u + s, sill: 1.15, w: 0.9, h: 1.3 }))
        ),
        doors = porches.flatMap((u) => [-2.8, 2.8].map((s) => u + s))
      pierced(k, box(w, base, eaves), windows, gault)
      for (const o of windows) hung(k, o, 2, 1)
      for (const x of doors) door(k, x, grade(x), 0.85, grade(x) + 2.05, '#3c5168', { z: 0.02 })
      k.box(0, eaves - 0.02, 0.18, w, 0.1, 0.12, black)
    })
    // Both slopes in full, between the ends of the outline.
    const t = bed / Math.hypot(a[0] - d[0], a[1] - d[1]),
      line = (f: number, y: number, out = 0): [Point, Point] => {
        const [p, q] = [mix(a, d, f), mix(b, c, f)],
          [x, z] = [(-(b[1] - a[1]) * out) / long, ((b[0] - a[0]) * out) / long]
        return [
          [p[0] + x, y, p[1] + z],
          [q[0] + x, y, q[1] + z],
        ]
      },
      paint = coat(slate),
      top = line((1 + t) / 2, ridge + 0.02),
      front = line(t, eaves + 0.02 + 0.2 * rise, -0.2),
      back = line(1, eaves + 0.02 - 0.24 * rise, -0.24)
    cover(k, [...front, top[1], top[0]], paint)
    cover(k, [...back, top[1], top[0]], paint)
    strip(
      k,
      [top[0][0], ridge + 0.05, top[0][2]],
      [top[1][0], ridge + 0.05, top[1][2]],
      0.09,
      0.24,
      'slate:#7d7f84'
    )
    for (const [p, q, east] of [
      [b, c, true],
      [d, a, false],
    ] as const) {
      const from = east ? mix(p, q, t) : p,
        to = east ? q : mix(q, p, t)
      elevation(k, site, from, to, (w, base) =>
        plate(
          k,
          [
            [-w / 2, base],
            [w / 2, base],
            [w / 2, eaves],
            [0, ridge],
            [-w / 2, eaves],
          ],
          [],
          gault
        )
      )
    }
    return true
  },
} satisfies BuildingDetail
