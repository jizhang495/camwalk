import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { sheet } from './placeParts'
import { colonnade, corner, eave, front, left, posts, rear, right, tall } from './places/plans/johnLewisDepot'

const steel = 'metal:#596168',
  silver = 'metal:#cacbc7',
  beam = 'metal:#343d40'
const clear = 'plateGlass:#a1b7bb',
  oak = 'weatheredOak:#946443',
  slate = 'glass:#475355'
export const cladding = 'ribbedMetal:#929b9c',
  roof = 'ribbedMetal:#999e9c'
const valley = -14.481,
  height = 7.92,
  top = 10.91
const span = right - left,
  mid = (left + right) / 2

// Three shallow folds are clear in the 1 m Environment Agency profile.
// The projecting south roof rises towards the light over the louvres.
function envelope(k: Kit) {
  k.box(mid, 3.625, (rear + valley) / 2, span, 8.59, valley - rear, cladding)
  const section = [
    [valley, height],
    [-31.96, 9.134],
    [-49.388, height],
    [-67.641, 9.172],
    [-84.012, 8.444],
    [rear, 9.486],
  ]
  for (let i = 1; i < section.length; i++) {
    const [a, h] = section[i - 1],
      [b, t] = section[i]
    sheet(
      k,
      [
        [left, h, a],
        [right, h, a],
        [right, t, b],
        [left, t, b],
      ],
      roof
    )
    for (const x of [left, right]) {
      const side = [
        [x, height, b],
        [x, t, b],
        [x, h, a],
        [x, height, a],
      ] satisfies [number, number, number][]
      sheet(k, x === right ? side : side.reverse(), cladding)
    }
  }
  k.box(mid, 8.667, rear, span, 1.638, 0.129, cladding)
  k.box((left + corner) / 2, 3.625, (valley + front) / 2, corner - left, 8.59, front - valley, cladding)
  sheet(
    k,
    [
      [left, 8.864, eave],
      [corner, 8.864, eave],
      [corner, height, valley],
      [left, height, valley],
    ],
    roof
  )
  for (const x of [left, corner]) {
    const q = [
      [x, height, valley],
      [x, 8.574, eave],
      [x, 8.864, eave],
    ] satisfies [number, number, number][]
    sheet(k, x === left ? q : q.reverse(), cladding)
  }
  k.box((left + corner) / 2, 8.284, (valley + eave) / 2, corner - left, 0.176, eave - valley, '#c9c8bf', -0.075)
  k.box((left + corner) / 2, 8.123, front - 0.112, corner - left, 0.592, 0.227, cladding)
  k.box((left + corner) / 2, 8.711, eave, corner - left, 0.321, 0.226, silver)
}

function louvres(k: Kit) {
  const w = corner - left,
    x = (corner + left) / 2
  // Timber windows under a continuous rank of tilted sun shades.
  panel(k, x, 3.996, front + 0.022, w, 7.809, slate)
  for (const y of [0.211, 1.117, 2.864, 5.717, 7.841]) k.box(x, y, front + 0.089, w, 0.146, 0.098, oak)
  for (const [i, u] of posts.entries()) {
    k.box(u, 3.947, front + 0.118, 0.129, 7.973, 0.153, oak)
    if (!i) continue
    const width = u - posts[i - 1]
    for (let j = 1; j <= 3; j++) k.box(u - (j * width) / 4, 3.961, front + 0.103, 0.102, 7.92, 0.144, oak)
    k.box(u - width / 2, 5.178, colonnade + 0.011, 0.031, 4.846, 0.044, steel)
  }
  for (let i = 0; i < 14; i++) {
    k.box(x, 2.84 + i * 0.359, colonnade + 0.07, w, 0.084, 0.483, silver, -0.311)
  }
}

function canopy(k: Kit) {
  const w = right - corner,
    x = (right + corner) / 2
  // Follow the three steel uprights in the newer east approach.
  for (const u of posts.concat(tall)) {
    const h = u > corner ? 10.812 : 8.689
    k.cyl(u, h / 2 - 0.205, colonnade, 0.096, 0.096, h + 0.44, steel, 9)
    k.box(u, h - 0.078, (eave + front) / 2, 0.107, 0.182, eave - front, beam)
  }
  k.box(x, top - 0.144, eave, w, 0.334, 0.194, steel)
  for (const u of [corner, right]) k.box(u, top - 0.142, (front + eave) / 2, 0.174, 0.302, eave - front, steel)
  for (let j = 0; j < 11; j++) {
    if (j === 2 || j === 7) continue
    k.box(x, top - 0.104, eave - 0.231 - j * 0.359, w, 0.081, 0.326, silver, 0.083)
  }
  k.box(x, 7.088, -4.596, w, 0.214, 2.674, silver)
  k.box(x, 3.414, -4.253, w, 0.123, 3.365, 'glass:#596869')
  for (const u of [front, -2.661]) k.box(x, 3.391, u, w, 0.179, 0.161, steel)
  for (const u of [58.731, 62.249, 65.804, 69.322]) k.box(u, 3.366, -4.192, 0.115, 0.145, 3.184, beam)
}

function collection(k: Kit) {
  const w = right - corner,
    x = (right + corner) / 2
  // Shelves, parcels and the counter sit behind closed plate glass.
  k.box(x, 5.25, valley + 2.257, w, 11.32, 4.525, '#52605b')
  k.box(x, 0.026, front - 2.097, w, 0.219, 4.273, 'flags:#a8a095')
  for (const u of [corner, right]) {
    k.box(u, 5.312, front - 2.107, 0.17, 11.171, 4.326, 'glass:#586c68')
  }
  // On the east wall the folds run horizontally into the glazing.
  sheet(
    k,
    [
      [right + 0.106, -0.37, valley],
      [right + 0.106, 9.267, valley],
      [right + 0.106, 9.267, front],
      [right + 0.106, -0.37, front],
    ],
    cladding
  )
  sheet(
    k,
    [
      [right + 0.106, 9.267, valley],
      [right + 0.106, 10.587, valley],
      [right + 0.106, 10.587, front],
      [right + 0.106, 9.267, front],
    ],
    slate
  )
  for (const z of [-14.379, -11.628, -8.789, front]) k.box(right + 0.138, 9.911, z, 0.109, 1.443, 0.177, steel)
  for (const y of [9.231, 10.671])
    k.box(right + 0.133, y, (valley + front) / 2, 0.209, 0.148, front - valley, steel)
  for (const u of [58.896, 69.611]) {
    k.box(u, 0.553, front - 2.764, 2.689, 1.043, 1.026, 'enamel:#bcc1b8')
    k.box(u, 1.078, front - 2.764, 2.728, 0.074, 1.092, oak)
    k.box(u + 0.481, 1.336, front - 2.79, 0.671, 0.434, 0.102, beam)
    for (let j = 0; j < 3; j++) {
      const c = u - 0.877 + j * 0.363
      k.box(c, 1.287, front - 2.619, 0.338, 0.348, 0.428, j === 1 ? '#b89368' : '#d3ba91')
      panel(k, c, 1.323, front - 2.403, 0.16, 0.091, '#ded6c7')
    }
  }
  // A timber partition backs the counter. Keep the higher glazing cool
  // and reflective above the collection desk.
  const back = front - 3.892
  panel(k, x, 1.798, back, w - 0.165, 3.296, 'wood:#885b41')
  for (let i = 1; i < 16; i++) panel(k, corner + (i * w) / 16, 1.798, back + 0.012, 0.024, 3.296, '#573e2d')
  for (const h of [5.19, 8.983]) {
    for (let i = 0; i < 4; i++) {
      const u = corner + ((i + 0.5) * w) / 4
      panel(k, u, h, back, w / 4, 3.573, i % 2 ? 'glass:#699294' : 'glass:#6f9398')
      panel(k, u, h + 1.32, back + 0.04, 1.218, 0.055, '#d8dfda')
    }
  }
  // Both pairs are shut. Do not infer general retail access from
  // occasional events at this delivery depot.
  panel(k, x, 1.741, front, w, 3.314, clear)
  for (const u of [61.105, 63.835, 65.095, 67.091]) {
    k.box(u, 1.537, front - 0.036, 0.204, 3.393, 0.226, oak)
  }
  for (const u of [62.454, 66.086]) {
    for (const dx of [-0.895, 0, 0.895]) k.box(u + dx, 1.324, front + 0.071, 0.069, 2.765, 0.121, silver)
    k.box(u, 2.672, front + 0.071, 1.863, 0.087, 0.122, silver)
    for (const s of [-1, 1]) {
      k.box(u + s * 0.228, 1.156, front + 0.191, 0.034, 0.637, 0.037, steel)
      panel(k, u + s * 0.428, 1.374, front + 0.087, 0.251, 0.152, '#e9eade')
    }
  }
  for (const u of [59.058, 69.09]) {
    k.box(u, 1.127, front + 0.071, 3.563, 0.158, 0.13, steel)
  }
  k.sign(69.083, 1.126, front + 0.146, 2.463, 0.145, 'Customer Collections', '#3a4244', '#e8e9e3')

  for (const y of [3.447, 7.112, 10.767]) k.box(x, y, front - 2.128, w, 0.217, 4.409, '#969b99')
  for (const y of [5.145, 8.948]) {
    panel(k, x, y, front - 0.078, w, 3.609, clear)
    k.box(x, y, front, w, 0.043, 0.052, steel)
  }
  for (let j = 0; j <= 4; j++) k.box(corner + (j * w) / 4, 7.144, front, 0.082, 7.528, 0.146, beam)
  k.box(x, top - 0.146, front - 4.311, w, 0.288, 8.622, roof)
  // The pale square replaced the freestanding lettering in the older view.
  // Print the full face so the fine, widely spaced strokes stay visible
  // in the oblique view from the drive.
  k.box(64.25, 4.923, front + 0.249, 2.736, 2.327, 0.153, 'enamel:#eeefeb')
  for (const [i, text] of ['JOHN', 'LEWIS', '& PARTNERS'].entries()) {
    k.sign(64.25, 5.686 - i * 0.763, front + 0.338, 2.708, 0.763, text, '#eeefeb', '#263232', 0, {
      font: 'Arial,sans-serif',
      weight: 600,
      height: i === 2 ? 0.222 : 0.437,
      tracking: 0.296,
      border: false,
    })
  }
}

export function warehouse(k: Kit) {
  envelope(k)
  louvres(k)
  collection(k)
  canopy(k)
}
