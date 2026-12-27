import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { lionStairs, umbrella } from './lionFixtures'
import { perforated } from './lionRoof'
import { rise } from './plan'

// Estimate the first-floor profile from the escalator, the branched post
// and the two gables beyond it. w1539977595 gives the open gallery edge.
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=1
// https://www.thelionyard.co.uk/wp-content/uploads/2018/05/Lion_Yard_Interactive.pdf#page=5
// https://www.geograph.org.uk/photo/6320516
const white = '#f5f4ef',
  graphite = '#354251',
  pane = 'plateGlass:#b9d4df',
  lamp = '!#ffefd6',
  blue = '#bedde1'
const floor = rise(umbrella.x, umbrella.s)
const deck = floor + lionStairs.lift
const eave = 8.72,
  ridge = 10.18
type Point = [number, number, number]

function mix([x, y, z]: Point, [u, v, w]: Point, t: number): Point {
  return [x + (u - x) * t, y + (v - y) * t, z + (w - z) * t]
}

// The continuous fan meets the two differently aligned roofs at their
// actual ridgelines. Keep the sky below the existing district envelope.
function lantern(k: Kit, sky: string) {
  const crown: Point = [umbrella.x, ridge, -umbrella.s]
  const outline: Point[] = [
    [91, eave, -94],
    [94.75, eave, -94],
    [96, eave, -92.75],
    [98.625, ridge, -92.75],
    [101.25, eave, -92.75],
    [102.5, eave, -94],
    [111.5, eave, -94],
    [111.5, eave, -103.5],
    [112.75, eave, -104.75],
    [112.75, ridge, -107.575],
    [112.75, eave, -110.4],
    [94, eave, -110.4],
    [94, eave, -105.5],
    [91, eave, -105.5],
  ]
  const light = ([x, y, z]: Point) =>
    0.9 + (ridge - y) * 0.2 + 0.13 * Math.cos(x * 0.44 + z * 0.36) + 0.1 * Math.sin(x - z * 0.62)
  for (const [i, a] of outline.entries()) {
    const b = outline[(i + 1) % outline.length]
    k.tri(crown, b, a, sky, undefined, [light(crown), light(b), light(a)])
    k.rod(...a, ...b, 0.155, white, 4)
    k.rod(...crown, ...a, 0.088, white, 4)
    const n = Math.ceil(Math.hypot(a[0] - b[0], a[2] - b[2]) / 1.1)
    // Thin the glazing bars at each transom. Only the primary ribs meet
    // at the top, so the view through the middle stays open from below.
    for (let j = 1; j < n; j++) {
      const end = mix(a, b, j / n)
      k.rod(...end, ...mix(crown, end, j % 2 ? 0.44 : 0.22), 0.037, white, 4)
    }
    for (const d of [0.22, 0.44, 0.63, 0.82])
      k.rod(...mix(crown, a, d), ...mix(crown, b, d), d === 0.44 ? 0.092 : 0.048, white, 4)
  }
}

function standard(k: Kit) {
  const { x, s, height, radius } = umbrella
  const head = floor + height - 0.88
  k.at(x, 0, -s, 0, () => {
    k.cyl(0, (floor + head) / 2, 0, radius, radius, head - floor, '#b4bcc0', 12)
    k.cyl(0, floor + 0.19, 0, radius + 0.01, radius + 0.01, 0.38, '#83756d', 12)
    for (const y of [floor + 0.38, deck, head]) k.cyl(0, y, 0, 0.266, 0.266, 0.022, graphite, 12)
    k.cyl(0, head - 0.08, 0, 0.46, 0.46, 0.059, '#6e777c', 12)
    // The four arms reach an open ring. Tie its corners back into the
    // deep white brackets above the shops, clear of the two gables.
    for (const side of [-1, 1]) {
      k.rod(-4.3, 8.98, side * 3.25, 4.3, 8.98, side * 3.25, 0.089, white, 6)
      k.rod(side * 4.3, 8.98, -3.25, side * 4.3, 8.98, 3.25, 0.089, white, 6)
      for (const end of [-1, 1]) {
        const dx = end * 4.3,
          dz = side * 3.25
        k.rod(0, head, 0, dx, 8.98, dz, 0.105, '#91a5b1', 6)
        k.rod(dx, 8.98, dz, dx, 9.87, dz, 0.058, white, 6)
        const [left, right] = side > 0 ? [94.75, 111.5] : [94, 112.75]
        const bx = (end > 0 ? right : left) - x
        const bz = s - (side > 0 ? 94 : end > 0 ? 104.75 : 105.5)
        k.rod(dx, 8.98, dz, bx, 8.46, bz, 0.31, white, 4)
        k.rod(bx, 8.46, bz, bx, 8.72, bz, 0.31, white, 4)
        k.box(end * 0.18, (head + deck) / 2, side * 0.18, 0.013, head - deck, 0.013, '#8a9397')
        for (const offset of [0.23, 0.4]) {
          k.rod(
            end * offset,
            head - 0.08,
            side * 0.29,
            end * offset,
            head - 0.36,
            side * 0.44,
            0.071,
            graphite,
            6
          )
          k.rod(end * offset, head - 0.36, side * 0.44, end * offset, head - 0.371, side * 0.446, 0.06, lamp, 6)
        }
      }
    }
  })
}

function balustrade(k: Kit, x: number, s: number, yaw: number, length: number) {
  k.at(x, deck, -s, yaw, () => {
    k.box(0, 0.08, 0, length, 0.2, 0.105, white)
    k.box(0, 0.67, 0, length, 1.01, 0.019, pane)
    k.box(0, 1.18, 0, length, 0.046, 0.055, 'metal:#b4babe')
    const count = Math.ceil(length / 1.52)
    for (let i = 0; i <= count; i++) k.box(length * (i / count - 0.5), 0.353, 0, 0.064, 1.456, 0.116, graphite)
  })
}

// Estimated hanging board at the end of the low ceiling. Keep all three
// choices in view before the escalator splits the Petty Cury approach.
function wayfinding(k: Kit) {
  k.at(90.4, 4.72, -99.75, -Math.PI / 2, () => {
    k.box(0, 0, 0, 6.98, 0.643, 0.124, '#33343d')
    for (const x of [-2.79, 2.79]) k.box(x, 2.16, 0, 0.044, 3.76, 0.044, graphite)
    function direction(x: number, label: string, width: number, arrow: number, angle: number) {
      k.sign(x, 0, 0.074, width, 0.51, label, 'transparent', '#fffbed', 0, {
        font: 'Arial,sans-serif',
        height: 0.59,
        weight: 600,
        border: false,
        pixelsPerMetre: 157,
      })
      // The thin arrow glyphs disappear at the far end of the gallery.
      // Keep the shaft and the two strokes the same weight as the lettering.
      const stroke = '!#fffbed'
      k.box(arrow, 0, 0.072, 0.288, 0.047, 0.008, stroke, 0, 0, angle)
      for (const side of [-1, 1]) {
        const u = 0.091,
          v = side * 0.056
        k.box(
          arrow + u * Math.cos(angle) - v * Math.sin(angle),
          u * Math.sin(angle) + v * Math.cos(angle),
          0.072,
          0.18,
          0.045,
          0.008,
          stroke,
          0,
          0,
          angle - (side * Math.PI) / 4
        )
      }
    }
    direction(-2.07, 'Fisher Square', 1.77, -3.19, Math.PI)
    direction(0.18, 'Petty Cury', 1.51, -0.8, (3 * Math.PI) / 4)
    direction(2.05, 'Church Walk', 1.74, 3.19, 0)
    k.at(0, 0, 0, Math.PI, () =>
      direction(0.22, 'Grand Arcade   ·   St Andrew’s Street', 6, -2.99, Math.PI / 2)
    )
  })
}

// The shopping floor climbs gently here. The balcony above it is level,
// so the white skirt below the parapet deepens towards Grand Arcade.
function link(k: Kit) {
  k.box(72.75, 3.78, -99.725, 1.53, 0.16, 6.03, white)
  for (const s of [97.7, 99.725, 101.75]) k.box(72.75, 3.696, -s, 0.18, 0.012, 0.18, lamp)
  k.box(73.44, (eave + 3.7) / 2, -99.75, 0.196, eave - 3.7, 11.5, white)
  k.sign(73.55, 4.18, -99.725, 4.72, 0.597, 'GRAND ARCADE', '#262d35', '#fcf1db', Math.PI / 2, {
    font: 'Arial',
    tracking: 0.34,
    weight: 500,
    height: 0.53,
    pixelsPerMetre: 136,
  })
  // Bridge and its return, with white downlights on the soffit.
  k.box(75.875, deck - 0.25, -99.75, 2.03, 0.5, 11.5, white)
  for (const x of [74.86, 76.89]) balustrade(k, x, 99.75, Math.PI / 2, 11.5)
  for (let i = 0; i < 6; i++) k.box(75.875, deck - 0.503, -94.9 - i * 1.93, 0.16, 0.012, 0.16, lamp)
  for (const s of [94, 105.5]) {
    const z = -s + (s === 94 ? -0.012 : 0.012)
    k.tri([73.5, rise(73.5, s) + 3.74, z], [73.5, deck - 0.49, z], [91.4, deck - 0.49, z], white)
  }
  // The library-side units have high black-framed returns. A dim
  // clerestory continues around the corner above the Fisher Square arm.
  k.box(83.75, 6.5, -105.61, 20.5, 4.48, 0.22, 'glass:#38434a')
  k.box(83.75, 4.52, -105.492, 20.5, 0.506, 0.086, '#282b33')
  k.box(83.75, 8.44, -105.492, 20.5, 0.6, 0.086, white)
  for (let i = 0; i <= 15; i++) {
    const x = 73.5 + (20.5 * i) / 15
    k.box(x, 6.511, -105.441, i % 5 ? 0.058 : 0.35, 4.402, 0.121, i % 5 ? '#292e37' : white)
    if (i < 15 && i % 3 !== 1) k.box(x + 0.69, 7.92, -105.46, 0.87, 0.035, 0.057, lamp)
  }
  k.box(93.91, 6.5, -107.95, 0.182, 4.45, 4.91, white)
  for (const y of [5.58, 7.38]) {
    k.box(94.012, y, -107.95, 0.023, 1.35, 3.92, 'glass:#4f677a')
    for (let i = -1; i <= 1; i++) k.box(94.027, y, -107.95 + i, 0.044, 1.35, 0.069, graphite)
  }
  k.box(82.25, eave + 0.068, -99.75, 17.52, 0.14, 11.5, white)
  for (const x of [76.5, 82.25, 88]) {
    k.box(x, eave - 0.071, -99.75, 5.13, 0.151, 8.74, '#d5ccc0')
    k.box(x, eave - 0.081, -99.75, 5.04, 0.151, 8.64, '!#ffeed3')
    perforated(k, x, eave - 0.166, -99.75, 4.93, 8.53)
    for (const dx of [-1.7, 1.7])
      for (let j = -1; j <= 1; j++) k.box(x + dx, eave - 0.17, -99.75 + j * 2.75, 0.157, 0.015, 0.157, lamp)
  }
}

// View through the upper plate glass. Reserve the projecting pale blue
// surround for the corner directly above the jeweller.
function display(k: Kit, width: number, position: 'corner' | 'landing' | 'rail') {
  const corner = position === 'corner'
  const tone = corner ? blue : white
  const opening = width - (corner ? 0.74 : 0.28)
  k.box(0, 1.95, -0.89, width, 4.01, 0.1, '#dbc4a3')
  k.box(0, 1.77, -0.17, opening, 3.54, 0.019, pane)
  for (const side of [-1, 1]) {
    k.box((side * (width + opening)) / 4, 1.939, -0.38, (width - opening) / 2, 3.94, 0.83, tone)
    k.box(side * (width / 2 - 0.01), 1.94, -0.821, 0.03, 3.96, 0.19, tone)
  }
  if (position === 'landing') {
    // Warm transom behind a second line of lights at the head of the
    // escalator. Grade the far wall below them in the same light batch.
    const l = -opening / 2,
      r = opening / 2
    k.tri([l, 0, -0.83], [r, 0, -0.83], [r, 3.55, -0.83], '!#ffdca0', undefined, [0.42, 0.42, 1.2])
    k.tri([l, 0, -0.83], [r, 3.55, -0.83], [l, 3.55, -0.83], '!#ffdca0', undefined, [0.42, 1.2, 1.2])
    for (let i = -3; i <= 3; i++) {
      k.box(i * 1.46, 3.045, -0.473, 1.22, 0.974, 0.08, i % 2 ? '!#eab77a' : '!#cf975a')
      k.box(i * 1.46, 3.476, -0.399, 0.768, 0.068, 0.048, lamp)
    }
  } else k.box(0, 3.042, -0.35, opening, 1.02, 0.196, 'glass:#394452')
  k.box(0, 3.766, -0.38, width, 0.414, 0.83, tone)
  k.box(0, 2.208, -0.295, opening, 0.65, 0.196, '#f1eeea')
  if (position !== 'rail')
    k.sign(corner ? 0 : -2.22, 2.208, -0.187, 2.19, 0.479, 'NEW LOOK', '#f1eeea', '#202229', 0, {
      font: 'Arial',
      tracking: 0.31,
      weight: 400,
      height: 0.62,
      pixelsPerMetre: 134,
    })
  k.box(0, 1.862, -0.53, opening, 0.053, 0.117, lamp)
  const colours = ['#e48770', '#e8dcca', '#748998', '#9a4a3c', '#494c59']
  if (corner) {
    k.at(0, 0, -0.766, 0, () => {
      for (const i of [-1, 0, 1]) mannequin(k, i * 0.69, colours[i + 1], i !== 0, 0)
    })
    return
  }
  k.box(0, 1.529, -0.59, opening, 0.038, 0.038, graphite)
  k.box(0, 0.198, -0.59, opening, 0.396, 0.408, '#d9b998')
  const count = Math.floor(opening / 0.61)
  for (let i = 0; i < count; i++) {
    const x = opening * ((i + 0.5) / count - 0.5)
    if (i % 4 === 0) k.box(x, 1.892, -0.13, 0.044, 3.78, 0.073, '#a7a195')
    else {
      const h = i % 3 ? 0.89 : 1.08
      k.box(x, 1.538 - h / 2, -0.62, 0.493, h, 0.174, colours[i % colours.length], 0, i % 2 ? 0.3 : -0.24)
    }
  }
}

function gallery(k: Kit) {
  k.box(84.125, deck - 0.25, -92, 21.25, 0.5, 4.01, white)
  k.box(84.125, eave + 0.071, -92, 21.25, 0.14, 4.01, white)
  balustrade(k, 85.82, 94, 0, 17.86)
  k.box(84.125, 6.735, -90.146, 21.25, 4, 0.289, 'glass:#545957')
  k.box(73.46, 6.735, -92, 0.13, 4, 4.01, white)
  k.box(84.125, 7.336, -90.312, 21.25, 0.725, 0.094, graphite)
  k.box(84.125, 6.952, -90.312, 21.25, 0.042, 0.065, lamp)
  for (const x of [74.86, 81.48, 89.56, 94.75]) k.box(x, 6.729, -93.77, 0.404, 4.026, 0.42, white)
  for (let i = 0; i < 14; i++) k.box(74.3 + i * 1.51, 6.74, -90.297, 0.077, 3.96, 0.064, white)
  k.sign(85.52, 7.336, -90.37, 4.33, 0.59, 'ELLIS BRIGHAM', '#323942', '#fff5e3', Math.PI, {
    font: 'Arial',
    weight: 600,
    height: 0.61,
    tracking: 0.088,
    pixelsPerMetre: 122,
  })

  // Chamfered returns frame Church Walk, and leave the upper landing open
  // between them and New Look. The escalator supplies that strip of floor.
  for (const side of [-1, 1]) {
    const x = side === -1 ? 95.375 : 101.875
    const yaw = (-side * Math.PI * 3) / 4
    balustrade(k, x, 93.375, yaw, Math.SQRT2 * 1.25)
    k.at(x, 0, -93.375, yaw, () => {
      k.box(0, deck - 0.252, -0.98, 1.768, 0.496, 1.96, white)
      k.box(0, 6.688, -1.834, 1.852, 4.132, 0.29, white)
      k.box(0, eave + 0.061, -0.992, 1.82, 0.145, 2, white)
    })
  }
  k.box(107, deck - 0.25, -92, 9, 0.5, 4.01, white)
  k.box(101.991, 6.724, -92.69, 1.452, 4.03, 0.134, white)
  k.box(102.54, 6.724, -91.595, 0.117, 4.03, 2.25, white)
  k.box(108.5, eave + 0.071, -92, 12.04, 0.14, 4.01, white)
  balustrade(k, 107, 94, 0, 9)
  for (const x of [102.5, 107, 111.5]) k.box(x, 6.5, -93.84, 0.41, 4.452, 0.38, white)
  k.at(108.5, deck, -90.91, Math.PI, () => display(k, 12, 'rail'))
  k.box(113, deck - 0.25, -93.575, 3, 0.5, 7.15, white)
  k.box(113, eave + 0.072, -97.25, 3, 0.14, 6.54, white)
  k.at(114.5, deck, -95.23, -Math.PI / 2, () => display(k, 10.55, 'landing'))
  balustrade(k, 111.5, 95.575, Math.PI / 2, 3.15)
  for (let i = 0; i < 7; i++) k.box(103.1 + i * 1.72, eave - 0.012, -92.5, 0.148, 0.032, 0.148, lamp)
  for (const s of [95.2, 96.92, 98.64]) k.box(113, eave - 0.012, -s, 0.148, 0.032, 0.148, lamp)

  k.box(113, deck - 0.25, -101.975, 3, 0.5, 3.05, blue)
  k.box(113.019, 6.724, -100.489, 3.125, 4.03, 0.117, white)
  k.at(111.5, deck, -101.975, -Math.PI / 2, () => display(k, 3.05, 'corner'))
  k.at(112.125, 0, -104.125, (-3 * Math.PI) / 4, () => {
    k.box(0, 6.5, -0.21, Math.SQRT2 * 1.25, 4.456, 0.51, blue)
    k.box(0, 6.514, 0.056, 1.19, 3.188, 0.048, 'glass:#405364')
  })
}

export function lionGallery(k: Kit, night = false, rain = false) {
  link(k)
  wayfinding(k)
  gallery(k)
  lantern(k, night ? '!#263753' : rain ? '!#b9cbd5' : '!#bedff9')
  standard(k)
}
