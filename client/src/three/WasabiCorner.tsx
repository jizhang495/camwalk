import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { Model } from './Model'
import { panel, stroke, type Point } from './blocks/botolphMasonry'
import type { ShopOpening } from './blocks/shopBacking'
import { limestone } from './limestone'
import { length, yawOf } from './roadPlan'
import { windowGlass } from './wallPanel'
import { wasabiBar, wasabiCounter, wasabiEntry, wasabiLighting, wasabiShelves } from './wasabiDisplay'

type Face = [Vec2, Vec2]
// 23–23A Petty Cury, w1211951052. Hugh Venables, 19 August 2015.
// https://www.geograph.org.uk/photo/4630959
// The glass door follows the ground-floor chamfer while
// the bays above the cornice project out on three separate planes.
const street: Face = [
  [251.5, -155.37],
  [243.34, -166.12],
]
const corner: Face = [[250.94, -153.47], street[0]]
const cury: Face = [[243.18, -150], corner[0]]
// The survey breaks the straight shop window at an intermediate vertex.
// Retain solid masonry behind the separate arched entrance on the right.
const joint: Vec2 = [249.98, -157.34]
const sidney = 0.79
const head = 3.76
const floor = 0.185
export const wasabiOpenings: ShopOpening[] = [
  { from: cury[0], to: cury[1], head },
  { from: corner[0], to: corner[1], head },
  { from: street[0], to: joint, head },
  {
    from: joint,
    to: street[1],
    span: [0, (length(...street) * sidney - length(street[0], joint)) / length(joint, street[1])],
    head,
  },
]
const stone = limestone('#c3ad86'),
  ashlar = limestone('#c6b79b'),
  coping = limestone('#a39982', 0.3),
  drip = limestone('#796e59', 0.54),
  bronze = 'metal:#484844'
function point([a, b]: Face, u: number, d = 0): Vec2 {
  const r = d / length(a, b)
  return [a[0] + (b[0] - a[0]) * u + (a[1] - b[1]) * r, a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) * r]
}
function along(k: Kit, wall: Face, paint: (w: number) => void) {
  k.at(wall[0][0], 0, wall[0][1], yawOf(...wall), () => paint(length(...wall)))
}

// Normalized horizontal reveals after rectification of Hugh Venables'
// photograph. The two middle bays have an extra stone mullion.
const lower = [
  [0.062, 0.198, 3],
  [0.266, 0.467, 4],
  [0.537, 0.726, 4],
  [0.792, 0.931, 3],
]
const upper = [
  [0.071, 0.19, 2],
  [0.284, 0.438, 3],
  [0.553, 0.698, 3],
  [0.802, 0.891, 2],
]
// The lead grid stays planar while the narrow white opening lights
// project on hinges. Use a darker, unglazed reveal behind an open light.
function casement(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  seed: number,
  open = false,
  strip?: number
) {
  const low = y < 6.8
  const shades = low ? ['#44473d', '#434349', '#383d33'] : ['#87827e', '#7e8082', '#7b7770']
  const cols = Math.max(3, Math.round(w / 0.147))
  const rows = Math.round(h / 0.189)
  const metal = '#eeeae1'
  const oriel = w > 0.94
  function light() {
    const shade = shades[seed % shades.length]
    if (y > 9 || oriel) {
      // The canted lights face the open sky above the junction. Keep
      // the reflection on a clear pane in front of the darker room.
      const sill = oriel && y > 9 ? 0.37 : 0.14
      const split = h * (sill - 0.5)
      panel(k, 0, (split - h / 2) / 2, -0.015, w, h * sill, '#373e37', 0.41, 0.81)
      panel(k, 0, (split + h / 2) / 2, -0.015, w, h * (1 - sill), shade, 0.79, 1.07)
      panel(k, 0, 0, 0, w, h, 'plateGlass:#8a9fa6')
    } else {
      windowGlass(k, 0, 0, 0, w, h, 0, low, 'glass:' + shade)
    }
    for (let i = 1; i < cols; i++) panel(k, (i / cols - 0.5) * w, 0, 0.006, 0.012, h, '#464744')
    for (let j = 1; j < rows; j++) panel(k, 0, (j / rows - 0.5) * h, 0.008, w, 0.012, '#585955')
    for (const s of [-1, 1]) {
      if (open) {
        k.box(s * (w / 2 - 0.014), 0, 0.007, 0.028, h, 0.037, metal)
        k.box(0, s * (h / 2 - 0.014), 0.007, w - 0.056, 0.028, 0.037, metal)
      } else {
        panel(k, s * (w / 2 - 0.029), 0, 0.022, 0.036, h, metal)
        panel(k, 0, s * (h / 2 - 0.029), 0.022, w - 0.092, 0.036, metal)
      }
    }
    if (open) stroke(k, -w * 0.4, -0.146, w * 0.4, -0.119, 0.015, 0.029, '!#eedfbf')
    if (strip !== undefined)
      stroke(k, -w * 0.4, strip - 0.056, w * 0.4, strip + 0.056, 0.013, 0.019, '!#dcdabc')
  }
  if (open) {
    panel(k, x, y, 0.103, w, h, '#343632', 0.39, 0.92)
    panel(k, x - w * 0.399, y, 0.114, 0.033, h, '#645745')
    k.at(x + w / 2, y, 0.191, y > 10 ? 0.82 : 0.731, () => k.at(-w / 2, 0, 0, 0, light))
  } else k.at(x, y, 0.116, 0, light)
}

function reveals(k: Kit, width: number, windows: number[][], transom: boolean, sidney: boolean) {
  const y = transom ? 5.69 : 9.29,
    h = transom ? 2.14 : 1.27
  for (const [index, [start, end, n]] of windows.entries()) {
    const x0 = start * width,
      x1 = end * width,
      mid = (x0 + x1) * 0.5,
      w = x1 - x0
    for (let i = 0; i < n; i++) {
      const x = x0 + (w * (i + 0.5)) / n
      const span = w / n - 0.067
      const seed = index * 5 + i
      if (transom) {
        const strip = sidney && index === 2 ? 0.116 + (i - 1.5) * 0.138 : undefined
        casement(k, x, y + h * 0.26, span, h * 0.52 - 0.074, seed, false, strip)
        casement(k, x, y + h * 0.76, span, h * 0.48 - 0.078, seed + 1)
      } else casement(k, x, y + h / 2, span, h - 0.072, seed, sidney && index === 0 && i === 1)
    }
    k.box(mid, y, 0.15, w + 0.194, 0.078, 0.249, stone)
    k.box(mid, y + h, 0.122, w + 0.146, 0.094, 0.177, coping)
    for (let j = 0; j <= n; j++) {
      const x = x0 + (w * j) / n
      k.box(x, y + h * 0.5, 0.122, 0.078, h, 0.16, stone)
      k.box(x, y + h * 0.5, 0.212, 0.051, h, 0.028, '#c7ad7d')
      if (!j || j === n) k.box(x + (j ? 1 : -1) * 0.061, y + h * 0.5, 0.116, 0.063, h, 0.119, stone)
    }
    if (transom) {
      k.box(mid, y + h * 0.52, 0.148, w, 0.084, 0.16, stone)
      k.box(mid, y + h + 0.05, 0.169, w + 0.219, 0.058, 0.201, drip)
    } else {
      k.box(mid, y + h + 0.11, 0.127, w + 0.359, 0.084, 0.237, drip)
      for (const dx of [-1, 1])
        k.box(mid + dx * (w * 0.5 + 0.135), y + h + 0.016, 0.139, 0.079, 0.178, 0.206, coping)
    }
  }
}

function pitch(k: Kit, x: number, r: number, base: number, high: number, depth: number) {
  k.tri([x - r, base, 0.087], [x + r, base, 0.087], [x, base + high, 0.087], ashlar, undefined, [1, 1, 0.73])
  for (const dir of [-1, 1]) {
    const left = x + dir * r,
      top = base + high
    k.tri([left, base, 0.063], [x, top, 0.063], [x, top, -depth], 'slate:#726552')
    k.tri([left, base, 0.063], [left, base, -depth], [x, top, -depth], 'slate:#726552')
    k.box(
      (x + left) * 0.5,
      base + high * 0.5,
      0.122,
      Math.hypot(high, r) + 0.126,
      0.107,
      0.266,
      coping,
      0,
      0,
      -dir * Math.atan2(high, r)
    )
  }
  k.box(x, base + high + 0.055, 0.083, 0.211, 0.248, 0.251, coping)
  k.box(x, base + high + 0.225, 0.083, 0.241, 0.092, 0.259, coping)
  k.cyl(x, base + high + 0.42, 0.083, 0.039, 0.105, 0.344, coping, 8)
  k.ball(x, base + high + 0.612, 0.083, 0.061, 0.07, 0.061, coping)
}

// The five broad lobes of the relief sit above the oriel's stone band.
// Keep both its rim and the recessed centre visible at an oblique angle.
function rose(k: Kit) {
  const petal = (i: number, r: number, depth: number, wave: number): Point => {
    const a = (Math.PI * i) / 20
    const radius = r + wave * Math.cos(5 * a)
    return [Math.sin(a) * radius, Math.cos(a) * radius, depth]
  }
  const rings: [number, number, number][] = [
    [0.333, 0.12, 0],
    [0.302, 0.154, 0],
    [0.269, 0.127, 0],
    [0.213, 0.208, 0.047],
    [0.134, 0.152, 0.026],
    [0.086, 0.213, -0.031],
    [0.034, 0.183, 0],
  ]
  for (let j = 1; j < rings.length; j++) {
    const tint = j % 2 ? stone : coping
    for (let i = 0; i < 40; i++) {
      const a = petal(i, ...rings[j - 1]),
        b = petal(i + 1, ...rings[j - 1]),
        c = petal(i + 1, ...rings[j]),
        d = petal(i, ...rings[j])
      k.tri(a, d, c, tint)
      k.tri(a, c, b, tint)
    }
  }
  k.ball(0, 0, 0.191, 0.051, 0.051, 0.055, stone)
}

// Dressed stone, darker in the corner, under the eaves and below the
// hood moulds. Preserve the common, metre-scaled UVs across every block.
function courses(k: Kit, width: number, first: boolean) {
  const bottom = first ? 4.778 : 8.146
  const h = ((first ? 8.146 : 11.6) - bottom) / 11
  const step = first ? 0.917 : 1.049
  for (let row = 0; row < 11; row++) {
    const y = bottom + (row + 0.5) * h
    for (let u = row % 2 ? -step / 2 : 0; u < width; u += step) {
      const a = Math.max(u, 0),
        b = Math.min(u + step, width),
        x = (a + b) / 2
      const variation = Math.sin(u * 16.78 + row * 12.41 + u * row)
      const eaves = !first && row > 8
      const edge = x < 0.69 || width - x < 0.45
      const shadow = 1 + (first ? 0.12 : 0.08) * variation - (edge ? 0.17 : 0)
      const face = first ? stone : eaves && variation < -0.27 ? coping : ashlar
      panel(k, x, y, 0.074, b - a, h, face, shadow, shadow * (eaves ? 0.87 : 1))
    }
  }
}

function roofEdge(k: Kit, w: number) {
  // Continue the short slate pitch visible between the two gables.
  // Its front starts at the survey eave, the back stops below the ridge.
  k.box(w / 2, 12.524, -0.957, w - 0.104, 2.692, 0.079, 'slate:#90826d', -0.816)
  for (let i = 1; i < 12; i++) {
    const t = i / 12
    k.box(w / 2, 11.63 + 1.843 * t, 0.071 - 1.96 * t, w - 0.113, 0.031, 0.062, '#50493d', -0.816)
  }
  // The rainwater head on the break in the wall marks the turn into Boots.
  const x = w - 0.103
  k.cyl(x, 7.202, 0.334, 0.061, 0.061, 5.629, bronze, 10)
  k.box(x, 10.16, 0.288, 0.306, 0.247, 0.314, bronze)
  k.box(x, 10.318, 0.288, 0.384, 0.078, 0.362, bronze)
  k.rod(x, 10.349, 0.28, x, 10.529, 0.128, 0.057, bronze, 10)
  for (const y of [5.094, 7.891, 9.813]) {
    k.box(x, y, 0.197, 0.157, 0.061, 0.23, bronze)
    k.cyl(x, y, 0.334, 0.079, 0.079, 0.063, bronze, 10)
  }
  k.rod(x, 4.393, 0.334, x, 4.259, 0.079, 0.059, bronze, 10)
}

function upperWalls(k: Kit) {
  for (const wall of [street, cury])
    along(k, wall, (w) => {
      const main = wall === street
      // Return bay counts are estimates.
      courses(k, w, true)
      courses(k, w, false)
      reveals(
        k,
        w,
        main
          ? lower
          : [
              [0.083, 0.302, 3],
              [0.37, 0.58, 3],
              [0.751, 0.964, 3],
            ],
        true,
        main
      )
      reveals(
        k,
        w,
        main
          ? upper
          : [
              [0.098, 0.287, 2],
              [0.381, 0.525, 2],
              [0.765, 0.949, 2],
            ],
        false,
        main
      )
      for (const y of [4.78, 8.145, 11.6]) k.box(w / 2, y, 0.11, w + 0.085, 0.076, 0.231, drip)
      const x = w * (main ? 0.238 : 0.34)
      const y = main ? 8.91 : 8.303
      const r = main ? 0.327 : 0.199
      k.box(x, y - 0.32, 0.119, 0.139, 0.322, 0.127, bronze)
      k.rod(x, y - 0.33, 0.128, x, y - 0.185, 0.552, 0.042, bronze)
      k.ball(x, y, 0.562, r, r * 0.91, r, '#55514c')
      k.ball(x, y + r * 0.19, 0.562, r * 0.97, r * 0.82, r * 0.97, '#f4f2ea')
      k.cyl(x, y + 0.023, 0.562, r * 1.053, r * 1.053, 0.066, bronze, 20)
      if (main) {
        roofEdge(k, w)
        pitch(k, w * 0.361, w * 0.104, 11.56, 1.507, 1.88)
        pitch(k, w * 0.624, w * 0.098, 11.56, 1.496, 1.88)
        k.box(w * 0.38, 12.962, -1.54, 0.637, 1.8, 0.727, stone)
        k.box(w * 0.38, 13.832, -1.54, 0.74, 0.166, 0.852, coping)
        k.box(w * 0.16, 5.117, 0.157, 0.234, 0.192, 0.106, '#313f57')
        k.tri(
          [w * 0.16 - 0.109, 5.154, 0.216],
          [w * 0.16, 5.018, 0.216],
          [w * 0.16 + 0.109, 5.154, 0.216],
          '#ebecdf'
        )
      }
    })
  // The carved crest, hood mouldings and lead lights are separate from
  // the glass doors so the silhouette holds when walking into Petty Cury.
  const a = point(corner, 0.207, 0.441),
    b = point(corner, 0.793, 0.441)
  const facets: Face[] = [
    [corner[0], a],
    [a, b],
    [b, corner[1]],
  ]
  for (const [j, wall] of facets.entries()) {
    const mid = j === 1
    along(k, wall, (w) => {
      k.box(w / 2, 8.167, -0.207, w + 0.04, 6.896, 0.581, stone)
      const width = w - 0.066
      casement(k, w / 2, 6.154, width, 0.955, j)
      casement(k, w / 2, 7.293, width, 1.191, j + 1)
      casement(k, w / 2, 10.538, width, 1.292, j + 2, j === 2)
      for (const [y, h] of [
        [5.203, 0.364],
        [8.953, 0.799],
      ]) {
        k.box(w / 2, y, 0.084, w - 0.133, h, 0.043, coping)
        k.box(w / 2, y, 0.101, w - 0.191, h - 0.059, 0.036, ashlar)
      }
      if (mid) k.at(w / 2, 8.953, 0, 0, () => rose(k))
      for (const [y, d] of [
        [4.46, 0.22],
        [4.597, 0.307],
        [4.783, 0.38],
        [8.17, 0.272],
        [11.602, 0.315],
      ])
        k.box(w / 2, y, 0.103, w + 0.083, 0.102, d, y === 8.17 || y === 4.783 ? drip : coping)
      for (const x of [0, w]) k.box(x, 8.355, 0.116, 0.078, 6.68, 0.148, stone)
      for (const y of [5.644, 6.665, 7.92, 9.858, 11.219]) k.box(w / 2, y, 0.112, w, 0.072, 0.177, stone)
    })
  }
  along(k, corner, (w) => {
    pitch(k, w / 2, w * 0.522, 11.537, 1.765, 0.955)
    for (let i = 0; i < 3; i++) {
      const x = 0.119 + (i * (w - 0.238)) / 2,
        d = i === 1 ? 0.492 : 0.22
      k.box(x, 11.912, d, 0.337, 0.597, 0.339, stone)
      k.box(x, 12.198, d, 0.399, 0.099, 0.384, coping)
      if (i !== 1) k.ball(x, 12.353, d, 0.121, 0.132, 0.121, coping)
    }
  })
}

function storefront(k: Kit) {
  // Run the three planes to a mitre on both sides of the corner doors.
  // The upper bay projects independently of the glazing.
  const z = 0.115
  const west = z * Math.tan((yawOf(...corner) - yawOf(...cury)) / 2)
  const east = z * Math.tan((yawOf(...street) - yawOf(...corner)) / 2)
  const end = point(street, sidney, z)
  // The party wall runs obliquely behind the chillers. Close its far
  // end against the partition beside the stone entrance, inside the plot.
  const back = point(street, sidney, -7.34)
  const rear: Face = [cury[0], back]
  const outline = [
    point(cury, 0, z),
    point(corner, -west / length(...corner), z),
    point(corner, 1 + east / length(...corner), z),
    end,
    back,
    cury[0],
  ]
  for (const y of [floor, head]) {
    const ring: Point[] = outline.map(([x, z]) => [x, y, z])
    // The corner catches daylight from both streets, fading towards
    // the back of the shop. Leave the actual window transparent.
    const shade = [0.46, 1, 1, 0.58, 0.2, 0.46]
    if (y === head) {
      ring.reverse()
      shade.reverse()
    }
    for (let i = 2; i < ring.length; i++)
      k.tri(ring[0], ring[i - 1], ring[i], y === head ? '#9a9e83' : 'honedStone:#7a7858', undefined, [
        shade[0],
        shade[i - 1],
        shade[i],
      ])
  }
  along(k, rear, (w) => {
    k.box(w / 2, head / 2, 0.129, w, head, 0.254, '#686d4c')
    k.at(0, floor, 0.262, 0, () => wasabiShelves(k))
  })
  along(k, street, (w) => {
    const width = w * sidney
    k.box(width - 0.046, head / 2, -3.618, 0.098, head, 7.49, '#788059')
    k.at(width - 0.102, floor, -4.61, -Math.PI / 2, () => wasabiCounter(k))
    wasabiLighting(k)
  })
  for (const wall of [cury, corner, street]) {
    const entry = wall === corner
    const fraction = wall === street ? sidney : 1
    along(k, wall, (w) => {
      const L = w * fraction
      const left = entry ? -west : wall === street ? -east : 0
      const right = entry ? L + east : wall === cury ? L + west : L
      const span = right - left,
        mid = (left + right) / 2
      panel(k, w / 2, 4.465, 0.074, w, 0.565, stone, 1.02, 0.67)
      for (const [y, h, d] of [
        [4.202, 0.09, 0.321],
        [4.472, 0.064, 0.246],
        [4.735, 0.085, 0.35],
      ])
        k.box((left + right + w - L) / 2, y, 0.09, span + w - L, h, d, y === 4.202 ? drip : coping)
      k.box(mid, 4.055, 0.137, span, 0.26, 0.348, '#c9b6a5')
      k.box(mid, 3.84, 0.154, span, 0.198, 0.292, '#c6d6d1')
      panel(k, mid, (head + floor) / 2, z, span, head - floor, 'plateGlass:#adc1c4')
      k.box(mid, 0.054, z - 0.075, span, 0.264, 0.164, 'metal:#888f88')
      for (const x of [left, right]) k.box(x, 1.953, z, 0.044, 3.62, 0.05, 'metal:#89928e')
      if (entry) {
        wasabiEntry(k, w, z)
      } else {
        const n = wall === street ? 5 : 4
        for (let i = 1; i < n; i++) {
          k.box(left + (span * i) / n, 1.964, z, 0.012, 3.6, 0.017, 'metal:#91a39d')
        }
        k.at(0, floor, 0, 0, () => wasabiBar(k, L, wall === street))
      }
    })
  }
  along(k, street, (w) => {
    const x = w * 0.896
    k.box(x, 2.075, 0.033, w * 0.212, 4.211, 0.121, stone)
    k.box(x, 1.461, 0.11, 1.739, 2.879, 0.102, '#342721')
    for (const dx of [-1, 1]) {
      k.box(x + dx * 0.957, 1.614, 0.201, 0.239, 3.207, 0.248, stone)
      k.box(x + dx * 0.965, 3.061, 0.178, 0.341, 0.139, 0.32, coping)
      k.box(x + dx * 0.431, 1.091, 0.175, 0.757, 2.084, 0.054, '#483027')
      for (const y of [0.606, 1.6]) k.box(x + dx * 0.43, y, 0.214, 0.624, 0.875, 0.052, '#38251d')
      k.box(x + dx * 0.141, 1.054, 0.25, 0.059, 0.279, 0.061, 'metal:#b38752')
      k.box(x + dx * 0.747, 1.176, 0.238, 0.067, 2.34, 0.125, bronze)
    }
    k.box(x, 3.34, 0.179, 2.43, 0.117, 0.374, coping)
    k.box(x, 3.795, 0.133, 1.233, 0.473, 0.114, coping)
    k.box(x, 3.795, 0.195, 1.124, 0.361, 0.056, stone)
    k.box(x, 2.299, 0.189, 1.683, 0.098, 0.152, '#281c1a')
    k.box(x, 1.058, 0.213, 0.088, 2.116, 0.054, '#35271d')
    for (const dx of [-0.352, 0, 0.352])
      k.box(x + dx, 2.541, 0.208, 0.047, dx ? 0.446 : 0.488, 0.048, '#342721')
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * i) / 18,
        b = (Math.PI * (i + 1)) / 18
      const u = 0.789 * Math.cos(a),
        v = 0.789 * Math.cos(b),
        A = 0.548 * Math.sin(a),
        B = 0.548 * Math.sin(b)
      k.tri([x, 2.29, 0.172], [x + u, 2.29 + A, 0.172], [x + v, 2.29 + B, 0.172], 'glass:#363934')
      k.box(
        x + (u + v) / 2,
        2.29 + (A + B) / 2,
        0.225,
        Math.hypot(v - u, B - A) + 0.015,
        0.147,
        0.179,
        stone,
        0,
        0,
        Math.atan2(B - A, v - u)
      )
    }
  })
}

function paint(k: Kit) {
  upperWalls(k)
  storefront(k)
}

export function WasabiCorner() {
  return <Model paint={paint} />
}
