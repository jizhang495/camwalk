import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { drum, wyngFits, wyngFrame, wyngId, wyngPlan } from '../regional/quaysideLanePlan'
import { dim, lining, pane, sides, zincDark } from '../regional/quaysideLaneParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Wyng Gardens, a hostel of Trinity Hall by Freeland Rees Roberts, built in 2016 and 2017:
// pale buff brick with a round corner under a lead dome, and slate mansards with zinc
// dormers along Thompson's Lane.
// https://www.geograph.org.uk/photo/5333092 (2 April 2017)
// https://www.geograph.org.uk/photo/7188602 (May 2022)
// https://www.geograph.org.uk/photo/6615540 (September 2020)
// Eaves, ridge and the line of the west front follow the 2022 lidar surface. The east and
// north sides have not been photographed. Their windows are estimates.
const brick = 'stock:#fffaea',
  strap = 'stock:#b98f78',
  stone = 'portland:#efe4cb',
  slate = 'slate:#a2a8ae',
  lead = 'metal:#6f7a86',
  white = '#eeece4',
  bronze = 'matte:#8a5b3c',
  dark = 'enamel:#2b2723'
const eaves = 8.75,
  kink = 11.2,
  ridge = 13,
  inset = 1.5,
  crown = 11.65
const { north, south, west, east, r: radius } = wyngPlan
const middle = (west + east) / 2
type Light = { x: number; sill: number; w: number; h: number; lights?: number }

/** White casement with a lower fixed light, in a brick reveal with stone head and sill. */
function casement(k: Kit, { x, sill, w, h, lights = 1 }: Light, z = -0.1) {
  k.box(x, sill + h / 2, z - 0.01, w, h, 0.02, 'glass:#46535f')
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.04), sill + h / 2, z + 0.03, 0.08, h, 0.07, white)
    k.box(x, sill + h / 2 + s * (h / 2 - 0.04), z + 0.03, w - 0.16, 0.08, 0.068, white)
  }
  for (let i = 1; i < lights; i++)
    k.box(x + (i / lights - 0.5) * w, sill + h / 2, z + 0.032, 0.09, h - 0.1, 0.07, white)
  k.box(x, sill + h * 0.28, z + 0.034, w - 0.1, 0.07, 0.066, white)
  k.box(x, sill - 0.05, 0.03, w + 0.14, 0.1, 0.14, stone)
  k.box(x, sill + h + 0.07, 0.006, w + 0.2, 0.14, 0.03, stone)
}
function brickWall(k: Kit, l: number, b: number, r: number, t: number, lights: Light[], z = 0) {
  plate(
    k,
    rect(l, b, r, t),
    lights.map((o) => rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h)),
    brick,
    z
  )
  k.at(0, 0, z, 0, () => {
    for (const o of lights) {
      lining(k, o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h, 0, -0.12, brick)
      casement(k, o)
    }
  })
}
const pair = (x: number, sill: number, h = 1.75): Light[] =>
  [-0.62, 0.62].map((d) => ({ x: x + d, sill, w: 0.72, h }))
const rows = [0.95, 3.7, 6.35]

/** Zinc dormer over the parapet. */
function dormer(k: Kit, x: number, w = 1.75) {
  const top = 10.75
  k.box(x, (eaves + top) / 2, -1.35, w, top - eaves, 1.9, zincDark)
  k.box(x, top + 0.03, -1.3, w + 0.16, 0.09, 2.05, 'metal:#565f67')
  k.box(x, 9.85, -0.39, w - 0.24, 1.3, 0.04, '#5d666d')
  for (const s of sides) {
    k.box(x + s * (w / 4 - 0.05), 9.85, -0.37, w / 2 - 0.26, 1.12, 0.03, 'glass:#46535f')
    for (const t of sides)
      k.box(x + s * (w / 4 - 0.05) + t * (w / 4 - 0.12), 9.85, -0.355, 0.05, 1.16, 0.05, '#7b848b')
  }
}

/** A flank that sweeps from the top of the drum down to the parapet. */
function sweep(k: Kit, dir: 1 | -1) {
  const flat = 0.5,
    run = 1.9,
    low = eaves + 0.2,
    line: Vec2[] = Array.from({ length: 9 }, (_, i) => {
      const a = (i / 8) * (Math.PI / 2)
      return [flat + run * (1 - Math.cos(a)), low + (crown - low) * (1 - Math.sin(a))]
    })
  const ring: Vec2[] = [[0, eaves], [flat + run, eaves], ...line.slice().reverse(), [0, crown]]
  for (const z of [0, -0.3])
    plate(
      k,
      ring.map(([x, y]): Vec2 => [dir * x, y]),
      [],
      brick,
      z
    )
  ;[[0, crown] as Vec2, ...line].slice(0, -1).forEach((a, i, all) => {
    const b = i + 1 < all.length ? all[i + 1] : line[8],
      [u, v] = [dir * (b[0] - a[0]), b[1] - a[1]]
    k.box(
      (dir * (a[0] + b[0])) / 2,
      (a[1] + b[1]) / 2 + 0.03,
      -0.15,
      Math.hypot(u, v) + 0.04,
      0.08,
      0.42,
      stone,
      0,
      0,
      Math.atan2(v, u)
    )
  })
}

const model: BuildingDetail = {
  id: wyngId,
  name: 'Wyng Gardens, Trinity Hall',
  view: [28.4, -622.5, 33.6, -635.2, 6.2],
  wall: brick,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    if (!wyngFits || p.length !== 18) return false
    const base = k.scope === 'building' ? -0.12 : -0.5,
      at = wyngFrame.map
    // The frame of the lane: X runs south along the front, -Z into the building.
    along(k, p[15], p[16], () => {
      const end = south - radius
      // West front: blocks that stand forward between recessed bays, each with paired windows.
      const cuts = [north, -7.6, -1.2, 5.2, 11.6, 18, end]
      cuts.slice(1).forEach((r, i) => {
        const l = cuts[i],
          out = i % 2 === 0 ? 0.42 : 0,
          x = (l + r) / 2,
          top = out ? 9.3 : eaves,
          wide = r - l > 5 ? 1.45 : 0
        k.at(0, 0, -west + out, 0, () => {
          const lights = rows.flatMap((sill) =>
            wide ? [...pair(x - wide, sill), ...pair(x + wide, sill)] : pair(x, sill)
          )
          brickWall(k, l, base, r, top, lights)
          k.box(x, 8.3, 0.012, r - l, 0.16, 0.04, stone)
          k.box(x, top + 0.05, -0.12, r - l + 0.06, 0.12, 0.42, out ? stone : lead)
          if (out) {
            for (const s of sides) {
              const e = x + (s * (r - l)) / 2
              along(k, s < 0 ? [e, -out - 0.9] : [e, 0], s < 0 ? [e, 0] : [e, -out - 0.9], (w) =>
                pane(k, 0, base, w, top, 0, brick)
              )
            }
            pane(k, l, eaves, r, top, -0.42, brick)
            k.box(x, eaves + 0.02, -0.7, r - l, 0.08, 0.8, lead)
          }
        })
        k.at(0, 0, -west, 0, () => {
          for (const s of wide ? sides : [0]) dormer(k, x + s * wide)
          k.cyl(r - 0.12, (eaves + base) / 2, 0.07, 0.05, 0.05, eaves - base - 0.2, dark, 7)
          k.box(r - 0.12, eaves - 0.3, 0.1, 0.24, 0.3, 0.2, dark)
        })
      })

      // Mansard and the low roof over it, with hips at both ends.
      const P = (x: number, y: number, d: number): Point => [x, y, -d]
      const [a, b, c, d] = [
        [north, west],
        [south, west],
        [south, east],
        [north, east],
      ]
      const n = [
        [north + inset, west + inset],
        [south - inset, west + inset],
        [south - inset, east - inset],
        [north + inset, east - inset],
      ]
      const [r0, r1] = [north + inset + 4.6, south - inset - 4.6]
      pitch(
        k,
        [P(a[0], eaves, a[1]), P(end + 0.4, eaves, b[1]), P(n[1][0], kink, n[1][1]), P(n[0][0], kink, n[0][1])],
        slate
      )
      pitch(
        k,
        [
          P(b[0], eaves, west + radius - 0.4),
          P(c[0], eaves, c[1]),
          P(n[2][0], kink, n[2][1]),
          P(n[1][0], kink, n[1][1]),
        ],
        slate
      )
      pitch(
        k,
        [P(c[0], eaves, c[1]), P(d[0], eaves, d[1]), P(n[3][0], kink, n[3][1]), P(n[2][0], kink, n[2][1])],
        slate
      )
      pitch(
        k,
        [P(d[0], eaves, d[1]), P(a[0], eaves, a[1]), P(n[0][0], kink, n[0][1]), P(n[3][0], kink, n[3][1])],
        slate
      )
      pitch(
        k,
        [P(n[0][0], kink, n[0][1]), P(n[1][0], kink, n[1][1]), P(r1, ridge, middle), P(r0, ridge, middle)],
        slate
      )
      pitch(
        k,
        [P(n[2][0], kink, n[2][1]), P(n[3][0], kink, n[3][1]), P(r0, ridge, middle), P(r1, ridge, middle)],
        slate
      )
      pitch(k, [P(n[1][0], kink, n[1][1]), P(n[2][0], kink, n[2][1]), P(r1, ridge, middle)], slate)
      pitch(k, [P(n[3][0], kink, n[3][1]), P(n[0][0], kink, n[0][1]), P(r0, ridge, middle)], slate)
      k.box((r0 + r1) / 2, ridge + 0.03, -middle, r1 - r0, 0.12, 0.3, lead)
      for (const x of [-4, 9]) k.box(x, ridge + 0.4, -middle - 1.5, 1.1, 1.8, 0.8, brick)

      // Round corner: a glazed ground floor, two storeys of brick and a third over a string.
      const steps = 12
      for (let i = 0; i < steps; i++) {
        const [u, v] = drum(i / steps),
          [e, f] = drum((i + 1) / steps),
          s = (i * Math.PI * radius) / 2 / steps
        along(k, [u, -v], [e, -f], (w) => {
          const course = (l: number, b: number, r: number, t: number, z = 0, tint = brick) => {
            k.tri([l, b, z], [r, b, z], [r, t, z], tint, [
              [s + l, b],
              [s + r, b],
              [s + r, t],
            ])
            k.tri([l, b, z], [r, t, z], [l, t, z], tint, [
              [s + l, b],
              [s + r, t],
              [s + l, t],
            ])
          }
          // Windows take one to three of the facets.
          const near = [[2], [7, 8, 9]].find((g) => g.includes(i)),
            far = [[1], [6, 7], [10, 11]].find((g) => g.includes(i))
          const holes: [number, number, number[]][] = [
            ...(near
              ? ([
                  [3.95, 5.45, near],
                  [6.65, 8.05, near],
                ] as [number, number, number[]][])
              : []),
            ...(far ? ([[9.35, 10.95, far]] as [number, number, number[]][]) : []),
          ]
          let y = 3.35
          for (const [b, t, group] of [...holes, [crown, crown, []] as [number, number, number[]]]) {
            course(0, y, w, b)
            if (t > b) {
              k.box(w / 2, (b + t) / 2, -0.1, w + 0.04, t - b, 0.02, 'glass:#46535f')
              for (const h of [b + 0.04, b + (t - b) * 0.3, t - 0.04])
                k.box(w / 2, h, -0.065, w + 0.03, 0.08, 0.06, white)
              k.box(w / 2, b - 0.05, 0.02, w + 0.04, 0.1, 0.16, stone)
              k.box(w / 2, t + 0.07, 0.006, w + 0.04, 0.14, 0.03, stone)
              // Frames at the edges of each window and between its lights.
              for (const x of [0.03, w - 0.03]) k.box(x, (b + t) / 2, -0.062, 0.06, t - b, 0.08, white)
              if (group[0] === i) k.box(0.01, (b + t) / 2, -0.05, 0.02, t - b, 0.1, brick)
              if (group[group.length - 1] === i) k.box(w - 0.01, (b + t) / 2, -0.05, 0.02, t - b, 0.1, brick)
            }
            y = t
          }
          if (i === 4) {
            // Dark brick strip behind the sculpture.
            k.box(w / 2, (2.9 + crown) / 2, 0.012, 0.3, crown - 2.9, 0.05, strap)
          }
          k.box(w / 2, eaves + 0.12, 0.06, w + 0.05, 0.12, 0.22, lead)
          k.box(w / 2, 8.15, 0.012, w + 0.02, 0.14, 0.03, stone)
          k.box(w / 2, crown + 0.04, -0.08, w + 0.06, 0.1, 0.36, lead)
          // Finned band and a pale rounded slab over the glass.
          k.box(w / 2, 3.12, -0.16, w + 0.06, 0.52, 0.1, dark)
          for (let j = 0; j < 3; j++) k.box(((j + 0.5) * w) / 3, 3.12, -0.06, 0.05, 0.48, 0.1, '#4a3a2e')
          k.cyl(w / 2, 2.72, 0.06, 0.17, 0.17, w + 0.05, stone, 10, 0, 0, Math.PI / 2)
          k.box(w / 2, 2.72, -0.3, w, 0.3, 0.7, stone)
          k.at(0, 0, -0.5, 0, () => {
            k.box(w / 2, 1.25, 0, w * 0.86, 2.7, 0.03, dim)
            k.box(0.03, 1.25, 0.03, 0.07, 2.7, 0.09, dark)
            k.box(w / 2, 0.02, 0.03, w, 0.3, 0.09, dark)
          })
          // Brick closes both ends of the glass.
          if (i === 0) along(k, [0, 0], [0, -0.6], (n) => pane(k, 0, base, n, 3.4, 0, brick))
          if (i === steps - 1) along(k, [w, -0.6], [w, 0], (n) => pane(k, 0, base, n, 3.4, 0, brick))
          if (i % 4 === 0) k.cyl(0, 1.2, -0.12, 0.11, 0.11, 2.9, stone, 12)
        })
      }
      // The drum closes behind its roof line.
      const [cx, cd] = [south - radius, west + radius]
      for (let i = 12; i < 48; i += 3) {
        const [u, v] = drum(i / 12),
          [e, f] = drum((i + 3) / 12)
        along(k, [u, -v], [e, -f], (w) => pane(k, 0, eaves, w, crown, 0, brick))
      }
      k.cyl(cx, crown + 0.02, -cd, radius - 0.02, radius - 0.02, 0.08, lead, 32)
      // Lead dome with rolls and a round cap.
      const D = 1.75,
        foot = crown + 0.5,
        rise = 0.98
      k.cyl(cx, crown + 0.27, -cd, D + 0.12, D + 0.12, 0.5, lead, 24)
      for (let j = 0; j < 5; j++) {
        const [t0, t1] = [(j / 5) * 1.25, ((j + 1) / 5) * 1.25]
        k.cyl(
          cx,
          foot + D * rise * (Math.sin(t0) + Math.sin(t1)) * 0.5,
          -cd,
          D * Math.cos(t1),
          D * Math.cos(t0),
          D * rise * (Math.sin(t1) - Math.sin(t0)) + 0.01,
          lead,
          20
        )
      }
      for (let i = 0; i < 10; i++) {
        const q = (i * Math.PI) / 5
        for (let j = 0; j < 4; j++) {
          const f = (t: number): Point => [
            cx + (D + 0.02) * Math.cos(t) * Math.cos(q),
            foot + 0.01 + D * rise * Math.sin(t),
            -cd + (D + 0.02) * Math.cos(t) * Math.sin(q),
          ]
          const [g, h] = [f((j / 4) * 1.25), f(((j + 1) / 4) * 1.25)]
          k.rod(...g, ...h, 0.025, '#8a94a0', 5)
        }
      }
      const cap = foot + D * rise * 0.95
      k.cyl(cx, cap + 0.14, -cd, 0.34, 0.42, 0.34, lead, 14)
      k.cyl(cx, cap + 0.36, -cd, 0.6, 0.6, 0.14, '#5b6570', 18)
      k.cyl(cx, cap + 0.47, -cd, 0.42, 0.56, 0.1, lead, 18)
      // Flanks that sweep down from the drum to the parapets.
      k.at(end, 0, -west, 0, () => sweep(k, -1))
      along(k, [south, -(west + radius)], [south, -east], (w) => {
        const lights = [...pair(2.8, 6.35), ...pair(6, 6.35), { x: 8.9, sill: 6.35, w: 0.72, h: 1.75 }]
        brickWall(k, 0, base, w, eaves, lights)
        k.box(w / 2, 8.3, 0.012, w, 0.16, 0.04, stone)
        k.box(w / 2, eaves + 0.05, -0.1, w, 0.12, 0.36, lead)
        sweep(k, 1)
        for (const x of [4.3, 7.6]) dormer(k, x)
        k.cyl(1.9, (eaves + 4) / 2, 0.07, 0.05, 0.05, eaves - 4, dark, 7)
      })
      // Woven bronze drums climb the strip from the glass to the second floor.
      const spot = drum(4.5 / 12, radius + 0.42),
        turn = (4.5 / 12) * (Math.PI / 2)
      k.at(spot[0], 0, -spot[1], turn, () => {
        for (const [x, y, z, rz, rx, r, h] of [
          [-0.12, 4.35, 0, 0.9, 0.5, 0.3, 0.62],
          [-0.42, 4.95, 0.1, 0.35, 0.9, 0.38, 0.6],
          [-0.12, 5.75, 0.12, -0.5, 1.2, 0.44, 0.55],
          [0.36, 6.35, 0.12, 0.15, 1, 0.46, 0.62],
          [0.3, 7.15, 0.02, 1.1, 0.4, 0.36, 0.6],
        ]) {
          k.at(x, y, z, 0, () => {
            k.cyl(0, 0, 0, r, r * 0.9, h, bronze, 12, rx, 0, rz)
            k.cyl(0, 0, 0, r * 0.8, r * 0.72, h + 0.02, '#3a251a', 12, rx, 0, rz)
            for (const t of [-0.4, 0, 0.4])
              k.cyl(
                -Math.sin(rz) * t * h,
                Math.cos(rz) * Math.cos(rx) * t * h,
                Math.sin(rx) * t * h,
                r + 0.025,
                r + 0.025,
                0.05,
                '#a87449',
                12,
                rx,
                0,
                rz
              )
          })
        }
        k.rod(0, 3.4, -0.34, 0, 7.7, -0.34, 0.05, bronze, 6)
      })

      // East side with its two lower outshots, and the north end.
      along(k, [south, -east], [north, -east], (w) => {
        const xs = [3.6, 8.9, 17.5, 23, 28.5, 34, 39.5]
        brickWall(
          k,
          0,
          base,
          w,
          eaves,
          xs.flatMap((x) => rows.flatMap((sill) => (x < 8 && sill < 3 ? [] : pair(x, sill))))
        )
        k.box(w / 2, 8.3, 0.012, w, 0.16, 0.04, stone)
        k.box(w / 2, eaves + 0.05, -0.1, w, 0.12, 0.36, lead)
        for (const x of [5, 14, 20, 26, 32, 38]) dormer(k, x)
      })
      along(k, [north, -east], [north, -west], (w) => {
        brickWall(
          k,
          0,
          base,
          w,
          eaves,
          [3.2, 9.8].flatMap((x) => rows.flatMap((sill) => pair(x, sill)))
        )
        k.box(w / 2, 8.3, 0.012, w, 0.16, 0.04, stone)
        k.box(w / 2, eaves + 0.05, -0.1, w, 0.12, 0.36, lead)
      })
      const block = (l: number, r: number, to: number, high: number) => {
        const ring: Vec2[] = [
          [r, -east],
          [r, -to],
          [l, -to],
          [l, -east],
        ]
        for (let i = 0; i < 3; i++)
          along(k, ring[i], ring[i + 1], (w) =>
            brickWall(k, 0, base, w, high, w > 3 ? [{ x: w / 2, sill: 0.95, w: 1.5, h: 1.5, lights: 2 }] : [])
          )
        k.box((l + r) / 2, high + 0.04, -(east + to) / 2, r - l + 0.12, 0.14, to - east + 0.12, lead)
      }
      block(21.68, 28, 19.24, 3.2)
      block(14.07, 18.13, 16.76, 9.1)
    })
    if (k.scope === 'building') return true
    // Planted bed behind a low wall along the lane, and paving round the open corner.
    terrain(k, () => {
      const line: Vec2[] = [
        [wyngPlan.bed, west - 0.1],
        [wyngPlan.bed, 0.16],
        [0, 0.16],
        [north, 0.1],
      ].map((q) => at(q as Vec2))
      for (let i = 0; i + 1 < line.length; i++)
        along(k, line[i + 1], line[i], (w) => {
          for (let j = 0; j < Math.ceil(w / 4); j++) {
            const n = Math.ceil(w / 4),
              x = ((j + 0.5) * w) / n
            k.box(x, 0.24, 0, w / n + 0.02, 0.6, 0.24, brick)
            k.box(x, 0.57, 0, w / n + 0.02, 0.08, 0.32, stone)
          }
        })
      const strip = (l: number, r: number, near: number, far: number, y: number, tint: string) =>
        k.convexGround([at([l, near]), at([r, near]), at([r, far]), at([l, far])], y, tint)
      for (let s = north; s < wyngPlan.bed - 0.1; s += 6)
        strip(s, Math.min(s + 6, wyngPlan.bed), 0.2, west, 0.34, '#5b4b3a')
      k.convexGround(
        [
          at([wyngPlan.bed, -0.02]),
          at([26.6, 0.1]),
          at([28.4, 1.3]),
          at([29, 3.7]),
          at([28.9, 6]),
          at([wyngPlan.bed, west + 1]),
        ],
        0.025,
        'flags:#cfc6b3'
      )
    })
    const greens = [foliage('#4f6b3a'), foliage('#5f7d45'), foliage('#73874a')]
    for (let i = 0; i < 17; i++) {
      const [x, z] = at([north + 1.1 + i * 2.06, 0.95 + (i % 3) * 0.12])
      leafyShrub(k, [x, 0.26, z], 1.15 + (i % 4) * 0.12, 0.75 + ((i * 7) % 5) * 0.2, greens[i % 3], {
        seed: i,
        sides: 5,
        cards: 28,
      })
    }
    return true
  },
}
export default model
