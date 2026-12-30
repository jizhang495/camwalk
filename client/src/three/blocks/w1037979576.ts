import type { Kit } from '../kit'
import { pipe, plot, side, type Plot } from '../regional/fitzroyParts'
import {
  apron,
  bronze,
  cover,
  light,
  otherWalls,
  pier,
  reveal,
  Roof,
  tile,
  wall,
  type Hole,
} from '../regional/fitzroySouthParts'
import { panel, stroke } from './botolphMasonry'
import { counter, shelves } from './displayJoinery'
import { room, stripLight } from './fitzSouthRooms'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// 38 Fitzroy Street, seen across the junction with City Road.
// Mr Ignavy, 21 August 2026, https://www.geograph.org.uk/photo/8392589
// Keep both surveyed hips behind the projecting eaves. The stair parapet
// and rear service openings are less certain than the two shopping fronts.
const eave = 9,
  slope = 0.47,
  out = 0.55,
  head = 3.7
const brick = 'gault:#d0a673:#baa688:0.64',
  dark = 'enamel:#222329',
  trim = 'enamel:#d5d5cc',
  board = '#242329',
  lime = '#a6d744',
  glass = 'plateGlass:#bdd1d7'
const office = light({
  paint: dark,
  deep: 0.106,
  jamb: brick,
  sill: dark,
  stile: 0.063,
  glass: 'glass:#44484e',
})

// One high strip of glazing below the soffit and isolated square windows below.
function ribbon(l: number, r: number, cols: number): Hole {
  const frame = light({
    cols,
    paint: dark,
    deep: 0.059,
    jamb: dark,
    sill: dark,
    stile: 0.066,
    bar: 0.069,
    glass,
  })
  return {
    l,
    r,
    b: 7.39,
    t: 8.814,
    paint(k, hole) {
      frame(k, hole)
      // The top of the strip looks into the ceiling behind the clear
      // panes. Keep the reflected sky lower down and divide it by bay.
      const step = (r - l - 0.096) / cols
      const lights = ['glass:#5a6972', 'glass:#647784', 'glass:#526774', 'glass:#5a707d']
      for (let i = 0; i < cols; i++) {
        const x = l + 0.048 + step * (i + 0.5)
        const drop = i % 5 === 1 ? 0.458 : 0.385
        panel(k, x, 8.1, -0.116, step, 1.39, lights[i % lights.length])
        k.box(x, 8.788 - drop / 2, -0.091, step, drop, 0.035, '#535352')
        k.box(x, 8.786 - drop, -0.091, step, 0.038, 0.031, dark)
      }
    },
  }
}
function windows(xs: number[]): Hole[] {
  return xs.map((x) => ({ l: x - 0.555, r: x + 0.555, b: 4.28, t: 5.568, paint: office }))
}
function vent(l: number, r: number, b: number, t: number): Hole {
  return {
    l,
    r,
    b,
    t,
    paint(k, hole) {
      reveal(k, hole, 0.08, bronze, bronze)
      k.box((l + r) / 2, (b + t) / 2, -0.079, r - l, t - b, 0.024, '#332b2c')
      for (let y = b + 0.064; y < t - 0.01; y += 0.065)
        k.box((l + r) / 2, y, -0.027, r - l - 0.025, 0.027, 0.082, 'enamel:#776665', 0.341)
    },
  }
}

// The two camera brackets sit above the string lights across the junction.
function camera(k: Kit, x: number, direction: number) {
  k.box(x, 6.306, 0.052, 0.131, 0.217, 0.117, dark)
  k.rod(x, 6.364, 0.089, x, 6.364, 0.371, 0.027, trim)
  k.at(x, 6.377, 0.356, direction * 1.11, () => {
    k.cyl(0, 0, 0.016, 0.069, 0.069, 0.289, trim, 8, 1.82)
    k.cyl(0, -0.037, 0.159, 0.051, 0.051, 0.011, dark, 8, 1.82)
    k.box(0, -0.105, -0.045, 0.135, 0.114, 0.086, trim, 0.33)
    k.box(0, -0.094, 0.007, 0.104, 0.081, 0.009, '#59585a', 0.33)
  })
}

function fascia(k: Kit, l: number, r: number, named = true) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, 3.195, 0.022, w, 0.888, 0.264, named ? board : '#1c2430')
  k.box(x, 3.732, 0.065, w, 0.072, 0.314, 'metal:#aca798', 0.639)
  k.box(x, 2.743, 0.028, w, 0.054, 0.256, trim)
  if (!named) return
  k.sign(x - 0.067, 3.108, 0.165, 2.465, 0.481, 'Superdrug', 'transparent', '#fefcf4', 0, {
    font: '"Segoe Script", cursive',
    height: 0.86,
    weight: 600,
    raised: true,
  })
  const star = (i: number) => {
    const a = (i * Math.PI) / 5,
      radius = i % 2 ? 0.083 : 0.16
    return [x + 1.08 + Math.sin(a) * radius, 3.343 + Math.cos(a) * radius]
  }
  for (let i = 0; i < 10; i++) {
    const [a, b] = star(i),
      [u, v] = star(i + 1)
    stroke(k, a, b, u, v, 0.168, 0.027, '#fffef8')
  }
}

function pharmacy(k: Kit, y: number, z: number, size: number) {
  k.box(0, y, z, size, size, 0.038, lime)
  for (const a of [0, Math.PI / 2])
    k.box(0, y - size * 0.066, z + 0.023, size * 0.526, size * 0.187, 0.014, '#f9fff1', 0, 0, a)
  k.sign(0, y + size * 0.329, z + 0.025, 0.595, 0.117, 'PHARMACY', 'transparent', '#ffffff', 0, {
    font: 'Arial,sans-serif',
    height: 0.82,
  })
}

function shopWindow(k: Kit, l: number, r: number, base: number, count: number) {
  const x = (l + r) / 2,
    width = r - l
  k.box(x, (0.303 + base) / 2, -0.054, width, 0.303 - base, 0.184, 'stock:#9d8467')
  k.box(x, 0.301, -0.043, width, 0.049, 0.201, trim)
  k.box(x, 1.514, -0.013, width, 2.39, 0.008, glass)
  for (let i = 0; i <= count; i++)
    k.box(l + 0.024 + ((width - 0.048) * i) / count, 1.515, 0.01, 0.048, 2.417, 0.086, trim)
}

// Shelves of cartons and capped bottles behind the clear Fitzroy Street panes.
// Vary the widths of the bays and group the stock by colour.
function stock(k: Kit, l: number, r: number, seed: number) {
  const w = r - l,
    x = (l + r) / 2
  const colours = ['#b95973', '#ecd4a0', '#80b9c8', '#f5eae1', '#795b88', '#abccba']
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.09), 1.215, -0.282, 0.051, 1.964, 0.16, dark)
    k.box(x + s * (w / 2 - 0.014), 1.505, -0.219, 0.027, 2.45, 0.395, '#63534a')
  }
  for (let i = 0; i < 4; i++) {
    const y = 0.516 + 0.413 * i
    k.box(x, y, -0.247, w - 0.107, 0.05, 0.229, trim)
    const count = 13 + ((i + seed) % 4),
      step = (w - 0.293) / count
    for (let j = 0; j < count; j++) {
      const code = Math.floor(j / 3) + i * 3 + seed
      const u = x + (j - (count - 1) / 2) * step
      const h = 0.176 + 0.032 * (code % 4)
      k.box(u, y + 0.024 + h / 2, -0.222, step * 0.78, h, 0.111, colours[code % colours.length])
      if (code % 2) k.box(u, y + h + 0.048, -0.222, step * 0.405, 0.052, 0.081, trim)
      panel(k, u, y + h * 0.61, -0.164, step * 0.59, 0.054, '#fff2d2')
    }
  }
  k.box(x, 2.487, -0.25, w - 0.278, 0.056, 0.113, 'light:#ffeecc')
}

// Draw the changing advertising as colour fields and simplified cosmetics.
// Keep the dark order-and-collect panel between the two bright displays.
function posters(k: Kit, width: number) {
  const colours = ['#90c7d6', '#3b7590', '#2b2730', '#d590aa', '#f3aa9d', '#d84e47']
  const step = width / colours.length
  for (const [i, tint] of colours.entries()) {
    const x = (i + 0.5) * step
    panel(k, x, 1.472, -0.156, step, 2.658, tint, 0.72, 1)
    if (i === 2) {
      for (const [j, text] of ['order &', 'collect'].entries())
        k.sign(x, 1.803 - j * 0.336, -0.13, step * 0.875, 0.382, text, 'transparent', '#eee7e6', 0, {
          font: 'Arial,sans-serif',
          weight: 400,
        })
    } else {
      const h = 1.02 + (i % 3) * 0.249
      k.box(x, 0.44 + h / 2, -0.113, step * 0.506, h, 0.047, i % 2 ? '#794359' : '#ffebe1')
      k.box(x, 0.545 + h, -0.117, step * 0.323, 0.21, 0.054, '#45343c')
      for (const y of [0.87, 0.95, 1.067])
        panel(k, x, y, -0.084, step * (y > 1 ? 0.391 : 0.287), 0.034, i % 2 ? '#fff1dc' : '#a4506b')
    }
  }
}

// The first row of cosmetics sits directly behind the existing street
// shelving. Preserve the printed City Road panels and the office doorway.
function pharmacyFloor(k: Kit, door: number, end: number, y: number) {
  const pink = '#c23973',
    white = '#eee4d8'
  const goods = ['#ab5774', '#dba8b8', '#abccc0', '#906d8c', '#bd9178', '#c1a9a3']
  k.at(0, y, 0, 0, () => {
    const h = 3.132 - y
    room(
      k,
      [
        [0.488, 0.049],
        [end, 0.049],
        [end + 0.448, 13.047],
        [0.489, 13.047],
      ],
      1,
      h,
      '#dfdad2',
      '#aea89d'
    )
    k.box((end + 0.485) / 2, h - 0.105, -0.131, end - 0.485, 0.544, 0.136, white)
    for (const x of [1.831, 4.021, 6.244, 8.229]) stripLight(k, x, h, 6.371, 11.111)
    k.at(3.081, 0, -2.089, Math.PI, () => counter(k, 3.214, dark, pink))
    // Boxed cosmetics continue along the side wall seen through the doors.
    k.at(0.813, 0, -4.459, Math.PI / 2, () => {
      shelves(k, 5.284, dark, goods, 5)
      k.box(0, 2.18, 0, 5.268, 0.177, 0.323, pink)
      k.box(0, 2.095, 0.162, 5.209, 0.035, 0.051, 'light:#fee6e9')
    })
    k.at(2.949, 0, -12.633, 0, () => shelves(k, 4.235, white, goods))
    k.at(7.516, 0, -11.22, 0, () => counter(k, 3.981, white, '#99c94b'))
    k.box(7.519, 1.802, -12.842, 4.415, 1.967, 0.083, lime)
    k.sign(7.536, 2.3, -12.788, 2.571, 0.448, 'Pharmacy', 'transparent', '#ffffff', 0, { border: false })
    k.at(5.855, 0, -12.697, 0, () => pharmacy(k, 2.335, 0, 0.586))
    // Stagger the displays to keep an uninterrupted view to the dispensary.
    for (const [i, x] of [1.904, 3.987, door + 1.232, 8.91].entries()) {
      const d = 5.953 + (i % 2) * 0.715
      k.box(x, 0.545, -d, 0.928, 1.09, 4.187, i % 2 ? dark : white)
      k.box(x, 1.094, -d, 0.994, 0.079, 4.262, pink)
      for (let row = 0; row < 3; row++) {
        const height = 0.313 + 0.311 * row
        k.box(x, height, 2.207 - d, 0.964, 0.033, 0.232, white)
        for (let j = 0; j < 6; j++) {
          const u = x + (j - 2.5) * 0.145
          k.box(u, height + 0.105, 2.213 - d, 0.119, 0.18, 0.127, goods[(row + i + Math.floor(j / 2)) % 6])
          k.box(u, height + 0.211, 2.213 - d, 0.078, 0.04, 0.079, dark)
        }
      }
      for (let j = 0; j < 8; j++) {
        k.box(x, 1.251, 1.799 - d - 0.505 * j, 0.442, 0.236, 0.413, goods[(i + j) % 6])
      }
    }
  })
}

function storefront(k: Kit, p: Plot) {
  const { w, base, grade, ring: r } = p
  const door = w / 2,
    end = w - 2.235
  fascia(k, 0.53, end)
  for (const [l, right, index] of [
    [0.53, door - 1, 0],
    [door + 1, end, 3],
  ]) {
    stock(k, l, right, index)
    shopWindow(k, l, right, base, index ? 1 : 2)
  }
  // Retain the existing double doors and walking line. The smaller dark
  // opening beside No. 36 has a separate white lintel in the photograph.
  const sill = grade(door)
  k.at(door, sill, -0.205, 0, () => glazedEntrance(k, 2, 2.75 - sill, trim, true, true))
  for (const s of [-1, 1]) k.box(door + s * 0.988, 1.396, -0.095, 0.05, 2.697, 0.232, trim)
  pharmacyFloor(k, door, end, sill + 0.076)
  const service = w - 1.25
  pier(k, service - 0.985, service + 0.985, base, 2.68, -0.345, -0.47, brick)
  for (const s of [-1, 1]) k.box(service + s * 0.93, 1.324, -0.19, 0.082, 2.78, 0.347, dark)
  pier(k, service - 0.985, w - 0.29, 3.065, head, 0, -0.16, brick)
  k.box(service, 2.865, 0.061, 1.97, 0.429, 0.135, trim)
  k.box(service, 2.651, -0.103, 1.97, 0.063, 0.512, trim)
  for (const s of [-1, 1]) k.box(service + s * 0.956, 1.418, -0.052, 0.118, 2.922, 0.188, trim)
  pier(k, w - 0.29, w, base, head, 0, -0.2, brick)
  // Projecting green cross under the drainpipe, clear of the entrance.
  const blade = w - 0.368
  k.box(blade, 3.269, 0.664, 0.123, 0.95, 0.926, board)
  k.box(blade, 3.761, 0.614, 0.069, 0.049, 1.23, dark)
  for (const s of [-1, 1])
    k.at(blade + s * 0.064, 0, 0.664, (s * Math.PI) / 2, () => pharmacy(k, 3.262, 0.014, 0.793))
  pipe(k, w - 0.264, 3.73, 8.69, 0.093)

  // Only the shop trim is chamfered. Keep the original footprint.
  side(k, [-0.054, 0.537], [0.537, -0.054], (q) => {
    k.at(q / 2, 0, 0, 0, () => {
      k.box(0, (2.758 + base) / 2, -0.043, q, 2.758 - base, 0.16, trim)
      k.box(0, 1.512, 0.052, q - 0.048, 2.373, 0.04, lime)
      pharmacy(k, 3.186, 0.19, 0.582)
      pharmacy(k, 1.996, 0.084, 0.649)
      for (let i = 0; i < 5; i++) panel(k, 0, 1.523 - 0.106 * i, 0.086, i % 2 ? 0.46 : 0.58, 0.023, '#f2f4ec')
      k.box(0, 3.176, 0.029, q + 0.143, 0.888, 0.271, board)
      k.box(0, 3.668, 0.059, q + 0.14, 0.102, 0.273, 'metal:#99988f')
      k.box(0, (0.31 + base) / 2, 0.012, q, 0.31 - base, 0.124, 'stock:#9d8467')
    })
  })
  side(k, r[5], r[0], (q) => {
    fascia(k, 0, q - 0.53)
    posters(k, q - 0.53)
    shopWindow(k, 0, q - 0.53, base, 2)
  })
}

// The City Road roof projects beyond a set-back strip of upper windows.
// The stair tower breaks the eaves. Only its upper storeys project over
// the pavement. The ground floor follows the mapped step in the shop.
function cityRoad(k: Kit, { ring: r, base }: Plot) {
  const left = 6.41,
    right = 12.38,
    projection = 0.79
  const blank = (width: number) => {
    fascia(k, 0, width, false)
    panel(k, width / 2, 1.55, -0.086, width, 2.66, '#171722')
    shopWindow(k, 0, width, base, width > 4 ? 2 : 1)
  }
  side(k, r[4], r[5], blank)
  side(k, r[3], r[4], (end) => {
    // Convert the two street corners to this wall's frame. Continue
    // the upper storey on one line behind the projecting display.
    const city = ([x, z]: [number, number]): [number, number] => {
      const dx = (r[4][0] - r[3][0]) / end,
        dz = (r[4][1] - r[3][1]) / end
      return [(x - r[3][0]) * dx + (z - r[3][1]) * dz, (z - r[3][1]) * dx - (x - r[3][0]) * dz]
    }
    const [step, offset] = city(r[5]),
      corner = city(r[0])
    const inset = offset + ((corner[1] - offset) * (right - step)) / (corner[0] - step)
    const first: [number, number] = [right, inset]
    const length = Math.hypot(corner[0] - right, corner[1] - inset)
    wall(k, [0, 0], [right, 0], base, head, brick, [
      {
        l: 2.2,
        r: 5,
        b: base + 0.3,
        t: 2.9,
        paint: light({ paint: 'grate:#7d8182', deep: 0.14, glass: 'enamel:#6b6f70' }),
      },
      {
        l: 6.4,
        r: 7.4,
        b: base + 0.2,
        t: 2.25,
        paint: light({ paint: bronze, deep: 0.14, glass: 'enamel:#514741' }),
      },
    ])
    wall(k, [0, 0], [left, 0], head, eave, brick)
    k.at(right, 0, 0, 0, () => blank(end - right))
    k.box((right + end) / 2, 3.674, -offset / 2, end - right, 0.067, offset + 0.035, 'metal:#959389')
    pipe(k, 0.4, base, eave - 0.2, 0.1)
    pipe(k, 6.137, base, eave - 0.2, 0.1)
    wall(k, first, corner, head, eave, brick, [
      vent(2.15, 2.65, 5.106, 5.72),
      vent(2.96, 5.826, 4.242, 5.49),
      vent(6.09, 6.656, 5.027, 5.684),
      ...windows([length - 4.61, length - 2.056]),
      ribbon(0.078, length - 0.183, 11),
    ])
    side(k, first, corner, () => {
      k.box(length - 0.098, 8.11, 0, 0.202, 1.444, 0.069, dark)
      for (let x = length - 0.815; x > 0.4; x -= 2.37)
        k.box(x, 8.69, 0.298, 0.405, 0.028, 0.112, dark, Math.atan(slope))
      const bracket = length - 0.62
      camera(k, bracket, -1)
      k.rod(bracket, 6.243, 0.028, bracket, 4.006, 0.028, 0.015, dark, 6)
      k.rod(bracket, 4.006, 0.028, 0.08, 4.006, 0.028, 0.015, dark, 6)
    })

    // The two narrow lights are on the return at right angles to
    // City Road. The EA samples across the stair settle near 9.7 m.
    const mid = (left + right) / 2,
      width = right - left
    wall(k, [left, 0], [left, -projection], head, 9.69, brick)
    wall(k, [left, -projection], [right, -projection], head, 9.69, brick)
    const tip: [number, number] = [right, -projection]
    wall(k, tip, first, head, 9.69, brick, [
      { l: 0.387, r: 0.956, b: 4.53, t: 5.694, paint: office },
      { l: 0.387, r: 0.956, b: 7.454, t: 8.533, paint: office },
    ])
    side(k, tip, first, () => {
      pipe(k, 1.168, head, 6.634)
      k.rod(1.168, 6.634, 0.1, 1.009, 6.976, 0.1, 0.05, dark)
      pipe(k, 1.009, 6.976, 9.136)
    })
    k.box(mid, head, projection / 2, width, 0.087, projection + 0.074, '#b0a288')
    k.box(mid, 4.104, projection + 0.03, width, 0.065, 0.13, 'metal:#959389')
    k.box(mid, 9.722, -0.358, width + 0.077, 0.08, 2.354, bronze)
    // Close the back of the parapet against the hipped roof.
    wall(k, [right, 1.51], [left, 1.51], 8.97, 9.69, brick)
    wall(k, [left, 1.51], [left, 0], 8.97, 9.69, brick)
    wall(k, first, [right, 1.51], 8.97, 9.69, brick)
  })
}

const model: BuildingDetail = {
  id: 'w1037979576',
  name: '38 Fitzroy Street',
  view: [956.5, -307, 953.6, -299.3, 5],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: 2.8,
  mass(k, site) {
    if (site.points.length !== 6) return false
    // Slabs across the closed end of City Road, from this wall to the former bank.
    apron(
      k,
      'flags:#d0cbc0',
      [
        [953.8, -299.3],
        [952.8, -291.7],
        [961.7, -291.7],
        [963.6, -294],
        [966, -299],
        [963, -303.9],
        [957.6, -301.2],
      ],
      [
        [953.4, -291.7],
        [950.3, -273],
        [958.2, -272.5],
        [961.7, -291.7],
      ]
    )
    plot(k, site, 3, (p) => {
      const { w, ring: r } = p,
        same = { h: eave, slope, out }
      const north = new Roof([
          { a: r[0], b: r[1], ...same },
          { a: r[1], b: r[2], h: eave, slope, out: 0.02, bare: true },
          { a: [14, 14.5], b: [-1, 14.5], out: 0, bare: true },
          { a: r[5], b: r[0], ...same },
        ]),
        south = new Roof([
          { a: [r[4][0], r[4][1]], b: [13, 7.8], h: eave, slope, out: 0.4 },
          { a: r[1], b: r[2], h: eave, slope, out: 0.02, bare: true },
          { a: r[2], b: r[3], h: eave, slope, out: 0.1 },
          // The upper wall stands back here, providing the soffit.
          // The original eave line and both pitches remain unchanged.
          { a: r[3], b: r[4], ...same, out: 0.06 },
        ])
      const top = cover([north, south])
      north.paint(k, dark, '#dedbcf')
      south.paint(k, dark, '#dedbcf')

      wall(k, r[0], r[1], head, top, brick, [
        ...windows([1.75, 4.311, 6.872, 9.433]),
        ribbon(0.183, w - 0.26, 8),
      ])
      k.box(0.098, 8.11, 0, 0.202, 1.444, 0.069, dark)
      for (let x = 0.718; x < w - 0.3; x += 2.37)
        k.box(x, 8.69, 0.298, 0.405, 0.028, 0.112, dark, Math.atan(slope))
      camera(k, 0.411, 1)
      cityRoad(k, p)
      storefront(k, p)
      otherWalls(k, p, [0, 3, 4, 5], top, brick)
    })
    return true
  },
}
export default model
