import type { Kit } from '../kit'
import { cheek, on } from '../regional/groveParts'
import { deck, flat, soffit } from '../regional/hillsVillas'
import { opening } from './botolphMasonry'
import { counter, lining } from './displayJoinery'
import { bookcase } from './pressDisplay'
import type { BuildingDetail } from './types'

// East entrance, Arbury Court Library. The first bay is tight against
// Budgens. The third pier projects over one of the recessed lights.
// https://www.cambridge.gov.uk/media/e5rbxtz0/arbury-court-library-01-720.jpg
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/arbury-court-library
const brick = 'brick:#917d8c:#665448:0.72',
  cap = 'enamel:#302c35'
const cream = '#d4d4ce',
  glass = 'plateGlass:#94a8b4',
  felt = '#625e5b'
const eaves = 3.362

function readingRoom(k: Kit) {
  k.at(6.06, 0, -0.068, 0, () => lining(k, 11.729, 2.68, 6.789, '#877965', '#58534c'))
  // The shelving nearest the window runs parallel to the low rails.
  for (const [i, [x, w, z]] of [
    [1.29, 1.76, -1.617],
    [5.857, 1.789, -1.691],
    [3.52, 2.116, -4.631],
    [7.637, 1.752, -5.286],
  ].entries()) {
    k.box(x, 0.975, z - 0.207, w, 1.951, 0.342, '#67523e')
    bookcase(k, opening(x, w, 0, 1.951, -z), i, 4)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.027), 0.977, z - 0.16, 0.053, 1.956, 0.384, '#815739')
    for (let j = 0; j < 5; j++) k.box(x, 0.322 + j * 0.362, z - 0.158, w, 0.035, 0.371, '#946c45')
  }
  // A reading table with two chairs, and the low and high parts of
  // reception about three metres behind the entrance.
  for (const x of [3.533, 8.068]) {
    k.box(x, 0.757, -2.173, 1.409, 0.057, 0.792, '#a67d4b')
    for (const s of [-1, 1]) {
      for (const q of [-1, 1]) k.box(x + 0.589 * s, 0.367, -2.173 + 0.31 * q, 0.038, 0.735, 0.038, cap)
      const u = x + 0.339 * s
      k.box(u, 0.458, -2.738, 0.416, 0.058, 0.381, '#386964')
      k.box(u, 0.721, -2.914, 0.415, 0.324, 0.052, '#386964')
      for (const q of [-1, 1]) {
        k.box(u + 0.176 * q, 0.312, -2.902, 0.031, 0.625, 0.034, cap)
        k.box(u + 0.176 * q, 0.224, -2.591, 0.031, 0.452, 0.034, cap)
      }
    }
    k.box(x - 0.082, 0.807, -2.153, 0.29, 0.045, 0.215, '#e1d69f', 0, 0.13)
  }
  k.at(10.076, 0, -3.877, 0, () => counter(k, 1.946, '#49797c', '#c2ac87'))
  k.box(8.601, 0.348, -3.877, 0.943, 0.697, 0.561, '#447171')
  k.box(8.601, 0.718, -3.877, 0.995, 0.044, 0.65, '#c2ac87')
  // Coloured acoustic panels stand in for changing work in the reading room.
  for (let i = 0; i < 5; i++) {
    const x = 1.09 + i * 2.27
    k.box(x, 1.681, -6.781, 1.579, 1.121, 0.053, i % 2 ? '#b47b58' : '#c9a562')
    k.box(x, 1.681, -6.749, 0.878, 0.827, 0.025, i % 2 ? '#d8c8ae' : '#946658')
  }
}

function bay(k: Kit, x: number, r: number, z: number, door: boolean) {
  const w = r - x,
    u = (x + r) / 2
  const joinery = door ? cap : cream
  for (const s of [x, r]) k.box(s, 1.401, z, 0.064, 2.581, 0.107, joinery)
  for (const y of [0.123, 2.196, 2.635]) k.box(u, y, z, w, 0.093, 0.103, joinery)
  flat(k, x, r, 2.243, 2.592, z - 0.035, 'glass:#44474e')
  flat(k, x, r, 0.143, 2.18, z - 0.039, glass)
  if (door) {
    for (const a of [-0.589, 0, 0.589]) k.box(u + a, 1.153, z, 0.052, 2.086, 0.089, cap)
    for (const y of [0.198, 0.986]) k.box(u, y, z, w, 0.136, 0.092, cap)
    for (const s of [-1, 1]) k.box(u + s * 0.105, 1.148, z + 0.06, 0.043, 0.374, 0.062, 'metal:#b9b7b1')
    k.box(u - 0.336, 1.697, z + 0.025, 0.262, 0.336, 0.016, '#e9e3d5')
    k.box(u - 0.336, 1.783, z + 0.036, 0.224, 0.059, 0.01, '#657f9e')
  } else k.box(u, 1.036, z - 0.011, w, 0.158, 0.021, '#958667')
}

function entrance(k: Kit, w: number, base: number) {
  // Matching bays alternate between nearly flush and set well back.
  const bays = [
    [0.195, 2.176, -0.741],
    [2.641, 4.469, -0.061],
    [5.011, 6.683, -0.741],
    [7.114, 8.955, -0.061],
    [9.401, 11.138, -0.769],
  ]
  let last = 0
  for (const [j, [l, r, z]] of bays.entries()) {
    flat(k, last, l, 0.068, 2.684, 0, brick)
    cheek(k, l, 0.042, 2.701, z, 0, brick, 1)
    cheek(k, r, 0.042, 2.701, z, 0, brick, -1)
    k.box((l + r) / 2, 0.022, z / 2 + 0.012, r - l, 0.169, 0.024 - z, 'castConcrete:#766f68')
    bay(k, l, r, z, j === 4)
    last = r
  }
  flat(k, last, w, base, eaves, 0, brick)
  flat(k, 0, last, base, 0.068, 0, brick)
  flat(k, 0, last, 2.684, eaves, 0, brick)
  soffit(k, 0, w, -1.02, 0.061, 2.681, cap)
  k.box(5.631, 2.959, 0.069, 11.261, 0.481, 0.148, 'castConcrete:#928876')
  k.box(5.631, 3.224, 0.079, 11.266, 0.069, 0.165, cap)
  k.box(5.631, 2.708, 0.071, 11.267, 0.055, 0.146, cap)
  for (const x of [2.347, w - 0.087]) k.cyl(x, 1.607, 0.124, 0.051, 0.051, 3.327, cap, 8)
  k.box(11.594, 1.728, 0.032, 0.347, 0.487, 0.066, '#e8e2d7')
  k.cyl(11.594, 1.771, 0.071, 0.081, 0.081, 0.017, '#b6615d', 10, Math.PI / 2)
  k.cyl(11.594, 1.771, 0.083, 0.058, 0.058, 0.016, cream, 10, Math.PI / 2)
  k.cyl(11.961, 2.936, 0.081, 0.19, 0.19, 0.164, '#ddd3b8', 5, Math.PI / 2)
  readingRoom(k)
}

function nameplate(k: Kit) {
  k.box(1.207, 1.718, 0.045, 1.916, 0.424, 0.093, '#514c47')
  k.box(1.207, 1.718, 0.1, 1.859, 0.368, 0.026, '#31374a')
  for (const [j, line] of ['ARBURY COURT', 'BRANCH LIBRARY'].entries())
    k.sign(1.225, 1.792 - j * 0.151, 0.12, 1.631, 0.157, line, 'transparent', '#f1e7cc', 0, {
      border: false,
      tracking: 0.018,
      pixelsPerMetre: 470,
      height: 0.76,
    })
}

const model: BuildingDetail = {
  id: 'w160135081',
  name: 'Arbury Court Library',
  view: [732.812, -2357.223, 722.348, -2360.943, 1.942],
  wall: brick,
  roof: felt,
  eaves,
  roofRise: 0,
  mass(k, { points }) {
    if (points.length !== 10) return false
    const base = k.scope === 'building' ? -0.123 : -0.451
    points.forEach((a, i) =>
      on(k, a, points[(i + 1) % points.length], (w) => {
        if (i === 2) entrance(k, w, base)
        else {
          flat(k, 0, w, base, eaves, 0, brick)
          if (i === 3) nameplate(k)
        }
        k.box(w / 2, eaves, 0, w + 0.032, 0.087, 0.188, cap)
      })
    )
    deck(k, points, eaves, felt)
    return true
  },
}
export default model
