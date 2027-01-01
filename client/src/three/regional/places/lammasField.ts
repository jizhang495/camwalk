import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length } from '../../streetPlan'
import { closeBoards } from '../closeBoards'
import { bin } from '../devonshireParts'
import {
  along as towards,
  door,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  room,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
} from '../gwydirParts'
import { coat, type Point } from '../homeFinish'
import { courtyardHome } from '../lammasCluster'
import type { Place } from '../placePainters'
import { along, boardFence, pave, shrub } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import { at, beds, courts, entrances, projection, rails, screens, type Court } from './plans/lammasField'

// D04 B696. The lower face of the terrace looks at the doors of the
// bungalows along the path to the Driftway. See the 2013 appraisal, p. 10.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf#page=10
const metal = 'metal:#292929',
  gutter = '#373739',
  white = '#e3e0d8',
  asphalt = 'asphalt:#979595'
const leaves = ['#4a3330', '#983a2c', '#e2dad0', '#45635c', '#59423d', '#374a62']

function porch(k: Kit, leaf: Opening, pane: Opening, i: number) {
  door(k, leaf, { paint: leaves[i % leaves.length], frame: gutter, kind: 'plain' })
  lights(k, pane, { parts: 1, frame: gutter, glass: '#c9c2b4' })
  k.at(leaf.x, 0, 0, 0, () => {
    k.box(0, 0.834, -0.102, 0.288, 0.063, 0.027, '#c7bba6')
    k.box(-0.758, 1.962, 0.078, 0.103, 0.313, 0.139, metal)
    k.box(-0.758, 1.968, 0.144, 0.082, 0.25, 0.052, '#e4dbc0')
    // Narrow steel supports, slatted end panels and a shallow canopy.
    const steel = i === 2 ? '#ddd8cc' : metal
    k.box(-0.183, 0.007, 0.321, 1.913, 0.135, 0.654, 'stone:#99968c')
    for (const r of rails) {
      for (const z of [0.049, projection]) {
        const height = 2.337 - z * 0.162
        k.box(-r, height / 2, z, 0.053, height, 0.061, steel)
      }
      for (let j = 0; j < 5; j++) k.box(-r, 0.49, 0.139 + j * 0.093, 0.029, 0.828, 0.031, steel)
      k.box(-r, 0.896, 0.306, 0.062, 0.063, 0.602, steel)
      k.box(-r, 2.274, 0.362, 0.062, 0.08, 0.731, steel, 0.162)
    }
    k.box(-0.831, 0.895, projection, 0.642, 0.063, 0.059, steel)
    for (let j = 0; j < 6; j++) k.box(-0.538 - 0.098 * j, 0.479, projection, 0.038, 0.834, 0.04, steel)
    k.box(-0.18, 2.326, 0.355, 2.15, 0.036, 0.753, '#928d7d', 0.162)
    for (let j = 0; j < 18; j++) k.box(-1.217 + 0.122 * j, 2.354, 0.355, 0.026, 0.025, 0.749, '#aca797', 0.162)
    k.box(-0.181, 2.233, 0.686, 2.133, 0.071, 0.049, steel)
    if (i % 3 !== 2) bin(k, -0.811, 0.316, i === 6 ? '#425947' : '#323834', Math.PI / 2, 0.77)
    if (!i) {
      const timber = '#99774d'
      for (const x of [-1.519, -1.266])
        for (const z of [0.419, 0.676]) k.box(x, 0.221, z, 0.038, 0.456, 0.038, timber)
      k.box(-1.391, 0.463, 0.548, 0.343, 0.047, 0.34, timber)
    }
  })
}

function terrace(k: Kit, site: Feature) {
  onFront(k, site, 2, (s) => {
    const [a, b, c, d] = s.ring
    const bands: Bands = [
      [0.164, coat('gault:#9f7456')],
      [10, coat('gault:#c9a584:#c6b099:.72')],
    ]
    const low = 2.663,
      high = 5.048,
      top = 6.713,
      long = 6.797
    const left = towards(d, a, long),
      right = towards(c, b, long)
    const tile = coat('slate:#686460')
    const crest = ([x, z]: Vec2): Point => [x, top, z]
    const roof = (p: Vec2, q: Vec2, l: Vec2, r: Vec2, y: number) => {
      const end = (v: Vec2, m: Vec2): Point => {
        const [x, z] = towards(v, m, -0.185)
        return [x, y - 0.108, z]
      }
      slope(k, s, [end(p, l), end(q, r), crest(r), crest(l)], tile, y)
      eavesBoard(k, p, q, y, { out: 0.185, drop: 0.108, trim: gutter })
    }
    roof(c, d, right, left, low)
    roof(a, b, left, right, high)
    ridge(k, crest(left), crest(right), '#66615d', 0.106)
    const gable = (p: Vec2, q: Vec2, m: Vec2, first: number, last: number) => {
      const tops: Vec2[] = [
        [0, first],
        [length(p, m), top],
        [length(p, q), last],
      ]
      wall(k, s, p, q, { tops, bands }, () => verge(k, tops, 0.026, gutter))
    }
    gable(d, a, left, low, high)
    gable(b, c, right, high, low)

    const fronts = entrances.map((at) => {
      const x = s.width - at
      return [
        opening(x, 0.967, 0.081, 2.144, 0.161),
        opening(x - 0.752, 0.536, 0.94, 2.144, 0.152),
        opening(x - 2.344, 0.94, 1.145, 2.113, 0.087),
        opening(x - 4.295, 1.713, 0.768, 2.113, 0.087),
      ]
    })
    wall(k, s, c, d, { tops: low, bands, ops: fronts.flat() }, () => {
      fronts.forEach(([leaf, pane, small, pair], i) => {
        porch(k, leaf, pane, i)
        for (const o of [small, pair]) {
          lights(k, o, { frame: white, parts: o === small ? 1 : 2, transom: 1.661, glass: room(i + o.low) })
          sill(k, o, white, 0.039, 0.037, 0.012)
        }
        if (i % 2 === 1) pipe(k, leaf.x - 1.398, 0.044, low - 0.127, 0.088, gutter)
        // Small lights and paired flues break the north-facing slope.
        const climb = (top - low) / long
        const x = leaf.x - 2.604,
          z = -4.413
        k.box(x, low - climb * z + 0.044, z, 0.961, 0.082, 0.698, '#a19e92', Math.atan(climb))
        k.box(x, low - climb * z + 0.091, z + 0.02, 0.827, 0.035, 0.562, '#68747b', Math.atan(climb))
        for (const dx of [0, 0.611]) {
          const y = low + climb * 4.057
          k.cyl(leaf.x + dx, y + 0.177, -4.057, 0.071, 0.071, 0.625, dx ? gutter : '#9d9d98', 6)
          k.cyl(leaf.x + dx, y + 0.47, -4.057, 0.105, 0.102, 0.066, '#626365', 6)
        }
      })
    })

    // The steeper, short return faces the lane. The LiDAR section
    // fixes its eaves. The openings here are estimates.
    const backs = entrances.map((x) => [
      opening(x - 0.214, 0.978, 0.084, 2.163),
      opening(x + 3.007, 2.704, 0.567, 2.163),
      opening(x - 0.161, 1.374, 3.234, 4.436),
      opening(x + 3.466, 1.876, 3.196, 4.436),
    ])
    wall(k, s, a, b, { tops: high, bands, ops: backs.flat() }, () => {
      backs.forEach(([leaf, ...windows], i) => {
        door(k, leaf, { frame: white, paint: leaves[i % leaves.length], kind: 'glazed', glass: room(i) })
        for (const o of windows) {
          lights(k, o, { frame: white, parts: o.w > 2 ? 3 : 2, transom: o.top - 0.348, glass: room(i + o.low) })
          sill(k, o, '#bbb4a1', 0.056, 0.054)
        }
        pipe(k, leaf.x + 0.848, 0.067, high - 0.165)
      })
    })
  })
}

// The first panel of each enclosure is a private garden gate. The
// horizontal slats above the red boards are visible inside No. 18.
function fence(k: Kit, { east, number: n, fence: line }: Court) {
  const [a, b, end] = line
  const red = n === 18 || n === 16
  const wood = red ? ['#873f34', '#8f4232', '#904237'] : ['#8c755e', '#91755a', '#968365']
  const gate = towards(a, b, 1.112)
  closeBoards(k, [gate, ...line.slice(1)], 1.772, wood)
  along(k, [a, gate], 2, (w) => {
    const paint = red ? '#973729' : n % 3 === 0 ? '#485749' : '#6a5948'
    for (let i = 0; i < 7; i++) k.box((i - 3) * (w / 7), 0.934, 0, w / 7 - 0.006, 1.746, 0.041, paint)
    for (const z of [-0.031, 0.031]) {
      for (const y of [0.282, 1.474]) k.box(0.376, y, z, 0.37, 0.047, 0.029, metal)
      k.box(-0.437, 1.047, z, 0.158, 0.055, 0.059, metal)
    }
    k.box(-w / 2, 0.898, 0, 0.073, 1.866, 0.082, wood[0])
  })
  if (red)
    along(k, [gate, ...line.slice(1)], 5.7, (w) => {
      for (let i = 0; i < 11; i++)
        k.box(0, 0.903 + i * 0.082, -0.074, w, 0.054, 0.034, i % 3 ? '#93744d' : '#a88b65')
    })

  if (end || n % 2 === 0) {
    const inward = east ? -1 : 1
    const hedge: Vec2[] = [towards(gate, b, 0.55), b].map(([x, z]) => [x + inward * 0.514, z - 0.526])
    if (end) hedge.push([end[0] - inward * 0.418, end[1] - 0.493])
    thicket(k, hedge, 0.629, (red ? 2.022 : 1.571) + (n % 4) * 0.088, {
      core: ['#526b39', '#607440'],
      tints: ['#658a47', '#7e994e', '#8a9956'],
      size: 0.204,
      rough: 0.135,
      sprays: 21,
    })
  }
}

function plant(k: Kit, [x, z]: Vec2, w: number, h: number, tint: string) {
  rigid(k, k.ground(x, z), () =>
    leafyShrub(k, [x, -0.013, z], w, h, foliage(tint), {
      seed: x + z * 3,
      size: Math.min(w * 0.49, 0.223),
      cards: 69,
    })
  )
}

// Soil and fallen leaves collect along the strip below the windows.
function edge(k: Kit, s: number, i: number) {
  const a = s + 1.603,
    b = Math.min(s + 6.183, 71.687)
  pave(k, [at(a, -0.011), at(b, -0.018), at(b, -0.318), at(a, -0.264)], 0.006, 'soil:#685044')
  const rand = rng(174752232 + i)
  const colours = ['#a07145', '#734235', '#b88c56', '#846c42']
  terrain(k, () => {
    for (let j = 0; j < 89; j++) {
      const [x, z] = at(a + rand(b - a), -0.079 - rand() ** 2 * 0.522)
      const r = 0.015 + rand(0.028),
        v = rand(0.06) - 0.03
      k.tri([x - r, 0.012, z], [x + v, 0.017, z + r], [x + r, 0.012, z], colours[j % 4])
    }
  })
  for (let j = 0; j < (i % 4) * 2; j++)
    plant(
      k,
      at(a + 0.31 + rand(3.74), -0.168),
      0.231 + rand(0.215),
      0.13 + rand(0.172),
      j % 2 ? '#627334' : '#6e7a53'
    )
  if (i === 0 || i === 4) plant(k, at(b - 0.273, -0.246), 0.49, 1.093, i === 0 ? '#995437' : '#636d3a')
}

function garden(k: Kit) {
  // Patio slabs, silvery foliage and an espalier between the windows.
  // The planted edges of this private garden also show above its gate.
  const p = (x: number, z: number): Vec2 => [-417.8 + x + z * 0.037, 896.9 + z - x * 0.037]
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 4; j++) {
      const x = 2.412 + i * 0.596,
        z = 0.018 + j * 0.527
      pave(
        k,
        [p(x, z), p(x + 0.58, z), p(x + 0.58, z + 0.516), p(x, z + 0.516)],
        0.063,
        (i + j) % 3 ? 'stone:#b5a689' : 'stone:#a3957a'
      )
    }
  for (const [x, z, w, h] of [
    [0.735, 0.561, 0.875, 0.171],
    [1.423, 0.447, 0.692, 0.26],
    [1.3, 1.014, 0.712, 0.23],
    [1.625, 1.462, 0.583, 0.197],
    [1.801, 1.903, 0.652, 0.179],
  ])
    plant(k, p(x, z), w, h, '#7f9949')
  for (const [x, z, w, h] of [
    [1.789, 1.207, 0.583, 0.476],
    [2.095, 1.192, 0.603, 0.648],
    [2.057, 1.573, 0.679, 0.539],
    [2.274, 1.845, 0.477, 0.334],
    [4.58, 2.419, 0.592, 0.435],
  ])
    plant(k, p(x, z), w, h, '#b5bdaa')
  for (let j = 0; j < 6; j++) plant(k, p(4.905, 2.138 + j * 0.404), 0.54, 0.244, j % 2 ? '#79905b' : '#7f9949')
  shrub(k, ...p(5.014, 3.294), 0.771, '#627c37')
  shrub(k, ...p(5.177, 2.52), 0.658, '#6a8b47')
  plant(k, p(4.633, 4.282), 1.196, 1.68, '#658c36')
  terrain(k, () => {
    for (const [x, z, h] of [
      [4.78, 3.26, 0.56],
      [4.821, 3.421, 0.432],
      [4.918, 3.328, 0.648],
    ]) {
      const [u, v] = p(x, z)
      k.rod(u + 0.057, 0.065, v + 0.043, u, h, v, 0.009, '#667036', 4)
      k.cyl(u, h, v, 0.041, 0.028, 0.057, '#aa353a', 5)
    }
  })
  // The neighbouring court of No. 17 has a timber chest below its light.
  pave(
    k,
    [
      [-417.94, 886.518],
      [-412.818, 886.331],
      [-412.741, 888.588],
      [-417.849, 888.762],
    ],
    0.047,
    'stone:#a8997f'
  )
  rigid(k, k.ground(-416.74, 886.855), () => {
    k.at(-416.74, 0, 886.855, 0.037, () => {
      k.box(0, 0.414, 0, 0.978, 0.704, 0.572, '#8c7353')
      for (let j = 0; j < 5; j++) k.box(0, 0.154 + j * 0.136, 0.303, 0.978, 0.126, 0.039, '#b79e76')
      k.box(0, 0.794, 0, 1.012, 0.059, 0.664, '#c6b292')
    })
  })
}

const homes: NonNullable<Place['homes']> = { w174752232: terrace }
for (const court of courts) homes[court.id] = (k, site) => courtyardHome(k, site, court)

export default {
  homes,
  ribbon(k, _f, _index, section) {
    const w = section.half + 0.102
    strip(k, section, -w, w, asphalt, -0.009)
  },
  *paint(k) {
    // Unmapped approaches to the doors. End the paving behind the
    // northernmost entrance and keep the pedestrian route continuous.
    const paths: Vec2[][] = [
      [
        [-464.956, 905.791],
        [-463.321, 905.68],
        [-463.704, 893.201],
        [-465.218, 893.271],
      ],
      [
        [-443.078, 905.015],
        [-440.746, 904.921],
        [-442.155, 872.483],
        [-444.073, 872.55],
      ],
      [
        [-420.287, 904.261],
        [-417.554, 904.222],
        [-418.663, 871.576],
        [-421.645, 871.723],
      ],
      [
        [-397.452, 903.456],
        [-395.821, 903.419],
        [-396.847, 870.734],
        [-398.43, 870.811],
      ],
      [at(0, -0.011), at(71.86, -0.011), at(71.86, -1.453), at(0, -1.181)],
    ]
    for (const path of paths) pave(k, path, -0.016, asphalt)
    yield
    for (const [i, s] of entrances.entries()) {
      edge(k, s, i)
      yield
    }
    for (const court of courts) {
      fence(k, court)
      yield
    }
    garden(k)
    yield
    thicket(k, beds[0], 0.859, 1.754, { core: ['#789449', '#81a246'], size: 0.264, sprays: 22 })
    thicket(k, beds[1], 0.819, 1.222, { core: ['#627340', '#748243'], size: 0.251, sprays: 19 })
    yield
    for (const screen of screens) {
      boardFence(k, screen, 1.31, '#765c45')
      yield
    }
    for (const [x, u, high] of [
      [1.441, 6.922, 1.115],
      [8.03, 18.754, 1.542],
      [24.426, 34.25, 1.63],
      [36.79, 42.377, 1.788],
      [48.035, 55.18, 1.897],
      [56.434, 62.739, 1.589],
      [64.646, 69.881, 1.749],
    ]) {
      thicket(k, [at(x, 16.49), at(u, 16.499)], 0.771, high, { size: 0.265, sprays: 19 })
      for (const f of [0.21, 0.29, 0.36, 0.413])
        plant(k, at(x + (u - x) * f, 17.357), 0.583, 0.197 + 0.273 * f, '#70834c')
      yield
    }
  },
} satisfies Place
