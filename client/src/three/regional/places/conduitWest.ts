import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { panel } from '../../wallPanel'
import { broadTree } from '../castleEndTrees'
import { side, type Plan, type Side } from '../conduitShell'
import type { Place } from '../placePainters'
import { garageDoor, glazed, hedge, houseDoor, pave, pitched, sheet, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import plan from './plans/conduitWest'

// The three listed houses on the west side, identified by their footprints
// and the listed positions. No map pins or way through the Wilderness.
// Cambridge City Council, Conduit Head Road appraisal, January 2024 pp 12–13, 23
// https://www.greatercambridgeplanning.org/media/hrvfkgtz/conduit-head-road-conservation-area-appraisal.pdf
// Mapped edges at b4224293. Heights from the EA 1 m composite (2022), treating
// the upper ranges at Willow House and Shawms as rooftop rooms. Bay spacing,
// frames, colours, hidden elevations and exact changes in level are estimates.

const render = 'plaster:#f5f2e9'
const steel = 'metal:#41494b'
const felt = 'matte:#646765'

function frame(k: Kit, b: Feature, edge: number, draw: () => void) {
  const a = b.points[edge]
  k.at(a[0], 0, a[1], yawOf(a, b.points[(edge + 1) % b.points.length]), draw)
}

function range(k: Kit, p: Plan, h: number, finish = render, base = -0.65) {
  const [a, b, c, d] = p
  k.box((a + b) / 2, (base + h) / 2, (c + d) / 2, b - a, h - base, d - c, finish)
  k.box((a + b) / 2, h + 0.02, (c + d) / 2, b - a + 0.04, 0.04, d - c + 0.04, felt)
  for (const edge of ['front', 'back', 'right', 'left'] as const)
    side(k, p, edge, (w) => k.box(0, h + 0.08, -0.06, w, 0.2, 0.15, finish))
}

function lights(k: Kit, at: number, y: number, width: number, h = 1.5, n = 3, paint = steel) {
  glazed(k, at, y, width, h, { frame: paint, lights: n, sill: 'stone:#dbdacd' })
}

// Salix, 1934 and 1936. South windows turn both outside corners. The
// east door is tucked in the angle below a quarter-circle cantilever.
// https://capturingcambridge.org/madingley-road/conduit-head-road/salix-brandon-house-conduit-head-road/
function salix(k: Kit, b: Feature) {
  frame(k, b, 1, () => {
    const main: Plan = [-5.8, 0, -9.2, 2.15],
      east: Plan = [0, 14.6, -5.1, 0],
      hall: Plan = [-0.6, 4.3, -11.8, -5.1]
    range(k, main, 5.75)
    range(k, hall, 5.69)
    range(k, east, 2.9)
    side(k, main, 'front', () => {
      for (const y of [0.89, 3.65]) {
        lights(k, -1.63, y, 1.94)
        lights(k, 1.47, y, 2.77)
      }
      k.box(0, 0.83, 0.05, 5.8, 0.11, 0.15, render)
    })
    side(k, main, 'left', () => {
      lights(k, -2.7, 0.9, 3.7)
      for (const x of [-3.2, 0.4, 3.7]) lights(k, x, 3.65, 1.9)
    })
    side(k, main, 'right', () => {
      for (const y of [0.89, 3.65]) lights(k, -4.6, y, 2.05)
      lights(k, -1.2, 3.02, 1.45, 2.17, 2)
      k.box(-1.35, 5.34, 1.42, 3.7, 0.15, 2.84, render)
    })
    side(k, main, 'back', () => lights(k, 0, 3.6, 2.65))
    side(k, east, 'front', (w) => {
      for (let i = 0; i < 5; i++) lights(k, -w / 2 + 1.55 + i * 2.96, 0.89, 2.35)
      k.box(0, 0.83, 0.05, w, 0.11, 0.16, render)
      k.box(0, 3.86, -0.2, w, 0.06, 0.06, steel)
      for (let i = 0; i <= 10; i++)
        k.box(-w / 2 + 0.04 + (i * (w - 0.08)) / 10, 3.43, -0.2, 0.04, 0.87, 0.04, steel)
    })
    side(k, east, 'right', () => lights(k, -1.45, 0.89, 2.08))
    side(k, east, 'back', () => {
      for (const x of [-5.4, -2.1, 1.2]) lights(k, x, 1.24, 1.65, 1, 2)
    })
    side(k, hall, 'right', () => {
      lights(k, -2.38, 0.05, 1.46, 2.23, 2)
      garageDoor(k, 1.06, 0, 3.67, '#707777')
      lights(k, 0.76, 3.68, 3.8)
      for (let i = 0; i < 9; i++) {
        const tip = (j: number, y: number): [number, number, number] => [
          -3.35 + 2.22 * Math.cos((j * Math.PI) / 18),
          y,
          2.22 * Math.sin((j * Math.PI) / 18),
        ]
        sheet(k, [[-3.35, 2.57, 0], tip(i + 1, 2.57), tip(i, 2.57)], felt)
        sheet(k, [[-3.35, 2.43, 0], tip(i, 2.43), tip(i + 1, 2.43)], render)
        sheet(k, [tip(i + 1, 2.43), tip(i, 2.43), tip(i, 2.57), tip(i + 1, 2.57)], render)
      }
    })
    side(k, hall, 'back', () => {
      lights(k, 0, 3.57, 2.87)
      lights(k, -0.9, 1.24, 1.2, 1, 2)
    })
  })
}

// Willow House, 1932. The raised bedroom and balcony face the garden.
// https://historicengland.org.uk/listing/the-list/list-entry/1331936
// North court and garage, Smb1001, 12 March 2022, CC BY-SA 4.0
// https://commons.wikimedia.org/wiki/File:Willow_House,_Conduit_Head_Road,_Cambridge.jpg
// Scale from the 16.3 m range. Roof setback, paving limits and planting estimated.
const white = 'render:#fffdec'
const black = 'enamel:#202224'

function willowCourt(k: Kit) {
  if (k.scope !== 'district') return
  // The square concrete slabs run parallel to the house, with a turning
  // area outside the garage. Four full repeats across the wider left bay.
  terrain(k, () => {
    const slabs = 'pavement:#e1d3b8'
    sheet(
      k,
      [
        [-6.96, 0, 0],
        [-6.96, 0, 5],
        [0, 0, 5],
        [0, 0, 0],
      ],
      slabs
    )
    sheet(
      k,
      [
        [0, 0, 0],
        [0, 0, 11.45],
        [2.82, 0, 11.45],
        [5.9, 0, 4.9],
        [5.9, 0, 0],
      ],
      slabs
    )
  })
  // The gravel flares to the near edge of w4195877. Keep the lane itself
  // and its opposite verge in conduitNorth.
  const grass = 'grass:#709e27'
  const left: Vec2[] = [
    [0, 11.45],
    [-0.69, 12.57],
    [-1.85, 13.39],
    [-4, 14.3],
  ]
  const right: Vec2[] = [
    [2.82, 11.45],
    [3.31, 12.83],
    [3.58, 14.33],
    [4.9, 17.2],
  ]
  pave(k, [...left, ...right.slice().reverse()], 0, 'aggregate:#79654d')
  pave(k, [[-7, 5], [0, 5], ...left, [-7, 13.3]], -0.009, grass)
  pave(k, [[8.4, 4.9], [5.9, 4.9], ...right, [7.4, 15]], -0.009, grass)
  pave(
    k,
    [
      [5.9, 4.9],
      [8.4, 4.9],
      [6.7, 11.18],
      [5.6, 11.59],
      [2.82, 11.45],
    ],
    0,
    'aggregate:#998266'
  )

  // The lettering sits towards the drive end of the low rendered return.
  rigid(k, k.ground(4.27, 11.45), () => {
    const wall = 'render:#d9dabd'
    k.box(4.27, 0.41, 11.35, 2.9, 1.17, 0.2, wall)
    k.box(5.61, 0.4, 10.34, 0.22, 1.19, 1.82, wall)
    k.sign(3.91, 0.685, 11.464, 1.79, 0.205, 'WILLOW   HOUSE', 'transparent', '#35332c', 0, {
      font: 'Arial,sans-serif',
      weight: 700,
      tracking: 0.06,
      height: 0.88,
      raised: true,
      border: false,
    })
  })
  hedge(
    k,
    [
      [-3.7, 5.4],
      [-0.32, 5.4],
      [-0.32, 11.3],
    ],
    1.22,
    0.74,
    '#8d9f58'
  )
  pave(
    k,
    [
      [-7, 5],
      [-0.4, 5],
      [-0.4, 11.21],
      [-3.28, 10.92],
      [-6.65, 11.6],
    ],
    0,
    'grass:#645026'
  )
  const planting = [
    [-5.48, 6, 2.45, 3.6],
    [-3.4, 8.7, 1.5, 1.21],
    [-1.47, 9.5, 1.46, 1.08],
    [-0.86, 10.65, 0.97, 1.16],
    [7.3, 8, 2.3, 2.45],
  ]
  for (const [x, z, w, h] of planting)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.04, z], w, h, foliage(h > 2 ? '#5f7947' : '#849448'), { seed: z, cards: 80 })
    )
  for (let i = 0; i < 28; i++) {
    const x = -6.6 + i * 0.22,
      z = 10.55 + Math.sin(2 * i) * 0.45,
      h = 0.33 + 0.19 * Math.cos(i * 2.4)
    rigid(k, k.ground(x, z), () => clump(k, [x, -0.04, z], h, 0.73, '#93bc5f', { seed: i, cards: 6 }))
  }
  for (const x of [-5.48, -5.11, -4.8])
    rigid(k, k.ground(x, 13.66), () => clump(k, [x, -0.03, 13.66], 1.08, 0.99, '#9cba63', { seed: x }))
  // Fork the trunks and concentrate sprays at the tips. The garden trees
  // are in leaf in the walk, with the left crown open above the casements.
  broadTree(k, {
    at: [-3.2, 6.35],
    h: 9.3,
    clear: 1.92,
    r: 2.95,
    girth: 0.128,
    tints: ['#8da064', '#bbbf75'],
    bark: '#796049',
    stems: 2,
    limbs: 11,
    lean: [0.68, 0.33],
    weep: 0.14,
    tight: 0.52,
    sprays: 12,
    size: 0.6,
  })
  broadTree(k, {
    at: [7.55, 9.5],
    h: 7.85,
    clear: 0.68,
    r: 4.45,
    girth: 0.124,
    tints: ['#b4c092', '#9aae68', '#dfd19e'],
    bark: '#574739',
    stems: 3,
    limbs: 12,
    lean: [-1.65, 0.22],
    weep: 0.5,
    tight: 0.58,
    sprays: 24,
    size: 0.81,
  })
}

function willowEntrance(k: Kit) {
  // Tall, closely spaced steel casements with a full-width fanlight.
  for (const x of [-4.84, -2.53, -0.21, 2.11, 4.46]) {
    glazed(k, x, 3.27, 0.72, 1.52, {
      frame: black,
      glass: 'glass:#737b78',
      lights: 1,
      transom: 0.75,
      sill: '',
    })
    k.box(x, 3.84, 0.034, 0.042, 1.11, 0.06, black)
    k.box(x, 3.25, 0.04, 0.78, 0.04, 0.12, black)
  }
  for (const [x, w, n] of [
    [-4.28, 2.05, 4],
    [-1, 4.02, 7],
    [3.6, 0.57, 1],
    [5.01, 1.72, 3],
  ])
    glazed(k, x, 1.37, w, 0.85, { frame: black, glass: 'glass:#788788', lights: n, sill: '' })
  for (const x of [-5.4, 5.84]) {
    k.rod(x, 0.1, 0.09, x, 6.11, 0.09, 0.049, white, 7)
    for (const y of [0.46, 2.81, 4.43, 5.4]) k.box(x, y, 0.08, 0.13, 0.042, 0.14, '#dfddd2')
  }

  // The central black band carries the lock. Frosted panels above and below.
  k.box(2.19, 1.37, 0.17, 2.12, 3.16, 0.34, white)
  k.box(2.19, 2.89, 0.22, 2.26, 0.085, 0.52, white)
  k.box(2.19, 2.61, 0.98, 1.74, 0.13, 1.36, 'metal:#686c70')
  k.box(2.19, 1.31, 0.36, 0.81, 1.91, 0.065, black)
  for (const y of [0.58, 0.95, 1.65, 2.01]) k.box(2.19, y, 0.4, 0.68, 0.316, 0.025, 'enamel:#899594')
  k.box(2.47, 1.29, 0.44, 0.046, 0.17, 0.055, 'metal:#b2b4ad')
  k.box(2.86, 1.33, 0.362, 0.12, 0.37, 0.048, 'metal:#96988d')
  for (let i = 0; i < 3; i++) {
    const rise = i * 0.132
    k.box(
      2.19,
      0.035 + rise / 2,
      1.08 - i * 0.16,
      2.83 - i * 0.22,
      0.22 + rise,
      1.49 - i * 0.32,
      'honedStone:#93897c'
    )
  }
  willowCourt(k)
}

function willow(k: Kit, b: Feature) {
  frame(k, b, 1, () => {
    const house: Plan = [0, 16.35, -6.12, 0],
      garage: Plan = [-2.7, 2.3, -11, -6.12],
      addition: Plan = [-5.6, 0, -6.5, -2.1],
      upper: Plan = [3.32, 8.2, -2.48, 0]
    range(k, house, 5.91, white)
    range(k, addition, 2.93, white)
    range(k, garage, 2.52, white)
    range(k, upper, 7.92, white, 5.93)
    side(k, house, 'front', () => {
      for (const x of [-6.09, 2, 6.08]) {
        lights(k, x, 0.77, 3.58, 1.72, 4)
        lights(k, x, 3.93, 3.5, 1.17, 4)
      }
      lights(k, -2, 0.06, 3.43, 2.47, 4)
      lights(k, -2, 3.49, 3.45, 0.65, 5)
      lights(k, -2, 4.83, 3.57, 2.39, 4)
      k.box(-2, 4.64, 0.71, 4.07, 0.2, 1.48, white)
      k.box(-2, 5.08, 1.39, 4.07, 0.8, 0.13, white)
      for (const x of [-3.98, -0.02]) k.box(x, 5.08, 0.7, 0.11, 0.8, 1.4, white)
    })
    side(k, house, 'back', () => willowEntrance(k))
    side(k, garage, 'back', () => {
      glazed(k, -0.15, 1.34, 1.7, 0.78, { frame: black, glass: 'glass:#71817e', lights: 3, sill: '' })
    })
    side(k, garage, 'right', () => {
      glazed(k, -1.58, 1.37, 1.7, 0.85, { frame: black, glass: 'glass:#788788', lights: 2, sill: '' })
      k.box(0.94, 1.04, 0.022, 2.39, 2.08, 0.048, black)
      for (const x of [0.38, 1.5]) {
        k.box(x, 1.49, 0.05, 1.07, 1.03, 0.035, 'enamel:#aabebd')
        k.box(x, 0.48, 0.05, 1.07, 0.77, 0.035, 'enamel:#b8c9c6')
        k.box(x, 0.78, 0.072, 1.07, 0.042, 0.026, black)
      }
      k.rod(-0.52, 0.02, 0.085, -0.52, 2.7, 0.085, 0.055, white, 7)
    })
    side(k, house, 'right', () => {
      lights(k, 0, 0.9, 3.43)
      lights(k, 0, 3.74, 3.25)
    })
    side(k, house, 'left', () => lights(k, 0, 3.73, 3.45))
    side(k, addition, 'front', () => lights(k, 0, 0.7, 4.36, 1.65, 5))
    side(k, addition, 'left', () => lights(k, 0, 1.1, 2.23, 1.33))
    side(k, upper, 'right', () => {
      lights(k, 0, 6.12, 1.46, 1.67, 2)
      k.box(0, 7.98, 1.68, 2.46, 0.17, 3.39, white)
      // The pale screen continues across the road end of the sun terrace.
      k.box(1.13, 6.93, 1.68, 0.22, 1.99, 3.36, white)
    })
  })
}

// Shawms, 1938. East end and return along the drive, Smb1001, 12 March 2022, CC BY-SA 4.0.
// https://commons.wikimedia.org/wiki/File:Shawms,_Conduit_Head_Road,_Cambridge.jpg
// https://historicengland.org.uk/listing/the-list/list-entry/1268363
// About 36 laps up the 5.7 m wall. V follows the grain along each board.
// Leave the dark backing visible at the staggered joints and under each lip.
function weatherboards(k: Kit, width: number) {
  const random = rng(Math.round(width * 100))
  const shades = ['#716a60', '#5c5855', '#837d73', '#69655f', '#77726b', '#514f4d']
  const half = width / 2
  for (let row = -1; row < 36; row++) {
    const bottom = row * 0.158,
      top = bottom + 0.148
    let left = -half
    while (left < half) {
      const joint = left + (left === -half ? 1.2 : 3.75) + random(3.95)
      const end = joint > half - 1 ? half : joint
      const right = end - 0.008
      const lip = 0.032 + random(0.013),
        shade = 0.16 + random(0.27)
      const a: P3 = [left, bottom, lip],
        b: P3 = [right, bottom, lip],
        c: P3 = [right, top, 0.019],
        d: P3 = [left, top, 0.019]
      const finish = 'weatheredOak:' + shades[Math.floor(random(shades.length))]
      const u = random(1.28),
        v = random(1.92),
        v1 = v + right - left
      k.tri(
        a,
        b,
        c,
        finish,
        [
          [u, v],
          [u, v1],
          [u + 0.15, v1],
        ],
        [1.12, 1.18, shade]
      )
      k.tri(
        a,
        c,
        d,
        finish,
        [
          [u, v],
          [u + 0.15, v1],
          [u + 0.15, v],
        ],
        [1.12, shade, shade * 0.83]
      )
      // On looking up, the lower edge projects beyond the head of the
      // preceding board. Close the underside so that each lap casts a line.
      const under: P3 = [left, bottom - 0.01, 0.019]
      k.tri(a, under, b, '#33302f')
      k.tri(b, under, [right, bottom - 0.01, 0.019], '#33302f')
      left = end
    }
  }
  k.box(0, 5.718, 0.016, width + 0.1, 0.074, 0.106, '#a39c8f')
  for (const s of [-1, 1]) k.box(s * (half - 0.064), 2.77, 0.036, 0.15, 5.82, 0.052, '#908477')
}

// The two sliding lights and their narrow Venetian blinds sit close to the
// north corner. Width and sill height scaled from the short end of the house.
function shawmsSlider(k: Kit, paint: string) {
  const x = 2.375
  k.box(x, 3.46, 0.016, 1.86, 1.08, 0.032, '#343d40')
  for (let i = 0; i < 32; i++) panel(k, x, 3.006 + i * 0.029, 0.04, 1.77, 0.012, '#9ea7a1')
  panel(k, x, 3.46, 0.048, 1.77, 0.96, 'plateGlass:#92a8b0')
  for (const u of [-0.895, 0, 0.895]) k.box(x + u, 3.46, 0.05, 0.074, 1.08, 0.1, paint)
  for (const y of [2.95, 3.97]) k.box(x, y, 0.052, 1.86, 0.07, 0.112, paint)
  k.box(x - 0.45, 3.01, 0.08, 0.86, 0.044, 0.057, paint)
  k.box(x, 4.02, 0.056, 1.93, 0.028, 0.136, '#cdcac2')
}

// Upright fans at the crown give way to lower fronds bending down at the
// split tips. The sizes and spread are estimates from the drive photograph.
function fanPalm(k: Kit, x: number, z: number, height: number) {
  const random = rng(Math.round(-x * 100))
  k.cyl(x, height / 2 - 0.05, z, 0.083, 0.124, height + 0.12, '#766046', 7)
  for (let i = 0; i < 22; i++) {
    const turn = x + i * 2.4,
      c = Math.cos(turn),
      s = Math.sin(turn),
      lift = 1.31 - i * 0.088 + random(0.12),
      reach = Math.cos(lift),
      rise = Math.sin(lift)
    const at = (out: number, up: number, across: number): P3 => [
      x + c * out - s * across,
      height + up - i * 0.012,
      z + s * out + c * across,
    ]
    const stem = 0.49 + random(0.23),
      root = at(stem * reach, stem * rise, 0)
    k.tri(at(0, 0, -0.022), at(0, 0, 0.022), root, '#788351')
    const size = 0.56 + random(0.19)
    const ray = (angle: number, length: number, droop: number) => {
      const forward = stem + length * Math.cos(angle)
      return at(forward * reach, forward * rise - droop, length * Math.sin(angle))
    }
    for (let j = -5; j <= 5; j++) {
      const a = j * 0.2,
        l = ray(a - 0.095, size * 0.48, 0.014),
        r = ray(a + 0.095, size * 0.48, 0.014)
      const tip = ray(a, size * (0.94 + random(0.12)), 0.05 + random(0.1) + i * 0.008)
      const tint = j % 2 ? '#647d47' : '#7b9457'
      k.tri(root, r, l, tint, undefined, [0.48, 0.94, 0.79])
      k.tri(l, r, tip, tint, undefined, [0.79, 0.94, 1.19])
    }
  }
}

// The hedge hides much of the lower window. Its line is set back from the
// mapped drive. Use the garden's summer foliage in place of the dry March leaves.
function* shawmsGarden(k: Kit) {
  const [, line, depth, h] = plan.walls[0]
  thicket(k, line, depth, h, {
    core: ['#ad9f68', '#9eaa65', '#b5a864'],
    tints: ['#e8bf89', '#d0d595', '#a4b478', '#eacb93'],
    rough: 0.038,
    sprays: 46,
    size: 0.35,
  })
  yield
  for (const [x, z, height] of [
    [-1951.1, -1314.99, 2.03],
    [-1953.3, -1316.8, 2.4],
  ]) {
    rigid(k, k.ground(x, z), () => {
      fanPalm(k, x, z, height)
      leafyShrub(k, [x, -0.04, z], 1.51, 1.65, foliage('#748751'), { seed: x, cards: 84 })
    })
    yield
  }
  rigid(k, k.ground(-1952.2, -1315.8), () =>
    leafyShrub(k, [-1952.2, -0.04, -1315.8], 1.83, 2.28, foliage('#62784d'), { seed: 3, cards: 123 })
  )
}

function shawms(k: Kit, b: Feature) {
  frame(k, b, 3, () => {
    const timber = 'matte:#393636',
      frame = '#f2f3ed'
    const p: Plan = [0, 18.3, -7.35, 0]
    range(k, p, 5.57, timber)
    function wall(edge: Side, openings: () => void) {
      side(k, p, edge, (w) => {
        weatherboards(k, w)
        k.at(0, 0, 0.026, 0, openings)
      })
    }
    wall('front', () => {
      for (let i = -2; i <= 2; i++) {
        lights(k, i * 3.56, 3.18, 3.54, 1.78, 4, frame)
        lights(k, i * 3.56, 0.56, i < 0 ? 2.85 : 3.52, 1.7, i < 0 ? 3 : 4, frame)
      }
    })
    wall('back', () => {
      for (const x of [-5.04, -0.08, 4.88])
        glazed(k, x, 2.57, 4.94, 1.22, { frame, lights: 5, glass: 'glass:#92a5a7', sill: '' })
      for (const x of [-6.7, -2.3, 5.77]) lights(k, x, 0.68, 4.35, 1.54, 4, frame)
      lights(k, 1.73, 0.04, 2.09, 2.15, 2, frame)
      k.box(1.73, 2.43, 0.82, 3.1, 0.13, 1.71, frame)
      for (const x of [0.38, 3.08]) k.box(x, 1, 1.44, 0.07, 2.81, 0.07, steel)
    })
    wall('left', () => lights(k, 1.4, 3.19, 2.17, 1.75, 2, frame))
    wall('right', () => {
      lights(k, 0.8, 0.64, 3.31, 1.72, 3, frame)
      shawmsSlider(k, frame)
    })
    const top: Plan = [6.46, 12.14, -5.35, -2.14]
    range(k, top, 8.02, timber, 5.6)
    k.box(6, 6.69, -4.11, 0.93, 3.93, 0.86, 'stone:#959283')
    // At the east end of the bowed roof room, first returns reach 8.2 m
    // over a 5.8 m last return. Estimate the open frame from its silhouette.
    for (const z of [-5.86, -4.4]) k.box(13.8, 6.89, z, 0.074, 2.62, 0.082, frame)
    k.box(12.17, 7.88, -5.13, 0.1, 0.1, 1.52, frame)
    for (const y of [7.82, 8.03]) k.box(13.8, y, -5.13, 0.08, 0.14, 1.46, frame)
    for (const z of [-5.86, -5.37, -4.88, -4.4]) k.box(12.98, 7.88, z, 1.68, 0.078, 0.062, frame)
    side(k, top, 'front', () => {
      for (let i = -2; i <= 2; i++) {
        const z = 0.56 - 0.097 * i * i
        k.at(i * 1.13, 0, z, Math.atan(0.172 * i), () => {
          lights(k, 0, 5.86, 1.18, 2.04, 1, frame)
          k.box(0, 7.99, -0.43, 1.24, 0.16, 0.94, felt)
          k.box(0, 5.74, -0.43, 1.24, 0.23, 0.94, timber)
        })
      }
    })
  })
}

// Unidentified neighbours. Roof direction, brick, doors facing the drive
// and lane respectively, and all joinery inferred from plan and local scale.
function drive(k: Kit, b: Feature) {
  frame(k, b, 7, () => {
    const wall = 'brick:#a67858'
    k.box(7.45, 2.5, -3.16, 14.9, 6.4, 6.32, wall)
    k.at(7.45, 0, -3.16, 0, () =>
      pitched(k, { w: 7.45, d: 3.16, eaves: 5.7, ridge: 7.1, finish: 'slate:#676368', wall })
    )
    for (const x of [2.29, 7.45, 12.61]) {
      lights(k, x, 0.56, 3.54, 1.86, 4)
      lights(k, x, 3.57, 2.79)
    }
    for (const s of [-1, 1])
      k.at(7.45 + s * 7.45, 0, -3.16, (s * Math.PI) / 2, () => {
        lights(k, -0.9, 3.7, 1.67, 1.21, 2)
        lights(k, 1.24, 0.89, 1.94, 1.47, 2)
      })
    k.at(7.45, 0, -6.32, Math.PI, () => {
      for (const x of [-4.58, 4.58]) for (const y of [0.94, 3.58]) lights(k, x, y, 2.61)
      range(k, [-2.1, 2.1, 0, 2.2], 5.36, 'plaster:#dbd6bf')
      k.at(0, 0, 2.2, 0, () => {
        houseDoor(k, -0.71, 0, '#285858')
        lights(k, 0.68, 0.36, 1.06, 1.69, 1)
        lights(k, 0, 3.54, 2.14, 1.28, 2)
      })
    })
  })
}
function lane(k: Kit, b: Feature) {
  frame(k, b, 1, () => {
    const wall = 'stock:#c6b485'
    k.box(8.54, 2.3, -4.62, 17.08, 5.8, 9.24, wall)
    k.at(8.54, 0, -4.62, 0, () =>
      pitched(k, { w: 8.54, d: 4.62, eaves: 5.2, ridge: 6.1, finish: 'metal:#64695f', wall })
    )
    garageDoor(k, 2.6, 0, 4.22, '#715344')
    houseDoor(k, 7.24, 0, '#333939')
    k.box(7.35, 2.36, 0.63, 3, 0.18, 1.31, '#51483e')
    for (const x of [2.6, 7.24, 11.34, 15.04]) lights(k, x, 3.26, 2.45, 1.42)
    lights(k, 12.55, 0.79, 5.88, 1.48, 6)
    k.at(8.54, 0, -9.24, Math.PI, () => {
      for (const x of [-6, -2, 2, 6]) {
        lights(k, x, 0.23, 3.54, 1.95, 3)
        lights(k, x, 3.26, 2.67, 1.48)
      }
    })
    for (const s of [-1, 1])
      k.at(8.54 + s * 8.54, 0, -4.62, (s * Math.PI) / 2, () => {
        lights(k, 0, 3.25, 3.4, 1.43)
        lights(k, -1.85, 1.2, 1.8, 1, 2)
      })
  })
}
export default {
  paint: shawmsGarden,
  homes: { w176206691: salix, w334571165: willow, w176206717: shawms, w176206707: drive, w176206721: lane },
} satisfies Place
