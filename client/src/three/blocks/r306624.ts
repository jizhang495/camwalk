import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { campus } from '../regional/places/plans/regionalCollege'
import { panel } from '../wallPanel'
import { lantern, reception, slate, stock, teaching } from './regionalCollegeReception'
import { doors } from './scienceParkNorthParts'
import { charcoal, clear, ribbon } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const outer: Vec2[] = [
  [-3.772, 38.535],
  [-0.028, 3.4],
  [0.025, -5.994],
  [-2.915, -5.359],
  [-2.621, -23.569],
  [-46.646, -24.244],
  [-56.483, -24.065],
  [-57.101, 3.454],
  [-56.597, 38.513],
]
const quad: Vec2[] = [
  [-33.985, 10.325],
  [-16.627, 10.501],
  [-16.431, 26.197],
  [-33.7, 25.974],
]
const lead = 'metal:#949497',
  aqua = 'enamel:#0b9caa'
const eave = 6.22,
  portal = 26.964,
  recess = 6.677

function lowRoof(k: Kit) {
  // Preserve the four sides of the mapped open court.
  const rim = [outer[7], outer[1], outer[0], outer[8]]
  const roof = ([x, z]: Vec2): P3 => [x, eave, z]
  const top = rim.map(([x, z], i): P3 => [(x + quad[i][0]) / 2, 8.27, (z + quad[i][1]) / 2])
  top[1] = [-10.848, 6.976, 6.681]
  top[2] = [-13.546, 6.976, 31.999]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    if (i !== 1) sheet(k, [roof(rim[j]), roof(rim[i]), top[i], top[j]], slate)
    sheet(k, [roof(quad[i]), roof(quad[j]), top[j], top[i]], slate)
    along(k, quad[i], quad[j], (w) => teaching(k, w, eave))
  }
}

function highRoof(k: Kit) {
  // The northern range shares the lantern profile across Block A.
  const high = 10.076
  const a: P3 = [-56.898, high, -6.707],
    b: P3 = [-2.867, high, -6.707]
  const c: P3 = [-56.69, high, -15.348],
    d: P3 = [-2.754, high, -15.348]
  const west: P3 = [-57.101, eave, 3.454],
    east: P3 = [-0.028, eave, 3.4]
  sheet(k, [west, east, b, a], slate)
  sheet(k, [a, b, d, c], lead)
  sheet(k, [[-2.621, eave, -23.569], [-46.646, eave, -24.244], d], slate)
  sheet(k, [[-46.646, eave, -24.244], [-56.483, eave, -24.065], c, d], slate)
  sheet(k, [west, a, c, [-56.483, eave, -24.065]], lead)
  sheet(k, [[-2.621, eave, -23.569], d, b, [-2.915, eave, -5.359]], lead)
  // Close the short return which meets the covered passage to Block A.
  k.tri([-0.028, eave, 3.4], [-2.915, eave, -5.359], b, lead)
  k.tri([0.025, eave, -5.994], [-2.915, eave, -5.359], east, lead)
  lantern(k, -51.038, -10.476, -15.162, -7.11, high)
}

// The prospectus shows this wing set behind the glass corner of the
// entrance. Keep the planting and its raised rim on the mapped outline.
function gardenWing(k: Kit) {
  const l = 11.367,
    r = portal,
    top = 5.234
  const w = r - l
  const a: P3 = [5.464, 6.976, -10.412],
    b: P3 = [l, 6.976, -10.412],
    c: P3 = [r, 6.976, -10.412],
    d: P3 = [30.925, 6.976, -10.412]
  const e: P3 = [l, top, -recess],
    f: P3 = [r, top, -recess],
    g: P3 = [r, 4.457, 0]
  sheet(k, [[0, eave, 0], [l, eave, 0], b, a], slate)
  k.tri([l, eave, 0], e, b, lead)
  sheet(k, [e, f, c, b], slate)
  k.tri(f, g, c, lead)
  sheet(k, [g, [35.334, eave, 0], d, c], slate)
  teaching(k, l, eave)
  sheet(k, [[l, -0.149, 0], [l, -0.149, -recess], e, [l, eave, 0]], stock)
  k.at(l, 0, -recess, 0, () => {
    k.box(w / 2, 2.531, -0.104, w, 5.386, 0.199, stock)
    k.box(w / 2, top - 0.072, 0.061, w, 0.154, 0.227, charcoal)
    ribbon(k, 0.058, w - 0.058, 3.939, top - 0.157, 17, charcoal)
    for (const x of [1.004, 7.365]) {
      ribbon(k, x, x + 5.127, 0.742, 2.928, 5, charcoal)
      k.box(x + 2.562, 2.666, 0.057, 5.146, 0.097, 0.123, charcoal)
    }
    for (const x of [6.744, 13.006]) k.box(x, 1.866, 0.092, 1.024, 4.006, 0.198, stock)
    k.box(5.104, 3.463, 0.124, 2.991, 0.636, 0.101, aqua)
    for (const [y, h, title] of [
      [3.612, 0.122, 'WELCOME TO'],
      [3.429, 0.173, 'CAMBRIDGE REGIONAL COLLEGE'],
      [3.253, 0.094, '#WeAreCRC'],
    ] as const)
      k.sign(5.104, y, 0.187, 2.838, h, title, 'transparent', '#f8f5ee', 0, {
        font: 'Arial,sans-serif',
        height: 1.127,
      })
  })
  k.box((l + r) / 2, -0.024, -recess / 2, w, 0.211, recess, 'flags:#a29b8c')
  k.box((l + r) / 2, 0.261, -0.312, w, 0.388, 0.589, 'castConcrete:#a99b87')
  k.box((l + r) / 2, 0.073, -0.307, w, 0.184, 0.503, 'brick:#4c4642')
  k.cyl(21.473, 0.964, -0.519, 0.024, 0.024, 1.793, lead, 7)
  k.box(21.473, 1.801, -0.49, 0.507, 0.62, 0.047, 'enamel:#f2ebe2')
  for (const [y, t] of [
    [2.013, 'NO BALL'],
    [1.873, 'GAMES'],
  ] as const)
    k.sign(21.473, y, -0.454, 0.465, 0.128, t, 'transparent', '#1c1915', 0, {
      font: 'Arial,sans-serif',
      height: 1.179,
    })
  k.sign(21.473, 1.571, -0.454, 0.473, 0.114, 'No smoking', '#b22627', '#fff4db', 0, {
    font: 'Arial,sans-serif',
    border: false,
  })
  // A return of dark glass and a shallow steel sunshade alongside the door.
  k.at(r, 0, 0, -Math.PI / 2, () => {
    k.box(-recess / 2, 1.987, -0.037, recess, 4.263, 0.076, 'glass:#365358')
    for (let i = 0; i <= 4; i++) k.box((-i * recess) / 4, 1.989, 0.042, 0.079, 4.111, 0.147, charcoal)
    k.box(-recess / 2, 4.141, 0.046, recess + 0.057, 0.317, 0.231, aqua)
    k.box(-recess / 2, 3.274, 0.113, recess, 0.286, 0.126, 'wood:#855436')
    sheet(
      k,
      [
        [-recess, 4.218, 0],
        [0, 4.218, 0],
        [0, 4.457, 0],
        [-recess, top, 0],
      ],
      lead
    )
    for (const t of [-6.412, -2.319]) k.cyl(t, 2.152, 0.117, 0.173, 0.173, 4.452, lead, 9)
    for (const x of [-6.412, -2.319, -0.153]) k.box(x, 3.174, 0.699, 0.152, 0.227, 1.302, lead)
    for (let i = 0; i < 6; i++) k.box(-3.272, 3.315, 0.258 + i * 0.194, 6.623, 0.078, 0.105, lead)
  })
}

function entrance(k: Kit) {
  const l = portal,
    r = 35.186,
    w = r - l,
    mid = (l + r) / 2
  sheet(
    k,
    [
      [l, 3.714, 0],
      [r + 0.148, 3.714, 0],
      [r + 0.148, eave - 0.148, 0],
      [l, 4.309, 0],
    ],
    lead
  )
  k.box(mid, -0.131, -4.665, w, 0.262, 9.377, 'matte:#dfd2bf')
  for (let i = 1; i < 10; i++) k.box(l + i * 0.822, 0.003, -4.665, 0.007, 0.007, 9.366, 'matte:#ab9b8c')
  for (let i = 1; i < 12; i++) k.box(mid, 0.003, -i * 0.794, w, 0.007, 0.007, 'matte:#ab9b8c')
  k.box(mid, 3.723, -4.665, w, 0.146, 9.377, 'matte:#efe9df')
  k.box(mid, 1.796, -9.317, w, 3.751, 0.102, 'render:#7c7976')
  k.box(r + 0.031, 1.817, -4.669, 0.148, 3.88, 9.403, 'render:#696866')
  k.at(27.717, 0, -0.743, Math.PI / 2, () => reception(k))
  // The covered entrance is visible from the diagonal path. The glazed
  // leaves remain shut. Visitors report to reception on arrival.
  panel(k, mid, 1.88, 0, w, 3.76, clear)
  for (const x of [l, l + 1.447, r - 1.431, r]) k.box(x, 1.891, 0.042, 0.097, 3.838, 0.142, charcoal)
  for (const y of [0.044, 2.217, 3.612]) k.box(mid, y, 0.052, w, 0.093, 0.163, charcoal)
  // Frosting and notices at the two banks of glass beside the door.
  for (const x of [l + 2.115, r - 2.073]) {
    for (let i = 0; i < 4; i++) panel(k, x, 0.663 + i * 0.143, 0.038, 1.257, 0.063, 'matte:#797d7a')
    k.box(x + 0.317, 1.528, 0.031, 0.317, 0.421, 0.024, 'matte:#ddd9cd')
    k.box(x + 0.317, 1.668, 0.05, 0.293, 0.093, 0.017, aqua)
  }
  k.at(30.973, 0, 0.064, 0, () => doors(k, 0, charcoal, 2.196))
  k.box(30.973, 2.258, 0.206, 2.559, 0.209, 0.37, aqua)
  k.sign(31.684, 2.261, 0.398, 0.935, 0.153, 'WELCOME', 'transparent', '#fcf9ed', 0, {
    font: 'Arial,sans-serif',
    height: 1.079,
  })
  k.box(mid, 3.129, 0.175, w, 0.337, 0.195, 'wood:#814831')
  // Teal fascia and a timber band on steel stanchions.
  k.box(mid, 3.953, 0.968, w + 0.097, 0.422, 2.197, charcoal)
  k.box(mid, 4.182, 0.974, w + 0.147, 0.363, 2.243, aqua)
  for (const x of [l + 0.081, r - 0.081]) k.box(x, 1.828, 0.197, 0.194, 4.042, 0.227, charcoal)
  k.cyl(27.492, 3.511, 0.861, 0.019, 0.019, 0.503, charcoal, 6)
  k.cyl(27.492, 3.293, 0.861, 0.058, 0.088, 0.111, 'light:#fff8e1', 7)
  k.box(28.249, 0.731, 0.119, 1.026, 1.482, 0.115, aqua)
  for (const [y, h, t] of [
    [1.253, 0.113, 'CAMBRIDGE'],
    [1.159, 0.072, 'REGIONAL COLLEGE'],
    [0.945, 0.115, 'WELCOME'],
  ] as const)
    k.sign(28.249, y, 0.181, 0.911, h, t, 'transparent', '#fcfcfb', 0, {
      font: 'Arial,sans-serif',
      height: 1.113,
    })
  for (let i = 0; i < 4; i++)
    k.box(28.246, 0.779 - 0.064 * i, 0.181, 0.672 - i * 0.066, 0.021, 0.015, 'matte:#dbdddb')
}

export default {
  id: 'r306624',
  name: 'Cambridge Regional College, Block B',
  aliases: ['Cambridge Regional College reception'],
  view: [1183.385, -3438.253, 1179.484, -3450.926, 2.871],
  wall: stock,
  roof: '#76706c',
  eaves: eave,
  roofRise: 6.76,
  mass(k) {
    k.at(...campus, () => {
      along(k, outer[0], outer[1], () => {
        gardenWing(k)
        k.at(0, 0.148, 0, 0, () => entrance(k))
      })
      along(k, outer[1], outer[2], (w) => k.box(w / 2, 2.966, -0.125, w + 0.167, 6.541, 0.214, stock))
      for (let i = 2; i < outer.length; i++)
        along(k, outer[i], outer[(i + 1) % outer.length], (w) => teaching(k, w, eave))
      lowRoof(k)
      highRoof(k)
    })
    return true
  },
} satisfies BuildingDetail
