import { bistro, counter, lining, shelves } from '../../blocks/displayJoinery'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { blockPlans, type BlockPlan } from '../homeBlockPlan'
import { coat, panel as facing, sheet } from '../homeFinish'
import { balustrade } from '../homeModern'
import { lightBicycle } from '../stEdmundsCycles'
import type { Place } from '../placePainters'
import { dining, fruit, piers, pots, troughs, yaw } from './plans/eddingtonShops'

// Stanton Williams, Block 2B. The apartment grid steps back over the
// plinth. Return the cast ledges around the inside of the corner and
// line the lower brick parapet with the close-spaced steel uprights.
// https://www.riba.org/explore/awards/uk-awards/regional-awards/2021/east/key-worker-housing-eddington-cambridge/
const bronze = 'enamel:#51423e'
const dark = '#332e2e'
const steel = 'metal:#aeaaa0'
const glass = 'plateGlass:#b1c7cf'
const stone = '#c7b596'
function terrace(k: Kit, plan: BlockPlan) {
  const block = plan.volumes[0]
  const face = block.walls.find((w) => w.source.includes(0))!
  for (const y of block.floors.slice(2, 5)) {
    k.box(8.16, y - 0.103, 0.07, 16.32, 0.13, 0.17, stone)
    for (const wall of block.walls)
      if (wall.kind === 'step') {
        const angle = Math.atan2(wall.q[1] - wall.p[1], wall.q[0] - wall.p[0])
        k.at(wall.p[0], 0, -wall.p[1], angle, () => {
          for (const { x0, x1 } of wall.stretches)
            k.box((x0 + x1) / 2, y - 0.103, 0.074, x1 - x0, 0.13, 0.18, stone)
        })
      }
  }
  for (const { letter, x, low, w } of face.openings)
    if (letter === 'F') balustrade(k, x - w / 2, x + w / 2, low, -0.118, dark, 0.95)
  balustrade(k, 16.32, 44.96, 5.78, -0.16, dark, 0.72)
  k.at(44.96, 0, -0.16, Math.PI / 2, () => balustrade(k, 0, 13.39, 5.78, 0, dark, 0.72))
}

// Bidwells 341190 shows bronze-lined portals between brick returns.
// Recess the double doors one more step behind the display glazing.
// The former bakery in the letting photographs has moved to Nos. 1–2.
// https://homes.bidwells.co.uk/properties/eddington-cambridge-cb3-0qz/341190/
function portal(k: Kit, index: number) {
  const w = piers[index + 1] - piers[index]
  const left = 0.17,
    right = w - 0.17,
    joint = 2.68
  const door = -1.68,
    pane = -0.57
  const vacant = index < 2
  const panel = vacant ? 'enamel:#65794a' : glass
  const under = vacant ? '#4d6842' : '#222225'
  const kick = index === 3 ? 0.108 : 0.37
  // The shared edge pier belongs to the unit on its right.
  k.box(index ? 0 : left, 2, -0.322, 0.34, 4.14, 0.76, bronze)
  if (index === 4) k.box(w, 2, -0.31, 0.37, 4.14, 0.73, bronze)
  k.box(w / 2, 3.83, -0.336, w - 0.32, 0.496, 0.77, bronze)
  k.box(w / 2, 3.526, -0.827, w - 0.35, 0.121, 1.72, dark)
  for (const y of [3.665, 3.96]) sheet(k, left, right, y, y + 0.015, 0.054, '#282223')
  k.box(w / 2, -0.036, -0.86, w - 0.29, 0.122, 1.8, '#877c73')
  for (const x of [left + 0.075, joint - 0.091]) k.box(x, 1.79, -1.111, 0.177, 3.58, 1.16, dark)
  const mid = (joint + left) / 2
  sheet(k, left, joint, 0.052, 3.51, door, panel)
  for (const x of [left + 0.16, mid, joint - 0.18]) k.box(x, 1.22, door + 0.026, 0.095, 2.43, 0.114, bronze)
  for (const y of [0.104, 2.411, 3.462]) k.box(mid, y, door + 0.026, joint - left - 0.3, 0.118, 0.112, bronze)
  for (const side of [-1, 1]) {
    const x = mid + side * 0.135
    k.box(x, 1.112, door + 0.117, 0.024, 0.411, 0.034, steel)
    for (const y of [0.924, 1.297]) k.box(x, y, door + 0.082, 0.024, 0.025, 0.084, steel)
  }
  k.box((joint + left) / 2, 2.96, door - 0.081, joint - left, 0.98, 0.11, under)
  const middle = (joint + right) / 2
  k.box(middle, kick / 2, pane, right - joint, kick, 0.117, bronze)
  sheet(k, joint, right, kick, 3.5, pane, glass)
  for (const x of [joint, middle, right])
    k.box(x, 1.776, pane + 0.017, x === joint ? 0.19 : 0.064, 3.51, 0.121, dark)
  if (!vacant) return
  // Bidwells still shows warm and cool graphic screens on the vacant
  // bays. Suggest shelves in those colours, without a business name.
  const paint = index ? '#9abacc' : '#e5c480'
  sheet(k, joint, right, kick, 3.49, pane - 0.044, paint)
  sheet(k, joint + 0.19, right - 0.19, kick + 0.2, 3.32, pane - 0.033, index ? '#c2d3d9' : '#f1dcae')
  const ink = index ? '#57839f' : '#c19157'
  for (const a of [joint + 0.333, middle + 0.162]) {
    const span = (right - joint) / 2 - 0.52
    for (const y of [1.119, 1.872, 2.625]) {
      sheet(k, a, a + span, y, y + 0.045, pane - 0.022, ink)
      for (let n = 0; n < 4; n++) {
        const u = a + ((n + 0.57) * span) / 4
        const top = y + 0.263 + ((index * 2 + n) % 3) * 0.069
        sheet(k, u - 0.135, u + 0.135, y + 0.046, top, pane - 0.021, ink)
        if ((index + n) % 2) sheet(k, u - 0.055, u + 0.055, top, top + 0.137, pane - 0.021, ink)
      }
    }
  }
}

// Lining starts just behind the pane. At the doors the reveal runs
// another metre back, with glass held shut in a pair of metal frames.
function shop(k: Kit, bay: number, wall: string, floor: string) {
  const lo = piers[bay],
    hi = piers[bay + 1]
  k.at((lo + hi) / 2, 0.035, -0.601, 0, () => lining(k, hi - lo - 0.18, 3.42, 8.73, wall, floor))
}

// The operator's current photograph shows a freestanding winter room,
// clear screens below a bronze header and festoons across the front.
// https://www.lapizzicacambridge.com/
function pizzeria(k: Kit) {
  const { x, z, width: w, depth: d } = dining
  const l = x - w / 2,
    r = x + w / 2,
    front = z + d / 2
  shop(k, 3, '#694537', '#876e57')
  const white = '#f7eee2'
  k.sign(28.62, 3.81, 0.064, 2.79, 0.214, 'ARTISAN PIZZERIA', 'transparent', white, 0, {
    height: 0.72,
    tracking: 0.18,
  })
  k.sign(24.83, 2.966, -1.66, 1.83, 0.45, 'La Pizzica', 'transparent', white, 0, {
    font: 'Georgia',
    height: 0.64,
  })
  k.box(x, 2.827, z, w, 0.427, d, bronze)
  k.box(x, 2.602, z, w - 0.15, 0.084, d - 0.13, dark)
  for (const y of [2.66, 2.948]) sheet(k, l + 0.13, r - 0.13, y, y + 0.014, front + 0.003, dark)
  k.sign(x, 2.809, front + 0.012, 1.84, 0.237, 'LA PIZZICA', 'transparent', white, 0, {
    height: 0.66,
    tracking: 0.19,
  })
  const base = -0.043
  k.box(x, base - 0.051, z, w, 0.102, d, '#71675d')
  for (const side of [l, r]) {
    k.box(side, 1.48, front - 0.04, 0.133, 3.115, 0.124, bronze)
    k.box(side, 1.48, 0.054, 0.12, 3.117, 0.145, bronze)
    k.at(side, 0, z, side === l ? -Math.PI / 2 : Math.PI / 2, () => {
      sheet(k, -d / 2, d / 2, base, 2.615, 0, glass)
      k.box(0, base + 0.051, 0, d, 0.088, 0.068, dark)
    })
  }
  sheet(k, l + 0.058, r - 0.058, base + 0.05, 2.63, front, glass)
  k.box(x, base + 0.062, front, w, 0.081, 0.08, dark)
  for (let j = 0; j < 9; j++) {
    const u = l + 0.09 + ((w - 0.18) * j) / 8
    const y = 1.46 + 0.29 * ((j - 4) / 4) ** 2
    if (j)
      k.rod(
        u - (w - 0.18) / 8,
        1.46 + 0.29 * ((j - 5) / 4) ** 2,
        front - 0.045,
        u,
        y,
        front - 0.045,
        0.009,
        dark,
        4
      )
    k.cyl(u, y - 0.057, front - 0.045, 0.022, 0.039, 0.074, '#fff4c6', 6)
  }
  // The paired tables sit behind the screen. The room beyond is
  // estimated from the visible dining area and the oven service.
  for (const u of [x - 1.16, x + 1.1]) {
    for (const v of [1.05, 2.78]) k.at(u, base, v, 0, () => bistro(k, '#b28b67', '#8f9a7f'))
    k.at(u, 0.035, -2.24, 0, () => bistro(k, '#996b4c', '#754432'))
  }
  k.at(x, 0.035, -4.694, 0, () => counter(k, 4.31, '#894936', stone))
  // Low light behind the winter room, an open service shelf and plates.
  k.box(x - 0.33, 1.791, -8.394, 4.807, 2.319, 0.14, dark)
  for (const h of [1.194, 1.843, 2.492]) {
    k.box(x - 0.33, h, -8.172, 4.811, 0.072, 0.393, 'plank:#934b39')
    k.box(x - 0.33, h - 0.044, -8.091, 4.62, 0.017, 0.081, 'light:#edaa5f')
    for (const u of [x - 2.044, x - 1.327, x + 0.42, x + 0.922])
      k.cyl(u, h + 0.119, -8.144, 0.162, 0.134, 0.166, '#d3c3ac', 8)
  }
  k.at(25.848, 0.035, -3.62, -0.9, () => bistro(k, '#916842', '#ae8172'))
  for (const u of [l + 0.72, x, r - 0.72]) {
    k.rod(u, 2.19, -3.59, u, 3.44, -3.59, 0.014, dark, 4)
    k.cyl(u, 2.2, -3.59, 0.058, 0.23, 0.19, '#8e472a', 8)
    k.cyl(u, 2.092, -3.59, 0.168, 0.167, 0.046, 'light:#ffe5af', 8)
  }
}

// Keep the display as shelves of produce below the blind. Coarser crate
// interiors need only the leading row of rounded fruit and ticket edge.
function produce(k: Kit) {
  const { x, z, width: w } = fruit
  const colours = ['#ad4133', '#7d9b4d', '#d89829', '#7e402c', '#d9862f', '#476a37', '#a6b347']
  for (let row = 0; row < 4; row++) {
    const y = 0.084 + row * 0.326,
      v = z + 0.263 - row * 0.159
    k.box(x, y, v, w, 0.066, 0.426, '#674c37')
    for (let i = 0; i < 5; i++) {
      const u = x + (i - 2) * 0.677
      if (i === 0 && row < 2) {
        // Stacked returnable crates at the shaded end of the stall.
        for (let j = 0; j < 3; j++) {
          k.box(u, y + 0.071 + j * 0.091, v, 0.621, 0.071, 0.365, '#383c3e')
          k.box(u, y + 0.104 + j * 0.091, v + 0.164, 0.647, 0.023, 0.042, '#636369')
        }
        continue
      }
      const colour = colours[(row * 3 + i * 2) % colours.length]
      k.box(u, y + 0.078, v, 0.639, 0.078, 0.36, i === 3 ? '#343f30' : '#a5804e')
      k.box(u, y + 0.149, v - 0.037, 0.56, 0.105, 0.267, colour)
      for (const side of [-1, 0, 1]) {
        const shade = side === 1 && (i + row) % 3 === 0 ? '#d49736' : colour
        const size = 0.072 + (row % 2) * 0.011
        k.ball(u + side * 0.17, y + 0.192 + 0.013 * side, v + 0.087 - 0.016 * side, size, 0.087, size, shade)
      }
      if ((i + row) % 2) sheet(k, u + 0.075, u + 0.221, y + 0.067, y + 0.153, v + 0.199, '#efe6c7')
    }
  }
  // The lowest shelf stands on feet against the sloping paving.
  for (const u of [x - 1.64, x + 1.64]) {
    k.box(u, 0.518, z - 0.186, 0.073, 1.205, 0.083, '#3d3b2f', -0.435)
    for (const v of [z + 0.09, z + 0.423]) k.box(u, -0.04, v, 0.073, 0.214, 0.073, '#3d3b2f')
    k.box(u, 0.039, z + 0.249, 0.073, 0.054, 0.422, '#3d3b2f')
  }
}

function market(k: Kit) {
  // The open awning slopes down from the inset fascia, with a short
  // valance projecting clear of the crates.
  k.box(20.89, 3.43, 1.106, 4.89, 0.065, 2.213, '#8b7e72', 0.253)
  k.box(20.89, 3.05, 2.174, 4.9, 0.223, 0.05, bronze)
  for (const u of [18.67, 23.04]) k.rod(u, 3.26, -0.11, u, 3.102, 2.16, 0.029, steel, 5)
  for (const [word, y] of [
    ['GREEN', 1.966],
    ['NEST', 1.773],
  ] as const)
    k.sign(20.336, y, -0.534, 0.848, 0.214, word, 'transparent', '#e0e3d3', 0, {
      font: 'Arial',
      weight: 800,
      height: 0.84,
    })
  produce(k)
  // The Eddington store shows a sage-tiled till and black shelving
  // behind a central island, with full-height fridges along one wall.
  // https://www.gnest.co.uk/eddington/
  shop(k, 2, '#c9b795', '#827e75')
  const stock = ['#af7831', '#b59655', '#80854c', '#b8ada0', '#89332c']
  k.at(21.67, 0.035, -3.07, 0, () => counter(k, 2.65, '#a5b9a3', '#ad845a'))
  k.at(21.83, 0.035, -6.19, 0, () => shelves(k, 2.64, dark, stock))
  k.at(19.13, 0.035, -4.8, 0, () => shelves(k, 1.053, '#9a7646', stock))
  k.at(16.12, 0.035, -5.03, Math.PI / 2, () => {
    shelves(k, 3.16, dark, stock)
    sheet(k, -1.58, 1.58, 0.02, 2.132, 0.219, glass)
    for (const x of [-1.58, -0.53, 0.53, 1.58]) k.box(x, 1.05, 0.226, 0.051, 2.1, 0.055, dark)
  })
  k.at(23.084, 0.035, -2.209, -Math.PI / 2, () => shelves(k, 2.738, dark, stock, 4))
  k.box(21.764, 2.54, -5.71, 2.417, 0.67, 0.05, '#313230')
  for (let i = 0; i < 5; i++) {
    k.box(20.07 + i * 0.728, 3.224, -2.925, 0.084, 0.21, 3.37, 'wood:#ae936f')
    k.box(21.53, 3.232, -1.55 - i * 0.703, 2.994, 0.203, 0.076, 'wood:#a78d69')
  }
}

function planting(k: Kit) {
  for (const [x, z, w, d] of troughs) {
    k.box(x, 0.11, z, w, 0.522, d, 'enamel:#a7b996')
    k.box(x, 0.354, z, w - 0.052, 0.058, d - 0.044, '#574534')
    for (const j of [-1, 1])
      leafyShrub(k, [x + j * w * 0.247, 0.434, z - j * d * 0.234], 0.437, 0.522, foliage('#648442'), {
        seed: Math.round(50 * x) + j,
        cards: 10,
      })
    for (let i = -3; i <= 3; i++) {
      const red = i === -2 || i === 1
      clump(
        k,
        [x + (i * w) / 8, 0.353, z + (i * d) / 8],
        red ? 0.283 : 0.35,
        0.451,
        red ? '#893b39' : '#517036',
        { seed: i * 31, cards: 9 }
      )
    }
  }
  for (const [x, z] of pots) {
    k.cyl(x, 0.14, z, 0.27, 0.203, 0.579, '#9d6650', 9)
    k.cyl(x, 0.419, z, 0.295, 0.287, 0.061, '#b87858', 9)
    k.rod(x, 0.4, z, x + 0.054, 1.271, z, 0.05, '#726150', 6)
    leafyShrub(k, [x + 0.041, 1.025, z], 1.29, 1.07, foliage('#74805c'), {
      seed: Math.round(x * 49),
      cards: 23,
    })
  }
}

// Outspoken opened with cycles suspended along the right-hand wall,
// with a second row and the repair area behind the window.
// https://eddington-cambridge.co.uk/news-and-updates/2024-highlights-from-eddington
function cycles(k: Kit) {
  shop(k, 4, '#817766', '#676364')
  const red = '#c62820'
  k.sign(36.046, 2.96, -0.532, 2.813, 0.74, 'Outspoken!', 'transparent', red, 0, {
    font: 'Arial',
    height: 0.87,
    weight: 900,
  })
  k.sign(36.64, 2.487, -0.528, 0.75, 0.187, 'Cycles', 'transparent', red, 0, {
    font: 'Arial',
    height: 0.79,
    weight: 700,
  })
  for (const [i, z] of [-2.17, -4.51].entries()) {
    for (const side of [-1, 1]) k.box(38.18, 2.626, z + side * 0.53, 0.026, 1.61, 0.031, steel)
    k.at(38.18, 1.61, z, -Math.PI / 2, () => lightBicycle(k, i + 3))
  }
  // A second frame sits on the mechanic's stand, behind the glass.
  k.at(35.93, 0.592, -1.571, -0.197, () => lightBicycle(k, 8))
  k.box(35.964, 0.564, -1.776, 0.058, 1.091, 0.075, '#296786')
  k.box(35.964, 1.084, -1.656, 0.082, 0.066, 0.283, steel)
  for (const side of [-1, 1])
    k.rod(35.964, 0.371, -1.776, 35.964 + side * 0.475, 0.051, -1.776, 0.041, '#296786', 5)
  k.at(33.54, 0.039, -3.19, 0.158, () => lightBicycle(k, 7))
  k.at(35.76, 0.035, -5.55, 0, () => counter(k, 3.54, '#904232', '#bd8d5e'))
  k.at(34.91, 0.035, -8.434, 0, () => shelves(k, 2.54, dark, ['#826f48', '#564b46', red, '#546c89'], 3))
  k.box(37.213, 1.076, -7.722, 1.45, 2.081, 0.691, '#3f4241')
  for (let j = 0; j < 8; j++) k.box(37.213, 0.222 + j * 0.243, -7.341, 1.388, 0.048, 0.077, steel)
}

export default {
  *paint(k) {
    const plan = blockPlans.get('w1265651365')!
    const { x, z } = plan.frame
    const at = (draw: () => void) => rigid(k, plan.datum, () => k.at(x, 0, z, yaw, draw))
    at(() => {
      terrace(k, plan)
      // A blank brick return stands beside the covered route through 2A.
      facing(k, piers[5], 45.0, 0.009, 4.086, 0.006, coat(plan.options.base!))
    })
    yield
    for (let bay = 0; bay < 5; bay++) {
      at(() => k.at(piers[bay], 0, 0, 0, () => portal(k, bay)))
      yield
    }
    for (const draw of [market, pizzeria, cycles, planting]) {
      at(() => draw(k))
      yield
    }
  },
} satisfies Place
