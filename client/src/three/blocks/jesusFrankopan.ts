import type { Kit } from '../kit'
import { oakWarm } from '../regional/wesleyCourt'
import { panel } from './botolphMasonry'

// West Court, views into the Frankopan Hall and foyer from opposite sides.
// https://www.jesus.cam.ac.uk/conferences-and-events/events/frankopan-hall
// The short ends of the balcony turn back around the auditorium. The stage,
// raked seating below and private circulation are out of sight from the street.
const oak = '#bb8f5b',
  ash = '#d0a16d',
  trim = '#967552',
  light = '#fff5d8',
  dark = '#4e4138'

function galleryRail(k: Kit, width: number) {
  k.box(0, 4.28, 0, width, 0.064, 0.092, ash)
  k.box(0, 3.29, 0, width, 0.21, 0.15, oak)
  const n = Math.round(width / 0.139)
  for (let i = 0; i < n; i++) panel(k, ((i + 0.5) / n - 0.5) * width, 3.82, 0, 0.045, 0.87, ash, 0.78, 1)
}

function bench(k: Kit, width: number, colour: string) {
  for (const s of [-1, 1]) {
    k.box(s * (width / 2 - 0.13), 3.5, 0, 0.066, 0.4, 0.52, trim)
    k.box(s * (width / 2 - 0.13), 3.91, -0.24, 0.06, 0.64, 0.062, trim)
  }
  k.box(0, 3.71, 0, width, 0.13, 0.58, colour)
  k.box(0, 4.09, -0.23, width, 0.36, 0.108, colour)
}

/** First floor in the four bays over the split stone screen on Jesus Lane. */
export function frankopan(k: Kit, pitch: number) {
  const w = 4 * pitch,
    end = w / 2
  k.box(0, 3.22, -1.78, w, 0.15, 2.94, '#cea66f')
  k.box(0, 6.415, -4.34, w, 0.13, 8.08, dark)
  panel(k, 0, 3.22, -8.37, w, 6.4, oak, 0.51, 0.84)
  for (const s of [-1, 1]) {
    k.box(s * end, 3.2, -4.34, 0.09, 6.38, 8.08, ash)
    k.box(s * (end - 0.96), 3.22, -5.81, 1.92, 0.15, 5.12, '#cea66f')
    k.at(s * (end - 1.92), 0, -5.81, Math.PI / 2, () => galleryRail(k, 5.12))
  }
  k.at(0, 0, -3.25, 0, () => galleryRail(k, w - 3.84))
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * pitch
    k.at(x, 0, -0.94, 0, () => bench(k, 2.45, i % 2 ? '#81807b' : '#767e70'))
    k.cyl(x, 4.02, -1.82, 0.48, 0.48, 0.045, '#ece3d4', 12)
    k.cyl(x, 3.65, -1.82, 0.04, 0.08, 0.71, dark, 6)
    // Oak linings on the inward faces of the deep street piers.
    if (i < 3) k.box(x + pitch / 2, 4.8, -0.89, 0.51, 3.07, 1.08, ash)
    for (const s of [-1, 1]) {
      k.box(x + s * 1.95, 4.8, -0.89, 0.086, 3.065, 1.1, ash)
      for (let j = 0; j < 5; j++) k.box(x + s * (j + 0.5) * 0.364, 6.272, -2.03, 0.239, 0.085, 3.23, oak)
    }
    k.box(x, 6.226, -1.96, 0.126, 0.066, 1.67, light)
  }
  // Slats beyond the balcony run across the room.
  for (let j = 0; j < 14; j++) k.box(0, 6.275, -3.81 - 0.327 * j, w, 0.085, 0.19, oak)
}

/** Narrow gallery on the lawn side. The two central levels face the hall
 * and the two floors above retain their closed and curtained windows. */
export function courtFoyer(k: Kit, pitch: number) {
  const width = 6 * pitch
  for (const y of [0.15, 3.49]) {
    const upper = y > 1
    const h = upper ? 2.78 : 2.88
    k.box(0, y - 0.05, -1.41, width, 0.1, 2.31, upper ? '#ab865e' : '#975d44')
    k.box(0, y + h + 0.05, -1.41, width, 0.1, 2.31, '#bbb09f')
    panel(k, 0, y + h / 2, -2.56, width, h, upper ? oakWarm : 'brick:#9c6855', 0.74, 0.63)
    for (const s of [-1, 1]) k.box((s * width) / 2, y + h / 2, -1.41, 0.08, h, 2.31, trim)
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * pitch
      if (i === 1 || i === 4) {
        panel(k, x, y + 1.12, -2.545, 1.95, 2.24, dark)
        for (const s of [-1, 1]) {
          panel(k, x + s * 0.48, y + 1.095, -2.53, 0.925, 2.19, oakWarm)
          k.box(x + s * 0.064, y + 1.09, -2.48, 0.035, 0.53, 0.066, trim)
        }
      } else {
        k.box(x, y + 1.81, -2.48, 0.16, 0.16, 0.16, dark)
        for (const s of [-1, 1]) panel(k, x, y + 1.81 + s * 0.095, -2.43, 0.14, 0.032, light)
      }
      k.box(x, y + h - 0.015, -1.12, 0.137, 0.03, 0.127, light)
      k.box(x, y + 0.24, -0.42, 1.95, 0.044, 0.05, trim)
    }
  }
}
