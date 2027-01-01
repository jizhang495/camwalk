import { terrain, type Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { hotelDatum, hotelHeight } from '../regional/eddingtonHotelPlan'
import { pane, panel, reveal, shelf, slats, wall } from '../regional/eddingtonElevations'
import { walls } from '../regional/placeParts'
import { entry } from '../regional/places/plans/turingLockeEntry'
import { forecourt } from './regionalDetails'
import type { BuildingDetail } from './types'

// The two dRMM hotels meet at the change from bevelled bays to red
// rusticated piers. The north wing's median ground level is 1.04 m
// above the Hyatt's. Keep their common parapet and guest floors level.
// https://drmmstudio.com/project/turing-locke-hotel/
// https://democracy.cambridge.gov.uk/documents/s45818/190156finalreport.pdf
// https://eddington-cambridge.co.uk/wp-content/uploads/421_NWC_ResidentsPresentation_Rev01.pdf
const fall = 1.04
const lintel = hotelDatum - fall
const height = hotelHeight - fall
const first = 4.59 - fall
const rise = 2.971
const umber = 'brick:#c19786:#996759:0.636'
const bronze = 'enamel:#343432'
const steel = 'metal:#abb3af'
const dark = '#252e33'
const oxide = '#945c51'
const roof = 'metal:#8a8781'

// The upper jambs have narrow slots at pairs of courses. Use the
// shared slotted sheet sideways for the long runs up the brickwork.
function rooms(k: Kit, w: number, n: number, garden = false) {
  const pitch = w / n
  const wide = garden ? 1.66 : 1.465
  const coat = garden ? 'metal:#d9dad4' : umber
  const frame = garden ? steel : bronze
  const top = first + 3 * rise
  wall(k, 0, -0.249, w, -0.249, lintel, height, coat, 0, 0.58)
  wall(k, 0, 0.014, w, 0.014, lintel, first, coat, 0, 0.58)
  wall(k, 0, 0.014, w, 0.014, top, height, coat, 0, 0.58)
  let last = 0
  for (let i = 0; i < n; i++) {
    const x = n === 4 && w > 16 ? 2.095 + 3.741 * i : (i + 0.5) * pitch
    const l = x - wide / 2,
      r = x + wide / 2
    wall(k, last, 0, l, 0, first, top, coat, last * 0.58, 0.58)
    last = r
    if (!garden) {
      for (const sign of [-1, 1]) {
        const a = sign > 0 ? r : l - 0.635,
          b = a + 0.635
        wall(k, a, 0.061, b, 0.061, first, top, umber, a * 0.58, 0.58)
        const edge = sign > 0 ? b : a
        wall(k, edge, sign > 0 ? 0.061 : 0, edge, sign > 0 ? 0 : 0.061, first, top, umber, edge * 0.58, 0.58)
        slats(k, [b, first, 0.068], [b, top, 0.068], [a, top, 0.068], [a, first, 0.068], 59, oxide, 0.234)
      }
    }
    for (let j = 0; j < 3; j++) {
      const y = first + j * rise
      const glass = ['glass:#7294a7', 'glass:#4f6476', 'glass:#869aab', 'glass:#516b84'][(i + 3 * j) % 4]
      reveal(k, x, y + rise / 2, wide, rise, -0.19, 0.07, coat)
      panel(k, x, y + rise / 2, -0.185, wide, rise, frame)
      pane(k, x, y + 1.313, -0.157, wide - 0.108, 2.548, glass)
      panel(k, x, y + 0.953, -0.143, wide - 0.056, 0.062, frame)
      if (garden) panel(k, x + 0.17, y + 1.327, -0.137, 0.056, 2.57, frame)
      for (let j = 0; j < 4; j++) panel(k, x, y + 2.647 + j * 0.053, -0.138, wide - 0.081, 0.019, '#606363')
      k.box(x, y + 0.025, -0.024, wide + 0.072, 0.051, 0.357, frame)
    }
  }
  wall(k, last, 0, w, 0, first, top, coat, last * 0.58, 0.58)
  k.box(w / 2, height - 0.047, -0.062, w + 0.04, 0.108, 0.245, frame)
}

// The long street side retains the seventeen openings of the earlier
// study. The four service-bay shutters are on the Ryle Yard return.
function arcade(k: Kit, w: number, count: number, bottom: number, service: boolean) {
  const pitch = w / count
  const h = lintel - bottom,
    y = (lintel + bottom) / 2
  panel(k, w / 2, y, -0.071, w, h, bronze)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch
    if (service) {
      for (const sign of [-1, 1]) {
        const a = x + pitch * (sign * 0.25 - 0.231),
          b = a + pitch * 0.462
        slats(
          k,
          [a, bottom, 0.031],
          [b, bottom, 0.031],
          [b, lintel - 0.146, 0.031],
          [a, lintel - 0.146, 0.031],
          14,
          '#716862'
        )
        k.box(x + sign * 0.119, 1.165, 0.062, 0.042, 0.551, 0.093, steel)
      }
    } else {
      pane(k, x, y, -0.041, pitch - 0.103, h - 0.157, i % 3 ? 'glass:#567076' : 'glass:#738683')
      panel(k, x, y, -0.028, 0.06, h, bronze)
      panel(k, x, lintel - 0.672, -0.022, pitch, 0.057, bronze)
      panel(k, x, bottom + 0.191, -0.023, pitch, 0.302, bronze)
    }
    if (!service && i % 2 === 0)
      k.cyl(x - pitch / 2 + 0.173, y, -0.014, 0.165, 0.165, h, 'portland:#d7ccbd', 10)
  }
  k.box(w / 2, lintel - 0.038, 0.011, w, 0.104, 0.206, steel)
}

// Breaks and Bites, 22 March 2024. The near-black folded metal runs
// to the paving. Oak boards, paired pulls and a line of light sit
// behind the lip, under individual gold letters. The depth and angle
// of the recess are estimated from the two sides visible in the photo.
// https://www.breaksandbites.co.uk/2024/04/25/take-a-look-at-this-aparthotel-in-cambridge/
const glass = 'plateGlass:#b2c7ca'
const oak = 'plank:#b88858'
const zinc = 'enamel:#344753'
const back = -0.548
const step = 0.202
function entrance(k: Kit) {
  const { out, width, side, height } = entry
  const right = width / 2
  const inner = right - side
  const door = back - 0.18
  const head = height - 0.365
  for (const sign of [-1, 1]) {
    const x = (sign * (right + inner)) / 2
    k.box(x, 0.032, (door + out) / 2, side, 0.163, out - door, '#968b79')
    k.box(x, (head + 0.11) / 2, (door + out) / 2, side, head - 0.11, out - door, zinc)
    k.box(x + sign * 0.084, (head + 0.111) / 2, out + 0.024, 0.046, head - 0.095, 0.055, dark)
    const jamb = inner * sign
    for (let i = 0; i < 9; i++) {
      const lo = door + (i * (out - door)) / 9,
        hi = lo + (out - door) / 9
      k.box(
        jamb - sign * 0.011,
        head / 2 + 0.033,
        (hi + lo) / 2,
        0.022,
        head - 0.066,
        hi - lo - 0.005,
        i % 3 ? oak : 'plank:#bc945f'
      )
      k.box(right * sign, head / 2 + 0.05, lo, 0.041, head - 0.079, 0.025, zinc)
    }
    const leaf = sign * 0.477
    k.box(leaf, head / 2, door, 0.947, head, 0.072, oak)
    for (let j = 1; j < 6; j++)
      panel(k, leaf + (j - 3) * 0.157, head / 2, door + 0.04, 0.009, head - 0.028, '#886139')
    const pull = sign * 0.106
    k.box(pull, 1.115, door + 0.107, 0.026, 0.444, 0.033, dark)
    for (const y of [0.903, 1.327]) k.box(pull, y, door + 0.068, 0.024, 0.024, 0.081, dark)
    panel(k, pull, 1.402, door + 0.047, 0.156, 0.134, '#e7e2d9')
    k.box(leaf, head - 0.067, door + 0.113, 0.805, 0.047, 0.115, dark)
    const xg = (sign * (0.955 + inner)) / 2
    pane(k, xg, head / 2, door, inner - 0.961, head, glass)
    for (const u of [0.955, inner - 0.046]) k.box(sign * u, head / 2, door + 0.019, 0.051, head, 0.101, dark)
    for (let i = 0; i < 8; i++)
      for (const y of [1.021, 1.451])
        panel(k, sign * (1.016 + 0.089 * i), y, door + 0.013, 0.024, 0.056, '#e6e0cc')
  }
  k.box(0, head + 0.183, (out + door) / 2, width, 0.366, out - door, zinc)
  k.box(0, head - 0.011, (out + door) / 2, 2 * inner, 0.026, out - door, oak)
  k.box(0, head - 0.029, out - 0.236, 2 * inner - 0.071, 0.028, 0.062, 'light:#ffdfa4')
  for (let i = 0; i < 15; i++) k.box((i - 7) * 0.249, height - 0.182, out + 0.02, 0.016, 0.364, 0.041, dark)
  k.box(0, height + 0.038, out - 0.21, 2.892, 0.081, 0.148, zinc)
  k.sign(0, height + 0.222, out - 0.136, 2.812, 0.322, 'TURING LOCKE', 'transparent', '#efcf83', 0, {
    font: 'Arial,sans-serif',
    height: 0.89,
    weight: 500,
    tracking: 0.052,
    raised: true,
    border: false,
  })
}

// Align the two ground openings below the four east guest windows.
// The square corner of glazing turns in behind the pilaster.
function avenue(k: Kit, w: number, bottom: number) {
  const glassLeft = 0.986
  const gap = 7.536
  const bay = 8.214
  const end = 14.962
  for (const [l, r] of [
    [0, glassLeft],
    [gap, bay],
    [end, w],
  ]) {
    wall(k, l, 0, r, 0, bottom, lintel, umber, l * 0.568, 0.568)
    for (const x of [l, r]) wall(k, x, 0, x, back - 0.02, bottom, lintel, 'brick:#93594e')
  }
  shelf(k, w / 2, lintel, w, back - 0.251, 0.054, umber)
  wall(k, glassLeft, 0, gap, 0, bottom, 0.813, umber)
  k.box((glassLeft + gap) / 2, 0.807, -0.213, gap - glassLeft, 0.085, 0.514, '#705746')
  pane(k, (glassLeft + gap) / 2, 1.845, -0.38, gap - glassLeft, 2.017, glass)
  for (let i = 0; i < 6; i++)
    k.box(glassLeft + ((gap - glassLeft) * i) / 5, 1.852, -0.363, 0.046, 2.136, 0.085, dark)
  for (const [a, b] of [
    [bay, entry.at - entry.width / 2],
    [entry.at + entry.width / 2, end],
  ]) {
    pane(k, (a + b) / 2, (step + lintel) / 2, back, b - a, lintel - step, glass)
    for (const x of [a, b]) k.box(x, (step + lintel) / 2, back, 0.066, lintel - step, 0.097, dark)
    for (const y of [1.171, 1.637]) panel(k, (a + b) / 2, y, back + 0.021, b - a, 0.025, '#d3d0bd')
  }
  k.box((bay + end) / 2, (bottom + step) / 2, -0.391, end - bay, step - bottom, 0.803, '#8d7f70')
  k.box((bay + end) / 2, lintel - 0.135, back, end - bay, 0.284, 0.326, zinc)
  k.at(entry.at, step, 0, 0, () => entrance(k))
  k.at(0, step, -0.76, 0, () => reception(k))
}

// View from the doorway, 23 March 2024. The pale blue faceted desk,
// smaller check-in stations and bookcase stand below an exposed silver
// duct. Leave the guest corridors screened behind the shelves.
// https://www.breaksandbites.co.uk/2024/04/25/take-a-look-at-this-aparthotel-in-cambridge/
function reception(k: Kit) {
  const pale = '#85adbb',
    brass = 'metal:#ad7348'
  k.box(7.89, -0.035, -2.978, 15.17, 0.063, 6.194, '#636469')
  k.box(7.89, 2.564, -2.978, 15.17, 0.137, 6.231, '#453e38')
  k.box(7.89, 1.281, -6.038, 15.17, 2.57, 0.085, '#3d3735')
  for (const x of [0.383, 15.438]) k.box(x, 1.199, -2.93, 0.12, 2.684, 6.37, '#8c7b6f')
  for (let j = 0; j < 3; j++) {
    const x = 3.69 + j * 2.61
    k.box(x, 1.254, -5.948, 2.426, 2.328, 0.086, '#dab37c')
    k.box(x, 1.354, -5.898, 2.165, 1.776, 0.065, j === 1 ? '#737736' : '#99592c')
  }
  k.at(5.079, 0, -3.511, Math.PI / 2, () => {
    // The two front panels meet at a shallow angle around a brass plinth.
    for (const sign of [-1, 1])
      k.at(sign * 0.724, 0, -0.075, sign * 0.115, () => {
        k.box(0, 0.069, 0, 1.469, 0.137, 0.771, brass)
        k.box(0, 0.621, 0, 1.447, 0.977, 0.76, pale)
        k.box(0, 1.124, 0, 1.499, 0.067, 0.819, '#b58562')
        k.box(0, 1.324, 0, 0.448, 0.33, 0.039, dark, -0.079)
      })
  })
  k.box(1.278, 1.114, -3.403, 0.202, 2.215, 3.612, '#6d503c')
  for (let i = 0; i < 5; i++) {
    k.box(1.454, 0.27 + i * 0.472, -3.421, 0.309, 0.046, 3.623, oak)
    k.box(1.413, 1.224, -5.157 + i * 0.872, 0.294, 1.909, 0.035, oak)
    if (i < 4)
      for (let j = 0; j < 4; j++)
        k.box(
          1.571,
          0.424 + i * 0.472,
          -4.778 + j * 0.872,
          0.183,
          0.259,
          0.429,
          ['#ceb795', '#677068', brass, '#eee8d3'][(i + j) % 4]
        )
  }
  for (const x of [7.251, 8.163]) {
    k.box(x, 0.535, -1.065, 0.843, 1.063, 0.604, pale)
    k.box(x, 1.084, -1.065, 0.888, 0.05, 0.662, oak)
    k.box(x, 1.278, -1.114, 0.417, 0.327, 0.072, dark, -0.53)
  }
  k.ball(8.731, 1.305, -1.168, 0.17, 0.17, 0.17, 'light:#ffde95')
  for (const x of [9.801, 12.873]) {
    k.box(x, 0.268, -4.711, 2.213, 0.462, 0.781, '#a16a4e')
    k.box(x, 0.625, -4.973, 2.2, 0.623, 0.274, '#795542')
    k.cyl(x, 0.244, -3.594, 0.348, 0.223, 0.464, '#836145', 10)
  }
  k.rod(1.2, 2.245, -2.202, 14.81, 2.245, -2.202, 0.185, steel, 10)
  for (let i = 0; i < 7; i++) {
    const x = 1.414 + i * 2.107
    k.box(x, 2.378, -2.962, 0.037, 0.171, 5.906, dark)
    k.cyl(x, 2.271, -1.343, 0.015, 0.015, 0.481, dark, 5)
    k.cyl(x, 1.969, -1.343, 0.058, 0.06, 0.216, 'light:#ffe9c8', 8)
  }
}

const model: BuildingDetail = {
  id: 'w1064072659',
  name: 'Turing Locke',
  aliases: ['47 Eddington Avenue'],
  view: [-2020.4, -1751.7, -2029.46, -1750.31, 3.73],
  eaves: height,
  roofRise: 0,
  wall: umber,
  roof,
  mass(k, site) {
    flatRoof(k, site.points, height, roof)
    walls(k, site, height, ({ w }, base, i) => {
      k.at(-w / 2, 0, 0, 0, () => {
        if (i === 0) {
          // Only the central 29.36 m is exposed to the shared courtyard.
          // Keep the party walls solid at either end, behind the Hyatt.
          wall(k, 0, 0, 20.13, 0, base, height, umber)
          wall(k, 49.49, 0, w, 0, base, height, umber)
          k.at(20.13, 0, 0, 0, () => {
            rooms(k, 29.36, 8, true)
            arcade(k, 29.36, 8, base, false)
          })
        } else if (i === 1) {
          rooms(k, w, 4)
          avenue(k, w, base)
          if (k.scope === 'district') terrain(k, () => forecourt(k, 0, w, 5.479))
        } else {
          const count = i === 2 ? 17 : 4
          rooms(k, w, count)
          arcade(k, w, count, base, i === 3)
        }
      })
    })
    return true
  },
}
export default model
