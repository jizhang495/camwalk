import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, type Kit } from '../kit'
import { pitch } from '../regional/magdaleneRiver'
import { panel, windowGlass } from '../wallPanel'
import { bistro, counter, lining } from './displayJoinery'
import { clear, charcoal, silver, ribbon } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'brick:#c47858'
const terracotta = 'brick:#bb644b'
const cream = 'castConcrete:#e5ded2'
const oak = 'wood:#ae7952'
const bronze = 'metal:#554941'
const low = 17.44,
  high = 23.14
const letters = { font: 'Arial,sans-serif', weight: 600 }

// Precast brick panels, cream splays and inset aluminium windows.
// Geograph 7751096 shows five room rows on the railway return,
// above a taller base than the four facing the square.
function rooms(k: Kit, left: number, right: number, rows: number, bays: number) {
  const start = rows === 5 ? 7.125 : 4.71,
    top = rows === 5 ? high : low
  const cell = (right - left) / bays,
    opening = cell * 0.767,
    step = (top - start) / rows
  for (let j = 0; j < rows; j++) {
    const y = start + step * (j + 0.5),
      h = step - 0.8
    for (const side of [-1, 1])
      k.box((left + right) / 2, y + side * (h / 2 + 0.2), -0.147, right - left, 0.4, 0.27, brick)
    for (let i = 0; i < bays; i++) {
      const x = left + (i + 0.5) * cell,
        colour = i % 3 === 1 ? 'glass:#48535a' : 'glass:#59616a'
      windowGlass(k, x, y, -0.232, opening, h, 137 * i + j, false, colour)
      panel(k, x + 0.142, y, -0.202, 0.067, h, bronze)
      for (const level of [-1, 1]) panel(k, x, y + level * (h / 2 - 0.035), -0.194, opening, 0.07, bronze)
      // Sloping pale reveals catch light differently on the two returns.
      for (const s of [-1, 1]) {
        const a = x + (s * opening) / 2,
          b = a - s * 0.376,
          t = y + h / 2,
          l = y - h / 2
        const tint = s < 0 ? cream : 'castConcrete:#cdc0af'
        if (s < 0) {
          k.tri([a, l, 0], [b, l, -0.226], [b, t, -0.226], tint)
          k.tri([a, l, 0], [b, t, -0.226], [a, t, 0], tint)
        } else {
          k.tri([a, l, 0], [b, t, -0.226], [b, l, -0.226], tint)
          k.tri([a, l, 0], [a, t, 0], [b, t, -0.226], tint)
        }
      }
    }
  }
  for (let i = 0; i <= bays; i++) {
    const w = (cell - opening) * (i === 0 || i === bays ? 0.5 : 1)
    const x = left + cell * i + (i === 0 ? w / 2 : i === bays ? -w / 2 : 0)
    k.box(x, (top + start) / 2, -0.149, w, top - start, 0.298, terracotta)
  }
}

// Main door n11030884975. The window tables and the exercise room
// at the station end are inferred from the Novotel and Club 100 listings.
function reception(k: Kit, width: number) {
  const desk = 7.58
  k.box(30.06, -0.09, -0.26, 60.12, 0.39, 0.336, 'castConcrete:#706f69')
  k.at(0, 0.105, -0.11, 0, () => {
    for (const [a, b] of [
      [0.02, 15.35],
      [15.35, 41.52],
      [41.52, 60.13],
    ])
      k.at((a + b) / 2, 0, 0, 0, () => lining(k, b - a, 4.54, 8.75, '#a5917b', '#988b7a'))
    k.at(8.13, 0, -6.36, 0, () => counter(k, 5.94, oak, '#d9d3c9'))
    k.sign(8.13, 2.01, -8.7, 3.23, 0.456, 'NOVOTEL', 'transparent', '#fff3de', 0, letters)
    k.at(27.3, 0, -6.17, 0, () => counter(k, 7.8, '#64554a', '#bcad8f'))
    for (const x of [3, 12.42, 17.35, 21.44, 25.53, 29.62, 33.71, 37.8])
      k.at(x, 0, -1.73, 0.24, () => bistro(k, oak, x < 13 ? '#635a42' : '#813f2d'))
    for (const x of [45.98, 48.2, 50.42, 52.64, 54.86, 57.08]) {
      k.box(x, 0.182, -2.09, 0.86, 0.19, 1.96, charcoal)
      for (const side of [-1, 1]) k.box(x + side * 0.37, 0.832, -1.46, 0.066, 1.22, 0.065, silver)
      k.box(x, 1.43, -1.46, 0.782, 0.326, 0.13, bronze, 0.25)
    }
    k.sign(52, 2.4, -8.695, 3.57, 0.63, 'CLUB 100', 'transparent', '#f3ede5', 0, letters)
    for (const [a, b] of [
      [0.04, desk - 1.68],
      [desk + 1.68, 60.12],
    ])
      k.at(a, 0, 0.012, 0, () => glazing(k, b - a, 4.54, Math.round((b - a) / 1.82), clear, charcoal))
    k.at(desk, 0, -0.055, 0, () => glazedEntrance(k, 3.36, 4.54, charcoal, true, true))
  })
  for (const x of [0.18, 5.72, 9.44, 15.35, 21.89, 28.43, 34.97, 41.52, 48.06, 54.61, 60.13])
    k.box(x, 2.245, -0.258, 0.418, 4.934, 0.521, brick)
  k.box(30.06, 3.19, -0.039, 60.12, 0.097, 0.114, charcoal)
  k.box(30.06, 4.686, -0.094, 60.12, 0.082, 0.13, bronze)
  k.box((60.13 + width) / 2, 2.23, -0.204, width - 60.13, 4.96, 0.408, brick)
  k.box(desk, 3.49, 0.638, 5.81, 0.192, 1.737, charcoal)
  k.sign(desk, 3.98, 0.09, 3.32, 0.548, 'NOVOTEL', 'transparent', '#f6f5ed', 0, { ...letters, tracking: 0.07 })
  k.box(width - 1.21, 13.36, 0.067, 0.525, 3.62, 0.14, 'metal:#294059')
  k.sign(width - 1.21, 13.36, 0.141, 3.35, 0.379, 'NOVOTEL', 'transparent', '#e9edf4', 0, {
    ...letters,
    vertical: 'up',
  })
}

// The short station end has a far narrower vertical stack of
// lights than the regular room bays. See Geograph 8438772.
function stationEnd(k: Kit, w: number) {
  k.box(w / 2, low / 2 - 0.1, -0.14, w, low + 0.2, 0.28, brick)
  for (let i = 0; i < 4; i++) {
    const y = 6.3 + 3.158 * i
    k.box(7.62, y, 0.035, 1.22, 2.04, 0.106, bronze)
    windowGlass(k, 7.62, y, 0.102, 1.05, 1.902, i, false, 'glass:#394047')
  }
  k.box(12.59, 13.84, 0.047, 2.12, 5.238, 0.144, 'metal:#263350')
  k.sign(12.59, 13.83, 0.125, 1.913, 0.31, 'NOVOTEL', 'transparent', '#f3f6fa', 0, letters)
  k.box(7.38, 1.24, 0.026, 1.46, 2.52, 0.067, bronze)
  for (const x of [7.02, 7.74]) panel(k, x, 1.28, 0.068, 0.626, 2.31, '#5f615d')
}

function railway(k: Kit, w: number) {
  // The tall letters are stacked individually on a solid brick bay.
  for (const [i, letter] of [...'NOVOTEL'].entries())
    k.sign(3.59, 19.53 - 1.744 * i, 0.082, 1.671, 1.633, letter, 'transparent', '#fffdf6', 0, {
      ...letters,
      height: 0.84,
    })
  k.box(2.89, (high + 7.125) / 2, -0.171, 5.78, high - 7.125, 0.342, terracotta)
  rooms(k, 5.78, w - 1.35, 5, 10)
  k.box(w - 0.675, (high + 7.125) / 2, -0.171, 1.35, high - 7.125, 0.342, brick)
  panel(k, 24.2, 3.36, 0.022, 5.82, 6.56, charcoal)
  for (const [left, right] of [
    [10.1, 20.59],
    [27.68, w - 2.17],
  ])
    k.at(0, 0, 0.034, 0, () => ribbon(k, left, right, 2.79, 6.31, Math.round((right - left) / 2.02)))
}

function tower(k: Kit, w: number, wall: number) {
  const bedrooms = wall === 2 || wall === 6 || wall === 10
  if (!bedrooms) {
    k.box(w / 2, high / 2 - 0.12, -0.158, w + 0.016, high + 0.24, 0.316, terracotta)
    return
  }
  if (wall === 2) {
    k.box(w / 2, 2.22, -0.209, w, 4.98, 0.418, brick)
    k.at(0, 0, 0.04, 0, () => ribbon(k, 2.63, w - 0.23, 0.23, 4.39, 12))
    rooms(k, 0, w, 5, 6)
    k.box(w / 2, 5.9175, -0.154, w, 2.415, 0.308, brick)
  } else {
    k.box(w / 2, 3.447, -0.19, w, 7.356, 0.38, brick)
    if (wall === 6) railway(k, w)
    else rooms(k, 0, w, 5, 3)
  }
}

function plant(k: Kit, x: number, z: number, w: number, d: number, top: number) {
  k.box(x, top + 1.247, z, w, 2.494, d, 'metal:#858281')
  for (const side of [-1, 1])
    for (let j = 0; j < 10; j++)
      k.box(x, top + 0.14 + j * 0.23, z + side * (d / 2 + 0.018), w, 0.079, 0.063, 'metal:#b2aca6')
  k.box(x, top + 2.511, z, w + 0.116, 0.085, d + 0.13, silver)
}

export default {
  id: 'w496339910',
  name: 'Novotel Cambridge North',
  aliases: ['Club 100'],
  view: [2752, -2296.4, 2770.85, -2285.38, 5.42],
  wall: brick,
  roof: 'metal:#787675',
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    // Split at w1187943834 / w1187943835 and the measured step
    // on the railway frontage. Neither detached plant screen is a room.
    const split: Vec2 = [2791.24, -2285.44]
    rigid(k, foundationLevel(site), () => {
      for (const [points, y] of [
        [[p[3], p[4], p[5], split], low],
        [[split, ...p.slice(6), ...p.slice(0, 4)], high],
      ] as [Vec2[], number][])
        pitch(
          k,
          points.map(([x, z]) => [x, y, z]),
          'metal:#787675'
        )
      const line = [...p.slice(0, 6), split, ...p.slice(6)]
      line.forEach((a, i) =>
        along(k, a, line[(i + 1) % line.length], (w) => {
          const y = i >= 3 && i <= 5 ? low : high
          k.box(w / 2, y - 0.062, -0.117, w + 0.024, 0.124, 0.29, 'metal:#948981')
          if (i === 4) return stationEnd(k, w)
          if (i === 3 || i === 5) {
            if (i === 3) reception(k, w)
            else {
              k.box(w / 2, 2.245, -0.165, w, 4.93, 0.33, brick)
              panel(k, w / 2, 1.456, 0.017, w - 0.66, 0.212, 'brick:#8b5140')
            }
            const end = i === 3 ? w - 4.21 : w
            rooms(k, 0, end, 4, i === 3 ? 16 : 17)
            if (i === 3) k.box((w + end) / 2, (low + 4.71) / 2, -0.184, w - end, low - 4.71, 0.368, terracotta)
            return
          }
          if (i === 6) {
            k.box(w / 2, 3.447, -0.19, w, 7.356, 0.38, brick)
            rooms(k, 0, w, 5, 4)
            return
          }
          tower(k, w, i < 6 ? i : i - 1)
        })
      )
      along(k, p[3], split, (w) => k.box(w / 2, (high + low) / 2, -0.11, w, high - low, 0.22, brick))
      along(k, p[6], p[7], () => plant(k, 16.2, -8.15, 26.3, 9.28, high))
      along(k, p[3], p[4], () => plant(k, 21.06, -10.81, 19.6, 7.72, low))
    })
    return true
  },
} satisfies BuildingDetail
