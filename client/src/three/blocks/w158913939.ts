import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { front, gauged, planes, rect, type Light } from '../regional/bridgeLaneParts'
import { solar } from '../regional/janesCourt'
import { plate, type Point } from '../regional/magdaleneRiver'
import { leaf, outline, pierced } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'
import { footGault } from './w165370805'

// The Warehouse of St John's College. The pale hipped roof and band of
// slate-hung bays agree with the 2022 lidar and the 22 June 2011 view.
// https://commons.wikimedia.org/wiki/File:Cambridge_Quayside_Magdalene_Bridge.jpg
// Coulson's photograph of 23 June 2026 shows the three brick floors on
// the south-west side. Keep the estimates on the other sides.
const hung = 'slate:#c3ccd6',
  pale = 'slate:#dfe2e4',
  flash = 'metal:#c4c9cc',
  frame = 'enamel:#2b3034',
  foot = 7.9,
  head = 10.15,
  ridge = 13.4

/** Slate-hung bays with dark windows sunk between them, under the eaves of one wall. */
function band(k: Kit, w: number) {
  const n = Math.max(1, Math.round((w - 1.7) / 3.6)),
    solid = Math.min(1.85, (w / (n + 1)) * 0.52),
    each = (w - solid) / n,
    y = (foot + head) / 2,
    h = head - foot
  k.box(w / 2, y, -0.34, w - 0.3, h, 0.04, 'glass:#39434d')
  for (let i = 0; i <= n; i++) {
    const x = solid / 2 + i * each
    k.box(x, y, -0.2, solid, h, 0.36, hung)
    k.box(x, head + 0.03, -0.1, solid + 0.06, 0.09, 0.36, flash)
    if (i === n) continue
    const [l, r] = [x + solid / 2, x + each - solid / 2],
      m = (l + r) / 2
    for (const u of [l + 0.05, m, r - 0.05]) k.box(u, y, -0.28, 0.09, h, 0.1, frame)
    for (const v of [foot + 0.12, foot + h * 0.56, head - 0.16])
      k.box(m, v, -0.29, r - l, v > foot + h * 0.6 ? 0.2 : 0.08, 0.1, frame)
  }
  k.box(w / 2, foot + 0.02, -0.12, w + 0.04, 0.09, 0.42, flash)
}

// The south-west elevation faces the Master's Lodge garden. Four columns
// of timber lights, under short arches in the brick and inset into the slates
// at roof level. The lower right windows are screened by planting.
// https://coulson.co.uk/wp-content/uploads/2026/07/Ext-35-scaled.jpg
function lodgeSide(k: Kit, w: number, base: number) {
  const oak = 'enamel:#88593b',
    stone = 'stone:#c6bca6',
    columns = [2.68, 5.61, 9.88, 13.04],
    cornice = 8.1
  const lights = columns.flatMap((x) => [
    { x, sill: 0.08, w: 1.24, h: 1.67, arch: 0.083 },
    { x, sill: 2.99, w: 1.22, h: 1.31, arch: 0.076 },
    { x, sill: 5.48, w: 1.22, h: 1.34, arch: 0.076 },
  ])
  pierced(k, rect(0, base, w, cornice), lights, footGault)
  for (const o of lights) {
    const { x, sill, w, h, arch } = o
    const panes = sill < 1 ? 1 : 2
    gauged(k, o, 'stock:#dbccac', 0.173)
    leaf(k, x, sill + (h - arch) / 2, -0.108, w, h - arch, panes, panes, oak)
    plate(k, outline({ x, sill: sill + h - arch - 0.018, w, h: arch + 0.018, arch }), [], oak, -0.086)
    k.box(x, sill - 0.048, 0.013, w + 0.215, 0.096, 0.231, stone)
  }
  k.box(w / 2, cornice, 0, w + 0.091, 0.092, 0.294, stone)
  const dormers = columns.map((x) => ({ x, sill: 8.146, w: 1.303, h: 1.209 }))
  pierced(k, rect(0, cornice, w, head), dormers, hung, 0.263, flash)
  for (const { x, sill, w, h } of dormers) {
    leaf(k, x, sill + h / 2, -0.252, w, h, 2, 2, oak)
    k.box(x, sill + h + 0.05, -0.041, w + 0.172, 0.1, 0.483, frame)
    k.box(x, sill + h + 0.1, -0.041, w + 0.194, 0.046, 0.503, flash)
  }
  k.rod(1.475, 0, 0.079, 1.475, 7.516, 0.079, 0.049, frame, 6)
  k.box(1.475, 7.54, 0.113, 0.342, 0.248, 0.282, frame)
  for (const [x, y] of [
    [3.48, 1.26],
    [15.095, 4.132],
  ]) {
    k.box(x, y, 0.071, 0.229, 0.2, 0.164, frame)
    k.box(x, y - 0.103, 0.08, 0.167, 0.019, 0.12, '#e7ddc9')
  }
}

export default {
  id: 'w158913939',
  name: "The Warehouse, St John's College",
  partOf: 'w165370805',
  view: [-71.4, -652, -84.8, -613.6, 10.6],
  wall: footGault,
  roof: pale,
  eaves: foot,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const base = k.scope === 'building' ? -0.12 : -1.6
    p.forEach((a: Vec2, i: number) =>
      along(k, a, p[(i + 1) % 5], (w) => {
        if (i === 4) return lodgeSide(k, w, base)
        const n = Math.round(w / 3),
          lights = Array.from({ length: n }, (_, j) => (w * (j + 0.5)) / n).flatMap((x): Light[] => [
            { x, sill: 1.1, w: 1.15, h: 1.75, arch: 0.16, lights: 2 },
            { x, sill: 4.55, w: 1.15, h: 1.7, arch: 0.16, lights: 2 },
          ])
        front(k, w, base, foot, footGault, lights)
        band(k, w)
      })
    )
    // The long slopes face the bridge and the Lodge. The ends are steeper.
    const over = 0.3,
      up = head + 0.02
    const middle = p.reduce<Vec2>(([x, z], [u, v]) => [x + u / 5, z + v / 5], [0, 0])
    const eaves = p.map(([x, z]): Point => {
      const [u, v] = [x - middle[0], z - middle[1]],
        t = 1 + over / Math.hypot(u, v)
      return [middle[0] + u * t, up, middle[1] + v * t]
    })
    // Points of the ridge, in from the street end and from the river.
    const [a, b, c] = [p[1], p[2], p[0]],
      run = Math.hypot(b[0] - a[0], b[1] - a[1]),
      deep = Math.hypot(c[0] - a[0], c[1] - a[1])
    const inside = (s: number, d: number): Point => [
      a[0] + ((b[0] - a[0]) * s) / run + ((c[0] - a[0]) * d) / deep,
      ridge,
      a[1] + ((b[1] - a[1]) * s) / run + ((c[1] - a[1]) * d) / deep,
    ]
    const near = inside(2.6, 6.2),
      far = inside(15.2, 6.4)
    planes(
      k,
      [
        [eaves[0], eaves[1], near],
        [eaves[1], eaves[2], far, near],
        [eaves[2], eaves[3], far],
        [eaves[3], eaves[4], far],
        [eaves[4], eaves[0], near, far],
      ],
      pale
    )
    // Three separate arrays, six modules apiece.
    for (const s of [0.141, 0.39, 0.639])
      solar(k, [eaves[4], eaves[0], near, far], [s, s + 0.219, 0.043, 0.612], 3, 2)
    // Soffit and gutter line.
    eaves.forEach((q, i) => {
      const r = eaves[(i + 1) % 5]
      strip(k, [q[0], up - 0.05, q[2]], [r[0], up - 0.05, r[2]], 0.12, 0.12, frame)
      const m: Point = [middle[0], up - 0.1, middle[1]]
      k.tri([q[0], up - 0.1, q[2]], m, [r[0], up - 0.1, r[2]], frame)
      const s = i === 0 || i === 4 ? near : far
      strip(k, [q[0], up + 0.04, q[2]], [s[0], ridge + 0.03, s[2]], 0.05, 0.2, flash)
    })
    strip(k, [near[0], ridge + 0.03, near[2]], [far[0], ridge + 0.03, far[2]], 0.09, 0.22, flash)
    return true
  },
} satisfies BuildingDetail
