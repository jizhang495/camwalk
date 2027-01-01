import type { Vec2 } from '../../../geo'
import { foldedPane } from '../../blocks/collegeGlazing'
import type { Kit } from '../../kit'
import { plate } from '../bodleyMasonry'
import { on } from '../groveParts'
import { chimney, flat, opening, pipe, rect, sash, type Opening } from '../hillsVillas'
import { coat, face, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, pave, sheet, shrub } from '../placeParts'
import {
  court,
  end,
  entrances,
  front,
  origin,
  party,
  pickets,
  porch,
  rear,
  wing,
  yaw,
} from './plans/huntingdonCottages'

// The pair seen from No.303's garden, Eddington Environmental Statement,
// September 2025, vol.3 part 3, PDF p.112. Front is towards the garden.
// No.301 is nearer the main road. Both cottages remain private.
const dash = coat('dash:#eed4a3')
const plinth = coat('brick:#885034:#cfb798:0.41')
const cast = 'render:#c6ae88'
const ivory = '#ecece2'
const iron = 'metal:#383733'
const brick = 'brick:#9d6241:#bb987c:0.54'
const stack = 'brick:#8d5e4c:#9f8061:0.46'
const tile = 'agedClay:#5d493b'
const base = -0.425,
  course = 0.888,
  eaves = 4.802,
  ridge = 7.369,
  crest = 4.157

// An exposed brick plinth, with cement roughcast around the actual
// window reveals. Leave a notch in each layer at the entrance.
function wall(k: Kit, l: number, r: number, top: number, lights: Opening[], gable = false) {
  const outline: Vec2[] = [
    [l, course],
    [r, course],
    [r, top],
  ]
  if (gable) outline.push([(l + r) / 2, ridge])
  outline.push([l, top])
  panel(k, l, r, base, course, 0.012, plinth)
  plate(
    k,
    outline,
    lights.map((o) => o.ring),
    0,
    dash
  )
  for (const o of lights) opening(k, o, cast)
}

function casement(x: number, b: number, w: number, h: number): Opening {
  return sash(x, b, w, h, {
    panes: [1, 1],
    frame: ivory,
    deep: 0.118,
    rim: 0.077,
    sill: '#794a38',
    bar: 0.069,
    glass: 'glass:#5e7073',
  })
}
function gable(k: Kit) {
  const x = wing / 2
  wall(
    k,
    0,
    wing,
    eaves,
    [
      { ...casement(x, 1.068, 2.414, 1.442), cols: [0.352, 0.678] },
      { ...casement(x, 3.799, 1.537, 1.109), cols: [0.625], glass: 'glass:#9db4be' },
    ],
    true
  )
  // The small top openers span just one light in each casement.
  flat(k, x - 1.153, x - 0.326, 2.112, 2.176, -0.096, ivory)
  flat(k, x - 0.699, x + 0.216, 4.478, 4.551, -0.096, ivory)
  for (const [left, w] of [
    [-1.128, 0.21],
    [-0.696, 0.31],
    [-0.324, 0.723],
    [0.465, 0.652],
  ])
    foldedPane(k, x + left, 1.642, -0.109, w, 0.963, 'glass:#d6d8cc')
  k.box(x, 2.607, 0.029, 2.653, 0.183, 0.109, 'render:#adaba0')
  k.box(x, 4.996, 0.018, 1.65, 0.181, 0.063, brick)
  for (let i = 0; i < 21; i++)
    flat(k, x - 0.784 + i * 0.077, x - 0.777 + i * 0.077, 4.913, 5.084, 0.056, '#a99880')
  for (const s of [-1, 1]) k.box(x + s * 0.651, 3.681, 0.043, 0.151, 0.138, 0.108, brick)
}

function entrance(k: Kit, l: number, r: number, i: number) {
  const x = entrances[i],
    h = i === 0 ? 0.325 : 0.259
  const side = i === 0 ? 1 : -1,
    light = i === 0 ? 7.323 : 9.658
  const slit = { ...casement(light, 1.359, 0.553, 1.086), rows: [0.7] }
  const a = x - 0.548,
    b = x + 0.548
  wall(k, l, a, 2.967, side === -1 ? [slit] : [])
  wall(k, b, r, 2.967, side === 1 ? [slit] : [])
  panel(k, a, b, base, h, 0.012, plinth)
  panel(k, a, b, 2.467, 2.967, 0, dash)
  opening(
    k,
    { ring: rect(x, h, 1.096, 2.467 - h), glass: '#e1e3df', frame: ivory, rim: 0.091, deep: 0.109 },
    cast
  )
  k.box(x, 2.335, -0.061, 0.932, 0.219, 0.037, 'glass:#5c6a65')
  k.box(x, 2.191, -0.055, 0.982, 0.071, 0.049, ivory)
  k.box(x, 1.801, -0.069, 0.252, 0.375, 0.029, 'glass:#363c3b')
  k.box(x, 1.437, -0.067, 0.332, 0.083, 0.063, 'metal:#908776')
  k.box(x + 0.381 * side, 1.226, -0.064, 0.058, 0.139, 0.061, iron)
  for (const s of [-1, 1]) {
    k.box(x + 0.209 * s, 0.899, -0.088, 0.348, 0.865, 0.037, ivory)
    k.box(x + 0.209 * s, 0.899, -0.064, 0.302, 0.801, 0.018, '#deded7')
  }
  k.box(x - 0.676 * side, 2.017, 0.087, 0.128, 0.296, 0.149, 'metal:#625d4c')
  k.box(x - 0.676 * side, 2.052, 0.162, 0.109, 0.163, 0.044, '#ede4ce')
  for (let j = 0; j < 2; j++) {
    const y = h - 0.034 - j * 0.116
    k.box(x, (y + base) / 2, 0.293 + j * 0.503, 1.437, y - base, 0.615, 'stone:#af9981')
    k.box(x, y, 0.292 + j * 0.505, 1.478, 0.055, 0.624, 'stone:#c5b092')
  }
}

function meter(k: Kit) {
  k.box(0.302, 0.572, 0.121, 0.45, 0.507, 0.243, '#b0afa1')
  k.box(0.302, 0.596, 0.252, 0.366, 0.337, 0.034, '#d6d4c3')
  k.box(0.232, 0.553, 0.279, 0.168, 0.091, 0.041, iron)
  k.cyl(0.027, 1.539, 0.102, 0.023, 0.023, 2.884, ivory, 6)
  k.rod(0.031, 2.088, 0.102, 0.558, 2.348, 0.096, 0.027, ivory, 6)
  k.rod(0.558, 2.348, 0.096, 0.558, 2.722, 0.083, 0.027, ivory, 6)
  k.rod(0.558, 2.722, 0.083, wing + 0.013, 2.722, 0.083, 0.021, iron, 5)
}

// Both gables run from the front wall to the rear wall. Their inner
// slopes meet the long, lower apron in valleys below the shared ridge.
function crossRoof(k: Kit, l: number) {
  const x = l + wing / 2
  const span = wing / 2 + 0.177,
    y = eaves - ((ridge - eaves) * 0.177) / (wing / 2)
  const f = 0.04,
    b = -rear - 0.176
  for (const s of [-1, 1]) {
    const a = x + span * s
    const z = s === 1 ? f : b,
      v = s === 1 ? b : f
    sheet(
      k,
      [
        [a, y, z],
        [a, y, v],
        [x, ridge, v],
        [x, ridge, z],
      ],
      tile
    )
    k.box(a, y - 0.058, (b + f) / 2, 0.144, 0.168, f - b, '#4a443c')
    for (const depth of [f - 0.003, b + 0.003]) {
      const run = Math.hypot(span, ridge - y)
      k.box(
        (x + a) / 2,
        (y + ridge) / 2 - 0.083,
        depth,
        run,
        0.196,
        0.224,
        ivory,
        0,
        0,
        -s * Math.atan2(ridge - y, span)
      )
      k.rod(x, ridge - 0.021, depth, a, y - 0.021, depth, 0.052, iron, 6)
    }
  }
  k.rod(x, ridge + 0.024, f, x, ridge + 0.024, b, 0.064, '#604b3e', 7)
}

function apron(k: Kit, i: number) {
  const lower = 2.824,
    verge = -0.043
  const span = party - wing
  const left = i === 0 ? wing : party,
    right = left + span
  const topLeft = i === 0 ? wing / 2 : party,
    topRight = i === 0 ? party : end - wing / 2
  // Continue the tile rows through both changes of width at the valleys.
  const tiles = coat('agedClay:#664b39')
  const joint = verge + ((eaves - lower) / (ridge - lower)) * (crest - verge)
  const run = Math.hypot(ridge - lower, crest - verge)
  const split = (run * (joint - verge)) / (crest - verge)
  face(
    k,
    [
      [left, lower, -verge],
      [right, lower, -verge],
      [right, eaves, -joint],
      [left, eaves, -joint],
    ],
    tiles,
    [
      [left, 0],
      [right, 0],
      [right, split],
      [left, split],
    ]
  )
  face(
    k,
    [
      [left, eaves, -joint],
      [right, eaves, -joint],
      [topRight, ridge, -crest],
      [topLeft, ridge, -crest],
    ],
    tiles,
    [
      [left, split],
      [right, split],
      [topRight, run],
      [topLeft, run],
    ]
  )
  const x = i === 0 ? left : right
  k.rod(x, eaves, -joint, i === 0 ? topLeft : topRight, ridge, -crest, 0.049, 'metal:#817870', 7)
  // Returns above the door recess. Below the low roof the same wall
  // continues beside the door to the back of the entrance step.
  const dir = i === 0 ? 1 : -1
  k.at(x, 0, -front, (dir * Math.PI) / 2, () => {
    const a = dir === 1 ? 0 : front - porch,
      b = dir === 1 ? porch - front : 0
    wall(k, a, b, lower, [])
    const low: Vec2 = [dir * (porch - front), lower]
    const turn: Vec2 = [dir * (joint - front), eaves]
    plate(k, [[0, lower], low, turn, [0, eaves]], [], 0, dash)
  })
  k.box((left + right) / 2, lower - 0.067, -0.36, span, 0.143, 0.794, ivory)
  k.box((left + right) / 2, lower - 0.041, -verge + 0.041, span, 0.087, 0.093, iron)
  k.cyl(x + dir * 0.037, 1.371, -0.081, 0.049, 0.049, 2.805, ivory, 7)
  const high = rear + 0.162
  sheet(
    k,
    [
      [right, eaves - 0.159, -high],
      [left, eaves - 0.159, -high],
      [topLeft, ridge, -crest],
      [topRight, ridge, -crest],
    ],
    tile
  )
  k.box((left + right) / 2, eaves - 0.175, -high, span, 0.147, 0.172, iron)
  k.rod(topLeft, ridge + 0.014, -crest, topRight, ridge + 0.014, -crest, 0.065, '#72503d', 7)
}

function cottage(k: Kit, i: number) {
  const first = i === 0
  const l = first ? 0 : end - wing,
    r = l + wing
  const inner = first ? wing : party
  k.at(l, 0, -front, 0, () => {
    gable(k)
    if (!first) meter(k)
  })
  k.at(0, 0, -porch, 0, () => entrance(k, inner, inner + party - wing, i))
  const a: Vec2 = first ? [l, -rear] : [r, -front],
    b: Vec2 = first ? [l, -front] : [r, -rear]
  on(k, a, b, (w) => {
    const x = first ? w - 4.425 : 4.425
    wall(k, 0, w, eaves, [{ ...casement(x, 1.246, 0.955, 1.341), rows: [0.693] }])
    pipe(k, first ? w - 3.654 : 3.654, base, eaves)
    k.box(x, 2.695, 0.023, 1.16, 0.216, 0.104, brick)
    k.cyl(first ? 0.088 : w - 0.088, 2.298, 0.113, 0.044, 0.044, 4.781, ivory, 6)
  })
  // Rear fenestration is inferred from the gables and the 1 m roof data.
  on(k, [r, -rear], [l, -rear], (w) => {
    wall(
      k,
      0,
      w,
      eaves,
      [
        { ...casement(w / 2, 1.191, 1.625, 1.354), cols: [0.512] },
        { ...casement(w / 2, 3.824, 1.196, 1.22), cols: [0.514] },
      ],
      true
    )
  })
  on(k, [inner + party - wing, -rear], [inner, -rear], (w) => {
    wall(k, 0, w, eaves, [{ ...casement(w / 2, 1.437, 1.242, 0.985), cols: [0.52] }])
  })
  crossRoof(k, l)
  apron(k, i)
  chimney(k, [first ? 1.309 : end - 1.309, -2.524], [0.657, 0.931], [5.946, 8.095], stack, {
    pots: 3,
    clay: '#844730',
  })
  if (first) chimney(k, [party, -3.936], [0.961, 0.786], [6.721, 8.308], stack, { pots: 3, clay: '#8a5b3e' })
}
function gardens(k: Kit) {
  const path = 'asphalt:#928771'
  for (const [i, x] of entrances.entries()) {
    const a = x + (i === 0 ? 0.862 : 0.299)
    pave(
      k,
      [court(x - 0.536, porch), court(x + 0.584, porch), court(a + 0.619, -5.319), court(a - 0.493, -5.319)],
      0.008,
      path
    )
  }
  pave(
    k,
    [court(7.972, -5.426), court(18.571, -5.422), court(18.532, -4.357), court(7.765, -4.222)],
    0.013,
    path
  )
  pave(
    k,
    [court(11.746, -0.27), court(17.992, -0.315), court(17.967, -0.073), court(11.717, -0.045)],
    0.009,
    'asphalt:#655849'
  )
  for (const line of pickets)
    along(k, line, 1.437, (w, _, last) => {
      const oak = 'weatheredOak:#786151'
      const post = (x: number) => k.box(x, 0.422, 0, 0.083, 1.006, 0.103, oak)
      post(-w / 2)
      if (last) post(w / 2)
      for (const y of [0.205, 0.613]) k.box(0, y, -0.018, w, 0.08, 0.05, oak)
      const count = Math.round(w / 0.144)
      for (let j = 0; j < count; j++)
        k.box(
          w * ((j + 0.5) / count - 0.5),
          0.389,
          0.016,
          0.083,
          0.86,
          0.056,
          j % 3 ? oak : 'weatheredOak:#9b866c'
        )
    })
  for (const [x, z, size] of [
    [3.819, -2.871, 1.667],
    [3.446, -1.637, 1.522],
    [7.174, -1.93, 1.055],
    [4.236, -3.476, 0.993],
    [7.684, -0.925, 0.684],
    [9.447, -1.237, 0.347],
    [13.445, -0.181, 0.296],
    [17.119, -0.182, 0.251],
  ])
    shrub(k, ...court(x, z), size, '#556734')
}

export default {
  homes: {
    // Both halves use the same ridge level. The original frontages
    // sample the falling ground 15.45 cm apart in height.
    w500946414(k) {
      k.at(origin[0], -0.15453, origin[1], yaw, () => cottage(k, 0))
    },
    w500946415(k) {
      k.at(origin[0], 0, origin[1], yaw, () => cottage(k, 1))
    },
  },
  *paint(k) {
    gardens(k)
    yield
  },
} satisfies Place
