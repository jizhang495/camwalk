import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { mannequin } from '../blocks/shopDisplays'
import { paintedSheet, type Kit } from '../kit'
import { first as deck } from './levels'
import { libraryDoor, libraryFloor } from './libraryPlan'
import { umbrella } from './lionFixtures'
import { perforated, rail, yardPaving } from './lionRoof'
import { yardDeck } from './upperYard'
import { upperYardShops } from './upperYardShops'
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
  k.box(73.44, (deck + 3.7) / 2, -99.75, 0.196, deck - 3.7, 11.5, white)
  // At first floor both ends of the screen are open, one to the long
  // promenade and the other back past the library entrance.
  k.box(73.44, (deck + eave) / 2, -98.725, 0.196, eave - deck, 9.45, white)
  k.box(72.74, (deck + eave) / 2, -94.05, 1.52, eave - deck, 0.1, white)
  k.box(72.74, (deck + eave) / 2, -103.4, 1.52, eave - deck, 0.1, white)
  k.box(71.96, (deck + eave) / 2, -89.525, 0.1, eave - deck, 3.25, white)
  k.sign(73.55, 4.18, -99.725, 4.72, 0.597, 'GRAND ARCADE', '#262d35', '#fcf1db', Math.PI / 2, {
    font: 'Arial',
    tracking: 0.34,
    weight: 500,
    height: 0.53,
    pixelsPerMetre: 136,
  })
  // Bridge and its return, with white downlights on the soffit.
  for (let i = 0; i < 6; i++) k.box(75.875, 4.272, -94.9 - i * 1.93, 0.16, 0.012, 0.16, lamp)
  for (const s of [94, 105.5]) {
    const z = -s + (s === 94 ? -0.012 : 0.012)
    k.tri([73.5, rise(73.5, s) + 3.74, z], [73.5, 4.285, z], [91.4, 4.285, z], white)
  }
  // The library-side units have high black-framed returns. A dim
  // clerestory continues around the corner above the Fisher Square arm.
  k.box(85.445, 6.5, -105.61, 17.11, 4.48, 0.22, 'glass:#38434a')
  k.box(83.75, 4.68, -105.492, 20.5, 0.82, 0.086, '#282b33')
  k.box(85.445, 8.44, -105.492, 17.11, 0.6, 0.086, white)
  for (let i = 3; i <= 15; i++) {
    const x = 73.5 + (20.5 * i) / 15
    k.box(x, 6.511, -105.441, i % 5 ? 0.058 : 0.35, 4.402, 0.121, i % 5 ? '#292e37' : white)
    if (i < 15 && i % 3 !== 1) k.box(x + 0.69, 7.92, -105.46, 0.87, 0.035, 0.057, lamp)
  }
  k.box(93.91, 6.5, -107.95, 0.182, 4.45, 4.91, white)
  for (const y of [5.58, 7.38]) {
    k.box(94.012, y, -107.95, 0.023, 1.35, 3.92, 'glass:#4f677a')
    for (let i = -1; i <= 1; i++) k.box(94.027, y, -107.95 + i, 0.044, 1.35, 0.069, graphite)
  }
  k.box(81.5, eave + 0.068, -99.75, 19.02, 0.14, 11.5, white)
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
function display(k: Kit, width: number, corner: boolean) {
  const tone = corner ? blue : white
  const opening = width - (corner ? 0.74 : 0.28)
  k.box(0, 1.95, -0.89, width, 4.01, 0.1, '#dbc4a3')
  k.box(0, 0.012, -0.457, width, 0.067, 0.95, '#c9aa88')
  k.box(0, 1.77, -0.17, opening, 3.54, 0.019, pane)
  for (const side of [-1, 1]) {
    k.box((side * (width + opening)) / 4, 1.939, -0.38, (width - opening) / 2, 3.94, 0.83, tone)
    k.box(side * (width / 2 - 0.01), 1.94, -0.821, 0.03, 3.96, 0.19, tone)
  }
  k.box(0, 3.042, -0.35, opening, 1.02, 0.196, 'glass:#394452')
  k.box(0, 3.766, -0.38, width, 0.414, 0.83, tone)
  k.box(0, 2.208, -0.295, opening, 0.65, 0.196, '#f1eeea')
  k.sign(0, 2.208, -0.187, 2.19, 0.479, 'NEW LOOK', '#f1eeea', '#202229', 0, {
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
  k.box(0, 1.687, -0.59, opening, 0.038, 0.038, graphite)
  k.box(0, 0.198, -0.59, opening, 0.396, 0.408, '#d9b998')
  const count = Math.floor(opening / 0.61)
  for (let i = 0; i < count; i++) {
    const x = opening * ((i + 0.5) / count - 0.5)
    if (i % 4 === 0) k.box(x, 1.892, -0.13, 0.044, 3.78, 0.073, '#a7a195')
    else {
      const colour = colours[i % colours.length]
      k.box(x, 1.621, -0.59, 0.014, 0.144, 0.014, graphite)
      k.at(x, 1.556, -0.59, i % 2 ? 0.32 : -0.2, () => {
        const hem = i % 3 ? -0.85 : -1.086
        for (const side of [-1, 1]) {
          k.box(side * 0.183, -0.116, 0, 0.108, 0.214, 0.091, colour, 0, 0, side * 0.53)
          k.tri([0, 0, 0], [side * 0.178, -0.046, 0], [side * 0.203, hem, 0.028], colour)
          k.tri([0, 0, 0], [side * 0.203, hem, 0.028], [0, hem, 0.074], colour)
        }
        k.box(0, -0.039, 0.012, 0.107, 0.038, 0.025, '#ead7c1')
      })
    }
  }
}

export const librarySurround = 3.29

// One print design at two scales. Rounded book spines flank the stacked
// lettering on the white vinyl and on the pink wayfinding panel.
export function libraryLettering(ink: string) {
  const { map, onBeforeRender } = paintedSheet(480, 208, (c) => {
    c.fillStyle = ink
    c.textAlign = 'center'
    c.font = '900 92px Arial,sans-serif'
    c.fillText('central', 240, 72, 302)
    c.font = '900 107px Arial,sans-serif'
    c.fillText('library', 240, 152, 310)
    c.textAlign = 'left'
    c.font = 'bold 40px Arial,sans-serif'
    c.fillText('Cambridge', 6, 199)
    for (const edge of [6, 403]) {
      for (let i = 0; i < 3; i++) {
        const y = [11, 36, 4][i]
        c.beginPath()
        c.roundRect(edge + 25 * i, y, 20, 155 - y, 10)
        c.fill()
      }
    }
  })
  const print = new MeshStandardMaterial({
    map,
    roughness: 0.6,
    emissiveMap: map,
    emissive: 0x827d72,
    alphaTest: 0.42,
  })
  print.onBeforeRender = onBeforeRender
  return print
}

const trim = 'metal:#c3c4bc'

// A pair of security fins just inside. Omit the middle one so the path
// straight through the doors is clear, including for a trailing camera.
function detector(k: Kit) {
  const dark = 'metal:#505860'
  k.box(0, 0.033, 0, 0.098, 0.059, 0.54, dark)
  k.box(0, 0.238, 0, 0.066, 0.409, 0.48, dark)
  for (const z of [-0.224, 0.224]) {
    k.box(0, 0.85, z, 0.064, 1.66, 0.052, trim)
    k.box(0, 1.694, z, 0.066, 0.082, 0.056, dark)
  }
  for (const y of [0.46, 0.868, 1.257, 1.625]) k.box(0, y, 0, 0.054, 0.063, 0.414, trim)
  k.box(0, 1.04, 0, 0.012, 1.12, 0.404, pane)
  k.box(0, 1.697, 0, 0.065, 0.077, 0.406, dark)
  k.box(0, 1.69, 0.255, 0.039, 0.016, 0.007, '!#8ad6a0')
}

function libraryThreshold(k: Kit) {
  const { width: opening, head } = libraryDoor
  const width = librarySurround
  // The two sidelight panes stand forward of the sliding track. Only
  // the moving leaves and their printed vinyl span the clear opening.
  const top = eave - libraryFloor
  k.box(0, (top + head) / 2, 0, width, top - head, 0.12, white)
  k.box(0, head + 0.088, 0, width, 0.176, 0.206, 'metal:#ebe8db')
  for (const side of [-1, 1]) {
    k.box(0, head + 0.083, side * 0.125, 0.262, 0.061, 0.053, '#20242b')
    k.box(0.084, head + 0.083, side * 0.153, 0.015, 0.017, 0.006, '!#d7d9c6')
    for (let i = 0; i < 5; i++) k.box(side * 0.558, 2.482 + i * 0.025, 0.066, 0.96, 0.017, 0.015, graphite)
    const u = (side * (width + opening)) / 4
    k.box(u, head / 2, 0.067, (width - opening) / 2 - 0.07, head - 0.063, 0.012, pane)
    k.box(u, 0.035, 0.067, (width - opening) / 2, 0.07, 0.057, trim)
    k.box(side * (opening / 2 + 0.022), head / 2, 0.067, 0.044, head, 0.059, trim)
    k.box(side * (width / 2 - 0.024), head / 2, 0.021, 0.048, head, 0.154, trim)
    k.at(side * 1.211, 0, -1.12, 0, () => detector(k))
    // The clipped standards sit in the two corners behind the fixed panes.
    k.at(side * 1.398, 0, -0.398, 0, () => {
      k.cyl(0, 0.212, 0, 0.212, 0.164, 0.424, 'metal:#b39153', 4, 0, Math.PI / 4)
      k.box(0, 0.426, 0, 0.302, 0.038, 0.302, 'metal:#d1b270')
      k.box(0, 0.446, 0, 0.274, 0.008, 0.274, '#473d2d')
      k.rod(0, 0.45, 0, 0, 1.08, 0, 0.018, '#72513f')
      k.ball(0, 1.119, 0, 0.214, 0.222, 0.217, '#254932')
      k.ball(-0.073, 1.143, 0.058, 0.146, 0.15, 0.155, '#345d38')
      k.ball(0.065, 1.203, -0.057, 0.144, 0.147, 0.145, '#42683f')
    })
  }
  const logo = new Mesh(new PlaneGeometry(1.64, 0.71), libraryLettering('#ab1a50'))
  logo.position.set(0, 3.195, 0.067)
  k.mountSign(logo)
  k.box(0, 0.002, -1.059, 3.14, 0.004, 2.026, '#242e36')
  k.box(0, 0.004, -1.059, 3.083, 0.004, 1.966, '#334554')
}

// Five pale steps and a parallel ramp descend to the blue carpet outside
// the library. The landing ends at the glazed library doors.
// https://www.access2learn.co.uk/wp-content/uploads/2016/01/Cambridge-Library.jpg
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
export function libraryLanding(k: Kit) {
  const { x, s } = libraryDoor
  k.box(72.8, 6.92, -105.58, 1.6, 3.6, 0.16, white)
  for (const u of [73.54, 76.95]) k.box(u, 6.57, -107.5, 0.12, 4.3, 4.05, white)
  k.box(x, eave + 0.06, -107.5, 3.3, 0.12, 4.05, white)
  for (const v of [106.13, 108.62]) k.box(x, eave - 0.012, -v, 1.33, 0.034, 0.132, lamp)
  for (let i = 0; i < 5; i++) {
    const step = deck - i * 0.14,
      front = 105.5 + i * 0.56
    k.box(75.945, step - 0.085, -front - 0.28, 1.89, 0.17, 0.56, 'enamel:#ded2bb')
    k.box(75.945, step, -front - 0.515, 1.88, 0.008, 0.032, '#814936')
  }
  k.tri([73.6, deck, -105.5], [75, deck, -105.5], [75, libraryFloor, -108.3], '#884352')
  k.tri([73.6, deck, -105.5], [75, libraryFloor, -108.3], [73.6, libraryFloor, -108.3], '#884352')
  for (const u of [73.675, 75, 76.816]) {
    k.rod(u, deck + 0.96, -105.5, u, libraryFloor + 0.96, -108.3, 0.034, trim)
    for (let j = 0; j < 3; j++) {
      const v = 105.5 + j * 1.4,
        y = deck - j * 0.35
      k.rod(u, y, -v, u, y + 0.96, -v, 0.026, trim)
      for (const h of [0.255, 0.688]) k.cyl(u, y + h, -v, 0.037, 0.037, 0.04, trim)
      if (j < 2) k.box(u, y + 0.31, -v - 0.7, 0.011, 0.584, 1.412, pane, -Math.atan(0.25))
    }
  }
  k.box(x, libraryFloor - 0.05, -108.9, librarySurround, 0.1, 1.2, '#375777')
  k.at(x, libraryFloor, -s, 0, () => libraryThreshold(k))
}

function gallery(k: Kit) {
  for (const slab of yardDeck.slabs) {
    if (slab.y !== deck || slab.ceiling || slab.id.startsWith('yard-step-')) continue
    const ring = slab.points.map(([x, s]): [number, number] => [x, -s])
    yardPaving(k, slab.points)
    k.convexGround(ring.reverse(), 4.275, white)
  }
  for (const {
    a: [x, s],
    b: [u, v],
    guard,
    base,
    endBase,
  } of yardDeck.walls) {
    if (!guard || base !== deck || endBase !== undefined) continue
    const length = Math.hypot(u - x, v - s)
    k.at((x + u) / 2, 0, -(v + s) / 2, Math.atan2(v - s, u - x), () => {
      k.box(0, (deck + 4.265) / 2, 0, length, deck - 4.285, 0.084, white)
      rail(k, length)
    })
  }
  for (const { points, base, height } of yardDeck.fixtures) {
    const [[x, s], , [u, v]] = points
    k.box((x + u) / 2, base + height / 2, -(s + v) / 2, u - x, height, v - s, white)
  }
  // Hold the ceiling against the two sides of the vaulted square, with
  // the glazed Church Walk bridge spanning the intervening gap.
  for (const [a, b] of [
    [72, 96],
    [101.25, 115.75],
  ]) {
    k.box((a + b) / 2, eave + 0.067, -90.95, b - a, 0.136, 6.1, white)
    const lights = Math.floor((b - a) / 2.3)
    for (let i = 0; i < lights; i++)
      for (const s of [89.56, 92.52])
        k.box(a + ((i + 0.5) * (b - a)) / lights, eave - 0.015, -s, 0.14, 0.034, 0.14, lamp)
  }
  k.box(113.625, eave + 0.067, -97.2, 4.25, 0.136, 6.4, white)
  for (const s of [95.2, 96.92, 98.64]) k.box(113.32, eave - 0.015, -s, 0.14, 0.034, 0.14, lamp)
  k.at(108.5, deck, -87.9, Math.PI, () => display(k, 14.5, false))
  // The blue surround projects over H.Samuel beside the top of the stairs.
  k.box(113.625, (deck + 4.275) / 2, -101.95, 4.25, deck - 4.275, 3.1, blue)
  k.box(113.625, (deck + eave) / 2, -100.46, 4.25, eave - deck, 0.12, white)
  k.at(111.5, deck, -101.95, -Math.PI / 2, () => display(k, 3.1, true))
  k.at(112.125, 0, -104.125, (-3 * Math.PI) / 4, () => {
    k.box(0, 6.5, -0.21, Math.SQRT2 * 1.25, 4.456, 0.51, blue)
    k.box(0, 6.514, 0.056, 1.19, 3.188, 0.048, 'glass:#405364')
  })
}

export function lionGallery(k: Kit, night = false, rain = false) {
  link(k)
  wayfinding(k)
  gallery(k)
  libraryLanding(k)
  upperYardShops(k, night, rain)
  lantern(k, night ? '!#263753' : rain ? '!#b9cbd5' : '!#bedff9')
  standard(k)
}
