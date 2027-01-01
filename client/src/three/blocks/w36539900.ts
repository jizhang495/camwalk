import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { sheet, type P3 } from '../regional/placeParts'
import { innovation } from '../regional/places/plans/innovationCourt'
import { panel } from '../wallPanel'
import { lobby, sharedOffice } from './innovationCourt'
import { charcoal, ribbon } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'brick:#975d46',
  buff = 'castConcrete:#e1c5a1',
  turquoise = 'metal:#276071'
const slate = 'slate:#796e64',
  light = 'render:#d9d7cf',
  eave = 6.892,
  high = 10.416
const base: Vec2[] = [
  [-10.646, 13.135],
  [-6.607, 14.837],
  [0, 0],
  [34.698, 0],
  [34.904, -3.927],
  [36.577, -4.353],
  [36.88, -10.994],
  [35.254, -11.273],
  [35.508, -15.905],
  [2.765, -15.25],
  [2.707, -17.352],
  [-1.703, -17.321],
  [-4.894, -21.093],
  [-5.263, -20.664],
  [-27.778, -44.042],
  [-39.511, -32.029],
  [-15.52, -6.355],
  [-21.98, 7.769],
  [-18.402, 10.007],
  [-19.626, 12.405],
  [-12.146, 15.855],
]

// Buff piers, narrow turquoise rails and a tiled skirt below the
// recessed upper storey distinguish this office from the opposite wing.
function courses(k: Kit, l: number, w: number, n: number, y: number, h: number) {
  const pitch = w / n
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * pitch
    ribbon(k, x - pitch / 2 + 0.36, x + pitch / 2 - 0.36, y, y + h, 4, turquoise)
    for (const f of [0.36, 0.731]) panel(k, x, y + h * f, 0.053, pitch - 0.668, 0.068, turquoise)
    k.box(x, y - 0.062, 0.083, pitch - 0.591, 0.116, 0.257, buff)
  }
}

function facade(k: Kit, w: number, n: number) {
  k.box(w / 2, 3.313, -0.133, w, 7.183, 0.232, brick)
  courses(k, 0, w, n, 0.684, 2.058)
  courses(k, 0, w, n, 4.343, 2.126)
  for (let j = 1; j < n; j++) k.box((w * j) / n, 3.506, 0.053, 0.351, 6.727, 0.183, buff)
  k.box(w / 2, eave - 0.083, 0.107, w + 0.073, 0.195, 0.364, charcoal)
}

function skirt(k: Kit, w: number) {
  sheet(
    k,
    [
      [-0.049, eave, 0.427],
      [w + 0.049, eave, 0.427],
      [w, 7.941, -2.561],
      [0, 7.941, -2.561],
    ],
    slate
  )
  k.box(w / 2, eave - 0.046, 0.397, w + 0.132, 0.136, 0.187, charcoal)
}

function ridge(k: Kit, line: Vec2[], spine: Vec2[], y: number, top: number) {
  const at = ([x, z]: Vec2, h: number): P3 => [x, h, z]
  for (let j = 0; j < line.length; j++) {
    const n = (j + 1) % line.length
    const gable = spine[j] === spine[n]
    sheet(k, [at(line[j], y), at(line[n], y), at(spine[n], top), at(spine[j], top)], gable ? brick : slate)
    along(k, line[j], line[n], (w) => k.box(w / 2, y - 0.058, 0.123, w + 0.144, 0.162, 0.331, charcoal))
  }
}

function topFloor(k: Kit) {
  // The two long roofs meet along the ridge above the central core.
  const walls: Vec2[] = [
    [-6.95, -2.138],
    [35.217, -2.118],
    [35.443, -13.507],
    [-0.919, -13.032],
    [-29.446, -42.357],
    [-37.891, -33.51],
    [-10.019, -4.517],
  ]
  const joint: Vec2 = [-6.211, -7.678],
    a: Vec2 = [35.365, -7.788],
    b: Vec2 = [-33.724, -37.941]
  ridge(k, walls, [joint, a, a, joint, b, b, joint], high, 12.146)
  for (let j = 0; j < walls.length; j++) {
    along(k, walls[j], walls[(j + 1) % walls.length], (w) => {
      const end = j === 1 || j === 4
      k.box(w / 2, 8.644, -0.114, w, 3.567, 0.188, end ? brick : light)
      if (!end && w > 6) courses(k, 0, w, Math.round(w / 5.468), 8.123, 1.953)
    })
  }
}

function core(k: Kit) {
  const west: Vec2 = [-14.384, 14.806],
    back: Vec2 = [-6.673, -4.576]
  ridge(k, [base[16], base[17], base[1], base[2]], [back, west, west, back], eave, 9.769)
  const end = base[2]
  along(k, base[1], end, (w) => {
    facade(k, w - 2.694, 2)
    k.at(w - 2.694, 0, 0, 0, () => lobby(k))
  })
  for (const j of [16, 17, 18, 19, 20, 0]) {
    along(k, base[j], base[(j + 1) % base.length], (w) => {
      if (w < 3.033) k.box(w / 2, 3.287, -0.14, w, 7.198, 0.235, brick)
      else facade(k, w, Math.ceil(w / 5.861))
    })
  }
}

export default {
  id: 'w36539900',
  name: '320–329 Cambridge Science Park, Innovation Centre',
  view: [1476.582, -3366.281, 1523.414, -3391.603, 5.304],
  wall: brick,
  roof: '#817468',
  eaves: eave,
  roofRise: 5.265,
  mass(k) {
    k.at(...innovation, () => {
      for (let j = 2; j < 16; j++) {
        along(k, base[j], base[j + 1], (w) => {
          if (j === 2) k.at(2.618, 0, 0, 0, () => facade(k, w - 2.618, 6))
          else if (w > 5.1) facade(k, w, Math.round(w / 5.524))
          else k.box(w / 2, 3.308, -0.11, w, 7.188, 0.201, brick)
          if (j === 2 || j === 8 || j === 13 || j === 15) skirt(k, w)
          if (j === 2) {
            k.box(1.343, 3.454, 0.062, 2.656, 6.834, 0.19, brick)
            for (const x of [1.031, 2.059])
              k.cyl(x, 1.927, 0.18, 0.302, 0.312, 0.107, turquoise, 12, Math.PI / 2)
            k.box(w - 4.079, 0.811, 0.121, 3.155, 1.836, 0.166, turquoise)
            k.box(w - 4.079, 0.796, 0.232, 0.046, 1.718, 0.071, charcoal)
          }
        })
      }
      deck(k, base, eave, 'metal:#817974')
      topFloor(k)
      core(k)
      k.at(5.847, 0.135, -7.562, -Math.PI / 2, () => sharedOffice(k))
    })
    return true
  },
} satisfies BuildingDetail
