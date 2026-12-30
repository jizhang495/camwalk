import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import type { Elevation } from './types'
import { marketSash } from './marketJoinery'
import { boss, marketAnthropologie, knitwear, rail } from './marketHillDisplays'
import { counter, lining } from './displayJoinery'
import { mannequin } from './shopDisplays'

// The four-storey Gault brick range at no. 4 continues round the corner
// to no. 30 Market Hill. The footprint also contains much lower buildings
// at the other end, so its shared 9.9 m eaves would cut off a whole floor.
// Keep the surveyed shell and ridge. Raise only the visible eaves here.
const eaves = 13.16
const brick = 'stock:#fff9e8'
const slate = 'slate:#64636a'
const cream = '#f6f1e6'
const iron = 'metal:#333033'
const black = '#211f22'
const ink = '#202636'
const pane = 'plateGlass:#9ca9ae'
const brass = 'metal:#c4af8b'
const sides = [-1, 1]

// The raised footway turns the corner and rises along Market Hill.
// Extend the timber and stone below the crossfall. Keep the display
// floors, hanging goods and fascia on their original level.
const skirt = (k: Kit) => (k.scope === 'district' ? 0.1 : 0)

function dormer(k: Kit, x: number) {
  k.at(x, eaves, -0.37, 0, () => {
    k.box(0, 0.87, -1.02, 1.95, 1.79, 2.04, brick)
    marketSash(k, 0, 0.36, 1.22, 2, 1.48)
    k.tri([-1, 1.74, 0.01], [1, 1.74, 0.01], [0, 2.51, 0.01], brick)
    for (const s of sides) {
      k.box(s * 0.54, 2.12, -1.19, 1.39, 0.12, 2.78, slate, 0, 0, -s * 0.655)
      k.box(s * 0.54, 2.05, 0.18, 1.39, 0.123, 0.09, '#c4ad8c', 0, 0, -s * 0.655)
    }
    k.box(0, 1.73, 0.058, 2.02, 0.1, 0.159, '#c4ad8c')
  })
}

// Tall white T-lights sit behind the brick piers. The slight camber
// continues over each transom. The single lights wrap around the turret.
function casement(k: Kit, x: number, base: number, w: number, h: number) {
  const y = base + h / 2
  k.box(x, y, 0.037, w, h, 0.041, 'glass:#56616b')
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.037), y, 0.081, 0.074, h, 0.075, cream)
    k.box(x, y + s * (h / 2 - 0.038), 0.084, w, 0.076, 0.079, cream)
    if (w > 1)
      k.box(x + (s * w) / 4, base + h + 0.083, 0.138, w / 2 + 0.034, 0.16, 0.14, '#cbb89a', 0, 0, -s * 0.098)
  }
  if (w > 1) k.box(x, y, 0.091, 0.071, h, 0.079, cream)
  k.box(x, base + h * 0.756, 0.102, w, 0.076, 0.071, cream)
  k.box(x, base - 0.058, 0.117, w + 0.18, 0.116, 0.3, 'stone:#c1ad92')
}

function rooms(k: Kit, from: number, to: number, count: number, party = false, masonry = brick) {
  const w = to - from,
    x = (from + to) / 2,
    step = w / count,
    opening = 1.46
  if (party) k.box(x, 3.52, 0.058, w, 7.04, 0.16, brick)
  for (const [base, h, top] of [
    [3.6, 2.34, 6.93],
    [6.93, 2.1, 10.03],
    [10.03, 1.94, eaves],
  ]) {
    if (party && base < 6) continue
    k.box(x, (base + h + top) / 2 + 0.205, 0.082, w, top - base - h - 0.41, 0.207, masonry)
    k.box(x, base + 0.205, 0.082, w, 0.41, 0.207, masonry)
    for (let i = 0; i <= count; i++) {
      const pier = step - opening,
        end = i === 0 || i === count
      const u = from + i * step
      k.box(
        u + (end ? ((i ? -1 : 1) * pier) / 4 : 0),
        base + 0.41 + h / 2,
        0.082,
        end ? pier / 2 : pier,
        h,
        0.207,
        masonry
      )
      if (i < count) casement(k, u + step / 2, base + 0.41, opening, h)
    }
  }
  k.box(x, eaves - 0.17, 0.113, w, 0.19, 0.316, '#bba482')
  k.box(x, eaves - 0.034, 0.174, w, 0.117, 0.4, iron)
}

// Three faces of the octagon look out over Market Square. The shop glazing
// below turns the same corner. The pole and slate cap break the roofline.
function turret(k: Kit, step: number) {
  k.at(0.82, 0, -0.79, -Math.PI / 4 - 0.034, () => {
    const band = (bottom: number, top: number, radius: number, color: string) =>
      k.cyl(0, (bottom + top) / 2, 0, radius, radius, top - bottom, color, 8, 0, Math.PI / 8)
    band(step - skirt(k), 0.4, 1.32, black)
    k.at(0, 0, -0.037, 0, () => mannequin(k, 0, '#3a3634', false, 0.4))
    band(2.91, 3.48, 1.43, cream)
    band(3.48, 3.65, 1.51, black)
    for (const level of [6.75, 9.89, 13.04, 14.76]) band(level, level + 0.12, 1.34, '#c5b294')
    band(14.87, 15.01, 1.49, iron)
    // Keep the brick and slate courses horizontal around the octagon.
    const half = 1.6 * Math.sin(Math.PI / 8),
      depth = 1.6 * Math.cos(Math.PI / 8)
    for (let i = -1; i < 7; i++) {
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        k.box(0, 9.255, 1.1, 0.983, 11.21, 0.172, brick)
        k.tri([-half, 14.98, depth], [half, 14.98, depth], [0, 17.16, 0], slate, [
          [0, 0],
          [2 * half, 0],
          [half, Math.hypot(2.18, depth)],
        ])
        if (i > 1) return
        for (const s of sides) {
          k.box(s * 0.37, 1.65, 1.048, 0.018, 2.51, 0.02, '!#ebbf81')
          k.box(s * 0.494, 1.63, 1.18, 0.056, 2.59, 0.098, black)
        }
        k.box(0, 1.63, 1.208, 0.99, 2.47, 0.014, pane)
        k.at(0, 0, 1.175, 0, () => {
          casement(k, 0, 4.01, 0.625, 2.33)
          casement(k, 0, 7.34, 0.625, 2.1)
          casement(k, 0, 10.44, 0.625, 1.94)
          casement(k, 0, 13.29, 0.625, 1.23)
        })
      })
    }
    k.cyl(0, 17.66, 0, 0.025, 0.025, 1.04, iron, 8)
    k.cyl(0, 17.33, 0, 0.078, 0.078, 0.143, iron, 8)
  })
}

function fascia(k: Kit, from: number, to: number, paint: string, trim: string) {
  const x = (from + to) / 2,
    w = to - from
  k.box(x, 3.18, 0.223, w, 0.651, 0.479, paint)
  k.box(x, 3.53, 0.274, w, 0.148, 0.572, trim)
  k.box(x, 2.839, 0.222, w, 0.064, 0.486, trim)
  k.box(x, 2.78, 0.242, w, 0.028, 0.419, '#4a4039')
}

function display(k: Kit, from: number, to: number, paint: string, step: number) {
  const x = (from + to) / 2,
    w = to - from
  const base = step - skirt(k)
  k.box(x, 0.201 + base / 2, 0.205, w, 0.402 - base, 0.439, paint)
  k.box(x, 0.401, 0.213, w, 0.048, 0.455, paint)
  k.box(x, 1.586, 0.387, w, 2.341, 0.01, pane)
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.048), 1.409, 0.205, 0.096, 2.801, 0.433, paint)
    k.box(x + (s * w) / 4, 2.749, 0.206, 0.237, 0.024, 0.103, '!#ffebbd')
  }
}

function entrance(k: Kit, x: number, w: number, paint: string, step: number) {
  const foot = skirt(k)
  k.box(x, 2.751, 0.114, w, 0.083, 0.079, paint)
  k.box(x, 0.044 + step - foot / 2, 0.216, w, 0.059 + foot, 0.476, 'stone:#b7a994')
  k.box(x, 1.395 + step / 2, 0.105, w, 2.639 - step, 0.014, pane)
  k.box(x, 2.35 + step, 0.132, w, 0.059, 0.07, paint)
  k.box(x, 0.152 + step, 0.121, w, 0.157, 0.056, paint)
  k.box(x, 0.125 + step, 0.152, w - 0.187, 0.074, 0.01, brass)
  for (const s of sides) k.box(x + s * (w / 2 - 0.04), 1.43 + step / 2, 0.129, 0.08, 2.713 - step, 0.087, paint)
  // Meeting stiles and paired pulls on the wider doors. The single
  // BOSS leaf has its pull at the latch edge.
  const pair = w > 1.4
  if (pair) k.box(x, 1.224 + step, 0.127, 0.056, 2.235, 0.059, paint)
  for (const s of pair ? sides : [-1]) {
    const u = x + s * (pair ? 0.12 : w / 2 - 0.184)
    k.box(u, 1.14 + step, 0.206, 0.033, 0.621, 0.046, brass)
    for (const y of [0.87, 1.41]) k.box(u, y + step, 0.157, 0.033, 0.033, 0.103, brass)
  }
}

// Folded leaves catch the light from both ends of the passage. Each
// hanging spray tapers towards its tip. No separate foliage materials.
function garland(k: Kit, w: number) {
  const leaves = ['#34572f', '#5b7637', '#698b54', '#3d5d48']
  const flower = ['#e5cbec', '#bd9dc6', '#fff4ee']
  for (let i = 0; i < 48; i++) {
    const x = 0.147 + ((w - 0.294) * i) / 47,
      y = 2.809 + 0.041 * Math.sin(i * 1.42)
    for (let j = 0; j < 4; j++) {
      const angle = i * 2.81 + j * 1.57
      const u = 0.164 * Math.cos(angle),
        v = -0.07 + 0.184 * Math.sin(angle)
      const z = 0.58 + 0.051 * Math.sin(i * 2.01 + j)
      for (const s of sides)
        k.tri(
          [x, y, 0.464],
          [x + u / 2 + s * v * 0.42, y + v / 2 - s * u * 0.42, z],
          [x + u, y + v, z - 0.04],
          leaves[(i + j) % 4]
        )
    }
    if (i % 3 === 0) continue
    const count = 6 + Math.round(3 * Math.sin(i * 4.68))
    for (let j = 0; j < count; j++) {
      const r = 0.054 - (0.024 * j) / count,
        u = x + 0.014 * j * Math.sin(i),
        v = y - 0.078 - j * 0.062
      for (const s of sides)
        k.tri(
          [u, v, 0.52],
          [u + s * r, v - 0.078, 0.554],
          [u, v - 0.108, 0.587],
          j < count / 2 && i % 4 ? leaves[(i + j) % 4] : flower[(i + j + s) % 3]
        )
    }
  }
}

// Folded knitwear and mannequins beneath the flowering garland at no. 4.
function boutique(k: Kit, w: number, step: number) {
  fascia(k, 0, w, ink, ink)
  const door = w / 2
  for (const [l, r] of [
    [0, door - 0.77],
    [door + 0.77, w],
  ]) {
    display(k, l, r, brick, step)
    for (const x of [l + 0.067, (l + r) / 2, r - 0.067]) k.box(x, 1.59, 0.393, 0.066, 2.449, 0.067, ink)
    k.box((l + r) / 2, 0.419, 0.228, r - l, 0.061, 0.471, ink)
  }
  entrance(k, door, 1.54, ink, step)
  const fabric = ['#785950', '#d6ad87', '#817264', '#e3cebd', '#678586']
  k.at(door, step + 0.073, 0, 0, () => {
    lining(k, w - 0.112, 2.736 - step, 6.09, '#e6d4c4', 'wood:#be956f')
    for (const x of [-4.084, -2.049, 2.146, 4.129]) k.at(x, 0, -5.587, 0, () => rail(k, fabric))
    k.at(0, 0, -4.512, 0, () => counter(k, 2.02, '#865360', '#e4ccb4'))
    k.at(-2.061, 0, -2.193, 0.22, () => knitwear(k, fabric))
    k.at(2.868, 0, -1.41, -0.309, () => rail(k, fabric))
    for (const x of [-1.08, 0, 1.08]) {
      k.box(x, 2.384, -4.541, 0.017, 0.643, 0.017, brass)
      k.ball(x, 2.031, -4.541, 0.148, 0.148, 0.148, '!#fdddb2')
    }
  })
  k.box(door, 3.388, 0.467, w, 0.014, 0.011, brass)
  // Violet iris and potted greenery visible in Mr Ignavy's July 2023 view.
  // https://www.geograph.org.uk/photo/7561311
  for (const [dx, span, word] of [
    [-1.201, 1.154, 'IRIS'],
    [0.878, 1.802, 'VIOLET'],
  ] as const)
    k.sign(door + dx, 3.153, 0.47, span, 0.362, word, 'transparent', '#ebce94', 0, {
      font: 'Arial',
      weight: 400,
      tracking: 0.16,
      border: false,
    })
  k.at(door - 0.301, 3.153, 0.481, 0, () => {
    k.cyl(0, 0, 0, 0.18, 0.18, 0.02, '#9276bc', 16, Math.PI / 2)
    k.cyl(0, 0, 0.014, 0.098, 0.098, 0.017, ink, 12, Math.PI / 2)
    k.sign(0, 0, 0.026, 0.113, 0.156, '&', 'transparent', '#ebce94', 0, { border: false })
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.314
      k.box(0.208 * Math.sin(a), 0.208 * Math.cos(a), 0, 0.009, 0.049, 0.009, brass, 0, 0, -a)
    }
  })
  for (const x of [0.401, door - 1.192, door + 1.189]) {
    k.cyl(x, 0.563, 0.201, 0.136, 0.099, 0.226, '#607e72', 8)
    for (let i = 0; i < 9; i++) {
      const u = Math.sin(i * 2.39) * 0.212,
        v = Math.cos(i * 2.39) * 0.106
      const y = 0.803 + i * 0.029
      for (const s of sides)
        k.tri(
          [x, 0.665, 0.201],
          [x + u * 0.67 + s * 0.055, 0.283 + y / 2, 0.221 + v],
          [x + u, y, 0.201 + v],
          s < 0 ? '#395e42' : '#648854'
        )
    }
  }
  mannequin(k, 0.992, '#af536b', true)
  mannequin(k, 2.91, '#667b6e', true)
  const cloth = ['#b47e88', '#f3dec2', '#a7b18d', '#71718c']
  for (const s of sides) k.box(w - 1 + s * 0.683, 1.076, 0.086, 0.046, 1.312, 0.088, '#8b624b')
  for (const y of [0.84, 1.27, 1.7]) {
    k.box(w - 1, y, 0.205, 1.43, 0.051, 0.31, '#8b624b')
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2 + ((i + Math.round(y * 5)) % 3); j++)
        k.box(
          w - 1.445 + i * 0.449,
          y + 0.08 + j * 0.095,
          0.225,
          0.356 + 0.03 * Math.sin(i + j),
          0.094,
          0.221,
          cloth[(i + j + Math.round(y * 5)) % 4]
        )
  }
  garland(k, w)
}

// Tailored jackets hang from the window head. The solid
// shoulders and open lapels give a profile as the player turns the corner.
function suit(k: Kit, x: number, cloth: string) {
  k.at(x, 0, 0.207, 0.17 * Math.sin(5 * x), () => {
    k.box(0, 2.36, 0, 0.023, 0.865, 0.023, brass)
    k.box(0, 1.571, 0, 0.417, 0.744, 0.129, cloth)
    k.tri([-0.094, 1.945, 0.066], [0, 1.602, 0.072], [0.094, 1.945, 0.066], cream)
    k.tri([-0.032, 1.945, 0.069], [0, 1.602, 0.081], [0.032, 1.945, 0.069], '#7f4638')
    for (const s of sides) {
      k.box(s * 0.24, 1.597, 0, 0.109, 0.638, 0.126, cloth, 0, 0, s * 0.126)
      k.box(s * 0.13, 1.933, 0, 0.246, 0.061, 0.129, cloth, 0, 0, -s * 0.296)
      k.tri([s * 0.077, 1.981, 0.071], [s * 0.157, 1.839, 0.092], [0, 1.586, 0.074], cloth)
      k.box(s * 0.132, 1.411, 0.068, 0.121, 0.017, 0.016, cloth)
    }
    for (const y of [1.464, 1.575]) k.box(0, y, 0.075, 0.017, 0.017, 0.013, brass)
  })
}

function menswear(k: Kit, from: number, to: number, fabric: string, step: number, standing = false) {
  const w = to - from,
    x = (to + from) / 2
  display(k, from, to, black, step)
  for (const s of sides) {
    k.box(x + s * w * 0.348, 1.583, 0.091, 0.019, 2.348, 0.023, '!#ffdea2')
    k.box(x + s * w * 0.236, 0.193 + step / 2, 0.428, w * 0.438, 0.222 - step, 0.022, '#373437')
    k.box(x + s * w * 0.236, 0.193 + step / 2, 0.438, w * 0.438 - 0.057, 0.166 - step, 0.013, black)
  }
  if (standing) mannequin(k, x, fabric)
  else if (w > 2) {
    suit(k, x - 0.43, fabric)
    suit(k, x + 0.43, '#a08d74')
  } else suit(k, x, fabric)
}

// Local coordinates relative to the mapped northeast corner. Join the
// raised attic wall to the measured ridge without changing the roof lift
// of G. David or filling the hostel courtyard.
function hip(k: Kit, w: number) {
  type Point = [number, number, number]
  const a: Point = [-0.11, eaves, 0.22],
    b: Point = [w + 0.2, eaves, 0.22],
    c: Point = [w + 1.07, eaves, -10.43],
    d: Point = [0.29, eaves, -7.26],
    east: Point = [3.88, 17.26, -3.97],
    west: Point = [w - 4.02, 17.26, -4.84]
  k.tri(a, b, east, slate)
  k.tri(east, b, west, slate)
  k.tri(b, c, west, slate)
  k.tri(c, d, west, slate)
  k.tri(west, d, east, slate)
  k.tri(d, a, east, slate)
  const foot: Point = [d[0], 9.82, d[2]]
  k.tri(d, c, foot, brick)
  k.tri(c, [c[0], 9.82, c[2]], foot, brick)
  for (const x of [6.12, 12.06, 18.06, 24.06]) {
    const z = east[2] + ((west[2] - east[2]) * (x - east[0])) / (west[0] - east[0])
    k.box(x, 16.97, z, 1.19, 1.989, 0.67, brick)
    k.box(x, 17.945, z, 1.321, 0.135, 0.794, '#ad9779')
    for (let i = -1; i <= 1; i++) k.cyl(x + i * 0.373, 18.214, z, 0.118, 0.118, 0.437, '#864932', 8)
  }
}

// Westward view along St Mary's Passage, John Sutton, 23 March 2019.
// https://www.geograph.org.uk/photo/6094985
// The wider east pier ends the last display before the timber door.
// Keep the sill on the pavement and the top joint under the level fascia.
const displayEnd = 15.02
const leaf = 18.505
function serviceDoor(k: Kit, step: number) {
  const oak = '#ceaa76',
    head = 2.808 - step,
    foot = skirt(k)
  const courses = ['#aaa59c', '#b5afa7', '#aeaba4', '#b1b1a9']
  const height = head / 7
  for (const s of sides) {
    const w = (s < 0 ? leaf - displayEnd : 20.56 - leaf) - 0.755
    const x = s * (0.755 + w / 2)
    k.box(x, (head - foot) / 2, 0.077, w, head + foot, 0.18, '#655f56')
    for (let i = 0; i < 7; i++) {
      const extra = i === 0 ? foot : 0
      const tint = i ? courses[(i + (s > 0 ? 2 : 0)) % courses.length] : '#99958c'
      k.box(x, (i + 0.5) * height - extra / 2, 0.087, w, height - 0.01 + extra, 0.17, 'honedStone:' + tint)
    }
    k.box(s * 0.72, head / 2, 0.084, 0.072, head, 0.143, oak)
    k.box(s * 0.222, (head + 2.239) / 2, 0.103, 0.041, head - 2.239, 0.069, oak)
  }
  k.box(0, head / 2, 0.033, 1.51, head, 0.058, '#4f4031')
  k.box(0, 0.048 - foot / 2, 0.122, 1.49, 0.066 + foot, 0.236, 'stone:#b7a994')
  // A slim sidelight beside the wider oak panel, with a metal kick plate.
  k.box(-0.184, 1.148, 0.081, 0.986, 2.146, 0.039, oak)
  k.box(-0.184, 1.176, 0.105, 0.858, 1.904, 0.021, '#9a7347')
  panel(k, -0.184, 1.176, 0.123, 0.821, 1.872, 'weatheredOak:#cda170')
  k.box(-0.184, 0.147, 0.106, 0.972, 0.126, 0.014, 'metal:#756e5f')
  k.box(0.506, 1.139, 0.081, 0.359, 2.124, 0.025, 'glass:#38433e')
  k.box(0.333, 1.133, 0.106, 0.059, 2.128, 0.084, oak)
  for (const y of [0.153, 0.759, 1.517]) k.box(0.511, y, 0.112, 0.356, 0.047, 0.052, oak)
  k.box(0, (head + 2.239) / 2, 0.074, 1.364, head - 2.239, 0.021, 'glass:#565949')
  k.box(0, 2.229, 0.122, 1.376, 0.084, 0.107, oak)
  k.box(0.208, 1.082, 0.156, 0.029, 0.309, 0.075, brass)
  k.box(0.958, 0.816, 0.186, 0.154, 0.209, 0.035, iron)
  k.box(0.958, 0.87, 0.207, 0.082, 0.047, 0.013, black)
  k.box(0.958, 0.77, 0.207, 0.036, 0.036, 0.012, brass)
}

// The dome hangs from the pipe at the end of the white fascia. A short
// blade above the last clothing bay faces both ways along the passage.
function passageFittings(k: Kit) {
  k.at(20.56, 4.505, 0.242, 0, () => {
    k.cyl(0, 0, 0, 0.074, 0.074, 0.145, iron, 8)
    k.rod(0, 0, 0, 0, 0.015, 0.748, 0.023, iron)
    k.rod(0, -0.093, 0, 0, 0.018, 0.322, 0.013, iron)
    k.ball(0, 0.038, 0.748, 0.205, 0.175, 0.205, 'enamel:#353638')
    k.cyl(0, 0, 0.748, 0.222, 0.222, 0.037, iron)
    k.ball(0, -0.036, 0.748, 0.197, 0.153, 0.197, 'lamplitGlass:#a7aa9c')
    k.cyl(0, -0.188, 0.748, 0.049, 0.049, 0.021, iron, 8)
  })
  // The black cornice steps forward of the fascia and returns against
  // the downpipe. Keep the shallow white soffit visible over the door.
  const start = 1.233,
    end = 20.56,
    middle = (start + end) / 2
  k.box(middle, 3.432, 0.471, end - start, 0.065, 0.092, 'enamel:#44413f')
  k.box(middle, 3.548, 0.555, end - start, 0.036, 0.063, 'metal:#5e5855')
  k.box(middle, 2.783, 0.373, end - start, 0.042, 0.211, 'enamel:#baaf9c')
  k.box(end - 0.037, 3.168, 0.301, 0.076, 0.673, 0.356, 'enamel:#ded8cb')
  const x = 14.58
  k.box(x, 2.884, 0.727, 0.032, 0.022, 0.595, iron)
  for (const d of [0.551, 0.955]) k.box(x, 2.828, d, 0.021, 0.115, 0.021, iron)
  k.box(x, 2.57, 0.753, 0.048, 0.421, 0.431, 'enamel:#1c1d24')
  k.box(x, 2.57, 0.967, 0.054, 0.423, 0.012, iron)
  for (const s of sides) {
    const yaw = (s * Math.PI) / 2
    k.sign(x + s * 0.029, 2.597, 0.753, 0.393, 0.177, 'BOSS', 'transparent', cream, yaw, {
      border: false,
    })
    k.sign(x + s * 0.029, 2.513, 0.753, 0.35, 0.048, 'HUGO BOSS', 'transparent', cream, yaw, {
      font: 'Arial',
      tracking: 0.19,
      border: false,
    })
  }
}

export function passageSide(k: Kit, face: Elevation) {
  // Measured from the Market Hill corner towards King's Parade.
  const width = face.w
  const street = (x: number) => streetThreshold(k, 'r2196957', face, x - width / 2, 0.424)
  const corner = street(1.233)
  k.at(-width / 2, 0, 0, 0, () => {
    rooms(k, 1.38, width, 10, false, 'stock:#fffff2:#bcb298:0.44')
    for (let j = 0; j < 5; j++) dormer(k, 4.331 + j * 5.877)
    hip(k, width)
    turret(k, corner)
    boss(k)
    k.box(width + 0.015, 10.02, 0.024, 0.282, 6.24, 0.279, brick)
    for (const x of [9.27, 20.56, width - 0.119]) k.cyl(x, 8.33, 0.242, 0.054, 0.054, 9.54, iron, 8)
    fascia(k, 1.233, 20.56, cream, black)
    const bay = (displayEnd - 1.233) / 5
    const coats = ['#454435', '#555568', '#7f5b41', '#434b61', '#395052']
    for (let i = 0; i < coats.length; i++)
      menswear(k, 1.233 + i * bay, 1.233 + (i + 1) * bay, coats[i], corner, i === 1)
    k.sign(8.84, 3.181, 0.47, 1.222, 0.433, 'BOSS', 'transparent', black, 0, { height: 0.8 })
    passageFittings(k)
    const step = street(leaf)
    k.at(leaf, step, 0, 0, () => serviceDoor(k, step))
    const w = width - 20.56 - 0.034
    k.at(20.56, 0, 0, 0, () => boutique(k, w, street(20.56 + w / 2)))
  })
}

export function marketSide(k: Kit, face: Elevation) {
  const { w: width, h } = face
  const street = (x: number) => streetThreshold(k, 'r2196957', face, x + width / 2, 0.454)
  // BOSS occupies the two-bay brick end. Its door faces the square,
  // between a narrow pane on the left and the wider corner window.
  k.at(width / 2, 0, 0, 0, () => {
    rooms(k, -7.26, -1.31, 2)
    dormer(k, -4.285)
    fascia(k, -7.26, -1.234, cream, black)
    menswear(k, -7.26, -5.48, '#3c464e', street(-6.37))
    entrance(k, -4.85, 1.26, black, street(-4.85))
    menswear(k, -4.22, -1.234, '#434b61', street(-2.727), true)
    for (const s of sides) mannequin(k, -2.727 + s * 0.883, s < 0 ? '#444039' : '#776755')
    // Market Square, February 2017. A second projecting blade faces
    // the square beside the narrow bay. https://www.geograph.org.uk/photo/5293045
    k.sign(-5.084, 3.218, 0.47, 1.222, 0.376, 'BOSS', 'transparent', black, 0, { height: 0.8 })
    k.sign(-5.084, 3.038, 0.47, 0.879, 0.098, 'HUGO BOSS', 'transparent', black, 0, {
      font: 'Arial',
      border: false,
      tracking: 0.17,
    })
    k.box(-6.987, 3.329, 0.793, 0.036, 0.031, 0.686, iron)
    k.box(-6.987, 3.062, 0.816, 0.058, 0.5, 0.517, black)
    for (const s of sides)
      k.sign(-6.987 + s * 0.033, 3.072, 0.816, 0.462, 0.192, 'BOSS', 'transparent', cream, (s * Math.PI) / 2, {
        border: false,
      })
    const w = width - 7.26
    k.at(-width, 0, 0, 0, () => {
      k.box(w / 2, (h + 3.59) / 2, -0.018, w, h - 3.59, 0.087, 'plaster:#fff8e9')
      for (const x of [w * 0.19, w * 0.5, w * 0.81])
        for (const y of [4.21, 7.15]) marketSash(k, x, y, 1.8, 2, 1.177)
      k.box(w / 2, h - 0.108, 0.16, w, 0.216, 0.343, '#e3ded3')
      fascia(k, 0, w, cream, '#e7dec9')
      const x = w * 0.564
      const step = street(x - width)
      marketAnthropologie(k, w, step)
      display(k, 0, x - 0.946, cream, step)
      entrance(k, x, 1.892, cream, step)
      display(k, x + 0.946, w, cream, step)
      k.sign(w / 2, 3.151, 0.473, 5.858, 0.489, 'ANTHROPOLOGIE', 'transparent', '#3c3934', 0, {
        tracking: 0.158,
        border: false,
      })
    })
  })
}

export function westReturn(k: Kit, width: number) {
  // The much lower roof of the shop at no. 3 exposes the west gable.
  k.at(-width / 2, 0, 0, 0, () => rooms(k, 0, width, 4, true))
}
