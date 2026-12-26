import type { Kit } from '../kit'
import { elevation, masonry, opening, panel, stroke, type Opening } from './botolphMasonry'
import { arch, both, flatRoof, iron } from './sidneyCourts'
import type { BuildingDetail } from './types'

const luton = 'stock:#b69c84'
const trim = 'portland:#e4daca',
  white = '#f5ebd8'
const bronze = 'metal:#594834',
  zinc = 'metal:#4d5156'
const roof = 16.2,
  attic = 14.362
const levels = [
  [0.958, 3.005],
  [4.143, 6.195],
  [7.351, 9.396],
  [11.769, 13.132],
]

function light(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o
  const y = (head + sill) / 2,
    h = head - sill,
    z = -depth
  const n = h < 1.6 ? 4 : 5
  panel(k, x, y, z, w, h, 'glass:#405061', 0.968, 0.661)
  for (const s of both) {
    panel(k, x + s * (w / 2 - 0.034), y, z + 0.019, 0.068, h, white)
    panel(k, x + (s * w) / 6, y, z + 0.017, 0.025, h - 0.082, white)
    panel(k, x, y + s * (h / 2 - 0.033), z + 0.027, w, 0.066, white)
  }
  for (let j = 1; j < n; j++)
    panel(k, x, sill + (j * h) / n, z + 0.022, w - 0.109, j === Math.ceil(n / 2) ? 0.055 : 0.022, white)
  if (sill < 1.1) k.box(x, sill - 0.041, -0.045, w + 0.152, 0.108, 0.272, trim)
  else panel(k, x, sill - 0.048, 0.022, w + 0.164, 0.116, trim)
  panel(k, x, head + 0.073, 0.009, w + 0.121, 0.146, 'stock:#99816e')
}

function courses(k: Kit, w: number) {
  k.box(0, 10.167, 0.038, w, 0.278, 0.172, trim)
  k.box(0, 11.074, 0.041, w, 0.177, 0.276, 'stone:#a3957f')
  k.box(0, 11.197, 0.103, w + 0.104, 0.108, 0.382, trim)
  k.box(0, attic - 0.101, 0.043, w + 0.053, 0.167, 0.179, trim)
}

function ribbon(k: Kit, w: number) {
  // A glazed fifth floor sits above the brick parapet. Its steel canopy
  // runs continuously around the re-entrant corner over the library door.
  const n = Math.max(1, Math.round(w / 1.352))
  const pitch = w / n
  const h = roof - attic
  panel(k, 0, attic + h / 2, -0.014, w, h, 'glass:#3c4958', 0.902, 0.479)
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5 - n / 2) * pitch
    if (j % 4 === 1) panel(k, x, attic + 0.85, 0.009, pitch, 0.84, '#444449')
    else if (j % 5 === 2) panel(k, x, attic + 0.948, 0.009, pitch - 0.061, 1.497, '#bcb2a1', 0.862, 0.512)
    panel(k, x - pitch / 2 + 0.021, attic + h / 2, 0.031, 0.075, h, zinc)
  }
  k.box(0, attic + 0.177, 0.028, w, 0.355, 0.136, zinc)
  k.box(0, roof - 0.114, 0.147, w + 0.061, 0.231, 0.742, zinc)
  k.box(0, roof - 0.014, 0.379, w + 0.147, 0.06, 0.343, 'metal:#848783')
}

function pipe(k: Kit, x: number) {
  k.box(x, 4.949, 0.104, 0.114, 10.151, 0.127, iron)
  k.box(x, 9.636, 0.108, 0.279, 0.309, 0.201, iron)
  for (const y of [1.052, 5.514, 9.789]) k.box(x, y, 0.123, 0.221, 0.086, 0.193, zinc)
}

function range(k: Kit, w: number, base: number, positions: number[], top = positions) {
  const holes = levels.flatMap(([lo, hi], i) =>
    (i === 3 ? top : positions).map((x) => opening(x, i === 3 ? 1.114 : 1.136, lo, hi, 0.131))
  )
  masonry(k, w, base, attic, luton, holes, '#9d8771')
  for (const o of holes) light(k, o)
  courses(k, w)
}

function urn(k: Kit, x: number) {
  k.box(x, 11.325, 0.025, 0.529, 0.178, 0.459, trim)
  k.cyl(x, 11.574, 0.03, 0.138, 0.138, 0.353, trim, 8)
  k.cyl(x, 11.891, 0.03, 0.212, 0.212, 0.46, trim, 8)
  k.cyl(x, 12.186, 0.03, 0.26, 0.26, 0.123, trim, 8)
  k.cyl(x, 12.296, 0.03, 0.112, 0.112, 0.129, trim, 8)
}

function garden(k: Kit, w: number, base: number) {
  // Three sashes at each end of the garden elevation, four between the
  // urns. Only the central pair continues into the attic of this projection.
  const centre = 10.136,
    side = (w - centre) / 2
  for (const s of both) {
    k.at((s * (centre + side)) / 2, 0, 0, 0, () => {
      range(
        k,
        side,
        base,
        [-2.648, 0, 2.648].map((x) => x - s * 0.493)
      )
      pipe(k, -s * (side / 2 - 0.403))
      pipe(k, s * (side / 2 - 1.177))
    })
  }
  k.at(0, 0, 0.105, 0, () => {
    range(k, centre, base, [-3.758, -1.245, 1.245, 3.758], [-1.245, 1.245])
    for (const s of both) {
      k.box(s * (centre / 2 - 0.09), (base + attic) / 2, -0.092, 0.266, attic - base, 0.229, luton)
      k.box(s * 3.772, 12.817, -0.181, 2.561, 3.176, 0.197, luton)
      urn(k, s * 4.693)
    }
  })
  ribbon(k, w)
}

function foyer(k: Kit, w: number, base: number, step: number) {
  const bulbs = [-1.086, 1.086].flatMap((x) => [
    opening(x, 1.069, 7.351, 9.396),
    opening(x, 1.033, 11.769, 13.132),
  ])
  const door = opening(0.078, 2.161, step + 0.139, 5.582, 0.314)
  masonry(k, w, base, attic, luton, [door, ...bulbs])
  for (const o of bulbs) light(k, o)
  courses(k, w)
  ribbon(k, w)
  k.at(door.x, 0, 0, 0, () => {
    panel(k, 0, (door.head + door.sill) / 2, -0.308, door.w, door.head - door.sill, 'glass:#393f3d', 1, 0.442)
    const y = step + 1.503
    for (const s of both) {
      k.box(s * 1.224, 2.861, 0.017, 0.31, 5.812, 0.239, trim)
      k.box(s * 1.231, 5.349, 0.074, 0.449, 0.202, 0.303, trim)
      k.box(s * 1.016, y, -0.181, 0.124, 2.729, 0.157, bronze)
      k.box(s * 0.534, step + 0.395, -0.201, 0.928, 0.474, 0.097, '#73482c')
      k.box(s * 0.127, step + 1.187, -0.081, 0.046, 0.548, 0.082, 'metal:#d5b773')
      panel(k, s * 0.52, 4.197, -0.258, 0.066, 2.391, white)
    }
    k.box(0, y, -0.187, 0.126, 2.729, 0.166, bronze)
    for (const v of [step + 2.803, 4.613, 5.497]) k.box(0, v, -0.184, door.w, 0.119, 0.139, bronze)
    k.box(0, 5.942, 0.039, 2.773, 0.706, 0.279, trim)
    for (const v of [5.691, 6.305]) k.box(0, v, 0.073, 2.981, 0.121, 0.301, 'stone:#cec1ac')
    k.tri([-1.399, 6.31, 0.156], [1.399, 6.31, 0.156], [0, 6.626, 0.156], trim)
    k.box(0, step + 0.032, -0.057, 2.679, 0.179, 0.524, 'flags:#d4c9bb')
    k.box(1.664, step + 1.282, 0.077, 0.161, 0.307, 0.076, iron)
  })
}

function stair(k: Kit, w: number, base: number) {
  const side = [-4.436, 3.388, 4.913]
  const holes = levels.flatMap(([lo, hi], i) =>
    (i === 3 ? [-4.436, -1.564, 0.856, 3.388, 4.913] : side).map((x) => opening(x, 1.013, lo, hi))
  )
  const tall = opening(-0.429, 1.884, 1.369, 9.457, 0.206)
  masonry(k, w, base, attic, luton, [...holes, tall])
  for (const o of holes) light(k, o)
  courses(k, w)
  ribbon(k, w)
  k.at(tall.x, 0, 0, 0, () => {
    const spring = 8.278
    panel(k, 0, (tall.head + tall.sill) / 2, -0.204, tall.w, tall.head - tall.sill, 'glass:#344452')
    arch(k, 0, tall.w / 2, spring, tall.w / 2, tall.head, 0.014, -0.193, luton, 'stock:#91735f', 'round')
    for (let i = -2; i <= 2; i++)
      panel(k, i * 0.44, (spring + tall.sill) / 2, -0.179, i ? 0.039 : 0.065, spring - tall.sill, white)
    for (let i = 0; i < 14; i++) panel(k, 0, spring - i * 0.494, -0.17, 1.791, i % 4 ? 0.028 : 0.066, white)
    for (let i = 0; i < 9; i++) {
      const a = (i * Math.PI) / 8
      stroke(k, 0, spring, 0.901 * Math.cos(a), spring + 0.901 * Math.sin(a), -0.161, 0.039, white)
    }
    k.box(0, 1.336, -0.036, 2.009, 0.128, 0.264, trim)
  })
  for (const x of [-3.025, 2.113]) pipe(k, x)
  for (const x of [-2.557, 1.784]) {
    k.box(x, (attic + base) / 2, 0.019, 0.273, attic - base, 0.135, luton)
    k.cyl(x, 13.538, 0.099, 0.237, 0.237, 0.058, trim, 12, Math.PI / 2)
  }
}

export default {
  id: 'w59294560',
  name: 'Sidney Sussex Library, Garden Court elevation',
  view: [231.373, -409.751, 245.134, -385.298, 7.587],
  wall: luton,
  roof: zinc,
  eaves: roof,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[11], p[10], (w, base) => garden(k, w, base))
    elevation(k, site, p[9], p[7], (w, base, grade) => foyer(k, w, base, grade(0.078)))
    elevation(k, site, p[3], p[2], (w, base) => stair(k, w, base))
    for (const [i, j, xs] of [
      [10, 9, [-1.291, 1.266]],
      [7, 6, [-1.318, 1.317]],
      [6, 5, [-3.926, -1.252, 1.372, 4.007]],
      [5, 3, [-4.337, -1.443, 1.443, 4.337]],
      [2, 1, [0]],
      [1, 0, [-7.824, -5.27, -2.685, 0.019, 2.754, 5.27, 7.824]],
    ] as [number, number, number[]][]) {
      elevation(k, site, p[i], p[j], (w, base) => {
        range(k, w, base, xs)
        ribbon(k, w)
        if (w > 7) pipe(k, w / 2 - 0.526)
      })
    }
    // The opposite wall adjoins Blundell Court and the low bar link.
    elevation(k, site, p[0], p[11], (w, base) => {
      masonry(k, w, base, attic, luton)
      ribbon(k, w)
    })
    flatRoof(k, p, roof, zinc)
    elevation(k, site, p[9], p[7], () => {
      k.box(0, 16.771, -3.872, 4.861, 1.208, 4.048, luton)
      k.box(0, 17.388, -3.872, 4.944, 0.116, 4.132, zinc)
    })
    return true
  },
} satisfies BuildingDetail
