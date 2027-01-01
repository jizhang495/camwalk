import type { Kit } from '../kit'
import { chair, table } from '../regional/girtonReading'
import { panel } from '../regional/westCambridgeLabs'

// Visible through the closed front doors. The two AccessAble guides in
// the building records give different counter heights and furniture.
// Only the hospital fixes the distance to the desk. Finishes and layout
// behind the counters are estimates.
const pale = '#d6d5ca',
  steel = 'metal:#6b7272',
  seat = '#335662',
  oak = '#927957'

function counter(k: Kit, x: number, w: number, h: number) {
  k.box(x, h / 2, 0, w, h, 0.596, oak)
  k.box(x, h, 0.014, w, 0.052, 0.702, pale)
  panel(k, x, 0.067, 0.301, w, 0.134, steel)
  panel(k, x, h - 0.106, 0.301, w, 0.092, seat)
}

function waitingSeat(k: Kit) {
  chair(k, seat, steel)
  for (const s of [-1, 1]) {
    k.box(s * 0.211, 0.564, 0.148, 0.032, 0.194, 0.032, steel)
    k.box(s * 0.211, 0.663, -0.019, 0.051, 0.045, 0.375, oak)
  }
}

// Origin at the entrance, looking down -Z. Keep the line to the counter clear.
export function vetReception(k: Kit, hospital: boolean) {
  const depth = hospital ? 8.29 : 5.26,
    w = hospital ? 9.7 : 6.76,
    h = hospital ? 3.04 : 2.5,
    shade = '#65767a'
  panel(k, 0, h / 2, -depth, w, h, shade)
  panel(k, 0, 0.48, 0.01 - depth, w, 0.96, '#445659')
  panel(k, 0, 0.947, 0.018 - depth, w, 0.058, oak)
  const door = w / 2 - 0.91
  panel(k, door, 1.106, 0.032 - depth, 0.957, 2.212, steel)
  panel(k, door, 1.067, 0.052 - depth, 0.83, 2.134, '#7c8b83')
  panel(k, door, 1.447, 0.069 - depth, 0.462, 0.771, 'glass:#47616b')
  k.box(door - 0.31, 1.072, 0.107 - depth, 0.04, 0.316, 0.075, steel)

  for (const s of [-1, 1]) {
    const start = hospital ? 5.01 : 0
    k.box(s * (w / 2 - 0.051), h / 2, -(start + depth) / 2, 0.102, h, depth - start, shade)
    k.box(s * 1.24, h - 0.026, -depth / 2, 0.584, 0.056, 1.49, 'light:#f5ebd6')
  }
  // A few unlabelled sheets of paper give the desk a backdrop visible
  // between the diagonal bars. No patient information or opening hours.
  k.at(hospital ? -2.62 : -1.42, 1.74, 0.03 - depth, 0, () => {
    k.box(0, 0, 0, 1.58, 0.856, 0.051, oak)
    panel(k, 0, 0, 0.034, 1.489, 0.768, seat)
    for (let i = 0; i < 5; i++) {
      const x = 0.255 * (i - 2),
        y = i % 2 ? 0.069 : 0.117
      panel(k, x, y, 0.041, 0.21, 0.297, i === 3 ? '#a6c1b4' : '#c1c1b1')
      panel(k, x, y + 0.095, 0.046, 0.168, 0.037, i === 2 ? seat : '#717e87')
    }
  })
  k.at(-0.34, 0, hospital ? -6.3 : -3.58, 0, () => {
    if (hospital) {
      counter(k, -0.6, 2.4, 1.23)
      counter(k, 1.19, 1.18, 0.75)
    } else {
      counter(k, 0, 2.86, 1)
      panel(k, 0, 1.66, 0, 2.86, 1.13, 'plateGlass:#acc2bc')
      for (const x of [-1.413, 0, 1.413]) k.box(x, 1.64, 0, 0.041, 1.23, 0.05, steel)
      k.box(0, 2.239, 0, 2.864, 0.05, 0.072, steel)
    }
    k.box(-0.29, 1.355, -0.36, 0.53, 0.342, 0.049, '#273337')
    k.box(-0.29, 1.061, -0.36, 0.058, 0.29, 0.057, steel)
    k.box(-0.29, 0.891, -0.36, 1.15, 0.061, 0.49, oak)
    k.at(-0.32, 0, -1, -0.35, () => chair(k, seat, steel))
  })

  if (hospital) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++)
        k.at(s * (2.8 + 0.42 * i), 0, -1.99 - 0.69 * i, -s * 2.01, () => waitingSeat(k))
      k.at(s * 4.04, 0, -4.88, (-s * Math.PI) / 2, () => {
        k.box(0, 0.228, 0, 1.6, 0.456, 0.66, seat)
        k.box(0, 0.664, -0.255, 1.6, 0.43, 0.15, seat, -0.11)
        k.box(0, 0.464, 0.079, 1.59, 0.094, 0.51, '#4c737f')
      })
    }
  } else {
    for (const x of [-2.13, -1.32]) k.at(x, 0, -1.96, 0.43, () => waitingSeat(k))
    k.at(-1.67, 0, -1.13, 0, () => table(k, 1.19, 0.52, oak, steel, 0.46))
  }
}
