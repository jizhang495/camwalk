import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { guard } from '../regional/bridgeLaneParts'
import { felt, flags, gault, iron, lead, rainpipe, sashIn, shell, white } from '../regional/johnsRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 67 Bridge Street with the last two bays of No. 68: the carriage arch with its
// round iron gates, the blue door, and the blue and white gallery front with
// two hipped dormers.
// https://historicengland.org.uk/listing/the-list/list-entry/1068753
// https://commons.wikimedia.org/wiki/File:67_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://commons.wikimedia.org/wiki/File:68_Bridge_Street,_Cambridge.jpg (14 August 2022)
const red = 'brick:#eebfaa',
  blue = 'enamel:#5199e0',
  blueDeep = 'enamel:#478dd3',
  render = 'matte:#ece6dc',
  tile = 'slate:#b89c86',
  green = 'enamel:#2f5446'
const sides = [-1, 1],
  at = (s: number, h: number, d: number): Point => [s, h, -d]

/** Stone surround of a first-floor window over the red brick. */
function dressed(k: Kit, o: Hole, stone: string) {
  const { x, sill, w, h, arch = 0 } = o,
    outer = { x, sill: sill - 0.02, w: w + 0.38, h: h + 0.22, arch: arch ? arch + 0.05 : 0 }
  plate(k, outline(outer), [outline(o)], stone, 0.045)
  const ring = outline(outer)
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    k.tri([c, d, 0.045], [a, b, 0.045], [a, b, 0], stone)
    k.tri([c, d, 0.045], [a, b, 0], [c, d, 0], stone)
  })
  k.box(x, sill - 0.07, 0.07, w + 0.5, 0.12, 0.2, stone)
  sashWindow(k, x, sill + (h - arch) / 2, -0.115, w, h - arch, 1, '#ece9df')
  if (arch) plate(k, outline({ x, sill: sill + h - arch - 0.02, w, h: arch + 0.02, arch }), [], white, -0.07)
  guard(k, x, sill, w - 0.02, 0.42, 0.2)
}

/** The gates: rings of flat iron about one centre, cut to the opening. */
function roundGates(k: Kit, x: number, w: number, foot: number, high: number, z: number) {
  const c = foot + 1.12,
    [l, r, b, t] = [-w / 2 + 0.05, w / 2 - 0.05, foot + 0.1, high - 0.05]
  for (let q = 0.2; q < 2; q += 0.118) {
    const n = Math.max(12, Math.round(q * 26))
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * 2 * Math.PI,
        [u, v] = [q * Math.cos(a), c + q * Math.sin(a)]
      if (u < l || u > r || v < b || v > t) continue
      k.box(x + u, v, z, (2 * Math.PI * q) / n + 0.012, 0.018, 0.03, green, 0, 0, a + Math.PI / 2)
    }
  }
  k.cyl(x, c, z, 0.14, 0.14, 0.05, green, 16, Math.PI / 2)
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.03), (foot + high) / 2, z, 0.07, high - foot, 0.07, green)
    k.box(x + s * 0.025, (foot + 0.06 + 2.42) / 2, z - 0.005, 0.03, 2.36 - foot, 0.05, green)
  }
  for (const y of [foot + 0.09, high - 0.03, foot + 2.36]) k.box(x, y, z - 0.004, w - 0.08, 0.05, 0.05, green)
  k.box(x, c, z + 0.03, w - 0.1, 0.022, 0.022, green)
}

const model: BuildingDetail = {
  id: 'w1288738599',
  name: '67 Bridge Street',
  aliases: ['The Hockney Gallery'],
  view: [88.8, -470.3, 84.4, -466.5, 3.6],
  wall: render,
  roof: tile,
  eaves: 6.6,
  roofRise: 3.2,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 9) return false
    const e = shell(k, site, 6),
      { a, b, w, foot, low } = e,
      { local } = e.frame,
      gate = shell(k, site, 5),
      q = p.map(local),
      joint = 3.3,
      gutter = 6.55,
      ridge = 9.8
    flags(k, a, b, 2.4)
    flags(k, p[5], p[6], 2.4)
    k.at(0, e.street, 0, 0, () => {
      // Carriage arch of No. 68.
      along(k, p[5], p[6], (run) => {
        const g = gate.foot(run / 2) + gate.street - e.street,
          hole = { x: 1.27, sill: g - 0.02, w: 1.8, h: 2.98 - g },
          light = { x: 1.27, sill: 4.02, w: 0.98, h: 1.62 }
        pierced(k, rect(0, low, run, gutter), [hole, light], red, 0.12)
        dressed(k, light, 'stone:#f1dfb9')
        for (const s of sides) k.box(1.27 + s * 1.0, (g + 3.2) / 2, 0.03, 0.2, 3.2 - g, 0.12, white)
        k.box(1.27, 3.08, 0.03, 1.82, 0.22, 0.119, white)
        k.box(1.27, 3.22, 0.05, 2.28, 0.05, 0.18, white)
        roundGates(k, 1.27, 1.78, g + 0.03, 2.92, -0.13)
        // The passage behind them.
        const deep = 3.4
        k.box(1.27, g - 0.03, -deep / 2 - 0.05, 2.0, 0.04, deep, '#45423d')
        k.box(1.27, 3.02, -deep / 2 - 0.12, 2.0, 0.04, deep, '#3f3c38')
        for (const s of sides) k.box(1.27 + s * 0.94, 1.5, -deep / 2 - 0.13, 0.06, 3.1, deep, 'brick:#8a5747')
        k.box(1.27, 1.5, -deep - 0.1, 1.9, 3.1, 0.05, '#6a6f71')
        k.box(1.27, 1.2, -deep - 0.06, 1.5, 2.2, 0.04, '#40392f')
        k.box(0.085, 0.24 + g, 0.02, 0.17, 0.46, 0.06, '#4b4744')
      })
      along(k, a, b, () => {
        // Red brick bay, blue below, with the door between side lights.
        const light = { x: 1.72, sill: 4.02, w: 1.06, h: 1.68, arch: 0.17 }
        pierced(k, rect(0, 3.1, joint, gutter), [light], red, 0.12)
        dressed(k, light, 'stone:#d6cdb9')
        const g = foot(1.8),
          x = 1.8
        pierced(k, rect(0, low, joint, 3.12), [{ x, sill: g - 0.02, w: 1.56, h: 2.7 - g }], blue, 0.2)
        for (const s of sides) k.box(x + s * 0.93, (g + 2.86) / 2, 0.03, 0.2, 2.86 - g, 0.1, white)
        k.box(x, 2.78, 0.03, 1.68, 0.18, 0.099, white)
        for (const s of sides) k.box(x + s * 1.05, (g + 2.9) / 2, 0.05, 0.05, 2.92 - g, 0.12, white)
        k.box(x, 2.9, 0.05, 2.14, 0.05, 0.12, white)
        k.box(x, g + 0.07, 0.1, 1.9, 0.16, 0.46, 'stone:#ddd4c2')
        k.box(x, 1.4, -0.22, 1.6, 2.9, 0.04, white)
        k.box(x, g + 1.17, -0.17, 0.92, 2.04, 0.06, blue)
        for (const s of sides) {
          for (const [l, h] of [
            [0.28, 0.62],
            [1.06, 0.62],
            [1.8, 0.3],
          ])
            k.box(x + s * 0.21, g + 0.22 + l + h / 2 - 0.12, -0.133, 0.29, h, 0.024, blueDeep)
          k.box(x + s * 0.63, g + 1.52, -0.19, 0.2, 1.26, 0.03, 'glass:#3a444c')
          k.box(x + s * 0.63, g + 0.52, -0.185, 0.2, 0.55, 0.03, white)
          for (const t of sides) k.box(x + s * 0.63 + t * 0.125, g + 1.2, -0.17, 0.05, 2.2, 0.07, white)
          k.box(x + s * 0.63, g + 2.42, -0.19, 0.2, 0.18, 0.03, 'glass:#3a444c')
        }
        k.box(x, g + 2.42, -0.19, 0.92, 0.18, 0.03, 'glass:#3a444c')
        k.box(x, g + 2.26, -0.16, 1.5, 0.07, 0.08, white)
        k.ball(x, g + 1.12, -0.11, 0.035, 0.035, 0.03, 'metal:#c9ccca')
        k.box(x, g + 0.95, -0.13, 0.05, 0.05, 0.03, 'metal:#b9945b')
        // Iron ties of the old wall.
        for (const y of [4.25, 5.0, 5.75])
          for (const [u, v, m, n] of [
            [-0.09, 0.22, 0.02, 0.22],
            [0.02, 0.22, 0.02, -0.2],
            [0.02, -0.2, 0.12, -0.24],
          ])
            k.rod(0.42 + u, y + v, 0.03, 0.42 + m, y + n, 0.03, 0.024, iron, 6)
        k.box(joint / 2, 3.16, 0.05, joint, 0.09, 0.16, white)
        k.box(joint / 2, 3.22, 0.07, joint, 0.04, 0.2, white)

        // No. 67: blue ground floor with shutters.
        const mid = (joint + w) / 2,
          wide = w - joint
        plate(k, rect(joint, low, w, 3.2), [], blue)
        k.box(mid, (low + foot(mid) + 0.24) / 2, 0.02, wide, foot(mid) + 0.24 - low, 0.06, blue)
        for (const c of [4.9, 7.95]) {
          const y = 1.88
          sashWindow(k, c, y, 0.006, 1.12, 1.94, 3, '#efede6')
          for (const s of sides) {
            k.box(c + s * 0.59, y, 0.03, 0.07, 2.04, 0.08, white)
            k.box(c, y + s * 1.0, 0.03, 1.12, 0.07, 0.079, white)
          }
          k.box(c, 0.8, 0.09, 1.5, 0.1, 0.24, blue)
          for (const s of sides) {
            const u = c + s * 0.95
            k.box(u, y, 0.05, 0.62, 2.0, 0.05, blue)
            for (const [m, h] of [
              [y + 0.72, 0.46],
              [y - 0.28, 1.3],
            ]) {
              k.box(u, m, 0.078, 0.5, h, 0.012, blueDeep)
              k.box(u, m, 0.084, 0.44, h - 0.06, 0.012, blue)
            }
            // Star cut in the leaf.
            for (let i = 0; i < 3; i++)
              k.box(u, y + 0.72, 0.092, 0.018, 0.17, 0.006, '#12243a', 0, 0, (i * Math.PI) / 3)
            k.box(u + s * 0.34, y - 0.1, 0.05, 0.08, 0.025, 0.03, blue)
          }
        }
        const style = {
          border: false,
          weight: 500,
          height: 0.86,
          pixelsPerMetre: 360,
          font: 'Arial,sans-serif',
        }
        k.sign(6.42, 3.045, 0.014, 3.1, 0.17, 'THE  HOCKNEY  GALLERY', 'transparent', '#27323d', 0, {
          ...style,
          tracking: 0.12,
        })
        k.sign(w - 0.5, 3.03, 0.014, 0.32, 0.2, '67', 'transparent', '#27323d', 0, style)
        // White cornice, white wall and one wide sash with narrow side panes.
        k.box(mid, 3.2, 0.05, wide, 0.07, 0.14, white)
        k.box(mid, 3.26, 0.08, wide, 0.05, 0.2, white)
        plate(k, rect(joint, 3.2, w, gutter), [], render)
        const c = 6.4,
          y = 4.92
        sashWindow(k, c, y, 0.006, 1.56, 1.7, 1, '#efede6')
        for (const s of sides) {
          k.box(c + s * 0.6, y, 0.045, 0.026, 1.6, 0.03, '#efede6')
          k.box(c, y + s * 0.42, 0.045, 1.46, 0.026, 0.03, '#efede6')
        }
        k.box(c, y, 0.045, 0.028, 1.6, 0.03, '#efede6')
        for (const [t, z, d] of [
          [0.1, 0.03, 0.12],
          [0.2, 0.02, 0.09],
          [0.27, 0.04, 0.13],
        ]) {
          for (const s of sides) k.box(c + s * (0.75 + t), y, z, 0.09, 1.7 + 2 * t, d, white)
          k.box(c, y + 0.83 + t, z, 1.5 + 2 * t, 0.09, d - 0.001, white)
        }
        k.box(c, y - 0.94, 0.09, 2.3, 0.13, 0.26, white)
        // Its white flower guard.
        for (const h of [4.14, 4.36]) k.box(c, h, 0.25, 1.86, 0.02, 0.02, white)
        k.rod(c - 1.04, 4.5, 0.25, c + 1.04, 4.5, 0.25, 0.013, white, 6)
        for (let i = 0; i <= 25; i++) k.box(c - 0.9 + i * 0.072, 4.35, 0.25, 0.014, 0.44, 0.014, white)
        for (const s of sides) k.box(c + s * 0.93, 4.14, 0.14, 0.02, 0.02, 0.22, white)
        k.box(mid, 6.08, 0.03, wide, 0.07, 0.07, white)
        k.box(mid, 6.24, 0.05, wide, 0.24, 0.12, white)
        k.box(mid, 6.38, 0.12, wide, 0.09, 0.26, white)
        rainpipe(k, joint - 0.04, foot(joint), 6.4, iron, 0.12)
        k.box(joint - 0.04, 6.22, 0.13, 0.26, 0.2, 0.2, iron)
        k.box(w - 0.12, 3.08, 0.02, 0.18, 0.12, 0.04, blueDeep)

        // Two dormers with tiled hips.
        for (const s of [5.2, 7.35]) dormer(k, s)
      })
      // Dentil course and gutter over both red bays, gutter over the white one.
      for (const [m, n, brick] of [
        [p[5], p[6], true],
        [a, e.frame.map([joint, 0]), true],
        [e.frame.map([joint, 0]), b, false],
      ] as [Vec2, Vec2, boolean][])
        along(k, m, n, (run) => {
          k.box(run / 2, gutter - 0.02, 0.18, run, 0.05, 0.38, '#2b2826')
          k.box(run / 2, gutter + 0.06, 0.33, run, 0.13, 0.12, iron)
          if (!brick) return
          k.box(run / 2, gutter - 0.42, 0.03, run, 0.075, 0.09, red)
          for (let s = 0.08; s < run - 0.04; s += 0.225) k.box(s, gutter - 0.33, 0.06, 0.11, 0.11, 0.14, red)
          k.box(run / 2, gutter - 0.2, 0.06, run, 0.15, 0.16, red)
        })

      // Roofs, in metres along the front of No. 67 and behind it.
      const over = 0.32,
        edge = (i: number, j: number, d: number): number =>
          q[i][0] + ((q[j][0] - q[i][0]) * (d - q[i][1])) / (q[j][1] - q[i][1]),
        [L, R] = [(d: number) => edge(5, 4, d), (d: number) => edge(7, 8, d)],
        back = (d: number) => ridge - 1.03 * (d - 3.8)
      along(k, a, b, () => {
        const base = gutter + 0.02
        pitch(
          k,
          [
            at(q[5][0] + 0.03, base, q[5][1] - over),
            at(0, base, -over),
            at(0, ridge, 3.8),
            at(L(3.8), ridge, 3.8),
          ],
          tile
        )
        pitch(k, [at(0, base, -over), at(w, base, -over), at(R(3.8), ridge, 3.8), at(0, ridge, 3.8)], tile)
        k.box((L(3.8) + R(3.8)) / 2, ridge + 0.03, -3.8, R(3.8) - L(3.8), 0.12, 0.24, 'slate:#a98d77')
        pitch(
          k,
          [
            at(-0.23, ridge, 3.8),
            at(L(3.8), ridge, 3.8),
            at(L(6.4), back(6.4), 6.4),
            at(-0.23, back(6.4), 6.4),
          ],
          tile
        )
        pitch(
          k,
          [at(-0.23, ridge, 3.8), at(-0.23, back(5.25), 5.25), at(2.8, back(5.25), 5.25), at(2.8, ridge, 3.8)],
          tile
        )
        pitch(
          k,
          [at(2.8, ridge, 3.8), at(2.8, back(7.9), 7.9), at(R(7.9), back(7.9), 7.9), at(R(3.8), ridge, 3.8)],
          tile
        )
        // Lower range behind, with its ridge running back.
        const [f, r0, r1, l0, l1] = [5.0, R(5), q[8][0], q[1][0], q[0][0]]
        pitch(
          k,
          [
            at(6.6, 8, f),
            at(l0 - 0.1, 5.55, f),
            at(l1 - 0.1, 5.55, q[0][1]),
            at(6.6, 8, (q[0][1] + q[8][1]) / 2),
          ],
          tile
        )
        pitch(
          k,
          [at(6.6, 8, f), at(6.6, 8, (q[0][1] + q[8][1]) / 2), at(r1, 6.9, q[8][1]), at(r0, 6.9, f)],
          tile
        )
        k.box(6.6, 8.03, -9, 0.24, 0.12, 7.2, 'slate:#a98d77')
      })
      const flat: Vec2[] = [p[2], p[3], p[4], e.frame.map([L(6.3), 6.3]), e.frame.map([-0.23, 6.3])]
      pitch(
        k,
        flat.map(([x, z]): Point => [x, 3.2, z]),
        felt
      )
      const wall = (i: number, line: (run: number) => Vec2[], tint = gault, paint?: (run: number) => void) =>
        along(k, p[i], p[(i + 1) % 9], (run) => {
          plate(k, [[0, low], [run, low], ...line(run)], [], tint)
          paint?.(run)
        })
      wall(
        0,
        (run) => [
          [run, back(5.05)],
          [run - 2.85, 5.58],
          [0, 5.58],
        ],
        gault,
        (run) => {
          for (const x of [run * 0.25, run * 0.62])
            for (const y of [1.7, 4.2]) sashIn(k, x, y, 0.95, 1.5, 3, 0.07)
        }
      )
      wall(1, (run) => [
        [run, back(5.02)],
        [0, back(5.02)],
      ])
      wall(2, (run) => [
        [run, 3.2],
        [1.4, 3.2],
        [1.4, back(6.4)],
        [0, back(5.0)],
      ])
      wall(3, (run) => [
        [run, 3.2],
        [0, 3.2],
      ])
      // Party wall to the rest of No. 68.
      wall(
        4,
        (run) => [
          [run, gutter],
          [run - 3.5, ridge - 0.03],
          [run - 6.1, back(6.4)],
          [run - 6.1, 3.2],
          [0, 3.2],
        ],
        red
      )
      along(k, e.frame.map([-0.23, 6.39]), e.frame.map([L(6.39), 6.39]), (run) =>
        plate(k, rect(0, 3.1, run, back(6.4)), [], gault)
      )
      wall(7, (run) => [
        [run, 6.88],
        [6.6, 6.88],
        [3.8, ridge - 0.03],
        [0, gutter],
      ])
      wall(
        8,
        (run) => [
          [run, 5.55],
          [run * 0.5, 7.97],
          [0, 6.88],
        ],
        gault,
        (run) => sashIn(k, run * 0.5, 4.3, 0.95, 1.4, 3, 0.07)
      )
    })
    return true
  },
}

/** White casements under a small tiled hip with pale hip tiles. */
function dormer(k: Kit, x: number) {
  const [y, z, w, h] = [7.12, -0.62, 1.22, 1.0],
    deep = 1.7
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, lead)
  k.box(x, y + h / 2, z + 0.02, w, h, 0.05, white)
  k.box(x, y + h * 0.46, z + 0.05, w - 0.3, h - 0.32, 0.02, 'glass:#354153')
  for (const s of sides) {
    const c = x + (s * (w - 0.3)) / 4
    for (const t of sides)
      k.box(c + t * ((w - 0.3) / 4 - 0.025), y + h * 0.46, z + 0.07, 0.05, h - 0.3, 0.04, white)
    for (const t of [-1, 0, 1])
      k.box(c, y + h * 0.46 + t * (h * 0.32), z + 0.066, (w - 0.3) / 2, t ? 0.05 : 0.022, 0.036, white)
  }
  k.box(x, y + 0.02, z + 0.09, w + 0.12, 0.07, 0.2, white)
  k.box(x, y + h - 0.03, z + 0.08, w + 0.24, 0.12, 0.2, white)
  k.box(x, y + h + 0.03, z - deep / 2 + 0.12, w + 0.36, 0.05, deep + 0.24, '#5a4033')
  const e = w / 2 + 0.2,
    b = y + h + 0.05,
    t = b + 0.44,
    f = z + 0.26,
    n = z - deep - 0.6
  const A: Point = [x - e, b, f],
    B: Point = [x + e, b, f],
    C: Point = [x + e, b, n],
    D: Point = [x - e, b, n],
    E: Point = [x - 0.14, t, f - 0.62],
    F: Point = [x + 0.14, t, f - 0.62],
    G: Point = [x + 0.14, t, n],
    H: Point = [x - 0.14, t, n]
  pitch(k, [A, B, F, E], tile)
  pitch(k, [B, C, G, F], tile)
  pitch(k, [D, A, E, H], tile)
  pitch(k, [E, F, G, H], tile)
  for (const [m, q] of [
    [A, E],
    [B, F],
  ])
    k.rod(...m, ...q, 0.045, 'slate:#b89c84', 6)
}
export default model
