import type { Kit } from '../kit'
import type { LibraryFit } from './libraryFit'
import { print } from './lionShops'

const maple = '#d4aa72'
const silver = 'metal:#bfc2c4'
const ink = '#282c35'
const white = '#f1eee6'
const blue = '#1164a0'
const buttons = ['#34399c', '#a63b96', '#de863c', '#c34649']
const sides = [-1, 1]
type Point = [number, number, number]

function face(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

// Slightly staggered hardbacks with paper blocks and a white spine ticket.
function books(k: Kit, count: number) {
  const covers = ['#276476', '#ac3a52', '#495a99', '#e49c3e']
  for (let i = 0; i < count; i++)
    k.at(0, i * 0.039, 0, i % 2 ? 0.07 : -0.095, () => {
      k.box(0, 0.0195, 0, 0.238, 0.039, 0.169, covers[i])
      k.box(0, 0.0195, -0.009, 0.24, 0.029, 0.154, '#f3e9d2')
      print(k, -0.084, 0.019, 0.086, 0.035, 0.031, white)
    })
}

// Use the same concentric arcs for the large desk and the shallow tray.
function curvedBand(
  k: Kit,
  sweep: number,
  inner: number,
  outer: number,
  bottom: number,
  top: number,
  front: string,
  surface?: string
) {
  const segments = 2 * Math.ceil(sweep * 8)
  const edge = (i: number, r: number, y: number): Point => {
    const a = sweep * ((2 * i) / segments - 1)
    return [r * Math.sin(a), y, r * Math.cos(a)]
  }
  const end = surface ? front : maple
  for (let i = 0; i < segments; i++) {
    const j = i + 1
    face(k, edge(i, outer, bottom), edge(j, outer, bottom), edge(j, outer, top), edge(i, outer, top), front)
    face(k, edge(j, inner, bottom), edge(i, inner, bottom), edge(i, inner, top), edge(j, inner, top), end)
    if (surface)
      face(k, edge(i, outer, top), edge(j, outer, top), edge(j, inner, top), edge(i, inner, top), surface)
  }
  for (const i of [0, segments])
    face(k, edge(i, outer, bottom), edge(i, inner, bottom), edge(i, inner, top), edge(i, outer, top), end)
}

function chair(k: Kit, colour: string) {
  k.box(0, 0.439, 0, 0.424, 0.048, 0.404, colour)
  k.box(0, 0.634, 0.193, 0.424, 0.358, 0.033, colour, 0.117)
  if (colour === maple)
    for (let i = -2; i <= 2; i++) k.box(i * 0.058, 0.642, 0.212, 0.016, 0.175, 0.004, '#865d39', 0.117)
  for (const side of sides) {
    for (const end of sides)
      k.box(side * 0.182, 0.2101, end * 0.17, 0.022, 0.422, 0.022, silver, -end * 0.155, 0, side * 0.117)
    k.box(side * 0.175, 0.51, 0.196, 0.019, 0.211, 0.035, silver)
  }
}

function workstation(k: Kit) {
  k.box(0, 0.013, 0, 0.225, 0.026, 0.164, silver)
  k.box(0, 0.117, 0, 0.074, 0.186, 0.055, silver)
  k.box(0, 0.261, 0, 0.462, 0.294, 0.054, ink)
  k.box(0, 0.261, -0.029, 0.43, 0.257, 0.005, '!#b4d7e9')
  k.box(0, 0.356, -0.034, 0.43, 0.042, 0.005, blue)
  for (let i = 0; i < 4; i++) k.box(0.027, 0.309 - 0.036 * i, -0.034, 0.335, 0.019, 0.005, white)
  k.box(0, 0.287, 0.035, 0.283, 0.202, 0.022, '#9ca2a6')
  k.box(0, 0.166, 0.045, 0.064, 0.31, 0.044, silver)
  for (let i = 0; i < 8; i++) print(k, (i - 3.5) * 0.026, 0.357, 0.048, 0.012, 0.027, ink)
  k.box(0, 0.012, -0.212, 0.416, 0.024, 0.153, ink)
  for (let i = 0; i < 4; i++) k.box(0, 0.027, -0.16 - 0.03 * i, 0.378, 0.007, 0.019, '#4a515c')
  k.box(0.303, 0.017, -0.205, 0.064, 0.034, 0.099, ink)
}

// AccessAble's January 2018 survey shows a silver kick plate and maple ribs
// on all three counters. The radius and the staff recess are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
function help(k: Kit, f: LibraryFit) {
  const sweep = 1.058
  const panel = ['#adb7ce', '#b5c9d9', '#37aaca'][f.level - 1]
  const top = f.level === 2 ? '#e5c894' : '#505d88'
  // The inner edge ends at z=-0.14, leaving (0,-0.72) free for staff.
  k.at(0, 0, -0.83, 0, () => {
    curvedBand(k, sweep, 0.816, 1.571, 0, 0.145, silver)
    curvedBand(k, sweep, 0.816, 1.618, 0.145, 0.716, panel)
    curvedBand(k, sweep, 0.69, 1.72, 0.716, 0.755, maple, top)
  })
  for (const side of sides) {
    k.at(0, 0, -0.83, side * sweep, () => k.box(0, 0.358, 1.189, 0.035, 0.716, 1.001, maple))
    k.at(0, 0, -0.83, side * 0.353, () => k.box(0, 0.358, 1.612, 0.028, 0.716, 0.092, maple))
    // Small storage drawers face the staff side of each wing.
    k.at(0, 0, -0.83, side * 0.696, () => {
      for (let i = 0; i < 3; i++) {
        const y = 0.183 + 0.194 * i
        k.box(0, y, 0.786, 0.369, 0.184, 0.068, '#e4c397')
        k.box(0, y + 0.026, 0.74, 0.117, 0.017, 0.028, silver)
      }
    })
    if (f.level === 1 || side === -1)
      k.at(side * 1.211, 0, 0.729, side * 0.665, () => chair(k, ['#d94332', maple, '#289ca5'][f.level - 1]))
  }
  k.at(0.329, 0.755, 0.168, 0.313, () => workstation(k))
  k.at(-0.922, 0.755, 0.097, -0.719, () => books(k, f.level + 1))
  // The freestanding help card faces a reader in the left-hand chair.
  k.at(-0.734, 0.755, 0.466, -0.536, () => {
    k.box(0, 0.007, 0, 0.206, 0.014, 0.108, silver)
    k.box(0, 0.136, 0, 0.198, 0.252, 0.018, white)
    print(k, 0, 0.196, 0.012, 0.164, 0.094, blue)
    k.sign(0, 0.196, 0.016, 0.144, 0.061, 'help', 'transparent', white, 0, { font: 'Arial', weight: 700 })
    for (let i = 0; i < 3; i++) print(k, 0, 0.119 - i * 0.023, 0.012, 0.132 - 0.015 * i, 0.009, '#778497')
  })
  // Black book pad, till-roll printer, receipt and the leaflet holder.
  k.box(-0.112, 0.76, 0.587, 0.441, 0.01, 0.304, ink)
  k.box(-0.301, 0.829, 0.223, 0.177, 0.148, 0.202, '#424951')
  k.box(-0.301, 0.908, 0.187, 0.155, 0.014, 0.023, ink)
  k.box(-0.301, 0.962, 0.195, 0.111, 0.11, 0.005, white, 0.122)
  k.at(0.948, 0.755, 0.245, 0.706, () => {
    k.box(0, 0.083, 0, 0.221, 0.166, 0.112, blue)
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 0.063
      k.box(x, 0.212, 0, 0.062, 0.142, 0.038, white)
      print(k, x, 0.237, 0.022, 0.053, 0.057, buttons[i + 1])
    }
  })
}

function touchScreen(k: Kit, label: string) {
  print(k, 0, 0, 0, 0.373, 0.319, ink)
  print(k, 0, 0, 0.003, 0.363, 0.308, '!#dfeff9')
  print(k, 0, 0.096, 0.006, 0.363, 0.054, blue)
  k.sign(0, 0.096, 0.009, 0.302, 0.043, label, 'transparent', white, 0, { font: 'Arial', weight: 600 })
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.065
    print(k, x, -0.068, 0.006, 0.058, 0.062, buttons[i])
    if (i % 2 === 0) {
      for (const side of sides)
        face(
          k,
          [x + side * 0.019, -0.074, 0.009],
          [x + side * 0.002, -0.082, 0.009],
          [x + side * 0.002, -0.061, 0.009],
          [x + side * 0.019, -0.053, 0.009],
          white
        )
    } else {
      print(k, x, -0.068, 0.009, 0.037, 0.026, white)
      print(k, x, -0.063, 0.011, 0.037, 0.005, buttons[i])
    }
  }
}

// The two May 2016 pictures show a rising maple shell and an indigo or
// lime end panel. Coexistence with the newer AccessAble terminal is inferred.
// https://commons.wikimedia.org/wiki/File:Cambridge_central_library_(26494121144).jpg
// https://commons.wikimedia.org/wiki/File:Cambridge_central_library_(27066412576).jpg
function borrowingDesk(k: Kit, f: LibraryFit) {
  const accent = f.level === 1 ? '#41439c' : '#abbf43'
  const ply = '#e6cb94'
  k.at(0, 0, 0.7, Math.PI, () => curvedBand(k, 0.603, 0.855, 1.109, 0, 0.022, silver, silver))
  // A single section follows the curved back and the two lobes of the
  // shelf, leaving the blue circular book pad proud of the front edge.
  function section(i: number): Point[] {
    const t = i / 24,
      a = 1.2 * t - 0.6
    const h = 1.34 + 0.244 * t + 0.036 * Math.sin(t * Math.PI)
    const p = (r: number, y: number): Point => [r * Math.sin(a), y, 0.7 - r * Math.cos(a)]
    const x = 1.06 * Math.sin(a)
    const lobe = (centre: number, r: number) => Math.sqrt(Math.max(0, r * r - (x - centre) ** 2))
    const z = 0.123 + lobe(-0.354, 0.245) + lobe(0.468, 0.128)
    return [
      p(1.04, 0.018),
      p(1.04, h),
      p(1.068, h),
      p(1.068, 0.018),
      p(1.051, 0.796),
      [x, 0.796, z],
      [x, 0.768, z],
      p(1.051, 0.768),
    ]
  }
  let a = section(0)
  for (let i = 1; i <= 24; i++) {
    const b = section(i)
    face(k, a[0], b[0], b[1], a[1], i > 18 ? accent : ply)
    face(k, a[1], b[1], b[2], a[2], maple)
    face(k, a[2], b[2], b[3], a[3], accent)
    face(k, a[4], a[5], b[5], b[4], ply)
    face(k, a[5], a[6], b[6], b[5], maple)
    face(k, a[6], a[7], b[7], b[6], maple)
    if (i === 1 || i === 24) {
      const e = i === 1 ? a : b
      face(k, e[0], e[1], e[2], e[3], maple)
      face(k, e[4], e[5], e[6], e[7], maple)
    }
    a = b
  }
  k.box(0, 0.457, -0.0735, 0.936, 0.622, 0.321, maple)
  k.box(0, 0.459, 0.09, 0.931, 0.609, 0.015, ply)
  k.box(0.356, 0.405, 0.119, 0.128, 0.095, 0.067, ink)
  print(k, 0.356, 0.42, 0.155, 0.1, 0.013, silver)
  k.cyl(0.066, 0.798, 0.17, 0.221, 0.221, 0.027, silver, 16)
  k.cyl(0.066, 0.815, 0.17, 0.207, 0.207, 0.008, '#6976a5', 16)
  k.box(0, 1.143, -0.234, 0.145, 0.118, 0.229, ink)
  k.box(0, 1.143, -0.103, 0.411, 0.361, 0.052, ink)
  k.at(0, 1.143, -0.074, 0, () => touchScreen(k, 'borrow'))
  // Instruction cards mounted tangentially to the bowed panel.
  for (const side of sides)
    k.at(0, 0, 0.7, -side * 0.45, () => {
      const y = side > 0 ? 1.18 : 1.11
      k.box(0, y, -1.025, 0.194, 0.405, 0.022, white)
      for (let i = -1; i <= 1; i++) print(k, i * 0.056, y + 0.119, -1.011, 0.049, 0.074, buttons[i + 1])
      for (let i = 0; i < 6; i++)
        print(k, 0, y + 0.037 - i * 0.029, -1.011, 0.154 - (i % 3) * 0.02, 0.012, '#697089')
      print(k, 0, y - 0.163, -1.01, 0.179, 0.027, accent)
    })
  k.at(-0.379, 0.796, 0.167, -0.101, () => books(k, f.level + 1))
}

// Bright touch panel, card reader and inset silver book pad. The white
// pedestal table beside the pod is part of the same collision footprint.
function kiosk(k: Kit, label: string) {
  k.at(0.226, 0, 0, 0, () => {
    k.box(0, 0.014, 0, 0.699, 0.028, 0.792, ink)
    k.box(0, 0.774, -0.155, 0.642, 1.492, 0.392, white)
    k.box(0, 0.38, 0.079, 0.589, 0.704, 0.206, white)
    k.box(0, 1.243, 0.079, 0.589, 0.554, 0.206, white)
    for (const side of sides) {
      k.box(side * 0.298, 0.774, 0.078, 0.055, 1.492, 0.138, white)
      k.cyl(side * 0.29, 0.774, 0.147, 0.035, 0.035, 1.492, white)
    }
    k.box(0, 1.552, -0.056, 0.614, 0.079, 0.036, '!#e2d7fc')
    k.box(0.208, 0.773, 0.109, 0.119, 1.488, 0.152, blue)
    k.at(-0.064, 1.262, 0.185, 0, () => touchScreen(k, label))
    k.box(0.209, 1.21, 0.206, 0.087, 0.109, 0.052, ink)
    print(k, 0.209, 1.201, 0.235, 0.063, 0.008, '!#9fe1a9')
    print(k, 0.209, 0.927, 0.189, 0.071, 0.124, silver)
    print(k, 0.209, 0.946, 0.191, 0.006, 0.044, ink)
    k.box(-0.052, 0.728, 0.211, 0.375, 0.039, 0.284, ink)
    k.at(-0.052, 0, -0.63, 0, () => curvedBand(k, 0.243, 0.66, 1.02, 0.7475, 0.7665, silver, silver))
    print(k, -0.061, 0.969, 0.185, 0.399, 0.011, '!#88cbff')
    print(k, -0.092, 0.601, 0.185, 0.115, 0.042, '#a6a29d')
    print(k, -0.092, 0.609, 0.187, 0.092, 0.014, ink)
    print(k, 0.202, 0.482, 0.19, 0.089, 0.047, '#535763')
    print(k, 0, 0.403, 0.188, 0.574, 0.004, '#b4b0ae')
  })
  k.at(-0.375, 0, 0.05, 0, () => {
    for (const a of [-Math.PI / 4, Math.PI / 4]) k.box(0, 0.018, 0, 0.459, 0.036, 0.037, silver, 0, a)
    k.cyl(0, 0.289, 0, 0.029, 0.029, 0.535, silver)
    k.cyl(0, 0.564, 0, 0.241, 0.241, 0.029, white, 16)
    k.at(0, 0.579, 0, 0.31, () => books(k, 2))
  })
}

function printer(k: Kit) {
  k.box(0, 0.041, 0, 0.602, 0.082, 0.568, ink)
  k.box(0, 0.389, -0.016, 0.67, 0.614, 0.616, '#c1bfb9')
  for (let i = 0; i < 3; i++) {
    const y = 0.189 + i * 0.196
    k.box(-0.023, y, 0.313, 0.607, 0.188, 0.046, white)
    print(k, -0.022, y + 0.039, 0.34, 0.191, 0.032, ink)
    print(k, 0.208, y - 0.041, 0.34, 0.072, 0.04, '#aaa9a8')
  }
  k.box(0, 0.779, -0.238, 0.659, 0.185, 0.17, ink)
  k.box(0.251, 0.782, 0.055, 0.17, 0.192, 0.476, white)
  k.box(-0.077, 0.704, 0.065, 0.427, 0.018, 0.433, ink)
  k.box(-0.079, 0.718, 0.129, 0.297, 0.011, 0.415, white)
  k.box(0, 0.899, 0, 0.695, 0.088, 0.674, white)
  k.box(0, 0.955, 0, 0.686, 0.024, 0.662, ink)
  k.box(0, 1.002, -0.012, 0.698, 0.074, 0.662, white)
  k.box(-0.23, 1.126, -0.07, 0.231, 0.174, 0.457, white)
  k.box(0.094, 1.11, -0.07, 0.452, 0.026, 0.316, ink, 0, -0.01, 0.115)
  k.box(0.064, 1.128, -0.07, 0.376, 0.011, 0.269, white, 0, 0, 0.115)
  k.box(0.191, 0.92, 0.356, 0.263, 0.158, 0.047, ink, -0.406)
  k.box(0.152, 0.933, 0.38, 0.144, 0.091, 0.006, '!#8bc3dd', -0.406)
  for (let i = 0; i < 3; i++) k.box(0.248 + i * 0.025, 0.91, 0.385, 0.017, 0.018, 0.011, buttons[i + 1], -0.406)
}

export function libraryService(k: Kit, f: LibraryFit) {
  if (f.kind === 'help') help(k, f)
  else if (f.kind === 'kiosk') {
    if (f.label) kiosk(k, f.label.toLowerCase())
    else borrowingDesk(k, f)
  } else if (f.kind === 'printer') printer(k)
}
