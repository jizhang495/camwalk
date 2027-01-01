import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { clip } from '../homePlan'
import { bench } from '../kiteFurniture'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, alongParts, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { surface, wirePanel } from './orchardParkSports'
import {
  barrel,
  bowl,
  court,
  courtWire,
  leaves,
  mesh,
  planting,
  returnGate,
  screens,
  seats,
  skew,
  store,
  tape,
  yaw,
} from './plans/lammasGreen'

const enamel = 'enamel:#386656'
const cream = '#dddcc6'

// The low green wire in the bowls photograph has concrete feet and
// light braces. The taller court fence has a continuous tubular rail.
function* fence(k: Kit, line: Vec2[], height: number, bay: number, steel: string) {
  yield* alongParts(k, line, bay, (w, _, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) {
      k.box(x, height / 2 - 0.045, 0, 0.057, height + 0.138, 0.058, steel)
      k.box(x, 0.033, 0, 0.104, 0.088, 0.107, 'stone:#9d9a86')
    }
    k.box(0, height - 0.035, 0, w, height > 2 ? 0.035 : 0.014, 0.019, steel)
    k.box(0, 0.069, 0, w, 0.019, 0.015, steel)
    wirePanel(k, w, 0.073, height - 0.044, height > 2 ? '#374641' : '#6c8879', 0.188)
  })
}

function wicket(k: Kit) {
  const bare = 'board:#beaa84'
  for (const leaf of [...leaves, returnGate])
    along(k, leaf, 2, (w) => {
      for (const y of [0.347, 1.152]) k.box(0, y, 0, w, 0.089, 0.062, bare)
      k.box(0, 0.752, 0, 1.844, 0.08, 0.058, bare, 0, 0, 0.465)
      for (let i = 0; i < 13; i++) {
        const x = w * ((i + 0.5) / 13 - 0.5)
        k.box(x, 0.741, 0.048, 0.089, 1.287, 0.032, i % 3 ? bare : 'board:#c9b693')
        k.tri([x - 0.044, 1.383, 0.064], [x + 0.044, 1.383, 0.064], [x, 1.446, 0.064], bare)
      }
      k.box(w / 2 - 0.021, 0.938, 0.072, 0.114, 0.046, 0.021, 'metal:#64665b')
    })
}

function braces(k: Kit) {
  for (const x of [0, 6.92, 10.74, 42]) {
    const dir = x === 0 || x === 10.74 ? 1 : -1
    k.rod(x, 1.375, 0, x + 1.265 * dir, 0.064, 0, 0.024, enamel, 5)
    if (x === 0 || x === 42) k.rod(x, 1.375, 0, x, 0.04, -1.265, 0.024, enamel, 5)
    else k.box(x, 0.702, 0, 0.134, 1.526, 0.128, 'board:#9a885f')
  }
}

// The modest felt gable behind the rink is a separate, closed store.
// Its ends align across both views. Door divisions and hardware are estimates.
function timberStore(k: Kit) {
  const dark = 'board:#322e2a'
  stand(k, store, yaw, () => {
    k.box(0, 0.946, 0, 6.44, 2.291, 3.14, dark)
    for (const s of [-1, 1]) {
      k.tri([s * 3.22, 2.087, -1.57], [s * 3.22, 2.087, 1.57], [s * 3.22, 2.446, 0], dark)
      k.box(0, 2.266, s * 0.847, 6.716, 0.084, 1.751, 'felt:#464740', s * 0.224)
      k.box(0, 2.064, s * 1.649, 6.75, 0.121, 0.069, 'board:#574d40')
      for (const x of [-3.188, 3.188]) k.box(x, 1.041, s * 1.58, 0.095, 2.121, 0.084, 'board:#3d372d')
    }
    for (let i = 0; i < 15; i++) k.box(0, 0.093 + i * 0.135, 1.572, 6.328, 0.021, 0.022, '#1d1d19')
    for (const u of [-1.478, 1.339]) {
      k.box(u, 1.978, 1.601, 2.231, 0.096, 0.067, 'board:#423a33')
      for (const side of [-1, 1]) {
        k.box(u + side * 0.526, 0.998, 1.606, 1.033, 1.89, 0.045, 'board:#262423')
        for (const y of [0.391, 1.618]) k.box(u + side * 0.898, y, 1.641, 0.327, 0.042, 0.028, 'metal:#a09f8d')
        k.box(u + side * 0.074, 0.977, 1.651, 0.041, 0.128, 0.039, 'metal:#8e897d')
      }
    }
    k.box(-0.134, 1.44, 1.604, 0.279, 0.235, 0.014, 'enamel:#498463')
  })
  stand(k, barrel, yaw, () => {
    k.cyl(0, 0.614, 0, 0.416, 0.363, 1.199, '#356b55', 12)
    for (const y of [0.193, 0.706, 1.198]) k.cyl(0, y, 0, 0.429, 0.427, 0.059, '#2c5343', 12)
  })
}

// The August view shows the cut running diagonally towards the far
// gate, with a generous uncut margin at the near side. The footprint
// encloses the benches and grass banks as well as the playing square.
function* green(k: Kit) {
  const west = 1.86,
    east = 37.26,
    north = -38,
    south = -2.6
  const turf: Vec2[] = [
    [west, north],
    [east, north],
    [east, south],
    [west, south],
  ]
  const [x, z] = bowl(0, 0)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      surface(k, 0, -40.13, 42, 40.13, -0.024, 'grass:#81b849')
      // Clip adjoining swaths to the same surveyed facets, 20 mm
      // above the underlying lawn. Each cut is about 93 cm across.
      const step = (east - west + south - north) / 54
      for (let i = 0; i < 54; i++) {
        const start = west - south + i * step
        const strip = clip(clip(turf, [1, -1, -start]), [-1, 1, start + step])
        k.convexGround(strip, -0.004, i % 2 ? 'grass:#a6c951' : 'grass:#c7e270')
      }
      // A narrow flush lip separates the close cut from the rough.
      const rim = 'grass:#b3c989'
      surface(k, east, north, 0.064, south - north + 0.064, 0.017, rim)
      surface(k, west, south, east - west, 0.064, 0.017, rim)
      braces(k)
    })
  )
  yield
  // Follow the slope along the raised northern and western banks.
  // The white rink markers stand just above the timber.
  const corner = bowl(west, north)
  for (const end of [bowl(east, north), bowl(west, south)])
    along(k, [corner, end], 5.9, (w, i) => {
      k.box(0, 0.02, 0, w, 0.237, 0.122, 'board:#5d583e')
      k.box(0, 0.132, 0, 0.116, 0.15, 0.065, cream)
      if (i % 2) k.box(0.63, 0.083, 0, 0.048, 0.079, 0.137, '#9c4837')
    })
  wicket(k)
  yield
  timberStore(k)
  yield
  for (const [line, depth, height] of screens) {
    thicket(k, line, depth, height, { sprays: 2.8, rough: 0.19 })
    yield
  }
  for (const [i, line] of mesh.entries()) yield* fence(k, line, 1.47, i ? 2.84 : 2.5, 'metal:#759589')
}

// The same court and tape serve tennis and pickleball. Regulation
// dimensions on the mapped tarmac. No posts in the access path.
function games(k: Kit) {
  const [x, z] = court(8.545, -18.22)
  terrain(k, () =>
    k.at(x, 0, z, skew, () => {
      surface(k, -8.545, -18.22, 17.09, 36.44, -0.014, 'asphalt:#a77865')
      const white = 'marking:#e8e9dc',
        yellow = 'marking:#efcc65'
      for (const s of [-1, 1]) {
        for (const w of [5.485, 4.115]) surface(k, s * w - 0.027, -11.885, 0.054, 23.77, -0.005, white)
        surface(k, -5.49, s * 11.885 - 0.045, 10.98, 0.09, -0.005, white)
        surface(k, -4.13, s * 6.4 - 0.027, 8.26, 0.054, -0.005, white)
        surface(k, -0.026, s * 11.712 - 0.058, 0.052, 0.116, -0.005, white)
        surface(k, s * 3.048 - 0.025, -6.706, 0.05, 13.412, 0.001, yellow)
        for (const d of [2.134, 6.706]) surface(k, -3.071, s * d - 0.025, 6.142, 0.05, 0.001, yellow)
        surface(k, -0.025, s * 4.42 - 2.286, 0.05, 4.572, 0.001, yellow)
      }
      surface(k, -0.026, -6.4, 0.052, 12.8, -0.005, white)
    })
  )
  along(k, tape, 14, (w) => {
    const half = w / 2
    for (const side of [-1, 1]) {
      k.cyl(side * half, 0.49, 0, 0.046, 0.046, 1.18, enamel, 7)
      k.box((side * half) / 2, 0.978, 0, half, 0.06, 0.029, cream, 0, 0, side * 0.023)
    }
    // Keep the mesh against the sagging top band.
    for (let i = 0; i < 10; i++) {
      const offset = ((i - 4.5) * w) / 10
      k.at(offset, 0, 0, 0, () => wirePanel(k, w / 10, 0.047, 0.9 + Math.abs(offset) * 0.023, '#2a3230', 0.097))
    }
    k.box(0, 0.461, 0, 0.042, 0.925, 0.031, cream)
  })
}

export default {
  *paint(k) {
    yield* green(k)
    games(k)
    yield
    yield* fence(k, courtWire, 2.821, 2.912, enamel)
    for (const [p, a] of seats) bench(k, p, a)
    yield
    for (const [[x, z], h] of planting) {
      shrub(k, x, z, h, h > 1.7 ? '#517034' : '#445931')
      yield
    }
  },
} satisfies Place
