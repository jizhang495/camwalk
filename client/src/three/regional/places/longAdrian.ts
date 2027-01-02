import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub, leafSprays } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { signal } from '../coleridgeRoadParts'
import { arrow, cycle } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import study from '../streets/w52161483'
import { stand } from '../yardParts'
import {
  adrian,
  blue,
  entry,
  wide,
  at,
  direction,
  end,
  flare,
  frontage,
  lamps,
  legs,
  north,
  pier,
  screens,
  signals,
  south,
  stop,
  yaw,
} from './plans/longAdrian'

// D06 B784-07. The view of the two eastbound lanes and the broad hatched
// approach predates the Hills Road cycling improvements.
// https://www.geograph.org.uk/photo/5318726 (26 October 2016)
// https://www.geograph.org.uk/photo/766898 (12 April 2008)
// The 2022 view retains three traffic lanes. Keep the mapped cycle slip
// and the separately modelled Hills Road stop box and signals.
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/hills-road-and-cambridge-biomedical-campus
const white = 'marking:#dbd8d1'
const dark = 'asphalt:#74716b'
const west = yaw - Math.PI / 2
const right = 1.13,
  left = -1.87

// The August 2013 view looks along the eastbound turn pocket, past the
// entrance to the staff accommodation. Keep Henslow Gardens and both
// mapped access drives on the north side clear of raised kerbs.
// https://www.geograph.org.uk/photo/3600211
const pocket: NonNullable<Place['ribbon']> = (k, _way, i, section) => {
  const { d } = section
  const near = i ? wide : 4,
    far = i ? 4 : wide
  const cuts = i ? [0, 5.83, d - 5, d] : [0, 2.52, d - 3.12, d]
  const out = (s: number) =>
    i ? wide - (wide - far) * Math.max(0, (s - d + 5) / 5) : near + ((far - near) * s) / d
  const lane = (a: number, b: number, l: number | Vec2, r: number | Vec2, finish = white, y = 0.001) =>
    strip(k, section, l, r, finish, y, a / d, b / d)
  for (const [j, a] of cuts.slice(0, -1).entries()) {
    const b = cuts[j + 1],
      n: Vec2 = [-out(a), -out(b)]
    lane(a, b, n, 4, study.surface, -0.009)
    lane(a, b, -7.8, n, dark, -0.013)
    lane(a, b, 4, 6.75, dark, -0.013)
    if (j === 1) {
      lane(a, b, [n[0] - 0.151, n[1] - 0.151], n, 'stone:#a6a296', 0.009)
      lane(a, b, 4, 4.14, 'stone:#a6a296', 0.009)
    }
    for (const r of [0.231, 0.394]) {
      lane(a, b, [n[0] + r, n[1] + r], [n[0] + r + 0.069, n[1] + r + 0.069], 'marking:#c1ab57')
      lane(a, b, 4 - r - 0.065, 4 - r, 'marking:#c1ab57')
    }
  }
  if (!i) {
    lane(1.1, 7.22, -0.052, 0.052)
    lane(10.4, d, [-0.05, 1.04], [0.05, 1.14])
    return
  }
  for (const r of [1.09, -1.54])
    for (let a = 0; a < d - 2.71; a += 5.85) lane(a, Math.min(d - 2.71, a + 2.88), r - 0.053, r + 0.053)
  arrow(k, ...at(-23.46, -3.04), west, 0)
  arrow(k, ...at(-23.46, -0.205), west, 1)
}

const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  if (f.id === adrian) return pocket(k, f, i, section)
  const band = (a: number, b: number, l: number | Vec2, r: number | Vec2, finish = white, y = 0.001) =>
    strip(k, section, l, r, finish, y, a / end, b / end)
  const edge = (s: number, r: number) => (s === end ? 4 : s < flare ? 4 + ((r - 4) * s) / flare : r)
  // The shared paths w215386040 and w49200359 lie at different offsets.
  // Carry their asphalt up to the kerbs with flush aprons at the drives.
  for (const [a, b] of [
    [0, 2.55],
    [2.55, flare],
    [flare, 95.77],
    [95.77, 100.2],
    [100.2, stop],
    [stop, end],
  ]) {
    const n: Vec2 = [-edge(a, north), -edge(b, north)],
      s: Vec2 = [edge(a, south), edge(b, south)]
    band(a, b, n, s, study.surface, -0.009)
    for (const side of [-1, 1]) {
      const line = side < 0 ? n : s
      const offset = (r: number): Vec2 => [line[0] + side * r, line[1] + side * r]
      band(a, b, line, side < 0 ? -7.8 : 6.75, dark, -0.013)
      if (a === 0 || a === stop || (side > 0 && a === 95.77)) continue
      band(a, b, offset(-0.145), line, 'asphalt:#766e63', -0.006)
      band(a, b, line, offset(0.134), 'stone:#aca59a', 0.009)

      for (const inset of [0.191, 0.339]) band(a, b, offset(-inset), offset(-inset - 0.066), 'marking:#c1ab57')
    }
  }
  // A half metre underlap covers the small wedge where the two asphalt
  // ribbons meet at an angle. The stop line stays on n10993139204.
  band(end - 0.01, end + 0.67, -4, 4, study.surface, -0.012)
  const tip = 13.15,
    split = 34.34,
    neck = 54.45
  const line = (a: number, b: number, l: number, r: number) =>
    band(a, b, [l - 0.052, r - 0.052], [l + 0.052, r + 0.052])
  band(1, 5.18, -0.051, 0.051)
  band(8.55, 12.74, -0.051, 0.051)
  for (const side of [-1, 1]) {
    const to = side < 0 ? left : right
    line(tip, split, 0, to)
    line(split, neck, to, to)
  }
  for (let s = tip + 3.82; s < neck - 3; s += 4.69) {
    const width = Math.min(1, (s - tip - 2.2) / (split - tip))
    band(
      s,
      s + 1.85,
      [width * (left + 0.19), width * (right - 0.51)],
      [width * (left + 0.51), width * (right - 0.19)]
    )
  }
  const box = stop - 4.56
  line(neck, stop, right, right)
  for (let s = neck; s < box; s += 5.71) band(s, Math.min(box, s + 2.97), left - 0.053, left + 0.053)
  band(box, stop, -north, right, 'asphalt:#aa8178', -0.005)
  for (const s of [box, stop]) band(s - 0.19, s, -north, right)
  cycle(k, ...at(box + 2.17, -1.76), west)
}

// 4 Long Road, the Coppice. The April 2022 photo shows the stepped
// perimeter, low shoulders and a closed gate behind them.
// https://commons.wikimedia.org/wiki/File:Eastern_end_of_Long_Road_-_geograph.org.uk_-_7177902.jpg
// Application 11/1220/FUL identifies iroko gates and a six foot screen.
// Dimensions and the returns hidden by trees are estimated.
function coppice(k: Kit) {
  const faces = ['matte:#382c2c', 'matte:#322929', 'matte:#302829', 'matte:#392f31']
  const leaves = ['matte:#5b372a', 'matte:#533227', 'matte:#603c31', 'matte:#593426']
  const black = 'metal:#292326'
  const h = [1.86, 1.27, 1.92, 1.92, 1.27, 1.86, 1.83, 1.83, 1.83]
  for (const [i, b] of frontage.slice(1).entries()) {
    const a = frontage[i],
      dx = b[0] - a[0],
      dz = b[1] - a[1],
      length = Math.hypot(dx, dz)
    const count = Math.ceil(length / 0.127),
      step = length / count,
      gate = i === 2
    stand(k, a, Math.atan2(-dz, dx), () => {
      const shades = gate ? leaves : faces
      let last = h[i]
      k.box(0, last / 2 - 0.014, 0, 0.123, last + 0.063, 0.133, black)
      for (let j = 0; j < count; j++) {
        const t = (j + 1) / count,
          cut = i === 0 ? Math.max(0, (t - 0.43) / 0.57) : i === 4 ? Math.min(1, t / 0.58) : t
        const top = h[i] + (h[i + 1] - h[i]) * cut
        k.box(
          step * (j + 0.5),
          (last + top) / 4 - 0.065,
          0,
          step - 0.006,
          (last + top) / 2 + 0.13,
          0.082,
          shades[(j * 7 + (j >> 2)) % 4]
        )
        last = top
      }
      const cap = (x: number, y: number, u: number, v: number) =>
        k.box(
          (x + u) / 2,
          (y + v) / 2,
          0,
          Math.hypot(u - x, v - y),
          0.048,
          0.119,
          black,
          0,
          0,
          Math.atan2(v - y, u - x)
        )
      if (i === 0) {
        cap(0, h[i], length * 0.43, h[i])
        cap(length * 0.43, h[i], length, h[i + 1])
      } else if (i === 4) {
        cap(0, h[i], length * 0.58, h[i + 1])
        cap(length * 0.58, h[i + 1], length, h[i + 1])
      } else cap(0, h[i], length, h[i + 1])
      if (gate) {
        k.box(length / 2, 0.961, 0, 0.078, 1.947, 0.13, 'matte:#432820')
        k.box(length / 2 + 0.096, 1.11, -0.078, 0.158, 0.031, 0.053, 'metal:#9d9b87')
      }
    })
  }
  stand(k, pier, yaw, () => {
    k.box(0, 0.82, 0, 0.463, 2.02, 0.464, 'brick:#995f46')
    k.box(0, 1.847, 0, 0.503, 0.076, 0.503, 'brick:#ad7254')
  })
  stand(k, frontage[4], yaw + Math.PI, () => {
    k.box(-0.086, 1.133, 0.061, 0.159, 0.242, 0.032, black)
    k.sign(-0.086, 1.133, 0.084, 0.102, 0.178, '4', 'transparent', '#dedbd0', 0, { border: false })
  })
  pave(k, [at(82.82, 6.18), at(87.53, 6.18), at(87.21, 10.61), at(83.1, 10.61)], -0.021, 'looseGravel:#bfab89')
}

// The sign is visible against the north gardens in the 2008 photograph.
// The lettering is too small to read there, so use the destinations
// of the three mapped arms. Leave out the temporary warning plate.
function directionBoard(k: Kit) {
  const black = '#302f30',
    white = '#eeeadd'
  for (const leg of legs) stand(k, leg, 0, () => k.cyl(0, 1.55, 0, 0.037, 0.042, 3.46, 'metal:#9d9d99', 8))
  stand(k, direction, west, () => {
    k.box(0, 2.908, 0, 1.686, 1.438, 0.06, black)
    k.box(0, 2.908, 0.032, 1.628, 1.382, 0.012, white)
    for (const y of [2.689, 3.135]) k.box(0, y, 0.042, 1.623, 0.028, 0.012, black)
    for (const [label, y, turn] of [
      ['Cherry Hinton', 3.36, 0],
      ['City centre', 2.91, 1],
      ['Addenbrooke’s', 2.46, -1],
    ] as const) {
      const x = turn === -1 ? -0.154 : 0.145
      k.sign(x, y, 0.047, 1.21, 0.273, label, 'transparent', black, 0, { border: false })
      k.at(turn === -1 ? 0.627 : -0.627, y, 0.049, 0, () => {
        if (turn) {
          k.box(0, 0, 0, 0.216, 0.043, 0.01, black)
          for (const s of [-1, 1])
            k.box(-0.064 * turn, 0.047 * s, 0, 0.149, 0.044, 0.011, black, 0, 0, s * turn * 0.735)
        } else {
          k.box(0, 0, 0, 0.043, 0.216, 0.01, black)
          for (const s of [-1, 1]) k.box(0.047 * s, 0.064, 0, 0.044, 0.149, 0.011, black, 0, 0, s * 0.735)
        }
      })
    }
  })
}

// Foliage under the main crowns, particularly the darker low limbs
// over the timber screen. Each limb starts at a trunk in the plan.
function lowBranch(k: Kit, s: number, r: number, h: number, out: number, reach: number) {
  const [x, z] = at(s, r),
    leaves = foliage(out < 0 ? '#57703d' : '#58723e'),
    rand = rng(Math.round(s * 147))
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const bark = 'bark:#5b4e3f'
      k.rod(0, h - 1.1, 0, out * 0.58, h, reach * 0.58, 0.094, bark, 6)
      leafSprays(k, [out * 0.52, h + 0.29, reach * 0.52], 1.58, leaves, rand, 136)
      for (const sign of [-1, 1]) {
        const u = out - sign * reach * 0.26,
          v = reach + sign * out * 0.26
        k.rod(out * 0.58, h, reach * 0.58, u, h + 0.36, v, 0.052, bark, 6)
        leafSprays(k, [u, h + 0.39 + sign * 0.34, v], sign > 0 ? 1.73 : 1.52, leaves, rand, 144)
      }
    })
  )
}

function* paint(k: Kit) {
  // The opposite head is a repeater seen from Hills Road. Keep the
  // turn across w215386040 and both cycle paths free.
  signal(k, signals[0], [west], false)
  signal(k, signals[1], [west + Math.PI], false)
  for (const [i, p] of lamps.entries()) lampColumn(k, ...p, i === 3 ? yaw + Math.PI : yaw, 8.42)
  directionBoard(k)
  stand(k, lamps[4], west, () => {
    k.box(0, 2.559, 0.089, 0.608, 0.374, 0.038, 'enamel:#27609b')
    // Small bicycle route marker on the approach.
    const light = '#d9e1d8'
    for (const x of [-0.128, 0.128]) {
      k.cyl(x, 2.503, 0.112, 0.078, 0.078, 0.012, light, 12, Math.PI / 2)
      k.cyl(x, 2.503, 0.117, 0.059, 0.059, 0.012, 'enamel:#27609b', 12, Math.PI / 2)
    }
    for (const x of [-0.084, 0.044]) k.box(x, 2.569, 0.13, 0.017, 0.161, 0.01, light, 0, 0, -0.59)
    k.box(0, 2.521, 0.13, 0.24, 0.017, 0.011, light)
    k.box(0.108, 2.563, 0.13, 0.018, 0.141, 0.011, light, 0, 0, 0.25)
    k.box(0, 2.615, 0.133, 0.17, 0.014, 0.01, light)
  })
  // The blue board and bollard stand on either side of the path.
  // https://www.cuh.nhs.uk/about-us/our-structure/other-departments/accommodation/
  stand(k, blue, west - 0.28, () => {
    k.cyl(0, 1.22, 0, 0.047, 0.047, 2.65, 'metal:#92918a', 8)
    k.box(0, 2.351, 0, 1.64, 0.645, 0.064, 'enamel:#185383')
    k.sign(0, 2.462, 0.037, 1.41, 0.233, 'Adrian Way', 'transparent', '#eeeeda', 0, { border: false })
    k.sign(0, 2.231, 0.037, 1.42, 0.165, 'Staff accommodation', 'transparent', '#eeeeda', 0, { border: false })
  })
  stand(k, entry, west, () => {
    k.box(0, 0.472, 0, 0.351, 1.135, 0.284, 'matte:#e0ded3')
    k.box(0, 0.551, 0.148, 0.26, 0.763, 0.017, 'enamel:#d8ae44')
  })
  yield
  coppice(k)
  yield
  for (const { line, height, depth, trim } of screens) {
    if (trim) clippedHedge(k, line, height, depth, trim)
    else
      thicket(k, line, depth, height, {
        core: ['#425329', '#485e32', '#536937'],
        sprays: 5.57,
        size: 0.57,
        rough: 0.08,
      })
    yield
  }
  // Infill behind the cut front edge. The low sprays screen the garden
  // walls but leave daylight above the shared paths and drives.
  for (const [s, r, size] of [
    [-57.41, -11.77, 5.52],
    [-51.3, -11.92, 5.12],
    [-44, -11.78, 5.91],
    [-12.04, -11.46, 3.45],
    [-59.94, 10.11, 5.72],
    [-53.62, 10.42, 5.97],
    [-45.75, 10.46, 5.22],
    [-32.72, 10.53, 4.8],
    [-27.51, 10.67, 5.45],
    [-22.13, 10.43, 4.81],
    [-16.19, 10.4, 5.46],
    [-10.39, 10.85, 6.43],
    [7.35, -11.34, 5.13],
    [13.39, -11.62, 6.18],
    [18.81, -11.56, 5.64],
    [25.92, -10.94, 4.49],
    [33.55, -11.17, 4.98],
    [37.87, -11.76, 5.61],
    [46.28, -17.49, 6.71],
    [48.23, -13.67, 4.66],
    [50.91, -17.92, 6.53],
    [53.88, -18.21, 6.82],
    [59.32, -16.34, 6.14],
    [65.27, -17.71, 6.17],
    [71.37, -19.64, 6.55],
    [53.32, -11.48, 4.43],
    [58.53, -12.62, 5.87],
    [65.58, -11.89, 5.13],
    [71.75, -11.63, 5.63],
    [76.16, -10.85, 4.64],
    [80.62, -12.18, 5.73],
    [86.87, -11.87, 4.95],
    [91.96, -11.59, 5.37],
    [96.57, -11.74, 5.55],
    [101.72, -11.86, 6.52],
    [108.18, -11.77, 6.22],
    [112.72, -10.74, 4.87],
    [117.36, -11.17, 5.24],
    [8.76, 12.88, 5.07],
    [13.92, 12.81, 6.5],
    [21.49, 13.39, 5.96],
    [28.63, 11.77, 5.99],
    [39.13, 12.39, 4.56],
    [47.22, 11.46, 5.81],
    [54.33, 11.49, 5.21],
    [60.87, 11.64, 5.32],
    [70.82, 12.32, 5.51],
    [80.84, 13.08, 6.14],
    [89.44, 13.26, 5.23],
    [93.31, 9.84, 2.89],
    [93.54, 13.98, 6.31],
    [90.89, 15.19, 5.36],
    [86.35, 15.21, 6.41],
    [80.41, 16.24, 6.65],
    [73.64, 15.87, 7.44],
    [100.93, 11.54, 5.29],
    [104.82, 11.38, 4.85],
    [108.91, 11.53, 6.06],
    [115.92, 11.87, 5.49],
  ]) {
    const [x, z] = at(s, r)
    const leaves = foliage(s === 93.31 ? '#804931' : s % 3 < 1 ? '#4a652f' : '#344f2e')
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.085, z], size, size, leaves, {
        seed: s,
        size: Math.min(0.91, size * 0.23),
        sides: 8,
        cards: size > 4.8 ? 184 : 122,
      })
    )
  }
  yield
  lowBranch(k, 80.23, 10.18, 5.57, -3.82, -3.29)
  lowBranch(k, 82.54, 9.26, 5.29, 2.27, -2.54)
  lowBranch(k, 87.81, 9.31, 5.97, 1.96, -3.33)
  lowBranch(k, 89.01, 11.47, 6.18, 3.55, -2.09)
  lowBranch(k, 46.42, -17.06, 6.82, 2.89, 3.74)
  lowBranch(k, -20.34, 10.13, 5.94, -1.38, -4.67)
  lowBranch(k, -11.49, 10.31, 6.24, 2.41, -5.14)
  yield
}

export default { ribbon, paint } satisfies Place
