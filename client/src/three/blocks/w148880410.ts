import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { both, shopDoor, step } from './peasHillFronts'
import type { BuildingDetail, Elevation } from './types'

// A foyer fronts Eagle Yard. The bedroom wings sit back from it, around
// the Arts Theatre fly-tower. Nicholas Hare's plans locate the first-floor
// terrace, its second entrance and the smaller pergola above the foyer.
// https://www.nicholashare.co.uk/projects/view/robert-beldham-building
// https://www.corpus.cam.ac.uk/sites/default/files/files/Conferences/McCrum_Lecture_Theatre.pdf
const id = 'w148880410'
const buff = 'stock:#f6e3bc'
const cream = 'portland:#eee9dd'
const zinc = 'metal:#505562'
const trim = 'enamel:#323236'
const wood = '#995f42'
const ash = '#c6aa82'
const deck = 3.298

// Stained timber cross-windows, some wrapping the corners of the rooms.
// The small punched square openings sit away from the larger glazed bays.
function timber(k: Kit, x: number, y: number, w: number, opening: number) {
  k.box(x, y, 0.025, w + 0.093, opening + 0.112, 0.083, '#47352b')
  panel(k, x, y, 0.076, w, opening, y > 8 ? 'glass:#526778' : 'glass:#37475b')
  k.box(x, y, 0.097, 0.064, opening, 0.076, wood)
  for (const s of both) {
    k.box(x + (s * w) / 2, y, 0.074, 0.072, opening, 0.116, wood)
    k.box(x, y + s * opening * 0.282, 0.123, w, 0.064, 0.087, wood)
    k.box(x, y + (s * opening) / 2, 0.072, w + 0.113, 0.076, 0.147, s > 0 ? wood : zinc)
  }
}

function square(k: Kit, x: number, y: number) {
  k.box(x, y, 0.019, 0.457, 0.452, 0.058, '#806044')
  panel(k, x, y, 0.058, 0.324, 0.309, 'glass:#273541')
  k.box(x, y - 0.198, 0.083, 0.489, 0.061, 0.153, zinc)
}

function railing(k: Kit, x: number, y: number, w: number, z: number) {
  const n = Math.ceil(w / 1.667)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * w, y + 0.268, z, 0.036, 0.614, 0.043, trim)
  for (const u of [0.197, 0.354, 0.526]) k.box(x, y + u, z, w, 0.023, u > 0.5 ? 0.067 : 0.024, trim)
}

function parapet(k: Kit, w: number, corner: -1 | 1) {
  // The south return meets the west wall at 100°. Carry each projecting
  // course round the outer corner and bring the handrails to the same post.
  k.box(corner * 0.133, 2.953, 0.011, w + 0.266, 0.332, 0.423, cream)
  k.box(corner * 0.178, 3.113, 0.059, w + 0.356, 0.129, 0.478, cream)
  k.box(corner * 0.131, 3.562, -0.014, w + 0.262, 0.817, 0.464, buff)
  k.box(corner * 0.139, 3.976, 0.039, w + 0.278, 0.068, 0.386, cream)
  railing(k, corner * 0.1, 4.019, w + 0.008, 0.087)
}

function foyer(k: Kit, face: Elevation) {
  const door = -3.377
  // Pair of entrance leaves on the mapped axis between two narrow
  // circular concrete columns, with continuous transoms beside them.
  const base = step(k, id, face, door, 2.147)
  for (const s of both) shopDoor(k, door + s * 0.524, 1.047, base, 2.358, wood, -s)
  const columns = [-8.716, -4.896, -1.866, 1.694, 5.267, 8.807]
  for (let j = 0; j < columns.length; j++) {
    const x = columns[j]
    k.cyl(x, 1.327, 0.087, 0.148, 0.148, 2.969, cream, 12)
    if (j === 0) continue
    const w = x - columns[j - 1] - 0.214,
      u = x - (w + 0.214) / 2
    // A deep shadow under the terrace separates the header from the glass.
    panel(k, u, 2.594, 0.041, w, 0.426, 'glass:#393838')
    k.box(u, 2.387, 0.079, w, 0.082, 0.119, '#643b2b')
    k.box(u, 2.771, 0.073, w, 0.092, 0.113, '#664332')
    if (j === 2) continue
    k.box(u, 0.236, 0.056, w, 0.424, 0.147, 'stock:#ddc6a2')
    panel(k, u, 1.421, 0.051, w, 1.833, 'glass:#343c42')
    k.box(u, 0.466, 0.079, w, 0.116, 0.155, wood)
    k.box(u, 1.089, 0.079, w, 0.059, 0.117, '#613e30')
    for (let i = 0; i <= 3; i++) k.box(u + (i / 3 - 0.5) * w, 1.61, 0.087, 0.053, 2.297, 0.115, wood)
  }
  parapet(k, face.w, 1)
}

function eagleReturn(k: Kit, w: number) {
  parapet(k, w, -1)
  k.sign(-0.753, 3.588, 0.229, 4.253, 0.378, 'ROBERT BELDAM BUILDING', 'transparent', '#413833', 0, {
    font: 'Georgia',
    height: 0.687,
    weight: 600,
    border: false,
  })
  // The entrance porch turns under the terrace. The dark panel sits
  // behind the timber-framed glazing on the closed passage wall.
  k.box(-1.416, 1.351, 0.024, 4.132, 2.958, 0.066, '#39312c')
  timber(k, -1.475, 1.469, 3.314, 2.238)
  k.cyl(0.521, 1.334, 0.099, 0.145, 0.145, 2.967, cream, 12)
  k.box(1.662, 1.391, 0.042, 1.793, 2.701, 0.089, 'stock:#c1ac8e')
}

function wing(k: Kit, x1: number, x2: number, front: number, back: number, top: number) {
  const x = (x1 + x2) / 2,
    z = (front + back) / 2
  k.box(x, (top + deck - 0.03) / 2, z, x2 - x1, top - deck + 0.03, front - back, buff)
  k.box(x, top + 0.051, z, x2 - x1 + 0.296, 0.149, front - back + 0.297, zinc)
  k.box(x, top + 0.148, z, x2 - x1 + 0.336, 0.069, front - back + 0.321, trim)
}

function metalLink(k: Kit, x: number, w: number) {
  k.box(x, 7.701, 0.026, w, 8.708, 0.132, zinc)
  k.box(x, 7.544, 0.096, 0.019, 8.223, 0.031, trim)
  for (const y of [4.992, 7.769, 10.568]) {
    k.box(x, y + 0.997, 0.106, w, 0.018, 0.026, trim)
    k.box(x, y, 0.086, w * 0.704, 1.216, 0.117, ash)
    panel(k, x, y, 0.158, w * 0.631, 1.081, 'glass:#455363')
  }
}

// South wall on the first-floor terrace. Two projecting bays alternate
// with zinc-clad links. The entrance is on the raised deck behind the pub.
function terrace(k: Kit) {
  metalLink(k, 1.087, 1.847)
  metalLink(k, 6.544, 1.959)
  for (const u of [2.047, 7.659]) {
    k.box(u + 1.693, 7.873, 0.258, 3.482, 8.847, 0.698, buff)
    k.box(u + 1.693, 12.366, 0.293, 3.669, 0.12, 0.819, trim)
    k.at(u, 0, 0.603, 0, () => {
      for (const y of [5.128, 7.814, 10.651]) {
        timber(k, 1.039, y, 1.814, 1.507)
        square(k, 2.896, y - 0.159)
        if (y > 6) k.at(-0.052, y, -0.267, -Math.PI / 2, () => timber(k, 0, 0, 0.447, 1.507))
      }
    })
  }
  k.at(6.521, deck, 0.121, 0, () => {
    k.box(0, 1.337, 0.07, 1.566, 2.667, 0.132, '#49352a')
    panel(k, 0, 1.383, 0.149, 1.317, 2.131, 'glass:#2d363c')
    k.box(0, 2.813, 0.688, 2.135, 0.192, 1.496, zinc)
    k.cyl(0, 2.708, 0.718, 0.129, 0.129, 0.024, '!#ffdfa6', 8)
  })
}

function upperCourt(k: Kit) {
  // Coordinates here follow the long west wall, x increasing towards the
  // pub, z into the foyer for negative values. All blocks sit on its deck.
  wing(k, -22.691, -8.928, -2.073, -9.082, 11.964)
  wing(k, -8.934, -1.978, -2.228, -9.047, 12.252)
  wing(k, -1.982, 2.498, -2.297, -9.013, 12.607)
  wing(k, -1.996, 3.61, -9.002, -22.929, 12.175)
  wing(k, -1.756, 1.036, -20.234, -22.558, 13.572)
  k.at(-20.514, 0, -2.073, 0, () => {
    for (const y of [5.049, 7.789, 10.477]) {
      timber(k, 0, y, 2.206, 1.582)
      square(k, 2.172, y - 0.105)
    }
    metalLink(k, 3.669, 1.374)
  })
  k.at(-22.691, 0, -5.598, -Math.PI / 2, () => {
    for (const y of [5.056, 7.859, 10.554]) timber(k, 0.804, y, 1.967, 1.501)
    metalLink(k, -2.039, 1.523)
  })
  k.at(-8.934, 0, -2.228, 0, () => {
    metalLink(k, 0.881, 1.632)
    for (const y of [5.121, 7.897, 10.676]) {
      timber(k, 3.24, y, 2.339, 1.584)
      square(k, 5.605, y - 0.224)
    }
  })
  // Low brick corner carries a small upper terrace and a timber pergola.
  wing(k, -1.975, 4.017, -2.241, -9.027, 9.172)
  k.at(0, 0, -2.232, 0, () => {
    for (const y of [5.055, 7.834]) {
      square(k, -0.856, y - 0.119)
      timber(k, 2.737, y, 2.328, 1.598)
    }
  })
  k.at(0, 0, -2.297, 0, () => timber(k, 0.527, 10.633, 2.138, 1.639))
  k.at(4.017, 0, -2.243, Math.PI / 2, () => {
    for (const y of [5.055, 7.834]) {
      timber(k, 1.303, y, 2.348, 1.598)
      square(k, 3.616, y - 0.08)
      square(k, 5.719, y - 0.08)
    }
    k.box(3.353, 9.037, 0.039, 6.761, 0.672, 0.129, buff)
    railing(k, 3.286, 9.341, 6.306, 0.083)
    k.at(0, 0, -1.519, 0, () => timber(k, 2.697, 10.633, 2.838, 1.639))
    for (const x of [0.814, 5.904]) k.box(x, 10.592, 0.064, 0.081, 2.544, 0.084, trim)
    k.box(3.353, 11.823, 0.089, 6.218, 0.192, 0.19, ash)
    for (let i = 0; i < 11; i++) k.box(0.572 + i * 0.541, 12.064, -0.217, 0.085, 0.189, 3.17, ash)
  })
  k.at(3.611, 0, -9.002, Math.PI / 2, () => terrace(k))
  // Raised deck outside the theatre, clear of the south wall and property boundary.
  k.box(7.543, deck + 0.038, -13.941, 6.744, 0.117, 9.54, 'flags:#dfd9c9')
  k.box(10.87, deck + 0.393, -13.941, 0.175, 0.748, 9.538, buff)
  k.at(10.89, 0, -9.278, Math.PI / 2, () => railing(k, 4.588, 4.044, 9.173, 0))
}

export default {
  id,
  name: 'Robert Beldam Building in Eagle Yard',
  // Keep the theatre name at the arch beside The Eagle on Bene’t Street.
  tenantUnverified: true,
  view: [28.08, -32.83, 37.55, -27.28, 4.757],
  wall: buff,
  eaves: deck,
  roofRise: 0,
  roof: 'flags:#c1b9a7',
  facade(k, face) {
    const { x, z, w } = face
    if (w > 17 && x < 39) {
      foyer(k, face)
      upperCourt(k)
    } else if (x > 42 && x < 44 && z > -20) eagleReturn(k, w)
    else if (z < -48) {
      timber(k, 0.164, 1.764, 2.474, 1.378)
      k.box(0, 3.064, 0.041, w, 0.139, 0.176, zinc)
    } else if (x < 37 && z < -42) {
      for (const u of [-2.511, 1.93]) timber(k, u, 1.695, 2.114, 1.446)
      k.box(0, 3.071, 0.055, w, 0.147, 0.186, zinc)
    } else if (x > 57 && x < 61 && z > -24) {
      k.box(0, 2.782, 0.066, w, 0.127, 0.182, zinc)
      square(k, -0.672, 2.035)
    }
    return true
  },
} satisfies BuildingDetail
