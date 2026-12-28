import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { cheek, sash as glazedSash } from '../regional/groveParts'
import { adcAt, adcDoor as recess, adcYaw, yardStair } from '../regional/parkStreetPlan'
import { level, slabs, theatreForecourt, theatreYard } from '../regional/parkStreetGround'
import { cut, downpipe, onWall, plane, reveal, ring, smallSash, type Hole } from '../regional/tenisonMasonry'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// ADC Theatre, Park Street. Rebuilt after the fire of 1933 by Harold Tomlinson
// and W. P. Dyson and opened in 1935. Bland, Brown and Cole remodelled the
// front and foyer in 2004. The two grey ventilators came after the works of
// 2018. The front follows the frontal view of 2016. Heights and the plan of
// the hall, the fly tower and the rear range follow the 2019 surface survey.
// https://www.adctheatre.com/blog/posts/history-of-the-adc-theatre-1973-2020/
// https://www.geograph.org.uk/photo/4993945 (14 May 2016, frontal)
// https://www.geograph.org.uk/photo/4904461 (18 October 2015, service bay and splayed entrance)
// https://www.geograph.org.uk/photo/743010 (29 March 2008, from the north)
// https://www.geograph.org.uk/photo/6964080 (5 October 2020, roofs from the south)
// https://www.geograph.org.uk/photo/7865653 (28 July 2023, yard gate and stair)
// https://www.geograph.org.uk/photo/7731071 (20 March 2024, along the street)
// Rear windows, the yard stair and all depths behind the glass are estimates.
// Posters change weekly, so they carry colour but no titles.
type P = [number, number, number]
const both = [-1, 1]
const white = 'matte:#eeeeea',
  blue = 'matte:#86a7ce',
  black = 'enamel:#17191b',
  dark = 'enamel:#1f2224'
const yard = 'stock:#a89e88',
  gault = 'stock:#cdbf9f',
  zinc = 'matte:#69737b',
  pale = 'matte:#a9b0b3',
  sheeting = 'matte:#6f7980',
  lead = 'matte:#7d807f',
  slate = 'slate:#8a898e'
const frame = '#ece7da',
  iron = 'metal:#292829'

// Metres along the front from its south corner. The strip reaches past the
// mapped corner to the wall of the Meeting House, as in the photographs.
const strip = -0.42,
  left = 1.9,
  right = 10.97,
  eaves = 7.2

const paving = 'pavement:#bdb7ab'

function posterFrame(k: Kit, x: number, y: number, w: number, h: number, z: number, paper: string, ink: string) {
  k.box(x, y, z, w, h, 0.012, paper)
  k.box(x, y + h * 0.22, z + 0.008, w * 0.76, h * 0.34, 0.006, ink)
  for (const [i, s] of [0.7, 0.55, 0.62].entries())
    k.box(x, y - h * (0.08 + 0.1 * i), z + 0.008, w * s, h * 0.035, 0.006, ink)
}

function logo(k: Kit) {
  // Outline of the brush stroke read from the frontal view, in metres from its middle.
  // prettier-ignore
  const edge: Vec2[] = [
    [-0.04, 0.59], [-0.02, 0.56], [0.03, 0.58], [0.1, 0.52], [0.12, 0.53], [0.17, 0.45], [0.27, 0.52], [0.3, 0.48],
    [0.34, 0.48], [0.34, 0.42], [0.38, 0.45], [0.44, 0.44], [0.48, 0.41], [0.47, 0.26], [0.66, 0.43], [0.67, 0.38],
    [0.71, 0.39], [0.77, 0.32], [0.83, 0.34], [0.93, 0.46], [0.95, 0.43], [0.99, 0.43], [1, 0.39], [1.03, 0.41],
    [1.03, 0.33], [1.07, 0.39], [1.1, 0.36], [1.16, 0.36], [1.15, 0.33], [1.19, 0.3], [1.14, 0.18], [1.15, 0.15],
    [1.19, 0.18], [1.2, 0.13], [1.23, 0.14], [1.23, 0.09], [1.27, 0.12], [1.3, 0.1], [1.34, 0.11], [1.12, -0.16],
    [0.94, -0.48], [0.73, -0.44], [0.69, -0.42], [0.6, -0.54], [0.55, -0.56], [0.38, -0.48], [0.35, -0.44], [0.28, -0.44],
    [0.18, -0.57], [0.17, -0.59], [0.14, -0.58], [-0.13, -0.43], [-0.17, -0.47], [-0.25, -0.49], [-0.34, -0.43], [-0.38, -0.43],
    [-0.47, -0.36], [-0.55, -0.42], [-0.68, -0.58], [-0.75, -0.53], [-0.79, -0.47], [-0.82, -0.48], [-0.93, -0.43], [-1, -0.45],
    [-1.04, -0.53], [-1.07, -0.54], [-1.19, -0.5], [-1.22, -0.44], [-1.32, -0.41], [-1.18, -0.1], [-1.22, -0.06], [-1.28, -0.07],
    [-1.34, 0.06], [-0.96, 0.41], [-0.91, 0.43], [-0.9, 0.37], [-0.78, 0.3], [-0.75, 0.26], [-0.58, 0.43], [-0.56, 0.4],
    [-0.52, 0.41], [-0.5, 0.39], [-0.48, 0.32], [-0.41, 0.33], [-0.37, 0.3], [-0.11, 0.58], [-0.14, 0.54], [-0.11, 0.52],
  ]
  k.at(7.05, 5.07, 0, 0, () => {
    cut(k, edge, [], 'matte:#23262a', 0.05)
    edge.forEach((a, i) => {
      const b = edge[(i + 1) % edge.length]
      plane(k, [[...a, 0.05], [...b, 0.05], [...b, 0], [...a, 0]], 'matte:#1a1c1f') // prettier-ignore
    })
    for (const [letter, x, w, h, y, size] of [
      ['a', -0.81, 0.62, 0.6, -0.11, 1.62],
      ['d', -0.12, 0.72, 0.98, 0.03, 0.99],
      ['c', 0.65, 0.6, 0.6, -0.11, 1.62],
    ] as const)
      k.sign(x, y, 0.056, w, h, letter, 'transparent', '#efefec', 0, {
        font: 'Georgia,"Times New Roman",serif',
        weight: 400,
        height: size,
        border: false,
        pixelsPerMetre: 420,
      })
    k.sign(0.05, -0.86, 0.02, 2.24, 0.36, 'THEATRE', 'transparent', '#24272b', 0, {
      font: '"Gill Sans","Gill Sans MT",Arial,sans-serif',
      weight: 700,
      height: 0.86,
      tracking: 0.3,
      border: false,
      raised: true,
      pixelsPerMetre: 420,
    })
  })
}

function floodlights(k: Kit) {
  for (const [x, arm] of [
    [3.42, 0.24],
    [4.44, 0.26],
    [5.19, 0.72],
    [7.08, 0.74],
    [8.93, 0.72],
    [9.65, 0.26],
    [10.67, 0.24],
  ]) {
    k.box(x, 6.82, 0.02, 0.1, 0.14, 0.04, black)
    k.rod(x, 6.82, 0.03, x + 0.04, 6.9, arm, 0.016, black, 5)
    k.at(x + 0.04, 6.86, arm, 0, () => {
      // Black pivot, metal housing and the pale face tilted back at the sign.
      k.cyl(0, 0, 0, 0.034, 0.034, 0.3, black, 8, 0, 0, Math.PI / 2)
      k.box(0, 0, 0, 0.26, 0.19, 0.115, 'metal:#414447', -0.62)
      k.box(0, -0.037, -0.052, 0.211, 0.141, 0.016, '#c9ccc6', -0.62)
    })
  }
}

// Printed cloth on two rods, at right angles to the wall. Both faces read
// along the street. The words are those seen in 2016 to 2024.
function banner(k: Kit, x: number, cloth: string) {
  const top = 6.42,
    foot = 3.74,
    w = 0.7
  for (const y of [top, foot]) {
    k.rod(x, y, 0, x, y - (y === foot ? 0.05 : -0.03), 1.04, 0.013, iron, 5)
    k.box(x, y, 0.012, 0.05, 0.11, 0.02, iron)
  }
  k.at(x, 0, 0.28 + w / 2, Math.PI / 2, () => {
    k.box(0, (top + foot) / 2, 0, w, top - foot, 0.008, 'matte:' + cloth)
    for (const s of both)
      k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
        k.sign(0, 4.85, 0.007, 1.55, 0.42, 'theatre', 'transparent', '#f2f1ec', 0, {
          font: '"Courier New",Georgia,serif',
          weight: 700,
          height: 0.86,
          border: false,
          vertical: true,
          pixelsPerMetre: 420,
        })
        k.sign(0, 5.97, 0.007, 0.62, 0.46, 'adc', 'transparent', '#f2f1ec', 0, {
          font: 'Georgia,serif',
          height: 0.86,
          border: false,
          vertical: true,
          pixelsPerMetre: 420,
        })
        for (const [i, l] of [0.5, 0.42, 0.46].entries())
          k.box(-0.02, 3.98 - i * 0.055, 0.006, l, 0.018, 0.003, '#e9e8e2')
      })
  })
}

function entrance(k: Kit, base: number, ground: (n: number, v: number) => number) {
  const { from, to, inner, head, deep } = recess
  const z = -deep
  // The white walls lose skylight towards the glazed doors and under
  // the soffit. Keep the open entrance and the splayed cheek on plan.
  const lining = (a: P, b: P, c: P, d: P, [u, v, w, t]: [number, number, number, number]) => {
    if (k.scope === 'building') return plane(k, [a, b, c, d], 'matte:#cbcaca')
    k.tri(a, b, c, white, undefined, [u, v, w])
    k.tri(a, c, d, white, undefined, [u, w, t])
  }
  lining([from, head, 0], [from, head, z], [inner, head, z], [to, head, 0], [0.39, 0.11, 0.11, 0.39])
  lining([from, base, 0], [from, base, z], [from, head, z], [from, head, 0], [0.78, 0.19, 0.08, 0.4])
  lining([inner, base, z], [to, base, 0], [to, head, 0], [inner, head, z], [0.2, 0.78, 0.41, 0.08])
  k.box(from + 0.006, ground(from, z / 2) + 0.05, z / 2, 0.012, 0.12, deep, '#26292c')
  const splay = yawOf([inner, z], [to, 0])
  k.at((inner + to) / 2, 0, z / 2, splay, () => {
    k.box(0.1, 1.08, 0.012, 0.15, 0.2, 0.024, '#202326')
    k.box(0.1, 1.08, 0.028, 0.127, 0.175, 0.012, 'metal:#67696b')
    k.box(-0.35, 2.05, 0.03, 0.09, 0.13, 0.06, '#202326')
    k.box(
      0,
      ground((inner + to) / 2, z / 2) + 0.05,
      0.006,
      Math.hypot(to - inner, deep),
      0.12,
      0.012,
      '#26292c'
    )
  })
  if (k.scope === 'building')
    plane(k, [[from, 0, 0], [to, 0, 0], [inner, 0, z], [from, 0, z]], paving) // prettier-ignore

  // Glazing across the back: three fixed lights with posters, then the doors.
  const g = ground(7.2, z + 0.1)
  const stops = [from, 5.78, 6.51, 7.25]
  k.box((from + inner) / 2, head - 0.08, z - 0.03, inner - from, 0.16, 0.12, dark)
  k.box((from + stops[3]) / 2, g + 0.07, z - 0.03, stops[3] - from, 0.14, 0.12, dark)
  for (const x of [...stops, 8.42, inner - 0.02]) k.box(x, (g + head) / 2, z - 0.03, 0.055, head - g, 0.1, dark)
  k.box((from + 7.25) / 2, (g + head) / 2, z - 0.2, 7.25 - from, head - g, 0.03, '#1d2023')
  const papers = [
    ['#b7d3d2', '#4a6f63'],
    ['#e9e7dc', '#5b8f5c'],
    ['#2c2b30', '#b9c43c'],
    ['#d8d23b', '#30302f'],
    ['#eceae2', '#cfa23b'],
    ['#dfe3e6', '#b9303a'],
  ]
  for (let i = 0; i < 6; i++) {
    const x = (stops[i % 3] + stops[(i % 3) + 1]) / 2,
      y = i < 3 ? 1.64 : 0.74
    posterFrame(k, x, g + y, 0.52, 0.8, z - 0.12, papers[i][0], papers[i][1])
    if (i < 3) k.box(x, g + 1.19, z - 0.1, 0.56, 0.05, 0.05, '#8d9293')
  }
  k.box((from + 7.25) / 2, (g + head) / 2, z - 0.05, 7.25 - from - 0.05, head - g - 0.2, 0.012, 'plateGlass:#8ea3aa')
  // A little of the foyer shows through the doors.
  const room = z - 1.5
  k.box(7.92, (g + head) / 2, room, 1.45, head - g, 0.04, '#57504a')
  for (const x of [7.24, 8.63]) k.box(x, (g + head) / 2, (z + room) / 2, 0.03, head - g, 1.5, '#4a4541')
  k.box(7.92, head - 0.05, (z + room) / 2, 1.4, 0.04, 1.5, '#8d8579')
  k.box(7.92, head - 0.085, z - 0.8, 0.9, 0.03, 0.12, '#fff0c9')
  k.box(7.75, g + 0.5, z - 1.25, 1, 1, 0.3, '#7d2b33')
  k.box(7.92, g + 1.55, room + 0.03, 0.9, 0.55, 0.02, '#c9b48a')
  for (const x of [7.55, 8.12]) k.box(x, (g + 2.1) / 2 + 0.03, z - 0.05, 0.54, 2.1 - g - 0.08, 0.014, 'plateGlass:#8ea3aa')
  for (const s of both) {
    const x = 7.835 + s * 0.075
    k.rod(x, g + 0.5, z + 0.05, x, g + 1.65, z + 0.05, 0.016, 'metal:#c4c8c9', 8)
    for (const y of [0.62, 1.53]) k.box(x, g + y, z + 0.015, 0.02, 0.02, 0.08, 'metal:#c4c8c9')
  }
  k.box(7.835, 2.13, z - 0.03, 1.12, 0.05, 0.08, 'metal:#a9adad')
  k.box(7.98, g + 1.28, z - 0.035, 0.13, 0.17, 0.006, '#e9ecec')
  k.box(7.98, g + 1.1, z - 0.035, 0.13, 0.15, 0.006, '#2b6cb5')
  k.box((8.42 + inner) / 2, (g + head) / 2, z - 0.06, inner - 8.42, head - g, 0.02, '#9fa8aa')
  k.box(7.83, g + 0.012, z + 0.02, 1.16, 0.03, 0.18, 'metal:#a6a79f')
}

// Four rows of putty bars. The low sash in the white wall is distinctly
// paler than those above when looking along the street from Jesus Lane.
function streetSash(k: Kit, o: Hole, depth: number, cols: number, glass: string, tint: string) {
  reveal(k, ring(o), 0, -depth, tint, tint, 0.89)
  glazedSash(k, o.x, o.sill, o.w, o.head - o.sill, -depth, {
    cols,
    glass,
    fine: true,
    paint: '#ecebe4',
    frame: 0.05,
  })
  // A slim painted front edge with a darker undercut behind the drip.
  k.box(o.x, o.sill - 0.035, 0.042, o.w + 0.18, 0.07, 0.124, '#f6f5ef')
  k.box(o.x, o.sill - 0.079, 0.036, o.w + 0.156, 0.018, 0.091, '#a6a59e')
}

function servicePipes(k: Kit, foot: number, louvre: Hole) {
  const paint = 'enamel:#7396bd',
    rain = strip + 0.12,
    waste = strip + 0.3,
    rim = louvre.head + 0.42
  // In the street photograph the hopper is just above the louvre. A
  // second, taller pipe bends into it and projects above the low roof.
  downpipe(k, rain, rim - 0.12, foot, paint, 0.096)
  downpipe(k, rain, 6.105, rim, paint, 0.096)
  downpipe(k, waste, 6.95, rim + 0.12, paint, 0.09)
  k.rod(waste, rim + 0.12, 0.09, rain + 0.058, rim - 0.016, 0.096, 0.038, paint, 8)
  k.box(rain + 0.015, rim - 0.104, 0.11, 0.257, 0.19, 0.202, paint)
  k.box(rain + 0.015, rim - 0.018, 0.11, 0.292, 0.04, 0.22, paint)
  for (const y of [3.79, 4.16, 5.86]) {
    k.box(waste, y, 0.057, 0.142, 0.035, 0.115, paint)
    k.cyl(waste, y, 0.09, 0.052, 0.052, 0.052, paint, 8)
  }
}

function front(k: Kit, base: number, ground: (n: number, v: number) => number) {
  const upper: Hole = { x: 2.9, w: 0.72, sill: 5, head: 6.6 },
    lower: Hole = { x: 2.72, w: 1, sill: 1.35, head: 2.9 }
  const { from, to, head } = recess
  cut(
    k,
    [
      [left, base],
      [from, base],
      [from, head],
      [to, head],
      [to, base],
      [right, base],
      [right, eaves],
      [left, eaves],
    ],
    [ring(upper), ring(lower)],
    white
  )
  streetSash(k, upper, 0.17, 3, 'glass:#6b7881', white)
  streetSash(k, lower, 0.17, 4, 'glass:#bac5c5', white)
  // A small dark fitting on the white pier beside the upper sash.
  k.box(2.26, 6.06, 0.031, 0.094, 0.13, 0.066, '#bab9ae')
  k.box(2.26, 6.09, 0.094, 0.115, 0.093, 0.102, 'enamel:#36393d')
  // Black foot of the render, set back from its face.
  for (const [a, b] of [
    [left, from],
    [to, right],
  ])
    k.box((a + b) / 2, ground((a + b) / 2, 0.2) + 0.03, 0.004, b - a, 0.13, 0.012, '#191b1d')
  // Rain has drawn faint grey lines below the lamps and the ends of the sills.
  for (const [x, y, l, t] of [
    [3.4, 6.7, 0.9, 0.05],
    [4.43, 6.72, 1.4, 0.06],
    [5.2, 6.7, 0.7, 0.05],
    [7.1, 6.72, 0.6, 0.06],
    [8.92, 6.7, 1.7, 0.07],
    [9.66, 6.72, 1.1, 0.05],
    [2.46, 4.86, 0.8, 0.04],
    [3.38, 4.86, 1.2, 0.05],
    [2.16, 1.2, 0.6, 0.04],
    [3.3, 1.2, 0.8, 0.05],
  ])
    k.tri([x + t / 2, y, 0.004], [x - t / 2, y, 0.004], [x + t * 0.1, y - l, 0.004], 'matte:#e6e6e1')
  k.box((left + right) / 2, eaves + 0.05, 0.05, right - left + 0.24, 0.1, 0.26, black)

  // The blue strip under the low end of the roof.
  const door = { x: 0.62, w: 0.84, head: 2.16 },
    louvre: Hole = { x: door.x, w: door.w, sill: door.head + 0.044, head: door.head + 0.584 },
    sash: Hole = { x: 1, w: 0.98, sill: 4.4, head: 5.86 }
  const l = door.x - door.w / 2,
    r = door.x + door.w / 2,
    foot = ground(door.x, 0.2)
  cut(
    k,
    [
      [strip, base],
      [l, base],
      [l, door.head],
      [r, door.head],
      [r, base],
      [left, base],
      [left, eaves],
      [strip, 6.05],
    ],
    [ring(louvre), ring(sash)],
    blue
  )
  // The painted brick of the Meeting House terminates about 70 mm behind
  // this edge. Carry the paint back past the joint under the pipework.
  cheek(k, strip, base, 6.05, 0, -0.13, blue, -1)
  reveal(k, ring({ x: door.x, w: door.w, sill: base, head: door.head }), 0, -0.09, blue)
  k.box(door.x, (door.head + base) / 2, -0.11, door.w, door.head - base, 0.05, 'matte:#7e9fc6')
  // The louvre and the inset leaf share a narrow blue frame. Carry the
  // jambs up to the vent and support the blades at both ends.
  const jamb = 'enamel:#56749b'
  for (const x of [l, r]) k.box(x, (base + louvre.head) / 2, -0.039, 0.037, louvre.head - base, 0.098, jamb)
  k.box(door.x, (door.head + louvre.sill) / 2, 0.008, door.w + 0.037, louvre.sill - door.head, 0.022, jamb)
  k.box(door.x, louvre.head, 0.004, door.w + 0.055, 0.042, 0.032, jamb)
  k.box(door.x, foot + 1.32, -0.074, 0.19, 0.27, 0.024, '#e4e8ec')
  k.box(door.x, foot + 1.32, -0.062, 0.17, 0.25, 0.005, '#2459a5')
  k.cyl(door.x, foot + 1.36, -0.057, 0.061, 0.061, 0.009, '#e4e8ec', 16, Math.PI / 2)
  for (const y of [1.223, 1.257]) k.box(door.x, foot + y, -0.056, 0.145, 0.012, 0.01, '#e4e8ec')
  k.box(door.x + 0.32, foot + 1.02, -0.074, 0.044, 0.14, 0.026, 'metal:#a9adad')
  k.rod(door.x + 0.32, foot + 1.055, -0.07, door.x + 0.32, foot + 1.055, -0.012, 0.014, iron, 8)
  k.rod(door.x + 0.32, foot + 1.055, -0.012, door.x + 0.212, foot + 1.055, -0.012, 0.014, iron, 8)
  reveal(k, ring(louvre), 0, -0.09, blue)
  const height = louvre.head - louvre.sill
  k.box(louvre.x, louvre.sill + height / 2, -0.1, louvre.w, height, 0.03, '#2d3d4e')
  for (let i = 0; i < 8; i++)
    k.box(
      louvre.x,
      louvre.sill + ((i + 0.5) / 8) * height,
      -0.055,
      louvre.w - 0.028,
      0.014,
      0.07,
      '#6d8fb6',
      0.6
    )
  streetSash(k, sash, 0.12, 4, 'glass:#657480', blue)
  k.box(1.45, 6.12, 0.018, 0.115, 0.106, 0.042, 'enamel:#3b526c')
  const slope = Math.atan2(eaves - 6.05, left - strip)
  k.box(
    (left + strip) / 2,
    (eaves + 6.05) / 2 + 0.05,
    0.05,
    Math.hypot(left - strip, eaves - 6.05) + 0.06,
    0.1,
    0.26,
    black,
    0,
    0,
    slope
  )
  servicePipes(k, foot, louvre)

  entrance(k, base, ground)
  logo(k)
  floodlights(k)
  banner(k, 3.72, '#5b2a7c')
  banner(k, 10.62, '#1f74b8')
}

function frontRoof(k: Kit) {
  const top = eaves + 0.1,
    peak = 9.6,
    n = 5.3
  // The roof runs back until it meets the gable of the hall behind it.
  const hall = (x: number) => -(8.44 + 0.3214 * x)
  const a: P = [left, top, 0.14],
    b: P = [right + 0.13, top, 0.14],
    p: P = [n, peak, -3.8],
    q: P = [n, peak, hall(n)]
  plane(k, [a, b, p], slate)
  plane(k, [b, [b[0], top, hall(b[0])], q, p], slate)
  plane(k, [[left, top, hall(left)], a, p, q], slate)
  // Its low end runs on to the wall of the Meeting House, which turns away behind the front.
  plane(k, [[-2.22, 5.23, -7.79], [strip, 6.13, 0.14], a, [left, top, hall(left)]], slate) // prettier-ignore
  for (const [u, v] of [
    [a, p],
    [b, p],
    [p, q],
  ])
    k.rod(u[0], u[1] + 0.03, u[2], v[0], v[1] + 0.03, v[2], 0.075, 'slate:#66656a', 6)
  // Squat brick stack behind the lights.
  k.box(7, 9.6, -3.1, 0.98, 2.1, 0.72, yard)
  k.box(7, 10.58, -3.1, 1.06, 0.16, 0.8, yard)
  k.cyl(6.73, 10.78, -3.1, 0.12, 0.14, 0.26, '#4b423b', 10)

  // North flank of old brick with one sash, above the bar.
  k.at(right, 0, 0, Math.PI / 2, () => {
    const o: Hole = { x: 2.15, w: 0.92, sill: 4.95, head: 6.6 }
    cut(
      k,
      [
        [0.02, -0.3],
        [12, -0.3],
        [12, eaves],
        [0.02, eaves],
      ],
      [ring(o)],
      yard
    )
    reveal(k, ring(o), 0, -0.12, yard)
    smallSash(k, o, -0.12, 3, 2, frame)
    k.box(o.x, o.sill - 0.05, 0.04, o.w + 0.18, 0.1, 0.12, 'stone:#c7bca6')
    k.box(6, eaves + 0.03, 0.1, 12, 0.11, 0.14, black)
    downpipe(k, 0.42, eaves, 3.7, iron)
    k.box(0.8, 6.1, 0.05, 0.12, 0.42, 0.08, '#d9d6c4')
  })

  // A short cross roof behind, with a gable of flat grey panels to the yard.
  const panel = 'matte:#7e8f9e'
  k.box(5.7, 8, -7.4, 3.3, 1.3, 3.7, panel)
  const [w, e, front, back] = [4.05, 7.35, -5.45, -9.35]
  plane(k, [[w, 8.65, front], [e, 8.65, front], [e, 10.7, -7.4], [5.7, 10.7, -7.4]], slate) // prettier-ignore
  plane(k, [[e, 8.65, back], [w, 8.65, back], [5.7, 10.7, -7.4], [e, 10.7, -7.4]], slate) // prettier-ignore
  plane(k, [[w, 8.65, back], [w, 8.65, front], [5.7, 10.7, -7.4]], slate) // prettier-ignore
  k.at(e, 0, -7.4, Math.PI / 2, () => {
    cut(k, [[-1.95, 7], [1.95, 7], [1.95, 8.65], [0, 10.7], [-1.95, 8.65]], [], panel, 0.01) // prettier-ignore
    for (const s of both)
      k.box(s * 0.98, 9.7, 0.05, 2.86, 0.16, 0.14, 'metal:#6c7a86', 0, 0, -s * Math.atan2(2.05, 1.95))
    k.box(0, 8.7, 0.018, 0.02, 3.4, 0.01, '#5f6d79')
    k.box(0, 8.65, 0.018, 3.9, 0.02, 0.01, '#5f6d79')
  })
  // Seamed box beside it, over the lift and stair.
  seamed(k, 9, 9.3, 3.1, 3.4, 6, 11.5, pale)
}

/** Upright standing seams on the four sides of a box. x and d locate its middle, d metres back. */
function seamed(
  k: Kit,
  x: number,
  d: number,
  w: number,
  deep: number,
  low: number,
  high: number,
  tint: string,
  pitch = 0.58
) {
  k.box(x, (low + high) / 2, -d, w, high - low, deep, tint)
  k.box(x, high + 0.03, -d, w + 0.1, 0.1, deep + 0.1, tint)
  const rib = (u: number, v: number, a: number, b: number) =>
    k.box(u, (low + high) / 2, v, a, high - low, b, tint)
  const n = Math.round(w / pitch),
    m = Math.round(deep / pitch)
  for (const s of both) {
    for (let i = 0; i <= n; i++) rib(x + (i / n - 0.5) * (w - 0.04), -d + s * (deep / 2 + 0.02), 0.03, 0.05)
    for (let i = 0; i <= m; i++) rib(x + s * (w / 2 + 0.02), -d + (i / m - 0.5) * (deep - 0.04), 0.05, 0.03)
  }
}

// First-floor bar over the yard, with its strip of windows and roof terrace.
function bar(k: Kit) {
  const deck = 3.6,
    high = 6.3
  // Plan in the frame of the front. The outer wall follows the mapped edge.
  const side = (d: number) => 15.21 - ((d - 0.68) * 4.1) / 12.89
  const a: Vec2 = [right, -3.3],
    b: Vec2 = [side(3.3), -3.3],
    c: Vec2 = [side(13.5), -13.5]
  level(k, [[right, -0.2], [side(0.75), -0.75], b, a], deck, 'matte:#6d675e') // prettier-ignore
  level(k, [[right, -3.05], [b[0] + 0.3, -3.05], [c[0] + 0.3, -13.6], [right, -12]], high + 0.34, 'matte:#8d918f') // prettier-ignore
  // Front towards the terrace.
  const w = b[0] - a[0]
  k.at((a[0] + b[0]) / 2, 0, -3.3, 0, () => {
    k.box(0, 4.4, -0.08, w, 1.7, 0.16, 'matte:#ececea')
    k.box(0, 5.75, -0.1, w - 0.4, 1.05, 0.05, 'glass:#3a4650')
    for (let i = 0; i <= 4; i++) k.box((i / 4 - 0.5) * (w - 0.5) - 0.1, 5.75, -0.02, 0.1, 1.05, 0.12, '#eceae4')
    for (const y of [5.24, 6.26]) k.box(-0.1, y, -0.02, w - 0.4, 0.09, 0.12, '#eceae4')
    k.box(w / 2 - 0.17, 5.75, 0, 0.34, 1.15, 0.2, black)
    k.box(0.12, high + 0.17, 0.14, w + 0.5, 0.36, 0.3, '#eceae4')
  })
  // Side towards the yard: glazed at the street end, then plain brick.
  const yaw = yawOf(b, c),
    l = Math.hypot(c[0] - b[0], c[1] - b[1])
  k.at(b[0], 0, b[1], yaw, () => {
    k.box(l / 2, (deck - 0.7) / 2, -0.12, l, deck + 0.7, 0.24, yard)
    // The same brick closes the space under the terrace and ends inside the poster wall.
    k.box(-1.175, (deck - 0.72) / 2, -0.12, 2.35, deck + 0.68, 0.24, yard)
    k.box(2.4, 3.95, -0.1, 4.8, 0.72, 0.2, blue)
    k.box(2.4, 5.3, -0.1, 4.8, 2, 0.05, 'glass:#3a4650')
    for (let i = 0; i <= 5; i++) k.box(i * 0.96, 5.3, -0.02, 0.1, 2, 0.14, '#eceae4')
    for (const y of [4.33, 5.45, 6.26]) k.box(2.4, y, -0.02, 4.9, 0.09, 0.13, '#eceae4')
    k.box((4.8 + l) / 2, 5, -0.1, l - 4.8, 2.7, 0.2, yard)
    k.box(l / 2, high + 0.17, 0.1, l + 0.3, 0.36, 0.34, '#eceae4')
    plainSash(k, 7.6, 5.3, 0, 0.9, 1.3)
    k.box(6.2, 1, 0.01, 1, 2.1, 0.06, 'matte:#3a4a58')
    plainSash(k, 8.6, 1.5, 0, 0.9, 1.1)
  })
  // Timber rail behind the poster wall.
  for (let i = 0; i <= 3; i++) {
    const u = right + 0.15 + (i / 3) * (side(0.7) - right - 0.5)
    k.box(u, 4.55, -0.75 - i * 0.12, 0.05, 1, 0.05, black)
  }
  k.rod(right + 0.05, 5.02, -0.74, side(0.7) - 0.2, 5.02, -1.12, 0.04, 'matte:#8b6a4c', 8)
}

// Low blue wall of the 2004 front with its poster cases.
function posterWall(k: Kit, w: number, base: number) {
  const top = 4.6
  k.box(0.04, (top + base) / 2, -0.24, w + 0.16, top - base, 0.48, blue)
  k.box(0.04, top + 0.025, -0.23, w + 0.24, 0.05, 0.56, '#dcdcd6')
  const at = (x: number) => x - w / 2
  for (const [i, x] of [0.98, 2.14, 3.28].entries()) {
    const y = 1.72,
      h = 1.66
    k.box(at(x), y, 0.03, 0.82, h, 0.09, black)
    k.box(at(x), y + 0.16, 0.078, 0.7, 1.2, 0.008, '#33373b')
    posterFrame(k, at(x), y + 0.13, 0.5, 0.98, 0.086, ['#e6e8ee', '#dfe3dd', '#e9e3e6'][i], ['#7a6f9c', '#4d6f7c', '#a55a63'][i])
    k.box(at(x), y - 0.63, 0.078, 0.7, 0.26, 0.008, '#26292c')
    for (let j = 0; j < 4; j++)
      k.box(at(x) + (j - 1.5) * 0.15, y - 0.63, 0.085, 0.11, 0.19, 0.008, ['#c9c4b4', '#8aa4b8', '#d5c9a2', '#b98f8f'][(i + j) % 4])
    k.box(at(x), y - 0.46, 0.082, 0.74, 0.04, 0.02, black)
    k.box(at(x), y, 0.096, 0.7, h - 0.12, 0.006, 'plateGlass:#9fb0b6')
  }
  // Cloth over the cases. The show changes, so only its colours are drawn.
  k.box(at(2.12), 3.55, 0.03, 2.72, 1.08, 0.014, 'matte:#8f2733')
  k.box(at(2.12), 3.55, 0.039, 2.62, 0.98, 0.01, 'matte:#28252b')
  for (const [y, l, h] of [
    [3.72, 1.1, 0.2],
    [3.48, 1.5, 0.06],
    [3.34, 1.7, 0.035],
    [3.27, 1.2, 0.035],
  ])
    k.box(at(1.95), y, 0.047, l, h, 0.006, h > 0.1 ? 'matte:#b3323d' : '#c9c4bb')
  k.box(at(3.12), 3.55, 0.047, 0.42, 0.72, 0.006, 'matte:#94503f')
}

// Outside stair and landing between the gate and the bar.
function stair(k: Kit, w: number) {
  const x = -w / 2,
    top = 3.02
  const from = 0.45,
    to = 3.02,
    out = 1.4
  k.box(x + (from + to) / 2, top - 0.05, out / 2, to - from, 0.09, out, iron)
  for (const u of [from + 0.06, to - 0.06]) k.box(x + u, top / 2 - 0.15, out - 0.08, 0.08, top + 0.2, 0.08, iron)
  const rail = (u: number, v: number, s: number, t: number) => {
    const d = Math.hypot(s - u, t - v),
      n = Math.max(1, Math.round(d / 0.12))
    k.rod(u, top + 1.05, v, s, top + 1.05, t, 0.022, iron, 6)
    k.rod(u, top + 0.1, v, s, top + 0.1, t, 0.014, iron, 5)
    for (let i = 0; i <= n; i++) k.box(u + ((s - u) * i) / n, top + 0.56, v + ((t - v) * i) / n, 0.016, 0.96, 0.016, iron)
  }
  rail(x + from, out - 0.03, x + to, out - 0.03)
  rail(x + from + 0.02, 0.05, x + from + 0.02, out - 0.03)
}
function spiral(k: Kit) {
  const { r, high } = yardStair,
    n = 15
  k.cyl(0, high / 2 + 0.35, 0, 0.055, 0.055, high + 1.1, iron, 10)
  const place = (i: number, d: number): [number, number] => {
    const a = 0.35 + (i / n) * Math.PI * 2.3
    return [d * Math.cos(a), -d * Math.sin(a)]
  }
  for (let i = 0; i < n; i++) {
    const [x, z] = place(i, r / 2),
      y = (high * (i + 1)) / n - 0.03,
      a = 0.35 + (i / n) * Math.PI * 2.3
    k.box(x, y, z, r, 0.035, 0.27, 'metal:#3b3c3b', 0, a)
    const [u, v] = place(i, r),
      [s, t] = place(i + 1, r)
    k.rod(u, y, v, u, y + 0.95, v, 0.011, iron, 5)
    k.rod(u, y + 0.95, v, s, y + 0.95 + high / n, t, 0.02, iron, 6)
  }
}

// The hall, fly tower and rear range share one grid, turned from the street.
// X runs north across the hall and Z towards the street. s is metres back.
function hall(k: Kit) {
  const [l, r, front, back] = [1.3, 13.7, 8, 22],
    low = 7.4,
    high = 14.8,
    mid = 7.5
  k.at(0, 0, -front, 0, () => {
    k.box(0.75, 6.2, -0.1, 1.1, 2.1, 0.2, gault)
    cut(
      k,
      [
        [l, 5.6],
        [r, 5.6],
        [r, low],
        [mid, high],
        [l, low],
      ],
      [],
      gault
    )
    for (const s of both) {
      const run = Math.hypot(6.35, high - low + 0.18),
        a = Math.atan2(high - low, 6.2)
      k.box(mid + s * 3.14, (low + high) / 2 + 0.03, 0.07, run, 0.3, 0.26, 'metal:#6d7a84', 0, 0, -s * a)
    }
  })
  const over = 0.2,
    slope = (high - low) / 6.2
  const foot = (s: number): P => [mid + s * (6.2 + over), low - over * slope + 0.12, 0]
  for (const s of both) {
    const [x, y] = foot(s)
    const a: P = [x, y, -front + 0.2],
      b: P = [x, y, -back],
      c: P = [mid, high + 0.12, -back],
      d: P = [mid, high + 0.12, -front + 0.2]
    plane(k, s > 0 ? [a, b, c, d] : [b, a, d, c], sheeting)
    const run = Math.hypot(mid - x, high + 0.12 - y),
      turn = -s * Math.atan2(high + 0.12 - y, Math.abs(mid - x))
    for (let i = 0; i <= 22; i++)
      k.box((x + mid) / 2, (y + high + 0.12) / 2, -front + 0.15 - i * 0.63, run, 0.09, 0.03, 'matte:#626c73', 0, 0, turn)
  }
  k.box(mid, high + 0.15, -(front + back) / 2, 0.34, 0.08, back - front, 'metal:#6d7a84')
  k.box(1.05, 7.28, -15, 0.75, 0.1, 14.6, lead)
  // Two square ventilators with black louvres round the top.
  for (const [x, s, w, from, top] of [
    [3.7, 11.5, 2.2, 7.8, 14.4],
    [9.8, 13.4, 2, 10.5, 15.5],
  ]) {
    k.box(x, (from + top - 0.95) / 2, -s, w, top - 0.95 - from, w, zinc)
    k.box(x, top - 0.48, -s, w - 0.08, 0.96, w - 0.08, '#1d2124')
    for (let i = 0; i < 7; i++) k.box(x, top - 0.9 + i * 0.13, -s, w, 0.03, w, 'metal:#33393d')
    k.box(x, top, -s, w + 0.06, 0.06, w + 0.06, 'metal:#474e53')
    for (const p of both) for (const q of both) k.box(x + (p * w) / 2, top - 0.48, -s + (q * w) / 2, 0.08, 0.96, 0.08, 'metal:#474e53')
  }

  // Fly tower: seamed metal walls and a shallow roof falling both ways.
  const [tl, tr, tf, tb, th, tp] = [1.4, 13.3, 21.9, 30.5, 17, 17.95]
  const [cx, cs, tw, td] = [(tl + tr) / 2, (tf + tb) / 2, tr - tl, tb - tf]
  seamed(k, cx, cs, tw, td, -0.6, th, zinc)
  for (const s of both) {
    const z = -cs + (s * td) / 2 + s * 0.06
    const a: P = [tl - 0.06, th + 0.08, z],
      b: P = [tr + 0.06, th + 0.08, z],
      c: P = [tr + 0.06, tp, -cs],
      d: P = [tl - 0.06, tp, -cs]
    plane(k, s > 0 ? [a, b, c, d] : [b, a, d, c], sheeting)
  }
  for (const s of both)
    k.at(s > 0 ? tr + 0.05 : tl - 0.05, 0, -cs, (s * Math.PI) / 2, () =>
      cut(k, [[-td / 2 - 0.06, th], [td / 2 + 0.06, th], [td / 2 + 0.06, th + 0.08], [0, tp], [-td / 2 - 0.06, th + 0.08]], [], zinc) // prettier-ignore
    )

  // Lower ranges round it, plain gault under flat roofs.
  const block = (x: number, X: number, s: number, S: number, h: number, tint = gault) => {
    k.box((x + X) / 2, (h - 0.9) / 2, -(s + S) / 2, X - x, h + 0.9, S - s, tint)
    k.box((x + X) / 2, h + 0.05, -(s + S) / 2, X - x + 0.12, 0.12, S - s + 0.12, lead)
  }
  block(13.62, 20.6, 9.35, 22, 7.2)
  block(15.6, 20.6, 22, 28.5, 9.2)
  block(13.2, 20.6, 28.5, 29.6, 5.6)
  block(0.55, 9.95, 30.4, 31.72, 8, yard)
  // Narrow gutters between the hall or tower and the walls on the map.
  block(0.5, 1.5, 21.9, 30.6, 7.3, yard)
  block(13.5, 14.66, 7.7, 9.45, 6.6, yard)
  // The dock beside the tower falls towards the rear court.
  k.at(14.4, 0, -21.95, 0, () =>
    cut(k, [[-1.2, 7], [1.3, 7], [1.3, 11.2], [-1.2, 13.8]], [], zinc) // prettier-ignore
  )
  plane(k, [[15.7, 11.2, -21.95], [15.7, 11.2, -28.5], [13.2, 13.8, -28.5], [13.2, 13.8, -21.95]], sheeting) // prettier-ignore
  k.box(14.4, 5, -25.2, 2.5, 12, 6.4, zinc)
}

function rear(k: Kit, site: Feature) {
  // South wall over the yard behind the Meeting House, then the court side.
  onWall(k, site, 5, (w, base) => {
    k.box(-w / 2 + 4.1, (7.3 + base) / 2, -0.12, 8.2, 7.3 - base, 0.24, yard)
    k.box(-w / 2 + 4.1, 7.36, -0.05, 8.3, 0.1, 0.4, lead)
  })
  onWall(k, site, 4, (w, base) => {
    k.box(0, (7.3 + base) / 2, -0.12, w, 7.3 - base, 0.24, yard)
    k.box(0, 7.36, -0.05, w, 0.1, 0.4, lead)
    for (const x of [-1.4, 1.6]) plainSash(k, x, 5.1, 0, 0.9, 1.3)
    k.box(0.2, base + 1.7, 0.02, 1, 2.1, 0.06, 'matte:#3a4a58')
  })
  onWall(k, site, 10, (w) => {
    for (let i = 0; i < 5; i++) {
      const x = -w / 2 + 2.4 + i * 3.7
      plainSash(k, x, 5.5, 0.035, 0.95, 1.35)
      k.box(x, 4.76, 0.06, 1.1, 0.09, 0.13, 'stone:#c7bca6')
      if (i % 2 === 0) plainSash(k, x, 2.2, 0.035, 0.95, 1.2)
    }
    for (const x of [-w / 2 + 4.3, w / 2 - 3.1]) downpipe(k, x, 7.1, 0.4, iron, 0.12)
  })
  onWall(k, site, 9, (w, _base, ground) => {
    const y = ground(-w / 2 + 1.4)
    k.box(-w / 2 + 1.4, y + 1.05, 0.03, 1.05, 2.15, 0.07, 'matte:#31404c')
    k.box(-w / 2 + 1.4, y + 2.3, 0.05, 1.3, 0.14, 0.12, 'stone:#c7bca6')
    for (const x of [-w / 2 + 1.5, w / 2 - 1.4]) {
      plainSash(k, x, 5.4, 0.035, 0.95, 1.35)
      k.box(x, 4.66, 0.06, 1.1, 0.09, 0.13, 'stone:#c7bca6')
    }
    plainSash(k, w / 2 - 1.4, 2, 0.035, 0.95, 1.2)
  })
}

const model: BuildingDetail = {
  id: 'w151527561',
  name: 'ADC Theatre',
  aliases: ['Amateur Dramatic Club', 'ADC Theatre Cambridge'],
  view: [184.6, -508.2, 176.05, -506.6, 3.3],
  wall: white,
  roof: slate,
  eaves,
  mass(k, site) {
    const floor = foundationLevel(site),
      street = k.scope === 'district'
    const ground = (n: number, v: number) => (street ? walkHeight(...adcAt(n, v)) - floor : 0)
    const base = street ? -0.45 : -0.12
    const [x, z] = site.points[6]
    k.at(x, 0, z, adcYaw, () => {
      front(k, base, ground)
      frontRoof(k)
      bar(k)
    })
    k.at(x, 0, z, yawOf(site.points[8], site.points[9]) - Math.PI / 2, () => hall(k))
    onWall(k, site, 7, (w, low) => posterWall(k, w, low))
    onWall(k, site, 8, (w) => stair(k, w))
    const [u, v] = adcAt(yardStair.u, yardStair.out)
    k.at(u, ground(yardStair.u, yardStair.out), v, adcYaw, () => spiral(k))
    rear(k, site)
    if (street) {
      const { from, to, inner, deep } = recess
      slabs(k, [adcAt(from, 0.02), adcAt(from, -deep - 1.6), adcAt(inner, -deep - 1.6), adcAt(inner, -deep), adcAt(to, 0.02)], 0, paving) // prettier-ignore
      theatreForecourt(k)
      theatreYard(k)
      terrain(k, () => {
        const p = site.points
        const court: Vec2[] = [p[8], p[9], p[10], [159.1, -513.9], [161.9, -513.15], [168.95, -518.55], adcAt(18, -1.05)] // prettier-ignore
        slabs(k, court, -0.02, 'asphalt:#a8a49d')
      })
    }
    return true
  },
}
export default model
