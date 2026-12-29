import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { panel } from '../wallPanel'
import { nameplate } from '../Wayfinding'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail } from './types'

// Sir Aston Webb, 1908–09. View up Queens' Lane and the college gateway.
// https://historicengland.org.uk/listing/the-list/list-entry/1332163
// https://www.geograph.org.uk/photo/2210841
// https://www.greatercambridgeplanning.org/media/hovnqyd5/queen-s-land-and-king-s-lane.pdf#page=2
const face = 'rubble:#c6b698'
const buff = 'portland:#cfbe9c'
const pale = 'portland:#e5d6b6'
const worn = 'portland:#ad9e83'
const ash = 'stone:#c5b39a'
const iron = 'metal:#353436'
const lead = 'metal:#53504b'
const sides = [-1, 1]

function casement(k: Kit, sill: number, height: number, lights: number, pitch: number) {
  const w = lights * pitch,
    mid = sill + height / 2
  k.box(0, mid, 0.031, w + 0.24, height + 0.29, 0.077, ash)
  k.box(0, mid, 0.081, w, height, 0.043, 'leaded:#606672')
  for (const s of sides) {
    k.box(0, mid + s * (height / 2 + 0.061), 0.121, w + 0.278, 0.138, 0.277, buff)
    k.box(0, mid + s * (height / 2 + 0.12), 0.184, w + 0.372, 0.062, 0.252, pale)
  }
  for (let i = 1; i <= 6; i++) k.box(0, sill + (i * height) / 7, 0.114, w, 0.023, 0.022, lead)
  for (let i = 0; i < lights; i++) k.box((i + 0.5) * pitch - w / 2, mid, 0.122, 0.024, height, 0.037, lead)
  if (height > 1.08) k.box(0, sill + height * 0.61, 0.139, w, 0.092, 0.15, buff)
  for (let i = 0; i <= lights; i++) {
    const x = i * pitch - w / 2
    k.box(x, mid, 0.141, i && i < lights ? 0.099 : 0.152, height + 0.021, 0.176, buff)
    k.box(x, mid, 0.216, 0.072, height + 0.032, 0.083, pale, 0, 0.41)
  }
}

// Seen looking east from the gateway, October 2024. Six glazed
// lights follow the shallow bow before the blank return to Keynes.
function bow(k: Kit) {
  const pitch = 0.488
  const depth = (i: number) => 0.187 - 0.135 * (i / 3) ** 2
  const sill = 1.03,
    head = 9.714,
    mid = (sill + head) / 2
  for (let i = -3; i <= 3; i++) {
    k.box(i * pitch, mid, depth(i) + 0.024, 0.066, head - sill, 0.071, iron)
    if (i === 3) break
    const a = depth(i),
      b = depth(i + 1)
    const w = Math.hypot(pitch, b - a)
    k.at((i + 0.5) * pitch, 0, (a + b) / 2, Math.atan2(a - b, pitch), () => {
      k.box(0, mid, 0, w, head - sill, 0.032, 'leaded:#49505e')
      for (const y of [2.437, 5.497, 8.571]) k.box(0, y, 0.024, w, 0.048, 0.053, lead)
      for (const y of [0.982, 3.985, 7.069, 9.774]) {
        k.box(0, y, -0.084, w + 0.023, 0.232, 0.244, worn)
        k.box(0, y + 0.086, 0.022, w + 0.035, 0.062, 0.093, buff)
      }
    })
  }
  for (const s of sides) k.box(1.539 * s, mid, 0.034, 0.154, head - sill + 0.26, 0.162, buff)
}

// South face, from Andrew Abbott (April 2010) and John Sutton (February 2019).
// https://www.geograph.org.uk/photo/1824481
// https://www.geograph.org.uk/photo/6052218
const course = 'stone:#ebd5b4'
const stained = limestone('#9d774e', 0.41)
const trim = 'honedStone:#a67b4e'
const rim = 'honedStone:#c49866'
const oxide = 'honedStone:#735032'
const hollow = 'honedStone:#482e1e'
const oak = 'weatheredOak:#713619'
const frame = '#542b19'
type Point = [number, number, number]

// Five stone beds in a 1.25 m repeat. The ends of adjacent blocks
// stagger across the gate piers, with deeper staining beneath the sill.
const dressed = [course, 'stone:#f6d3a3', 'stone:#eac897', 'stone:#debd92', 'stone:#f1dcb8']
function ashlar(k: Kit, w: number, top: number, gate: number) {
  const end = w / 2
  const limit = (x: number) => Math.max(-end, Math.min(end, x))
  const start = limit(gate - 9.2),
    stop = limit(gate + 6.4)
  panel(k, 0, top / 2, 0.011, w, top, 'honedStone:#694327')
  // One continuous course along the more distant bays. Give each stone
  // near the arch its own worn arris and face, sharing the same maps.
  const stain = (x: number, y: number) => {
    const west = Math.abs(x - gate + 4.11)
    const sill = y < 1.23 ? Math.max(0, 1 - west) * y * 0.49 : 0
    return 1 - sill - Math.max(0, 1 - y / 1.85) * 0.36
  }
  for (let row = 0, y = 0; y < top; row++, y += 0.25) {
    const bed = Math.min(y + 0.25, top)
    if (bed - y < 0.04) break
    const block = (l: number, r: number, seed: number) => {
      if (r - l < 0.04) return
      const wear = Math.sin(seed * 1.7)
      const p: Point = [l + 0.007, y + 0.012 + 0.004 * wear, 0.022],
        q: Point = [r - 0.01, y + 0.011, 0.02],
        u: Point = [r - 0.006, bed - 0.008 + 0.004 * wear, 0.018],
        v: Point = [l + 0.012, bed - 0.009, 0.016]
      // Exposed aggregate on the more worn blocks. The centre of the
      // long rubble stone has 0.94 × 0.42 m of grain free of mortar.
      const rough = r - l < 0.94 && wear < (y < 1.5 ? 0.14 : -0.67)
      const tint = rough ? 'rubble:#fff0cd' : dressed[seed % dressed.length]
      const uv = ([x, h]: Point): [number, number] =>
        rough ? [0.91 + x - l, 1.24 + h - y + 0.069 * Math.cos(seed)] : [x, h * 2.4]
      const gain = (rough ? 1.42 : 1) * (1 + 0.15 * Math.sin(seed * 2.3))
      const left = gain * stain(l, y),
        right = gain * stain(r, y)
      const a = left * (0.73 + 0.21 * wear),
        b = right * (0.7 - 0.19 * wear),
        c = right * (1.08 + 0.12 * wear),
        d = left * (1.09 - 0.13 * wear)
      const uniform = (a + b + c + d) / 4
      const flat: Point | undefined = k.scope === 'building' ? [uniform, uniform, uniform] : undefined
      k.tri(p, q, u, tint, [uv(p), uv(q), uv(u)], flat ?? [a, b, c])
      k.tri(p, u, v, tint, [uv(p), uv(u), uv(v)], flat ?? [a, c, d])
    }
    block(-end, start, row + 11)
    let x = start
    for (let i = 0; x < stop; i++) {
      const seed = row * 73 + i * 31 + 7
      const span = (i === 0 && row % 2 ? 0.51 : 0.91) + 0.26 * Math.sin(seed * 0.57)
      const next = x + span + 0.3 > stop ? stop : x + span
      block(x, next, seed)
      x = next
    }
    block(stop, end, row + 31)
  }
}

// The front lights have pale blinds above much darker opening
// casements. Keep one thin pane over the backing and the leads outside.
function orielGlass(k: Kit, x: number, sill: number, w: number, h: number) {
  const y = sill + h / 2,
    upper = sill > 7,
    drawn = upper || x > 0
  const cloth = upper ? (x > 0 ? '#505256' : '#3c4146') : '#676360'
  panel(k, x, y, -0.048, w, h, drawn ? cloth : '#201b19')
  if (drawn) {
    for (const s of sides) panel(k, x + s * (w / 2 - 0.034), y, -0.041, 0.068, h, '#2e2926')
  }
  panel(k, x, y, 0.005, w, h, 'plateGlass:#75848e')
  const rows = Math.round(h / 0.208)
  for (const s of sides) panel(k, x + (s * w) / 6, y, 0.016, 0.015, h, lead)
  for (let i = 1; i < rows; i++) panel(k, x, sill + (h * i) / rows, 0.019, w, 0.014, lead)
}

// A shallow segmental head over a square lead grid. Profile the stone with
// a dark reveal and a thin arris, including on the two canted returns.
function lights(
  k: Kit,
  sill: number,
  h: number,
  count: number,
  pitch: number,
  seed: number,
  arched = false,
  oriel = false
) {
  const y = sill + h / 2,
    w = count * pitch,
    top = sill + h
  panel(k, 0, y, oriel ? -0.059 : 0.035, w + 0.13, h + 0.13, hollow)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - w / 2
    if (oriel) orielGlass(k, x, sill, pitch - 0.068, h)
    else
      collegeGlazing(k, x, y, 0.048, pitch - 0.068, h, {
        style: 'leaded',
        cols: pitch > 0.54 ? 3 : 2,
        rows: Math.round(h / 0.208),
        skyRows: 0,
        seed: seed + i,
      })
    const fan = top - (arched ? 0.46 : 0.36)
    if (h > 1.36) k.box(x, fan, oriel ? 0.042 : 0.077, pitch - 0.03, 0.036, 0.045, iron)
    if (arched) {
      const r = (pitch - 0.035) / 2
      for (const s of sides) {
        const a: Point = [x + s * r, top, 0.108]
        const b: Point = [x + s * r, top - 0.144, 0.108]
        const c: Point = [x + s * r * 0.65, top - 0.046, 0.108]
        const d: Point = [x, top, 0.108]
        k.tri(a, s > 0 ? c : b, s > 0 ? b : c, oxide)
        k.tri(a, s > 0 ? d : c, s > 0 ? c : d, oxide)
        k.rod(...b, ...c, 0.019, trim, 6)
        k.rod(...c, ...d, 0.019, trim, 6)
      }
    }
  }
  for (let i = 0; i <= count; i++) {
    const x = (i - count / 2) * pitch
    k.box(x, y, oriel ? 0.047 : 0.091, 0.092, h + 0.075, oriel ? 0.222 : 0.134, oxide)
    k.box(x, y, 0.157, 0.057, h + 0.055, 0.05, trim)
  }
  k.box(0, sill - 0.053, 0.109, w + 0.205, 0.102, 0.218, rim)
  k.box(0, top + 0.033, 0.082, w + 0.186, 0.07, 0.157, trim)
  k.box(0, top + 0.094, 0.12, w + 0.24, 0.059, 0.202, rim)
}

function dormer(k: Kit, y: number) {
  k.box(0, y, 0.091, 1.91, 0.903, 0.231, 'slate:#847e72')
  k.box(0, y + 0.478, 0.114, 2.018, 0.089, 0.332, lead)
  k.box(0, y + 0.415, 0.208, 1.982, 0.053, 0.149, '#e8dcc8')
  collegeGlazing(k, 0, y, 0.214, 1.67, 0.716, { style: 'leaded', cols: 6, rows: 2, skyRows: 2, seed: 27 })
  for (let i = -3; i <= 3; i++) k.box(i * 0.278, y, 0.235, 0.039, 0.777, 0.046, '#e6e1d3')
  for (const v of [-0.377, 0, 0.377]) k.box(0, y + v, 0.238, 1.706, 0.044, 0.059, '#dfdbc8')
}

function oakGate(k: Kit) {
  const r = 1.145,
    spring = 1.956,
    rise = 1.163
  // Recessed oak panels. The right leaf contains the smaller wicket.
  panel(k, 0, spring / 2, 0.06, 2 * r, spring, 'weatheredOak:#431f13')
  for (const s of sides) {
    const x = s * r * 0.5
    for (const u of [-0.44, 0, 0.44]) k.box(x + u, 0.975, 0.087, 0.072, 1.77, 0.078, frame)
    for (const y of [0.123, 0.776, 1.259, 1.794]) k.box(x, y, 0.094, 0.944, 0.077, 0.085, frame)
    for (const [mid, h] of [
      [0.45, 0.55],
      [1.016, 0.38],
      [1.527, 0.425],
    ]) {
      for (const i of sides) {
        const u = x + i * 0.22
        panel(k, u, mid, 0.07, 0.349, h, 'weatheredOak:#361b12')
        panel(k, u, mid, 0.081, 0.301, h - 0.053, oak)
        k.box(u, mid - h / 2, 0.096, 0.365, 0.022, 0.044, '#995326')
      }
    }
    k.box(s * 1.075, 0.972, 0.093, 0.125, 1.942, 0.105, frame)
    for (const y of [0.087, 1.834]) k.box(x, y, 0.092, r, 0.098, 0.109, '#61311a')
  }
  k.box(0, 1.549, 0.107, 0.095, 3.098, 0.114, frame)
  k.box(0, spring - 0.035, 0.093, 2 * r, 0.093, 0.087, '#341a11')
  k.box(-0.446, 1.236, 0.138, 0.303, 0.057, 0.048, iron)
  k.box(1.065, 1.643, 0.166, 0.088, 0.196, 0.049, iron)
  k.ball(0.154, 1.25, 0.161, 0.048, 0.043, 0.045, 'metal:#916836')
  k.box(0, 0.033, 0.148, 2.34, 0.076, 0.277, oxide)

  // Follow the same series of rolls and recessed fillets from the spring
  // of the arch to the jamb feet. The inner return shades the wood.
  const moulding = [
    [0, 0.072, hollow],
    [0.038, 0.207, oxide],
    [0.089, 0.236, oxide],
    [0.123, 0.212, hollow],
    [0.153, 0.282, trim],
    [0.217, 0.318, oxide],
    [0.275, 0.274, hollow],
    [0.321, 0.362, oxide],
    [0.383, 0.397, trim],
    [0.457, 0.326, oxide],
    [0.506, 0.407, trim],
    [0.58, 0.423, rim],
    [0.619, 0.368, stained],
    [0.619, 0.01, stained],
  ] as const
  const section = (i: number): Point[] => {
    const a = (Math.max(0, Math.min(i, 24)) * Math.PI) / 24
    return moulding.map(([dr, z]) => [
      (r + dr) * Math.cos(a),
      i === -1 || i === 25 ? 0 : spring + (rise + dr) * Math.sin(a),
      z,
    ])
  }
  // The deep rolls under the oriel collect heavier deposits.
  const wash = (j: number, p: Point) => 1 - Math.max(0, p[1] - 2.21) * (j < 10 ? 0.53 : 0.33)
  let a = section(-1)
  for (let i = 0; i <= 25; i++) {
    const b = section(i)
    if (i > 0 && i <= 24) k.tri([0, spring, 0.072], a[0], b[0], 'weatheredOak:#35190f')
    for (let j = 0; j < moulding.length - 1; j++) {
      const tint = moulding[j][2]
      const u = wash(j, a[j]),
        v = k.scope === 'building' ? u : wash(j, b[j])
      k.tri(a[j], a[j + 1], b[j + 1], tint, undefined, [u, u, v])
      k.tri(a[j], b[j + 1], b[j], tint, undefined, [u, v, v])
    }
    a = b
  }
  for (const s of sides) {
    k.box(s * 1.512, 0.139, 0.193, 0.627, 0.279, 0.433, stained)
    k.box(s * 1.668, spring, 0.206, 0.411, 0.1, 0.493, trim)
    k.box(s * 1.706, spring - 0.091, 0.189, 0.285, 0.09, 0.435, oxide)
  }
  nameplate(k, [0, 0], [1, 0], 2.251, 2.785, 0.121, 0.81, 0.16, 'KING’S LANE', true)
  k.box(2.153, 1.473, 0.059, 0.773, 0.365, 0.075, '#262020')
  k.sign(2.153, 1.537, 0.1, 0.718, 0.185, 'NO PUBLIC ENTRY', '#262020', '#f1e9d3', 0, {
    height: 0.46,
    weight: 600,
    pixelsPerMetre: 680,
  })
  // Only the heading is legible in the dated view.
  for (const y of [1.416, 1.371]) panel(k, 2.153, y, 0.103, y > 1.4 ? 0.48 : 0.408, 0.016, '#a8a190')
}

// Carved brackets below the oriel. The two outer drops have a dark
// hollow, a crown of lobes and a pointed boss below the projecting cap.
function brackets(k: Kit) {
  for (const x of [-1.68, 0, 1.68]) {
    const z = x === 0 ? 0.672 : 0.428
    for (let i = 0; i < 4; i++) {
      const d = z + 0.047 * i
      k.box(x, 3.485 + 0.12 * i, d / 2, 0.25 + 0.095 * i, 0.142, d, i === 2 ? oxide : trim)
    }
    k.box(x, 3.31, z - 0.073, 0.346, 0.422, 0.191, hollow)
    k.ball(x, 3.096, z, 0.125, 0.139, 0.115, oxide)
    if (x === 0) continue
    for (const s of sides) {
      k.rod(x, 3.043, z + 0.085, x + s * 0.169, 3.206, z + 0.095, 0.043, trim, 6)
      k.rod(x + s * 0.169, 3.206, z + 0.095, x + s * 0.159, 3.409, z + 0.087, 0.04, rim, 6)
      k.ball(x + s * 0.156, 3.531, z + 0.063, 0.089, 0.137, 0.091, trim)
      k.ball(x + s * 0.084, 3.283, z + 0.068, 0.061, 0.056, 0.045, trim)
    }
    k.box(x, 3.416, z + 0.08, 0.423, 0.052, 0.121, rim)
    k.ball(x, 3.601, z + 0.09, 0.064, 0.125, 0.076, rim)
  }
}

// Three recessed niches, stepped canopy, crown and shield. The relief
// reads in silhouette in the lane photo. Small charges are estimates.
function arms(k: Kit) {
  k.box(0, 11.278, 0.506, 2.009, 2.2, 0.402, oxide)
  for (const x of [-0.64, 0, 0.64]) {
    const y = x ? 11.955 : 11.86
    panel(k, x, 11.165, 0.715, 0.581, 1.655, hollow)
    for (const s of sides) {
      k.rod(x + s * 0.313, y - 0.182, 0.771, x + s * 0.21, y, 0.785, 0.062, trim, 6)
      k.rod(x + s * 0.21, y, 0.785, x, y + 0.092, 0.785, 0.067, rim, 6)
      k.rod(x + s * 0.23, y - 0.244, 0.76, x, y - 0.056, 0.758, 0.035, trim, 6)
    }
  }
  for (const x of [-0.945, -0.328, 0.328, 0.945]) {
    k.box(x, 11.128, 0.741, 0.064, 1.486, 0.101, trim)
    for (const y of [10.491, 11.693]) k.box(x, y, 0.774, 0.119, 0.091, 0.121, rim)
  }
  for (const s of sides) {
    k.ball(s * 0.64, 11.555, 0.796, 0.105, 0.13, 0.098, trim)
    k.rod(s * 0.688, 11.475, 0.791, s * 0.585, 11.054, 0.792, 0.124, trim, 6)
    k.rod(s * 0.615, 11.421, 0.815, s * 0.343, 11.255, 0.823, 0.05, rim, 6)
    for (const d of [-1, 1])
      k.rod(s * 0.575, 11.063, 0.783, s * (0.624 + d * 0.143), 10.612, 0.784, 0.071, trim, 6)
    k.box(s * 0.64, 10.55, 0.803, 0.407, 0.081, 0.158, trim)
  }
  k.box(0, 11.147, 0.824, 0.566, 0.596, 0.147, trim)
  k.tri([-0.283, 10.85, 0.898], [0, 10.705, 0.898], [0.283, 10.85, 0.898], trim)
  for (const s of sides) {
    k.rod(0, 10.692, 0.904, s * 0.29, 10.849, 0.904, 0.028, rim, 6)
    k.box(s * 0.284, 11.147, 0.907, 0.045, 0.596, 0.064, rim)
  }
  for (const y of [11.039, 11.219]) k.box(0, y, 0.911, 0.431, 0.042, 0.044, oxide)
  for (const x of [-0.14, 0, 0.14]) k.box(x, 11.16, 0.933, 0.044, 0.392, 0.036, rim)
  for (const y of [11.502, 11.586]) k.box(0, y, 0.83, 0.521, 0.062, 0.198, rim)
  for (let i = -2; i <= 2; i++) k.ball(i * 0.117, 11.658, 0.831, 0.051, 0.096, 0.067, trim)
  for (let i = -6; i <= 6; i++) k.box(i * 0.149, 12.286, 0.742, 0.079, 0.108, 0.118, trim)
}

// The ribs splay out from the arch to the projecting sill. A darker
// underside continues around the canted sides of the oriel.
function soffit(k: Kit) {
  const edge = (i: number, up: boolean): Point => {
    const t = Math.abs(i)
    const z = up ? 0.771 - 0.129 * Math.max(0, t - 3) : 0.428 - 0.081 * Math.max(0, t - 3)
    return [i * (up ? 0.317 : 0.253), up ? 3.911 : 3.542, z]
  }
  for (let i = -6; i <= 6; i++) {
    const a = edge(i, false),
      b = edge(i, true)
    k.rod(...a, ...b, 0.028, i % 3 ? hollow : oxide, 6)
    if (i === 6) break
    const c = edge(i + 1, true),
      d = edge(i + 1, false)
    const shade = i % 2 ? hollow : 'honedStone:#694327'
    k.tri(a, d, c, shade)
    k.tri(a, c, b, shade)
  }
}

function tower(k: Kit) {
  soffit(k)
  brackets(k)
  k.box(0, 8.415, -0.456, 3.497, 9.001, 1.322, course)
  k.box(0, 8.296, 0.245, 2.106, 8.41, 0.507, course)
  // The middle and upper tiers share a slim stone transom. Three
  // straight lights face the lane and a fourth turns back on each side.
  function bay(n: number, pitch: number) {
    lights(k, 4.354, 1.587, n, pitch, 17, true, n === 3)
    lights(k, 7.342, 1.263, n, pitch, 8, false, n === 3)
    lights(k, 8.837, 1.02, n, pitch, 23, true, n === 3)
    const w = n * pitch + 0.148
    k.box(0, 6.633, 0.037, w, 0.982, 0.094, oxide)
    k.box(0, 6.633, 0.085, w - 0.136, 0.832, 0.053, stained)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * pitch
      for (let j = 0; j < 3; j++)
        panel(k, x, 6.361 + j * 0.267, 0.115, pitch - 0.013, 0.249, j === 2 ? oxide : course)
      panel(k, x - pitch * 0.41, 6.928, 0.119, 0.05, 0.355, hollow)
    }
    for (const y of [4.157, 6.086, 7.162, 9.997]) {
      k.box(0, y, 0.057, w + 0.055, 0.115, 0.284, oxide)
      k.box(0, y + 0.051, 0.087, w + 0.079, 0.069, 0.312, trim)
    }
  }
  k.at(0, 0, 0.57, 0, () => bay(3, 0.635))
  for (const s of sides) {
    k.at(s * 1.333, 0, 0.412, s * 0.515, () => {
      k.box(0, 8.381, -0.176, 0.713, 8.728, 0.356, course)
      bay(1, 0.51)
    })
    k.box(s * 1.735, 8.49, 0.173, 0.166, 8.808, 0.242, trim)
    k.box(s * 1.047, 8.21, 0.565, 0.101, 8.195, 0.206, trim)
    // Short shoulders with open stone balusters over the roof line.
    k.box(s * 2.088, 11.339, 0.072, 0.771, 1.344, 0.264, course)
    for (let i = 0; i < 4; i++) k.box(s * (1.839 + i * 0.183), 12.298, 0.065, 0.082, 0.626, 0.239, trim)
    k.box(s * 2.121, 12.595, 0.079, 0.782, 0.124, 0.36, rim)
  }
  for (const [y, w, d, tint] of [
    [3.864, 3.647, 0.618, hollow],
    [3.953, 3.855, 0.801, oxide],
    [4.049, 4.061, 0.844, trim],
    [10.15, 2.154, 0.854, trim],
    [12.389, 2.217, 0.898, rim],
    [12.49, 2.318, 0.937, trim],
  ] as const)
    k.box(0, y, d / 2, w, 0.108, d, tint)
  arms(k)
}

function lane(k: Kit, w: number, h: number, gate: boolean, mid: number) {
  const end = w / 2
  ashlar(k, w, h, mid)
  if (mid > -end) {
    // Over the lower west parapet the dark roof and pale dormers are
    // visible from Queens' Lane. Keep the survey eaves and ridge.
    const stop = gate ? mid - 1.815 : end
    const span = stop + end,
      x = stop - span / 2
    k.box(x, h - 0.927, 0.034, span, 1.856, 0.048, 'slate:#958c7f')
    k.box(x, h - 1.846, 0.087, span, 0.109, 0.224, trim)
  }
  const n = Math.max(1, Math.round(w / 3.51))
  const windows = gate
    ? [-4.11, 3.791, 7.887].map((x) => x + mid)
    : Array.from({ length: n }, (_, i) => ((i + 0.5) / n - 0.5) * w)
  for (const x of windows) {
    const pair = x < mid
    k.at(x, 0, 0, 0, () => {
      if (x < mid - 12) {
        for (const y of [1.301, 4.265, 7.162]) casement(k, y, 1.46, 2, 0.558)
      } else if (pair) {
        lights(k, 1.301, 1.477, 2, 0.549, 5)
        lights(k, 4.265, 1.466, 2, 0.559, 13)
        lights(k, 7.162, 1.443, 2, 0.563, 3)
        dormer(k, h - 1.292)
      } else {
        const narrow = x - mid < 6
        for (const y of [1.31, 4.409, 7.396]) lights(k, y, 1.761, narrow ? 1 : 3, 0.515, 9)
      }
    })
  }
  if (gate) {
    k.at(mid + 11.72, 0, 0, 0, () => bow(k))
    // The west chimney emerges at the dormer cheek, with a recessed
    // panel below the cap. Carry the brickwork down to the flashing.
    const x = mid - 5.57
    k.box(x, h - 0.032, -0.673, 0.754, 3.617, 1.585, 'brick:#995a3c')
    for (const side of sides) k.box(x + side * 0.301, h - 0.24, 0.139, 0.146, 3.164, 0.107, 'brick:#ac7454')
    k.box(x, h - 1.763, 0.156, 0.813, 0.126, 0.154, lead)
    k.box(x, h + 1.381, 0.146, 0.789, 0.119, 0.112, trim)
    for (const y of [h + 1.726, h + 1.855]) k.box(x, y, -0.675, 0.882, 0.127, 1.76, stained)
  }
  for (const x of gate ? [mid - 5.211, mid - 2.663, mid + 9.763] : [-end + 0.339]) {
    const top = x < mid ? h - 1.98 : h - 0.25
    k.cyl(x, top / 2, 0.149, 0.056, 0.056, top, iron, 8)
    for (let y = 0.37; y < top; y += 1.837) k.cyl(x, y, 0.15, 0.08, 0.08, 0.117, lead, 8)
    k.cyl(x, top, 0.16, 0.157, 0.06, 0.325, iron, 8)
    k.box(x, top + 0.129, 0.153, 0.408, 0.073, 0.327, lead)
  }
}

export default {
  id: 'w164848659',
  name: 'Webb’s Building, King’s College',
  view: [-86.3, 62.5, -87.36, 59.81, 2.063],
  wall: face,
  roof: 'slate:#a09a8d',
  facade(k, { w, h, yaw, a, b }) {
    if (Math.cos(yaw) > 0.9) {
      const mid = (-87.94 - a[0]) / Math.cos(yaw) - w / 2
      lane(k, w, h, a[0] < -87.94 && b[0] > -87.94, mid)
      return true
    }
    k.box(0, 0.238, 0.051, w, 0.507, 0.154, worn)
    for (const y of [3.936, 7.018, h - 0.093]) {
      k.box(0, y, 0.051, w, 0.126, 0.154, buff)
      k.box(0, y + 0.092, 0.074, w, 0.073, 0.213, pale)
    }
    if (w < 2.45) return true
    const count = Math.max(1, Math.floor(w / 3.51))
    for (let i = 0; i < count; i++) {
      k.at(((i + 0.5) / count - 0.5) * w, 0, 0, 0, () => {
        casement(k, 1.264, 1.92, 2, 0.611)
        casement(k, 4.713, 1.644, 2, 0.611)
        casement(k, 7.798, 1.72, 2, 0.611)
      })
    }
    const x = -w / 2 + 0.339
    k.cyl(x, h / 2, 0.178, 0.067, 0.067, h, iron, 10)
    for (let y = 0.372; y < h; y += 1.837) k.cyl(x, y, 0.178, 0.083, 0.083, 0.123, lead, 10)
    k.cyl(x, h - 0.274, 0.171, 0.136, 0.058, 0.337, iron, 8)
    return true
  },
  extra(k) {
    k.at(-87.94, 0, 59.89, 0.142, () => {
      oakGate(k)
      tower(k)
    })
  },
} satisfies BuildingDetail
