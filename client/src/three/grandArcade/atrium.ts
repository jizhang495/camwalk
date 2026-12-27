import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { hallEnd, hallHalf } from '../arcadePlan'
import type { Kit } from '../kit'

// Only the view under and between the two bridges. The sides splay out to
// John Lewis on the left and the turn to Lion Yard on the right. Approximate
// the angles of w375384960 and the gallery edges of w1539977596, w1541037816.
// https://www.geograph.org.uk/photo/6499387
// https://www.geograph.org.uk/photo/6660579
const buff = 'portland:#f6d8ac',
  rail = 'metal:#333943',
  light = '!#fff1ce'
const court: Vec2[] = [
  [-5.14, -hallEnd],
  [18.4, -hallEnd],
  [18.4, -95.9],
  [-12.1, -88.8],
]
const top = 16.5

// Map a unit grid onto the tapering floor and the broader glazed roof.
function courtGrid(k: Kit, sky: string) {
  const [a, b, c, d] = court
  function at(u: number, v: number, y: number): [number, number, number] {
    const left = a[0] + v * (d[0] - a[0])
    return [left + u * (b[0] - left), y, a[1] + v * (d[1] - a[1] + u * (c[1] - d[1]))]
  }
  const stones = ['enamel:#f8ead6', 'enamel:#efdfc7', 'enamel:#f1e4d2', 'enamel:#fff4e1']
  const shade = (t: number) => 1.13 + 0.34 * Math.sin(Math.PI * t)
  const next = rng(375384960)
  k.convexGround(court, -0.015, '#917f6a')
  for (let i = 0; i < 25; i++)
    for (let j = 0; j < 30; j++) {
      const u = i / 25,
        v = j / 30,
        right = u + 1 / 25 - 0.0002,
        end = v + 1 / 30 - 0.0002
      const tint = stones[Math.floor(next(stones.length))]
      const p = at(u, v, 0),
        q = at(right, end, 0)
      k.tri(p, at(right, v, 0), q, tint, undefined, [shade(v), shade(v), shade(end)])
      k.tri(p, q, at(u, end, 0), tint, undefined, [shade(v), shade(end), shade(end)])
    }

  // A shallow dome on the four straight edges. Alternate the diagonal
  // glazing bars, thin enough here to draw as strips just under the glass.
  const pane = (i: number, j: number) => {
    const u = i / 16,
      v = j / 18
    return at(u, v, top + 1.25 * (4 * u * (1 - u)) * (4 * v * (1 - v)))
  }
  const glow = (y: number) => 0.88 + 0.34 * (y - top)
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 18; j++) {
      const flip = (i + j) % 2
      const p = pane(i, j + flip),
        q = pane(i + 1, j + 1 - flip)
      const r = pane(i + 1, j + flip),
        s = pane(i, j + 1 - flip)
      k.tri(p, q, r, sky, undefined, [glow(p[1]), glow(q[1]), glow(r[1])])
      k.tri(p, s, q, sky, undefined, [glow(p[1]), glow(s[1]), glow(q[1])])
      const white = '#e2eaec'
      p[1] -= 0.1
      q[1] -= 0.1
      k.tri(p, q, [p[0] + 0.12, p[1], p[2]], white)
      k.tri(q, [q[0] + 0.12, q[1], q[2]], [p[0] + 0.12, p[1], p[2]], white)
    }
}

// Distant pickets and display backdrops only show one face.
function panel(k: Kit, x: number, lo: number, z: number, w: number, h: number, colour: string) {
  const l = x - w / 2,
    r = x + w / 2,
    hi = lo + h
  k.tri([l, lo, z], [r, lo, z], [r, hi, z], colour)
  k.tri([l, lo, z], [r, hi, z], [l, hi, z], colour)
}

function galleries(k: Kit, width: number, depth: number) {
  const panels = Math.round(width / 1.38)
  for (const y of [5.12, 10.08]) {
    k.box(width / 2, y - 0.29, depth / 2, width, 0.56, depth, '#fff4de')
    k.box(width / 2, y - 0.175, depth, width, 0.45, 0.12, '#333943')
    k.box(width / 2, y + 1.1, depth, width, 0.058, 0.092, '#b67945')
    for (let i = 0; i <= panels * 10; i++) {
      const x = (width * i) / (panels * 10)
      if (i % 10 === 0) k.box(x, y + 0.34, depth, 0.08, 1.48, 0.15, rail)
      else panel(k, x, y + 0.05, depth, 0.022, 1.05, rail)
    }
  }
}

function shops(k: Kit, width: number) {
  const bay = width / 4
  galleries(k, width, 2.9)
  // The next pair spans the opening to Lion Yard, at right angles to this
  // elevation. Leave the passage underneath visible around the corner.
  k.at(width - 7.15, 0, 2.9, -Math.PI / 2, () => galleries(k, 12.1, 3.64))
  for (let i = 0; i <= 4; i++) {
    const x = bay * i
    k.box(x, 6.71, 2.95, 0.74, 13.46, 0.61, buff)
    k.box(x, 0.42, 2.96, 0.751, 0.84, 0.624, 'stone:#8e7869')
    for (const y of [3.8, 8.3]) k.box(x, y, 3.3, 0.19, 0.52, 0.15, rail)
    if (i === 4) break
    k.at(x + bay / 2, 0, 0, 0, () => {
      k.box(0, 2.25, 0.1, bay, 4.5, 0.18, i ? '#80644b' : '#413a34')
      k.box(0, 7.32, 0.1, bay, 4.36, 0.18, i ? '#664e37' : '#733d2f')
      k.box(0, 11.68, 0.1, bay, 3.19, 0.18, 'perforated:#9baabc')
      if (i === 0) {
        // Splayed entrance to the lift lobby beneath the coffee shop.
        k.box(-2.48, 2.26, 1.38, 1.74, 4.52, 2.29, buff, 0, -0.23)
        k.box(3.16, 2.26, 1.29, 0.65, 4.52, 2.55, buff)
        k.box(1.66, 1.39, 0.25, 2.13, 2.78, 0.12, 'metal:#88837c')
        k.box(1.66, 1.39, 0.32, 0.04, 2.78, 0.03, rail)
        k.box(1.66, 3.03, 0.32, 0.42, 0.12, 0.03, light)
        for (let j = -12; j <= 12; j++) k.box(j * 0.295, 7.25, 0.32, 0.099, 3.4 + (j % 3) / 3, 0.26, '#aa6a47')
        k.sign(0, 7.64, 0.48, 5.92, 0.69, 'STARBUCKS COFFEE', 'transparent', '#ffffff', 0, {
          font: 'Arial',
          weight: 800,
        })
        return
      }
      k.box(0, 3.99, 2.21, bay, 1.08, 0.27, '#3d3436')
      for (let j = -2; j <= 2; j++) {
        const x = j * 1.32
        panel(k, x, 0.5, 0.24, 1.14, 2.58, j % 2 ? '!#ce9963' : '#f3e5ce')
        k.box(x, 0.57, 1.89, 1.29, 1.12, 0.76, '#665446')
        k.box(x, 1.14, 1.89, 1.3, 0.06, 0.8, light)
        if (i === 1) {
          k.box(x, 1.32, 1.89, 0.67, 0.3, 0.44, '#efeae0')
          k.box(x, 1.6, 1.89, 1.28, 0.87, 0.75, 'plateGlass:#bfdeed')
        }
        panel(k, x, 5.35, 0.31, 0.9, 3.77, 'glass:#856a52')
      }
      if (i === 1)
        k.sign(0, 3.99, 2.37, 4.51, 0.91, 'Fraser Hart', 'transparent', '#fff6df', 0, { weight: 400 })
    })
  }
}

function departmentStore(k: Kit, width: number) {
  k.box(width / 2, 6.62, 0.06, width, 13.2, 0.1, '#9cbac4')
  for (let i = 0; i <= 12; i++) {
    const x = (i * width) / 12
    if (i % 4 === 0) k.box(x, 6.66, 0.25, 0.71, 13.37, 0.58, buff)
    else {
      k.box(x, 6.58, 0.17, 0.058, 13.15, 0.09, rail)
      panel(k, x, 0.01, 0.3, 1.68, 3.13, i % 2 ? '!#f3d3a5' : '#775747')
      k.box(x, 1.57, 0.56, 2.1, 3.13, 0.03, 'plateGlass:#c6dee3')
      k.box(x, 2.99, 0.5, 1.38, 0.043, 0.061, light)
      k.box(x - 1.02, 1.57, 0.57, 0.066, 3.13, 0.082, rail)
      if (i < 4 || i > 8) k.box(x, 0.33, 0.41, 1.6, 0.65, 0.22, '#ebddcf')
    }
  }
  for (let y = 3.2; y < 13; y += 2.48) k.box(width / 2, y, 0.2, width, 0.082, 0.12, rail)
  k.box(width / 2, 4.03, 0.67, width / 3, 1.61, 0.26, '!#fffcf2')
  k.sign(width / 2, 4.18, 0.82, 6.55, 0.7, 'JOHN LEWIS', 'transparent', '#20212a', 0, {
    font: 'Arial',
    tracking: 0.19,
  })
  k.sign(width / 2, 3.6, 0.82, 3.31, 0.38, '& PARTNERS', 'transparent', '#20212a', 0, { font: 'Arial' })
}

// A glimpse of the stationary escalator pair behind the Costa seating.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=2
function cafe(k: Kit) {
  // Landing, stone pier and blade sign above the outside tables.
  k.box(11.44, 4.84, -64.74, 6.76, 0.56, 2.48, '#fff4de')
  k.box(8.17, 6.75, -65.66, 0.81, 13.5, 0.86, buff)
  k.box(7.73, 6.78, -65.66, 0.11, 5.45, 0.76, '#333943')
  k.sign(7.66, 6.78, -65.66, 4.53, 0.42, 'THE WHITE COMPANY', 'transparent', '#ffffff', -Math.PI / 2, {
    font: 'Arial',
    weight: 400,
    vertical: true,
  })
  k.at(9.46, 0, -71.84, 0.21, () => {
    const pitch = -Math.atan2(5.12, 12.9),
      length = Math.hypot(12.9, 5.12)
    k.box(0, 2.13, 0, 3.46, 0.86, length, 'metal:#899caa', pitch)
    k.box(-1.74, 2.13, 0, 0.033, 0.61, length, '#455668', pitch)
    for (const x of [-1.73, 0, 1.73]) {
      k.box(x, 3.04, 0, 0.087, 1, length, 'plateGlass:#c0dae6', pitch)
      k.box(x, 3.58, 0, 0.11, 0.082, length, rail, pitch)
      // Level run-out and return into the lower landing.
      k.box(x, 0.58, -6.88, 0.084, 0.84, 0.9, 'plateGlass:#c0dae6')
      k.box(x, 1.02, -6.88, 0.11, 0.082, 0.91, rail)
      k.box(x, 0.94, -7.43, 0.11, 0.082, 0.31, rail, -0.59)
      k.box(x, 0.53, -7.55, 0.11, 0.67, 0.082, rail)
    }
    for (const x of [-0.85, 0.85]) k.box(x, 2.61, 0, 1.58, 0.17, length, rail, pitch)
    k.box(0, 0.11, -6.92, 3.6, 0.22, 1.42, 'metal:#95a8b9')
    for (let i = 0; i < 7; i++) {
      const t = (i - 3) / 7
      k.box(-1.765, 2.13 + t * 5.12, t * 12.9, 0.02, 0.67, 0.024, 'metal:#adb4ba', pitch)
    }
  })
  k.at(3.95, 0, -71.52, 0.21, () => {
    for (const x of [-1, 1]) {
      for (const y of [0.16, 0.86]) k.box(x * 2.08, y, 0, 0.06, 0.05, 6.45, '#593c32')
      for (let j = -2; j <= 2; j++) k.box(x * 2.08, 0.45, 1.6 * j, 0.06, 0.9, 0.06, rail)
      for (const z of [-2, 0, 2]) {
        k.cyl(x, 0.73, z, 0.39, 0.39, 0.067, '#dcac75', 8)
        k.box(x, 0.35, z, 0.13, 0.7, 0.13, rail)
        k.cyl(x + 0.13, 0.834, z, 0.058, 0.058, 0.14, '#fff4de', 8)
        for (const side of [-1, 1]) {
          k.box(x, 0.221, z + side * 0.56, 0.44, 0.45, 0.44, '#653936')
          k.box(x, 0.62, z + side * 0.76, 0.46, 0.48, 0.081, '#982f42')
        }
      }
    }
    k.box(0, 0.87, 3.2, 4.19, 0.06, 0.06, rail)
    k.box(0, 0.48, 3.2, 2.26, 0.74, 0.1, '#852532')
    k.sign(0, 0.48, 3.27, 1.69, 0.51, 'COSTA', 'transparent', '#fff3e2', 0, { font: 'Arial', weight: 900 })
  })
}

export function atrium(k: Kit, night = false, rain = false) {
  courtGrid(k, night ? '!#263753' : rain ? '!#b9cbd5' : '!#a0d0fb')
  const [a, b, c, d] = court
  function wall([x, z]: Vec2, [u, v]: Vec2, detail: (k: Kit, width: number) => void) {
    const width = Math.hypot(u - x, v - z)
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      k.box(width / 2, top / 2, -0.09, width + 0.07, top + 0.1, 0.19, buff)
      k.box(width / 2, top - 0.62, 0.08, width, 1.25, 0.13, rail)
      for (let j = 1; j < 6; j++) k.box(width / 2, top - j * 0.21, 0.16, width, 0.047, 0.16, '#858a8b')
      detail(k, width)
    })
  }
  wall(a, d, departmentStore)
  wall(d, c, shops)
  wall(c, b, () => {
    // Recess behind the escalators. Only a sliver of the next arm shows.
    k.box(7.44, 6.51, 0.06, 14.8, 13.02, 0.08, '#615344')
    for (let i = 0; i < 9; i++) {
      panel(k, 2.4 + i * 1.39, 0.18, 0.23, 1.06, 4.26, i % 3 ? '!#dab783' : '#513931')
      panel(k, 2.4 + i * 1.39, 5.46, 0.23, 1.06, 3.72, 'glass:#7a726b')
    }
  })
  k.at(11.19, 0, -78.95, 0.228, () => {
    k.box(3.82, 6.55, -0.31, 7.6, 13.1, 0.6, buff)
    k.box(0, 6.76, 0, 0.73, 13.52, 0.71, buff)
    k.box(0.99, 13.12, 7.59, 0.41, 1.98, 15.08, buff)
    k.box(3.74, 2.26, 0, 6.63, 4.52, 0.12, '#292320')
    k.box(0.99, 6.1, 7.59, 0.32, 12.2, 15.08, '#ad815d')
    k.at(0.84, 0, 0, -Math.PI / 2, () => {
      galleries(k, 14.92, 1.19)
      // Timber screen behind the escalator stringer.
      panel(k, 7.46, 0, 0.04, 14.92, 0.43, '#67514a')
      for (let i = 0; i < 48; i++) panel(k, 0.15 + 0.31 * i, 0.43, 0.04, 0.052, 4.1, '#765441')
      for (let i = 0; i < 7; i++)
        panel(k, 1.03 + 2.12 * i, 5.34, 0.12, 1.88, 4.1, i % 3 ? 'glass:#a7bac1' : 'glass:#928677')
      panel(k, 7.46, 8.31, 0.14, 14.92, 0.064, rail)
    })
    for (let i = 0; i < 6; i++) panel(k, 1 + i * 1.1, 0.28, 0.13, 0.98, 2.95, '#a39b90')
  })
  for (const x of [a[0], b[0]]) {
    const side = Math.sign(x) * hallHalf
    k.box((x + side) / 2, top / 2, -hallEnd - 0.09, Math.abs(x - side), top, 0.18, buff)
  }
  k.box(0, top - 0.46, -hallEnd - 0.09, 2 * hallHalf, 0.92, 0.18, rail)
  cafe(k)
}
