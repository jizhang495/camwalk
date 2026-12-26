import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { at, mix, opening, panel, sash, stroke, trim, type Opening } from './botolphMasonry'
import { gable, ketton, lead, pale, range, slateRoof, weathered } from './kingsSouth'
import type { BuildingDetail } from './types'

// Aston Webb's entrance from Webb's Court and the garden front opposite.
// https://www.cambridge2000.com/cambridge2000/html/0009/P9112486.html
// https://www.collywestonstoneslatemine.co.uk/projects/
const red = 'brick:#a56955'
const buff = 'portland:#ddbf94'
const slate = 'slate:#898793'
const copper = 'metal:#85a39b'
const eaves = 7.36,
  ridge = 10.5

function window(k: Kit, holes: Opening[], x: number, w: number, sill: number, head: number, blind = 0) {
  const o = opening(x, w, sill, head, 0.177)
  holes.push(o)
  sash(k, o, '#516474', head - sill < 1.271, blind)
  k.box(x, head + 0.093, 0.022, w + 0.379, 0.171, 0.181, ketton)
}

// The stone volutes tuck under a single wide lintel. Set the columns
// back into the opening to keep the gravel walk clear.
function portico(k: Kit, holes: Opening[], x: number, base: number) {
  const head = 5.643
  // The real porch extends into the lodge. Compress it against the
  // existing solid so the walk ends within reach of the closed door.
  const depth = 0.273
  const height = head - base
  holes.push(opening(x, 4.835, base, head, depth))
  k.at(x, base, 0, 0, () => {
    panel(k, 0, height / 2, -depth, 4.835, height, 'brick:#604435', 0.68, 0.36)
    k.box(0, -0.041, -0.043, 4.968, 0.171, 0.538, weathered)
    k.at(0, 0, -depth, 0, () => {
      k.box(0, 1.368, 0.034, 1.558, 2.736, 0.092, '#bcb49e')
      k.box(0, 2.333, 0.124, 1.337, 0.578, 0.117, 'glass:#334749')
      for (const s of [-1, 1]) {
        for (const h of [0.561, 1.513]) panel(k, s * 0.301, h, 0.101, 0.458, 0.771, '#888574', 1, 0.76)
        k.box(s * 0.781, 1.371, 0.117, 0.162, 2.707, 0.174, pale)
      }
      k.box(0, 2.775, 0.097, 1.916, 0.163, 0.345, ketton)
      k.ball(0.139, 1.062, 0.159, 0.046, 0.046, 0.052, lead)
      k.cyl(0, 3.341, 0.285, 0.158, 0.117, 0.402, '#d8be89', 6)
      k.cyl(0, 3.632, 0.285, 0.046, 0.217, 0.192, lead, 6)
      k.box(0, 3.691, 0.136, 0.067, 0.088, 0.311, lead)
    })
    for (const s of [-1, 1]) {
      const u = s * 1.428
      k.box(u, 0.116, -0.199, 0.824, 0.23, 0.837, weathered)
      k.cyl(u, height / 2, -0.198, 0.241, 0.323, height - 0.438, ketton, 12)
      for (const h of [0.236, 0.339, height - 0.344]) {
        const r = h < 1 ? 0.383 : 0.336
        k.cyl(u, h, -0.198, r, r, 0.086, pale, 12)
      }
      for (const t of [-1, 1]) {
        k.cyl(u + t * 0.298, height - 0.256, -0.179, 0.156, 0.156, 0.651, ketton, 10, Math.PI / 2)
        k.cyl(u + t * 0.298, height - 0.256, 0.143, 0.082, 0.082, 0.044, weathered, 10, Math.PI / 2)
      }
      k.box(u, height - 0.095, -0.169, 0.962, 0.194, 0.732, pale)
    }
  })
}

// White sash boxes in the roof slope with narrow side panes and
// segmental caps. The ends of the cheeks disappear under the slate.
function dormer(k: Kit, x: number) {
  k.at(x, eaves, -0.568, 0, () => {
    k.box(0, 1.354, -1.912, 1.499, 2.172, 3.817, trim)
    for (const s of [-1, 1]) {
      k.box(s * 0.754, 1.572, -0.447, 0.042, 1.214, 0.463, 'glass:#465463')
      k.box(s * 0.767, 1.572, -0.447, 0.043, 0.055, 0.487, trim)
    }
    k.at(0, 0, 0.095, 0, () => sash(k, opening(0, 1.161, 0.614, 2.258, 0.061), '#72818e'))
    k.box(0, 2.448, -1.872, 1.695, 0.154, 4.029, trim)
    k.box(0, 0.473, -0.095, 1.573, 0.217, 0.371, 'metal:#adafae')
    for (let i = -4; i < 4; i++) {
      const a = i / 4,
        b = (i + 1) / 4
      const h = 2.52 + 0.199 * (1 - a * a),
        top = 2.52 + 0.199 * (1 - b * b)
      k.tri([0, 2.518, 0.079], [b * 0.822, top, 0.079], [a * 0.822, h, 0.079], '#c4c4b9')
      stroke(k, a * 0.822, h, b * 0.822, top, 0.112, 0.068, trim)
    }
  })
}

function court(k: Kit, site: Feature) {
  const p = site.points
  range(k, site, p[3], p[5], eaves, red, (w, holes, grade) => {
    const entrance = -0.131
    portico(k, holes, entrance, grade(entrance))
    for (const s of [-1, 1]) {
      const x = entrance + s * 5.479
      for (const u of [x, entrance + s * 3.357, entrance + s * 7.394]) {
        const width = x === u ? 0.921 : 0.61
        holes.push(opening(u, width, 6.073, 6.803))
        panel(k, u, 6.438, -0.16, width, 0.73, 'glass:#37454c')
        for (let i = -2; i <= 2; i++) panel(k, u + (i * width) / 6, 6.438, -0.038, 0.028, 0.732, lead)
        panel(k, u, 6.43, -0.03, width, 0.047, lead)
      }
      window(k, holes, x, 1.281, 2.08, 4.606, s < 0 ? 0 : 0.612)
      for (const t of [-1, 1]) {
        k.box(x + t * 0.731, 3.345, 0.066, 0.173, 2.667, 0.149, ketton)
        k.box(x + t * 0.649, 1.873, 0.094, 0.146, 0.432, 0.225, weathered)
      }
      k.box(x, 4.86, 0.112, 1.938, 0.177, 0.282, pale)
      k.box(x, 2.057, 0.072, 1.801, 0.134, 0.316, weathered)
      k.at(x, 4.918, 0.137, 0, () => gable(k, 0, 0, 1.971, 0.421, '#8b755c'))
      for (const u of [entrance + s * 2.826, entrance + s * 7.406]) {
        k.box(u, 2.896, 0.054, 0.793, 5.643, 0.172, red)
        k.box(u, 0.14, 0.08, 0.912, 0.253, 0.264, weathered)
        k.box(u, 5.539, 0.081, 0.906, 0.208, 0.287, pale)
      }
      k.box(s * (w / 4 + 1.234) + entrance, 0.21, 0.04, w / 2 - 2.453, 0.138, 0.185, ketton)
      dormer(k, x)
    }
    dormer(k, entrance)
    for (const y of [5.711, 7.122]) k.box(0, y, 0.072, w, 0.209, 0.241, weathered)
    for (const y of [5.829, 7.257]) k.box(0, y, 0.117, w + 0.095, 0.123, 0.356, ketton)
    k.box(0, 7.35, 0.216, w, 0.088, 0.198, lead)
  })
}

function garden(k: Kit, site: Feature) {
  const p = site.points
  range(k, site, p[6], p[8], eaves, buff, (w, holes) => {
    for (const x of [-10.044, -8.543, -5.306, -1.326, 1.752, 4.857, 7.966, 10.358]) {
      const width = x === -5.306 ? 1.961 : 1.164
      window(k, holes, x, width, 0.71, 3.019)
      window(k, holes, x, width, 4.183, 6.243, x === -1.326 ? 0.789 : 0)
    }
    for (const x of [-10.896, -9.307, -7.698]) k.box(x, 1.829, 0.058, 0.243, 2.844, 0.329, ketton)
    for (const y of [0.444, 3.309, 6.566]) k.box(-9.294, y, 0.077, 3.679, 0.218, 0.326, weathered)
    k.box(-9.294, 3.491, 0.139, 3.777, 0.144, 0.426, lead)
    k.box(1.972, 7.089, 0.053, w - 3.964, 0.564, 0.199, ketton)
    k.box(0, 6.764, 0.11, w, 0.168, 0.268, lead)
    for (const x of [-7.154, -2.981, 6.362]) k.box(x, 3.318, 0.114, 0.084, 6.944, 0.113, lead)
    dormer(k, 4.857)
  })
}

// The low polygon at the garden corner has a separate metal cap.
function gardenRoom(k: Kit, site: Feature) {
  const p = site.points
  const centre: Vec2 = [-135.98, 66.826]
  for (const [i, j] of [
    [10, 11],
    [11, 12],
    [12, 13],
    [13, 14],
    [14, 15],
    [15, 10],
  ]) {
    if (i !== 15)
      range(k, site, p[i], p[j], 3.14, buff, (w, holes) => {
        if (w > 2) {
          holes.push(opening(0, w - 0.44, 0.852, 2.891))
          panel(k, 0, 1.8715, -0.16, w - 0.44, 2.039, 'glass:#657979')
          for (const t of [-1, 0, 1]) k.box((t * (w - 0.44)) / 4, 1.871, -0.084, 0.083, 2.043, 0.16, trim)
          k.box(0, 2.417, -0.072, w - 0.44, 0.071, 0.129, trim)
        }
        k.box(0, 3.102, 0.049, w + 0.083, 0.161, 0.183, lead)
      })
    k.tri(at(p[i], 3.14), at(p[j], 3.14), at(centre, 4.033), copper)
    k.rod(...at(p[i], 3.14), ...at(centre, 4.033), 0.042, lead, 6)
  }
}

function side(k: Kit, site: Feature) {
  const p = site.points
  for (const [i, j] of [
    [0, 1],
    [1, 2],
    [2, 3],
    [8, 9],
    [9, 10],
    [10, 15],
    [15, 16],
    [16, 17],
    [17, 18],
  ]) {
    range(k, site, p[i], p[j], eaves, i < 3 || i === 17 ? red : buff, (w, holes) => {
      if (w > 3.9)
        for (const x of w > 8 ? [-2.984, 0, 2.984] : [-0.942, 0.942]) {
          if (i !== 10) window(k, holes, x, 1.011, 0.884, 2.883)
          window(k, holes, x, 1.011, 4.19, 6.012)
        }
      k.box(0, 7.229, 0.071, w + 0.084, 0.228, 0.267, ketton)
    })
  }
  for (const [i, j] of [
    [5, 6],
    [18, 0],
  ])
    range(k, site, p[i], p[j], eaves, buff, (w) => gable(k, 0, eaves, w, ridge - eaves, buff))
}

function roofs(k: Kit, site: Feature) {
  const p = site.points
  const n = mix(p[5], p[6], 0.5),
    e = mix(p[18], p[0], 0.5)
  const turn: Vec2 = [-128.511, 59.514],
    hip: Vec2 = [-131.858, 62.833]
  slateRoof(k, site, slate, eaves, ridge, [
    [p[3], p[5], turn, n],
    [p[6], p[8], n, turn],
    [p[8], p[9], turn, hip],
    [p[9], p[10], hip],
    [p[10], p[15], hip],
    [p[15], p[16], hip],
    [p[16], p[17], hip],
    [p[17], p[18], hip, e],
    [p[0], p[1], e, turn],
    [p[1], p[2], turn],
    [p[2], p[3], turn],
  ])
  k.tri(at(turn, ridge), at(hip, ridge), at(e, ridge), copper)
  k.rod(...at(n, ridge), ...at(turn, ridge), 0.145, copper, 8)
  for (const t of [0.117, 0.386, 0.819]) {
    const [x, z] = mix(n, turn, t)
    k.at(x, ridge, z, yawOf(n, turn), () => {
      k.box(0, 0.696, 0, 1.401, 3.21, 0.857, ketton)
      k.box(0, 0.973, 0, 1.483, 0.121, 0.899, weathered)
      k.box(0, 2.362, 0, 1.512, 0.143, 0.984, lead)
    })
  }
}

export default {
  id: 'w164848649',
  name: 'Provost’s Lodge, Webb’s Court',
  view: [-110.772, 40.951, -125.545, 42.556, 4.211],
  wall: buff,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    court(k, site)
    garden(k, site)
    gardenRoom(k, site)
    side(k, site)
    roofs(k, site)
    return true
  },
} satisfies BuildingDetail
