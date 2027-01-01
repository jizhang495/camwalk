import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { origin, turn } from '../regional/places/plans/bradfieldCentre'
import { panel } from '../wallPanel'
import { atrium } from './bradfieldCafe'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// Aukett Swanke. The long faces bow towards the lake. The upper glazing
// sits between an ivory frame and a row of yellow aluminium blades.
// https://www.aukettswanke.com/projects/bradfield-centre/
const wall = 'metal:#e6e5dc',
  roof = 'metal:#82888c',
  yellow = 'metal:#e0b828'
const floor = 0.154,
  top = 11.34,
  beam = 3.82,
  head = 10.43
const c = Math.cos(turn),
  s = Math.sin(turn)
function local([x, z]: Vec2): Vec2 {
  return [(x - origin[0]) * c - (z - origin[1]) * s, (x - origin[0]) * s + (z - origin[1]) * c]
}

function base(k: Kit, w: number, i: number, n: number) {
  k.box(w / 2, -0.422, -0.081, w, 1.154, 0.187, 'castConcrete:#767574')
  if ((i > 3 && i < 11) || i === 0 || i === 13) {
    ribbon(k, 0, w, floor, beam, n, charcoal)
    return
  }
  // Two leaves face the end of w1434565649 on the inside of the arc.
  // The wider doors on the lake side face the foot of the steps.
  let l = 0
  const door = i === 2 ? w - 1.09 : i === 3 ? 1.09 : i === 11 ? (4 * w) / n : 0
  if (door) {
    const half = i === 11 ? w / n - 0.181 : 1.062
    l = door + half
    const r = door - half
    k.at(door, floor, 0.068, 0, () => glazedEntrance(k, 2 * half, 2.684, charcoal, true, true))
    panel(k, door, 3.316, 0.049, 2 * half, 0.967, 'glass:#394751')
    k.box(door, 2.882, 0.497, 2 * half + 0.044, 0.124, 1.221, charcoal)
    if (r > 0.09) k.at(0, floor, 0, 0, () => glazing(k, r, beam - floor, Math.round(r / 1.645), clear, silver))
  }
  if (w - l > 0.09)
    k.at(l, floor, 0, 0, () => glazing(k, w - l, beam - floor, Math.round((w - l) / 1.645), clear, silver))
}

function face(k: Kit, w: number, i: number) {
  const hall = i === 11 || i === 3,
    n = Math.round(w / (hall ? 1.518 : 1.818)),
    step = w / n
  base(k, w, i, n)
  if (hall) {
    k.at(0, beam, 0, 0, () => glazing(k, w, head - beam, n, 'plateGlass:#647986', charcoal))
    for (let j = 0; j < n; j++) {
      const low = i === 11 && j !== 4 ? floor : beam,
        h = top - low,
        y = low + h / 2
      k.box(j * step, y, 0.193, 0.373, h, 0.535, charcoal)
      k.box(j * step - 0.18, y, 0.459, 0.035, h, 0.032, silver)
    }
    k.box(w / 2, beam, 0.13, w, 0.373, 0.341, charcoal)
    for (const y of [10.013, 10.866]) panel(k, w / 2, y, 0.046, w, 0.803, 'metal:#b6bdc2')
    if (i === 11) {
      // Dark upper spandrels mask the top of the stairwell.
      panel(k, w / 2, 8.991, 0.041, w, 1.225, 'glass:#465b77')
      panel(k, w / 2, 7.29, 0.046, w, 0.068, charcoal)
    }
  } else {
    ribbon(k, 0, w, beam, 7.36, n, charcoal)
    ribbon(k, 0, w, 7.36, head, n, charcoal)
    for (const [y, h, tint] of [
      [beam, 0.391, wall],
      [7.36, 0.184, silver],
      [head, 0.345, wall],
    ] as const)
      k.box(w / 2, y, 0.222, w + 0.082, h, 0.55, tint)
    const end = i === 0 || i >= 12 || i === 7
    for (let j = 0; j < n; j++) {
      k.box(j * step, (head + beam) / 2, 0.239, end ? 0.175 : 0.109, head - beam, 0.539, end ? wall : yellow)
      if (i >= 8 && i <= 10) {
        k.box(j * step, 1.96, 0.166, 0.253, 3.659, 0.446, wall)
        if (j % 2) panel(k, (j + 0.5) * step, 1.947, 0.094, step - 0.194, 3.606, 'glass:#638678')
      } else k.box(j * step, 1.96, 0.091, 0.074, 3.643, 0.167, silver)
    }
    if (i === 12) k.box(0.149, 7.149, 0.194, 0.294, 6.811, 0.536, wall)
  }
  k.box(w / 2, (top + head) / 2, -0.078, w, top - head, 0.165, charcoal)
  k.box(w / 2, top, 0.018, w + 0.043, 0.097, 0.3, silver)
}

const model: BuildingDetail = {
  id: 'w36539929',
  name: 'The Bradfield Centre',
  view: [1906.75, -3299.92, 1950, -3311, 5.49],
  wall,
  roof,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const p = site.points.map(local)
    k.at(origin[0], 0, origin[1], turn, () => {
      deck(k, p, floor, '#a99d8b')
      deck(k, p, top - 0.062, '#cfcdc0', true)
      deck(k, p, top, roof)
      for (let i = 0; i < p.length; i++) along(k, p[i], p[(i + 1) % p.length], (w) => face(k, w, i))
      atrium(k)
      // Set back from the rim. Relative heights from the 2022 Environment
      // Agency TL4560 1 m composites. Roof equipment is estimated.
      k.box(18.271, 13.281, -14.779, 24.378, 3.9, 10.129, 'ribbedMetal:#6b7579')
      k.box(18.271, 15.263, -14.779, 24.606, 0.135, 10.267, roof)
      for (const x of [13.7, 17.12, 21.58, 25]) k.cyl(x, 15.49, -16.04, 0.91, 0.93, 0.346, charcoal, 14)
    })
    return true
  },
}
export default model
