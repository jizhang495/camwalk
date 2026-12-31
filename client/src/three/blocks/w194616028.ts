import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  lights,
  onEdge,
  onFront,
  opening,
  sill,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type Stretch } from '../regional/homeBlockPlan'
import { coat, panel, sheet } from '../regional/homeFinish'
import { shopDoors } from '../regional/newmarketStores'
import { bistro, counter } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// The return across the junction has two bays between the three facing
// Newmarket Road and the long elevation on Coldhams Lane.
// N Chadwick, 5 October 2020, https://www.geograph.org.uk/photo/6891185
const frame = '#484746'
const purple = '#492959'
const floor = 0.791
const head = 3.711

// In alternate rows the glass sits beside a recessed brick panel.
// The other rooms have a dark metal panel, facing the opposite way.
function room(k: Kit, o: Opening, i: number, brick: boolean) {
  const { x, low, top, w } = o
  const l = x - w / 2,
    r = x + w / 2,
    z = -o.deep
  const glass = ['#899699', '#a9b0af', '#838e91', '#a5a7a3', '#69767c'][i % 5]
  sheet(k, l, r, low, top, z, frame)
  if (brick) panel(k, x + 0.018, r, low, top, z + 0.052, coat('gault:#b79575'))
  else {
    for (const s of [-1, 1])
      sheet(k, x + s * 0.817 - 0.205, x + s * 0.817 + 0.205, low + 0.05, top - 0.05, z + 0.014, '#656463')
  }
  const a = x - (brick ? 0.542 : 0)
  sheet(k, a - 0.482, a + 0.482, low + 0.055, top - 0.055, z + 0.021, 'glass:' + glass)
  for (const s of [-1, 1]) {
    const side = a + s * 0.415
    sheet(k, side - 0.054, side + 0.054, low + 0.061, top - 0.058, z + 0.027, 'glass:#b5b7b2')
  }
  sheet(k, a - 0.482, a + 0.482, low + 0.813, low + 0.861, z + 0.035, '#656667')
  sill(k, o, '#686869', 0.031, 0.044, 0.035)
}

function highSign(k: Kit, x: number) {
  k.box(x, 11.746, 0.167, 0.936, 5.094, 0.358, purple)
  k.sign(x, 13.769, 0.354, 0.923, 0.913, '☽', 'transparent', '#fff3d9', 0, {
    font: 'Arial,sans-serif',
    height: 0.946,
  })
  k.sign(x - 0.164, 14.018, 0.359, 0.264, 0.236, '✦', 'transparent', '#ffc965', 0, { height: 0.981 })
  k.sign(x, 11.273, 0.354, 3.998, 0.852, 'Premier Inn', 'transparent', '#f5f2eb', 0, {
    vertical: true,
    font: 'Arial,sans-serif',
    height: 0.864,
  })
}

// The continuous grey storey sits behind the brick coping. Its deep
// soffit changes level on the same bay line as the street study roof.
function attic(k: Kit, s: Site, w: number, top: number, bays: number) {
  const y = top - 2.864,
    span = w / bays
  const ops = Array.from({ length: bays }, (_, i) =>
    opening((i + 0.5) * span, 1.647, y + 0.317, top - 0.732, 0.134)
  )
  wall(
    k,
    s,
    [0, -0.597],
    [w, -0.597],
    { tops: top, base: y, bands: [[top + 0.1, coat('zinc:#838589')]], ops },
    () => {
      for (const o of ops) lights(k, o, { frame, parts: 2, glass: 'glass:#919ca0' })
      for (let i = 1; i < bays * 6; i++) {
        const x = (i * span) / 6
        if (i % 6 === 3) continue
        k.box(x, y + 1.416, 0.014, 0.013, 2.821, 0.028, '#686b71')
      }
    }
  )
  for (const x of [0, w]) k.box(x, y + 1.42, -0.308, 0.036, 2.84, 0.62, '#66686b')
  k.box(w / 2, y - 0.02, -0.32, w + 0.041, 0.077, 0.747, '#b8b3ab')
  k.box(w / 2, top - 0.119, -0.207, w + 0.125, 0.186, 1.125, '#56595b')
  k.box(w / 2, top + 0.007, 0.33, w + 0.139, 0.096, 0.132, '#aaaeb0')
}

function frontage(k: Kit, s: Site, edge: number, { x0, x1, y0 }: Stretch) {
  const start = s.ring[edge],
    end = s.ring[(edge + 1) % s.ring.length]
  const w = x1 - x0
  const bays = Math.round(w / 3.28)
  const span = w / bays
  const top = y0 - 2.864
  const storeys = y0 > 17 ? 4 : 3
  const rooms: Opening[] = [],
    screens: Opening[] = []
  const steps = (top - head - 0.285) / storeys
  for (let i = 0; i < bays; i++) {
    const x = (i + 0.5) * span
    for (let j = 0; j < storeys; j++) {
      const y = head + 0.827 + j * steps
      rooms.push(opening(x, 2.139, y, y + 2.108, 0.232))
    }
    if (edge !== 5 || i > 0) screens.push(opening(x, span - 0.756, floor, head, i === 1 ? 0.747 : 0.562))
  }
  wall(
    k,
    s,
    along(start, end, x0),
    along(start, end, x1),
    {
      tops: top,
      bands: [[top + 0.1, coat('gault:#c9ac86')]],
      ops: [...rooms, ...screens],
      phase: x0,
    },
    () => {
      for (const [i, o] of rooms.entries()) room(k, o, edge + i, i % 2 === 1)
      for (const o of screens) {
        const entrance = edge === 7 && x0 === 0 && o.x === 1.5 * span
        if (entrance) {
          shopDoors(k, o, frame, 2.934)
          k.box(o.x, 3.972, 0.233, o.w + 0.197, 0.937, 0.552, purple)
          k.sign(o.x, 4.019, 0.517, o.w, 0.739, 'Premier Inn', 'transparent', '#f9f7f4', 0, {
            font: 'Arial,sans-serif',
          })
        } else lights(k, o, { frame, parts: edge === 5 && o === screens[1] ? 3 : 2, glass: clearPane })
      }
      attic(k, s, w, y0, bays)
      if (edge === 5) highSign(k, 2 * span)
      if (edge === 7 && x0 === 0) highSign(k, 3 * span)
    }
  )
}

// The public windows share a lounge around the corner, with the desk
// opposite the entrance and dining tables further along Coldhams Lane.
function lounge(k: Kit, s: Site) {
  const length = s.width
  const outline: Vec2[] = [
    [-0.24, -14.79],
    [-1.143, -5.99],
    [0.166, -0.176],
    [length - 0.307, -0.176],
    [length - 1.827, -6.736],
    [10.322, -6.736],
    [9.671, -14.79],
  ]
  const low = floor - 0.011,
    high = head + 0.014
  for (const [i, p] of outline.entries()) {
    const q = outline[(i + 1) % outline.length]
    k.tri([2.7, low, -3.8], [p[0], low, p[1]], [q[0], low, q[1]], '#786758')
    k.tri([2.7, high, -3.8], [q[0], high, q[1]], [p[0], high, p[1]], '#e5ddd2')
    if (i < 3) continue
    onEdge(k, p, q, (w) => {
      k.box(w / 2, (low + high) / 2, 0, w + 0.04, high - low, 0.06, i === 6 ? purple : '#d3c4aa')
      k.box(w / 2, low + 0.462, -0.031, w, 0.924, 0.035, '#775341')
    })
  }
  k.at(5.17, low, -3.869, 0, () => counter(k, 3.703, purple, '#bea281'))
  k.box(5.11, 2.181, -5.157, 4.459, 2.989, 0.117, purple)
  k.sign(5.11, 2.619, -5.089, 2.37, 0.655, 'Premier Inn', 'transparent', '#f4ede4', 0, {
    font: 'Arial,sans-serif',
  })
  for (const [x, z] of [
    [0.985, -12.062],
    [0.771, -7.619],
    [1.463, -2.03],
    [8.562, -1.956],
    [11.77, -2.109],
    [15.117, -2.018],
    [22.053, -2.433],
    [28.416, -2.088],
    [34.257, -2.583],
  ]) {
    k.at(x, low, z, x < 1 ? Math.PI / 2 : 0, () => bistro(k, '#94674b', purple))
    k.cyl(x, 3.411, z, 0.011, 0.011, 0.651, frame, 5)
    k.cyl(x, 2.991, z, 0.143, 0.242, 0.209, '#b38c5d', 10)
    k.cyl(x, 2.888, z, 0.226, 0.226, 0.017, 'light:#ffe1a7', 10)
  }
  k.at(19.767, low, -4.687, 0, () => counter(k, 5.611, '#a17658', '#e0c9a6'))
  for (const x of [12.271, 16.742, 21.203, 25.675, 30.174]) {
    k.box(x, 2.608, -6.67, 1.982, 1.296, 0.048, frame)
    k.box(x, 2.608, -6.634, 1.824, 1.142, 0.041, '#a9bfc4')
    k.box(x, 2.302, -6.608, 1.824, 0.513, 0.022, '#6c7968')
  }
}

export default {
  id: 'w194616028',
  name: 'Premier Inn Cambridge East',
  view: [1734.291, -553.238, 1743.968, -557.872, 2.44],
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    if (plan.far) {
      paintBlockPlan(k, plan)
      return true
    }
    // Keep the study's actual roof steps and service side, including the
    // doors and the two lower wings visible above Majestic's car park.
    const [main, ...rest] = plan.volumes
    const corner = main.walls.filter((w) => w.source[0] >= 5)
    const walls = main.walls.map((w) =>
      corner.includes(w)
        ? {
            ...w,
            foot: Math.max(...w.stretches.map((s) => s.y0)),
            openings: [],
            patches: [],
          }
        : w
    )
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    onFront(k, site, 7, (s) => {
      for (const w of corner) for (const part of w.stretches) frontage(k, s, w.source[0], part)
      lounge(k, s)
    })
    return true
  },
} satisfies BuildingDetail
