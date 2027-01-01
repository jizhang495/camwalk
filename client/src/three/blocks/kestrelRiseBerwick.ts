import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { entrance } from '../regional/chieftainJoinery'
import { berwickDoor } from '../regional/places/plans/kestrelRise'
import { panel } from './botolphMasonry'
import { buff, coping, edge, flatWindow, handrail, parapet, rails } from './kestrelRiseFlats'
import { coveredWalk } from './kestrelRisePassages'
import { flatRoof } from './sidneyCourts'

const top = 9.792
const deck = 3.413
const paint = 'enamel:#e6e3d5'
const clear = 2.881
const light = 'castConcrete:#e6d9ba'

function wall(k: Kit, l: number, r: number, base = -0.562, height = top) {
  panel(k, (l + r) / 2, (height + base) / 2, 0, r - l, height - base, buff)
}

function juliet(k: Kit, x: number, w: number, y: number, seed: number) {
  flatWindow(k, x, y, w, 1.996, seed)
  k.at(x, 0, 0.128, 0, () => handrail(k, w + 0.05, y))
}

function sliding(k: Kit, x: number, y: number, w: number) {
  flatWindow(k, x, y + 0.03, w, 2.112, Math.round(4 * x + 3 * y))
  k.box(x + w / 2 + 0.237, y + 1.903, 0.063, 0.213, 0.134, 0.111, coping)
  panel(k, x + w / 2 + 0.237, y + 1.927, 0.123, 0.158, 0.036, 'light:#f5dbab')
}

function shade(k: Kit, w: number, d: number, y: number) {
  for (const s of [-1, 1]) {
    k.box((s * w) / 2, y, -d / 2, 0.109, 0.14, d, paint)
    k.box(0, y, (d * (s - 1)) / 2, w, 0.144, 0.121, paint)
  }
  k.box(0, y - 0.011, -d / 2, 0.072, 0.108, d, coping)
  for (let i = 1; i <= 9; i++) k.box(0, y + 0.012, (-d * i) / 10, w - 0.065, 0.048, 0.076, rails, 0.23)
}

// Recessed pairs between the projecting window piers. The ground
// floor retains its glazed terrace door. No passage through a flat.
function balcony(k: Kit, x: number, sill: number) {
  k.at(x, 0, 0, 0, () => {
    const w = 2.622
    wall(k, -w / 2, w / 2, -0.562, deck)
    sliding(k, 0, sill, 1.883)
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.085), 6.478, -0.664, 0.167, 6.513, 1.347, buff)
      k.cyl(s * (w / 2 + 0.114), 3.197, 0.094, 0.044, 0.048, 5.981, coping, 6)
    }
    panel(k, 0, 6.462, -1.26, w, 6.386, 'stock:#d0ae78')
    for (const [i, y] of [deck, 6.19].entries()) {
      k.box(0, y - 0.088, -0.456, w, 0.185, 1.664, 'castConcrete:#d2cfc3')
      k.box(0, y - 0.218, 0.343, w + 0.035, 0.491, 0.125, paint)
      k.at(0, 0, 0.324, 0, () => handrail(k, w, y))
      k.at(0, 0, -1.252, 0, () => sliding(k, 0, y + 0.056, 1.774 + i * 0.135))
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.027), y + 0.591, 0.163, 0.046, 1.166, 0.352, rails)
    }
    k.at(0, 0, 0.295, 0, () => shade(k, w, 1.546, 8.596))
  })
}

// The end frame is freestanding, with a slatted cap and exposed beams
// beneath the two decks. The ground posts are guarded by the place plan.
function endFrame(k: Kit) {
  k.at(43.733, 0, 1.485, 0, () => {
    const w = 2.586,
      d = 1.378
    for (const s of [-1, 1]) for (const z of [0, -d]) k.box((s * w) / 2, 4.533, z, 0.113, 8.787, 0.126, paint)
    for (const h of [3.504, 6.276]) {
      k.box(0, h - 0.034, -d / 2, w, 0.107, d, rails)
      k.box(0, h - 0.12, 0, w, 0.162, 0.08, paint)
      handrail(k, w, h)
      for (const s of [-1, 1]) k.at((s * w) / 2, 0, -d / 2, Math.PI / 2, () => handrail(k, d, h))
      for (let j = 0; j <= 6; j++) k.box((j / 6 - 0.5) * w, h - 0.154, -d / 2, 0.062, 0.147, d, rails)
    }
    shade(k, w, d, 8.86)
  })
}

function front(k: Kit, w: number) {
  let start = 0
  for (const x of [5.403, 12.764, 20.114, 27.473, 34.822]) {
    wall(k, start, x - 1.311)
    balcony(k, x, -0.038 + x * 0.0137)
    start = x + 1.311
  }
  wall(k, start, w)
  parapet(k, w, top)
  for (const [i, x] of [1.823, 9.059, 16.49, 23.872, 31.171, 38.992].entries()) {
    flatWindow(k, x, -0.011 + x * 0.0137, 1.33, 2.069, i)
    juliet(k, x, 1.212, deck + 0.046, i + 1)
    juliet(k, x, 1.044, 6.266, i + 4)
  }
  endFrame(k)
  for (const y of [0.544, 3.51, 6.283]) sliding(k, 43.647, y, 1.881)
}

function side(k: Kit, w: number) {
  wall(k, 0, 8.069)
  for (const [i, x] of [1.243, 3.78, 6.468].entries()) {
    flatWindow(k, x, 0.531 - i * 0.034, 0.684, 2.064, 4 + i)
    for (const y of [3.791, 6.534]) {
      if (i === 1) juliet(k, x, 0.896, y - 0.25, i)
      else {
        flatWindow(k, x, y, 1.076, 1.698, 4 + i)
        panel(k, x, y + 0.294, 0.065, 0.969, 0.479, 'metal:#8d8d84')
      }
    }
  }
  let start = 8.069
  for (const x of [10.083, 18.632, 26.73]) {
    if (start < 14.072 && x > 16.552) {
      wall(k, start, 14.072)
      wall(k, 14.072, 16.552, clear)
      wall(k, 16.552, x - 1.311)
    } else wall(k, start, x - 1.311)
    balcony(k, x, 0.43 - x * 0.012)
    start = x + 1.311
  }
  wall(k, start, w)
  parapet(k, w, top)
  for (const x of [12.925, 22.454, 31.037]) {
    flatWindow(k, x, 0.464 - x * 0.0114, 0.993, 2.036, 1)
    juliet(k, x, 0.981, deck + 0.031, 4)
    juliet(k, x, 0.889, 6.288, 3)
  }
  // Keep w923301056 open underneath and carry the flat across it.
  k.box(15.312, 3.033, 0.911, 4.161, 0.304, 2.032, light)
  for (const x of [13.461, 17.163]) k.box(x, 1.581, 1.678, 0.372, 2.744, 0.364, buff)
}

function back(k: Kit, w: number, i: number) {
  if (i === 2) {
    wall(k, 0, 17.458)
    wall(k, 19.939, w)
    wall(k, 17.458, 19.939, clear)
  } else wall(k, 0, w)
  parapet(k, w, top)
  const n = Math.round(w / 3.675)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) * w) / n
    for (const y of [deck + 0.589, 6.816]) flatWindow(k, x, y, j % 3 ? 1.45 : 0.889, 1.368, j + i)
    if (i === 2 && x > 15.72) continue
    if ((i === 3 || i === 2) && j === 1) k.at(0, i === 3 ? 0.058 : 0.105, 0, 0, () => entrance(k, x))
    else flatWindow(k, x, 0.683, 1.333, 1.526, j + 1)
  }
}

export function berwickFlats(k: Kit, { points }: Feature) {
  coveredWalk(k, berwickDoor, clear, buff)
  flatRoof(k, points, top - 0.145, 'metal:#85847d')
  for (const [i, a] of points.entries())
    edge(k, a, points[(i + 1) % points.length], (w) => {
      if (i === 5) front(k, w)
      else if (i === 0) side(k, w)
      else back(k, w, i)
    })
}
