import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { beam } from '../regional/conduitShell'
import { gateway } from '../regional/places/plans/scienceParkGateway'
import { panel, windowGlass } from '../wallPanel'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'

const umber = 'metal:#344559',
  lintel = 'glass:#415979'
const math: Vec2[] = [
  [36.96, -75.839],
  [-9.993, -63.25],
  [0, 0],
  [31.562, -9.699],
  [29.865, -19.473],
  [44.492, -21.982],
]
const roku: Vec2[] = [
  [98.198, -88.661],
  [49.219, -81.234],
  [57.889, -25.225],
  [72.668, -27.455],
  [74.977, -12.468],
  [111.866, 0],
]

// The SDC east and west views show the mullion spacing opening up
// towards the two lobbies. Positions along each street-facing elevation.
const blades = [
  [0.0, 2.072, 4.248, 6.457, 8.837, 11.438, 14.328, 17.531, 21.093, 24.847, 28.887, 33.019],
  [0.0, 4.543, 8.76, 12.701, 16.279, 19.699, 22.955, 25.946, 28.715, 31.189, 33.269, 35.299, 37.204, 38.939],
]

function officeWall(k: Kit, w: number, top: number, front?: number[], cafe = false) {
  const bays = front ? 2 * (front.length - 1) : Math.ceil(w / 1.62)
  const module = w / bays
  const h = top / 4
  k.box(w / 2, -0.133, 0, w, 0.613, 0.167, 'castConcrete:#554f47')
  for (let j = 0; j < 4; j++) {
    const y = j * h
    const floor = j === 0 ? 0.17 : y + 0.427
    const head = y + h - 0.544
    const tint = ['glass:#46646e', 'glass:#63849a', 'glass:#7796aa', 'glass:#829eb1'][j]
    // Open the lower panes onto the canteen at 1, behind one sheet of glass.
    for (let i = 0; i < bays; i++) {
      const x = (i + 0.5) * module
      if (cafe && j === 0 && i >= 2 && i < 18) continue
      windowGlass(k, x, (floor + head) / 2, 0, module, head - floor, 3 * i + j, j === 0, tint)
    }
    const band = j === 3 ? 0.544 : 0.971
    panel(k, w / 2, head + band / 2, 0, w, band, lintel)
    for (const rail of [floor, head]) k.box(w / 2, rail, 0.037, w, 0.051, 0.087, umber)
  }
  if (cafe) panel(k, 10 * module, (0.17 + h - 0.544) / 2, 0, 16 * module, h - 0.714, clear)
  for (let i = 0; i <= bays; i++) panel(k, module * i, top / 2, 0.014, 0.052, top, umber)
  if (front) {
    front.forEach((x, i) => {
      const depth = 0.963 + 0.145 * Math.sin((Math.PI * i) / (front.length - 1))
      k.box(x, top / 2, depth / 2, 0.151, top, depth, umber)
      k.box(x, top / 2, depth, 0.203, top, 0.049, charcoal)
    })
    k.box(w / 2, top - 0.102, 0.517, w, 0.204, 1.174, umber)
    k.box(w / 2, -0.117, 0.452, w, 0.527, 0.924, 'flags:#acaaa2')
  } else {
    // The wide face of the blade turns flat against the side glazing.
    for (let i = 1; i < bays; i += 2) k.box(i * module, top / 2, 0.052, 0.537, top, 0.111, umber)
    k.box(w / 2, top - 0.086, 0.085, w, 0.172, 0.238, umber)
  }
}

// A return to the full-height glass at each side of the pedestrian link.
// Both revolving doors are closed, on the footprint side of the sill.
export function revolving(k: Kit, x: number) {
  k.at(x, 0.182, -1.58, 0, () => {
    const top = 2.73
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8
      k.at(Math.sin(a) * 1.51, 0, Math.cos(a) * 1.51, a, () => {
        k.box(0, top, 0, 0.604, 0.298, 0.158, charcoal)
        if (i % 8 > 1 && i % 8 < 7) {
          panel(k, 0, 1.305, 0, 0.604, 2.56, clear)
          k.box(0, 0.048, 0, 0.604, 0.089, 0.09, charcoal)
        }
      })
    }
    for (let i = 0; i < 3; i++)
      k.at(0, 0, 0, 0.434 + (i * Math.PI * 2) / 3, () => {
        panel(k, 0.736, 1.285, 0, 1.472, 2.551, clear)
        k.box(1.459, 1.293, 0, 0.044, 2.562, 0.056, silver)
        k.box(0.733, 1.008, 0, 1.446, 0.038, 0.059, silver)
      })
    k.box(0, 1.31, 0, 0.113, 2.61, 0.113, charcoal)
  })
}

// The cantilevered stair and landings can be seen along each tall hall.
// The glazed link between the buildings stays outside both stairwells.
function landings(k: Kit, x: number, side: number, top: number) {
  const rise = top / 4,
    lining = 'matte:#323137',
    step = 0.238
  k.at(x, 0, -3.694, 0, () => {
    k.box(side * 4.187, top / 2, 0, 0.183, top, 7.413, lining)
    for (const z of [-3.689, 3.689]) k.box(side * 2.079, top / 2, z, 4.153, top, 0.119, lining)
    for (let i = 0; i < 4; i++) {
      const y = 0.167 + i * rise
      k.box(side * 1.172, y - 0.163, 0, 2.362, 0.321, 7.299, lining)
      k.box(side * 1.024, y - 0.334, 0, 0.055, 0.031, 6.815, 'light:#f4e9ce')
      if (i > 0) {
        for (let j = -5; j <= 5; j++) k.box(side * 0.051, y + 0.526, 0.69 * j, 0.045, 1.061, 0.046, charcoal)
        k.box(side * 0.049, y + 1.044, 0, 0.064, 0.064, 7.091, silver)
      }
      if (i === 3) break
      const d = i % 2 === 0 ? -1 : 1
      for (let j = 0; j < 22; j++)
        k.box(
          side * 3.132,
          y + (rise * (j + 1)) / 22 - 0.043,
          d * (j - 10.5) * step,
          1.481,
          0.089,
          step + 0.016,
          charcoal
        )
      beam(
        k,
        [side * 2.431, y + 0.954, -d * 2.627],
        [side * 2.431, y + rise + 0.954, d * 2.627],
        0.059,
        0.071,
        silver
      )
      for (const s of [-1, 1])
        k.box(side * 3.132, y + ((s + 1) * rise) / 2 - 0.147, d * s * 3.114, 1.541, 0.283, 0.984, lining)
    }
  })
}

function hall(k: Kit, w: number, top: number, unit: 1 | 2) {
  const coal = 'metal:#49515b',
    glow = 'light:#f6eac7',
    h = top - 0.37
  const east = unit === 1,
    door = east ? w - 4.05 : 4.05,
    depth = 7.4
  k.box(w / 2, -0.176, -depth / 2, w + 0.281, 0.704, depth + 0.03, 'flags:#aaa8a4')
  k.box(w / 2, h + 0.13, -depth / 2, w + 0.292, 0.426, depth, coal)
  k.box(w / 2, h / 2, -depth, w + 0.42, h, 0.149, coal)
  panel(k, w / 2, h / 2, 0, w, h, clear)
  for (let j = 0; j < 4; j++) k.box(w / 2, 3.937 + (j * (h - 3.937)) / 4, 0.016, w, 0.124, 0.228, charcoal)
  for (let i = 0; i <= 6; i++) {
    const x = (w * i) / 6,
      low = Math.abs(x - door) < 1.66 ? 3.94 : 0.184
    k.box(x, (h + low) / 2, 0.014, 0.122, h - low, 0.241, charcoal)
  }
  for (let j = 0; j <= 4; j++) {
    const x = 0.161 + ((w - 0.322) * j) / 4
    k.box(x, h / 2, -depth + 0.087, 0.061, h, 0.072, glow)
    k.box(x, h - 0.138, -depth / 2, 0.061, 0.059, depth, glow)
    k.box(x, h / 2, -0.105, 0.054, h, 0.05, glow)
  }
  for (let i = 1; i < 18; i++) panel(k, w / 2, i, -depth + 0.08, w, 0.029, '#20272c')
  for (let i = 1; i <= 5; i++) k.box(w / 2, h - 0.087, (-i * depth) / 6, w, 0.02, 0.038, umber)
  k.box(door, 0.181, -2.545, 3.528, 0.016, 4.957, 'matte:#363536')
  revolving(k, door)
  landings(k, east ? 0 : w, east ? -1 : 1, top)
  // Backlit white reception on the long wall. Side screens at the Roku fit-out.
  const desk = east ? 7.17 : 8.185
  const porcelain = 'matte:#eee9de'
  k.box(desk, 0.273, -5.38, 5.904, 0.208, 1.052, coal)
  for (const s of [-1, 1]) {
    const t = s * (east ? 1 : -1),
      height = t === 1 ? 1.162 : 0.904
    k.box(desk + 1.492 * s, 0.329 + height / 2, -5.384, 2.967, height, 1.134, porcelain)
    k.box(desk + 1.468 * s, 0.322, -4.826, 2.889, 0.022, 0.051, glow)
  }
  for (const x of [desk - 0.919, desk + 0.91]) k.box(x, 1.397, -5.724, 0.644, 0.405, 0.066, coal)
  if (!east) {
    k.box(w / 2, 8.619, -7.171, 7.129, 3.332, 0.146, 'enamel:#733bae')
    k.sign(w / 2, 8.619, -7.086, 6.742, 2.877, 'Roku', 'transparent', '#ffffff', 0, {
      font: 'Arial,sans-serif',
      weight: 800,
      height: 0.911,
      raised: true,
    })
    k.box(desk, 2.048, -7.134, w - 1.02, 3.747, 0.24, 'matte:#2e262a')
    for (const x of [desk - 1.47, desk + 1.47]) k.box(x, 2.48, -6.99, 2.881, 1.432, 0.06, 'glass:#533c62')
    for (let i = 0; i < 3; i++) {
      const y = 0.735 + i * 0.939
      k.box(2.557, y, -6.917, 3.788, 0.795, 0.227, 'light:#eee5cd')
      for (let j = 0; j < 5; j++)
        k.box(1.214 + j * 0.628, y - 0.162, -6.746, 0.416, 0.419, 0.157, j === 2 ? coal : '#756584')
    }
    for (const x of [1.029, 2.442]) {
      k.box(x, 0.512, -5.81, 0.861, 0.289, 0.829, '#61445b')
      k.box(x, 0.861, -6.153, 0.883, 0.498, 0.172, '#61445b', -0.126)
    }
  }
}

export function offices(k: Kit, unit: 1 | 2, top: number, fit?: (k: Kit, w: number) => void) {
  const first = unit === 1
  const outline = first ? math : roku
  const lobby = first ? 4 : 2,
    inner = first ? 5 : 1,
    street = first ? 2 : 4
  k.at(...gateway, () => {
    deck(k, outline, top, '#8d8e8a')
    outline.forEach((a, i) =>
      along(k, a, outline[(i + 1) % outline.length], (w) => {
        if (i === lobby) {
          hall(k, w, top, unit)
        } else if (i === inner) {
          // Tall end panes looking across w969268246 into the opposite hall.
          k.at(first ? 0 : w - 7.4, 0, 0, 0, () => {
            glazing(k, 7.4, top, 3, clear, charcoal)
            for (const y of [2.42, 3.87, 5.734, 6.71, 8.65, 9.632, 11.576, 13.66, 14.741, 15.795]) {
              k.box(3.7, y, 0.05, 7.4, y === 11.576 ? 0.195 : 0.081, 0.19, umber)
            }
          })
          k.at(first ? 7.4 : 0, 0, 0, 0, () => officeWall(k, w - 7.4, top))
        } else if (i === street) {
          // Recess the curtain wall behind the projecting blade edges.
          k.at(0, 0, -0.839, 0, () => {
            officeWall(k, w, top, blades[unit - 1], first)
            fit?.(k, w)
          })
        } else officeWall(k, w, top)
      })
    )
  })
}
