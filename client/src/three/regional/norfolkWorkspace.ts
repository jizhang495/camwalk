import type { Feature } from '../../geo'
import { lining } from '../blocks/displayJoinery'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import {
  along,
  board,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  sill,
  wall,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat } from './homeFinish'
import { blockPlans } from './homeBlockPlan'
import { paintBlockPlan } from './homeBlockPaint'
import { toWorld } from './homePlan'
import { panel } from '../wallPanel'
import { bead, cup } from './shopProps'

// Allia, 47–51 Norfolk Street. Keep the stepped roof and enclosing
// returns of w3987041. The two photographed fronts face into the yard.
// https://www.zoopla.co.uk/to-rent/commercial/details/60234431/
// https://www.firstofficehub.com/office-space/united-kingdom/cambridge/cambridge-central/allia-future-business-centre/1259
const painted = coat('painted:#e6ddc9')
const frame = '#eeeae0',
  blue = '#28669e'
const bands: [number, typeof painted][] = [[10, painted]]

// Light timber tables and low pendants in the two operator photographs.
// Viewed through the windows, slim legs and cords need only their front
// profiles. The seats, backs, tabletop and hanging shades have depth.
// https://alliaworkspace.co.uk/cambridge-norfolk-street/
export function studio(k: Kit, w: number, h: number, deep: number) {
  lining(k, w, h, deep, '#ebe6df', '#ad865e')
  const bays = Math.max(1, Math.floor(w / 2.4))
  for (let i = 0; i < bays; i++) {
    const x = ((i + 0.5) / bays - 0.5) * w
    k.at(x, 0, -deep * 0.481, 0, () => {
      k.box(0, 0.733, 0, 1.822, 0.064, 1.154, '#bc935e')
      for (const s of [-1, 1]) {
        for (const u of [-1, 1]) {
          panel(k, 0.778 * s, 0.358, 0.463 * u, 0.051, 0.716, '#343437')
          const colour = ['#315065', '#a17939', '#d4cabc', '#4e736f'][
            (i + (s > 0 ? 1 : 0) + (u > 0 ? 2 : 0)) % 4
          ]
          k.box(s * 0.467, 0.446, u * 0.741, 0.394, 0.072, 0.363, colour)
          k.box(s * 0.467, 0.644, u * 0.908, 0.394, 0.369, 0.068, colour)
          for (const t of [-1, 1])
            panel(k, s * 0.467 + t * 0.153, 0.202, u * 0.741 + 0.153, 0.027, 0.409, '#584c43')
        }
        const dx = 0.486 * s
        panel(k, dx, h - 0.281, 0, 0.014, 0.562, '#4c4033')
        cup(k, dx, h - 0.627, 0, 0.109, 0.163, 0.184, '#f2e7d3', 7)
        bead(k, dx, h - 0.717, 0, 0.142, 0.014, 0.142, 'light:#ffdf96')
      }
      k.box(0.206, 0.782, 0.238, 0.424, 0.027, 0.295, '#f3edde')
      cup(k, -0.556, 0.823, 0.313, 0.044, 0.04, 0.109, '#365269', 7)
    })
  }
  k.box(0.068, 1.581, 0.091 - deep, Math.min(w - 0.624, 2.646), 1.213, 0.071, '#ceccc6')
  k.box(0.068, 1.581, 0.133 - deep, Math.min(w - 0.713, 2.559), 1.141, 0.021, '#efeee5')
}

// Two office signs appear on the upper wall. Only their shapes and
// colours are retained. The tenant names differ between photographs.
function plaques(k: Kit) {
  k.box(0.684, 4.53, 0.031, 1.197, 0.927, 0.066, '#c8c6ba')
  k.box(0.684, 4.53, 0.069, 1.153, 0.883, 0.019, '#edebe0')
  k.box(0.648, 4.282, 0.085, 0.652, 0.076, 0.017, '#38595d')
  for (const s of [-1, 1])
    k.box(0.909, 4.282 + 0.069 * s, 0.085, 0.238, 0.076, 0.017, '#38595d', 0, 0, -0.631 * s)
  k.box(4.181, 4.531, 0.036, 1.613, 0.891, 0.072, '#333e52')
  for (let j = 0; j < 4; j++) k.box(3.588, 4.751 - j * 0.094, 0.081, 0.021, 0.047, 0.022, 'metal:#9badae')
  for (const x of [3.446, 4.925])
    for (const y of [4.147, 4.92]) k.box(x, y, 0.074, 0.023, 0.023, 0.017, '#7f8081')
}

function handle(k: Kit, leaf: Opening) {
  lights(k, leaf, { frame, parts: 2, glass: clearPane })
  for (const s of [-1, 1])
    k.box(leaf.x + s * 0.079, leaf.low + 1.041, 0.099 - leaf.deep, 0.034, 0.273, 0.049, 'metal:#9d9a86')
}

type Room = (k: Kit, w: number) => void
function cafeFront(k: Kit, s: Site, breakAt: number, cafe: Room) {
  const [, , a, b, c] = s.ring
  const p = along(a, b, 3.03),
    q = along(b, c, breakAt)
  wall(k, s, a, p, { tops: 5.634, bands }, () => pipe(k, 2.891, -0.215, 5.587, 0.077, '#6a6254'))
  const leaf = opening(2.812, 1.887, s.grade(5.844, 0) + 0.074, 2.245, 0.144)
  const high = opening(2.417, 1.658, 4.025, 5.049, 0.123)
  wall(k, s, p, q, { tops: 5.634, bands, ops: [leaf, high] }, (w) => {
    handle(k, leaf)
    k.box(leaf.x, leaf.low - 0.067, -0.012, leaf.w + 0.085, 0.145, 0.329, '#9b9589')
    k.at(w / 2, leaf.low, -leaf.deep, 0, () => cafe(k, w - 0.119))
    lights(k, high, { frame, parts: 3, glass: clearPane })
    sill(k, high, '#c5c0b2')
    k.at(w / 2, 2.867, -high.deep, 0, () => studio(k, w - 0.129, 2.517, 3.548))
    for (let i = -1; i <= 1; i++) {
      const x = high.x + (i * high.w) / 3,
        h = i ? 0.537 : 0.38
      k.box(x, high.top - h / 2 - 0.012, -0.228, 0.549, h, 0.022, '#bb6532')
      k.box(x, high.top - h - 0.006, -0.226, 0.548, 0.031, 0.032, '#e8dcc8')
    }
    k.box(high.x, 4.78, -0.032, 0.542, 0.042, 0.043, frame)
    k.box(w / 2, 2.311, 0.024, w, 0.023, 0.033, '#51483e')
    k.box(2.708, 3.294, 0.078, 0.184, 0.095, 0.159, '#806e53')
    plaques(k)
  })
  // A white transom and blue lintel are visible below the loading doors.
  // The mapped low link carries the opening at the front of the court.
  const bay = opening(1.318, 1.982, 0.864, 2.159, 0.132)
  wall(k, s, q, c, { tops: 2.623, bands, ops: [bay] }, (w) => {
    k.box(w / 2, 2.626, 0.014, w, 0.064, 0.084, '#645b50')
    k.box(bay.x, 2.296, 0.027, bay.w + 0.024, 0.264, 0.068, blue)
    lights(k, bay, { frame, parts: 3, transom: 1.844, glass: clearPane })
    sill(k, bay, '#c2bcae')
    k.at(bay.x, 0.086, -bay.deep, 0, () => studio(k, 2.283, 2.362, 2.805))
  })
}

function hoist(k: Kit) {
  const deep = 0.067
  for (const x of [-0.538, 0.538]) {
    k.box(x, 3.904, 0.041, 1.062, 2.356, 0.083, blue)
    k.box(x, 4.484, 0.087, 0.867, 0.959, 0.014, 'glass:#344251')
    k.box(x, 3.304, 0.087, 0.852, 0.861, 0.012, '#225b90')
    k.box(x, 3.304, 0.098, 0.794, 0.807, 0.014, blue)
    k.box(x / 4, 4.112, 0.102, 0.042, 0.114, 0.024, 'metal:#8c8979')
  }
  for (const x of [-1.108, 0, 1.108]) k.box(x, 3.902, deep, 0.096, 2.398, 0.096, blue)
  k.box(0, 2.717, 0.076, 2.394, 0.074, 0.208, blue)
}

function officeSigns(k: Kit) {
  k.box(2.038, 3.061, 0.031, 1.72, 0.526, 0.066, '#e2e3da')
  board(k, 2.038, 3.061, 0.069, 1.678, 0.486, (c, w, h) => {
    c.scale(w / 500, h / 144)
    c.fillStyle = '#e8e8e2'
    c.fillRect(0, 0, 500, 144)
    c.fillStyle = '#396563'
    c.fillRect(16, 14, 141, 116)
    c.fillStyle = '#ebe6de'
    c.font = '54px Arial,sans-serif'
    c.fillText('Allia', 87, 79, 126)
    c.fillStyle = '#344452'
    c.font = 'bold 38px Arial,sans-serif'
    c.fillText('FUTURE', 259, 36)
    c.fillText('BUSINESS', 283, 77)
    c.font = '27px Arial,sans-serif'
    c.fillText('CENTRE', 241, 115)
  })
  k.box(5.139, 3.081, 0.03, 0.972, 0.742, 0.069, '#323a54')
  board(k, 5.139, 3.081, 0.067, 0.94, 0.716, (c, w, h) => {
    c.fillStyle = '#253453'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#edeada'
    c.font = 'bold ' + h * 0.217 + 'px Arial,sans-serif'
    c.fillText('blue smile', w / 2, h * 0.21, w * 0.937)
    c.font = h * 0.163 + 'px Arial,sans-serif'
    c.fillText('Entrance', w / 2, h * 0.573)
    c.fillRect(w * 0.24, h * 0.806, w * 0.49, h * 0.045)
    c.font = 'bold ' + h * 0.27 + 'px Arial,sans-serif'
    c.fillText('›', w * 0.732, h * 0.817)
  })
}

function offices(k: Kit, s: Site) {
  const [a, b] = s.ring.slice(5)
  const sizes = [
    [2.092, 2.751],
    [5.139, 2.701],
    [8.361, 2.867],
  ]
  const upper = sizes.map(([x, w]) => opening(x, w, 3.619, 4.935, 0.126))
  const ground = sizes.map(([x, w]) => opening(x, w, 0.889, 2.199, 0.134))
  const door = opening(5.275, 1.742, s.grade(15.961, -10.9) + 0.066, 2.199, 0.147)
  const side = opening(4.071, 0.514, 0.84, 2.199, 0.147)
  wall(k, s, a, b, { tops: 5.119, bands, ops: [...upper, ground[0], ground[2], door, side] }, (w) => {
    for (const o of upper) {
      lights(k, o, { frame, parts: 5, transom: 4.745, glass: clearPane })
      sill(k, o, '#ded9cd', 0.033, 0.046, 0.043)
    }
    for (const o of [ground[0], ground[2], side]) {
      lights(k, o, { frame, parts: o === side ? 1 : 4, transom: 1.864, glass: clearPane })
      sill(k, o, '#c2bcae')
    }
    handle(k, door)
    k.box(door.x, 1.86, -0.071, door.w, 0.073, 0.068, frame)
    k.box(6.35, 1.509, -0.016, 0.202, 1.387, 0.071, '#e4e2d7')
    for (const [x, width] of sizes) {
      k.box(x, 2.341, 0.021, width, 0.259, 0.061, blue)
      k.box(x, 2.479, 0.053, width + 0.084, 0.032, 0.056, '#3f4c55')
    }
    for (const x of [3.603, 6.736]) {
      pipe(k, x, -0.09, 5.416, 0.136, '#b4ada3', 0.052)
      for (const y of [0.305, 2.615, 4.911]) k.box(x, y, 0.112, 0.136, 0.061, 0.145, '#868178')
    }
    k.at(w / 2, 0.083, -0.154, 0, () => studio(k, w - 0.238, 2.61, 4.591))
    k.at(w / 2, 2.836, -0.149, 0, () => studio(k, w - 0.238, 2.453, 4.394))
    k.box(w / 2, 5.023, 0.044, w, 0.172, 0.111, blue)
    officeSigns(k)
  })
}

export function workspace(k: Kit, site: Feature, cafe: Room) {
  const plan = blockPlans.get(site.id)!
  if (plan.far) return paintBlockPlan(k, plan)
  const [main, ...other] = plan.volumes
  const cut = main.walls.find((w) => w.source.includes(3))!.stretches[0].x1
  // The two upper doors open over the single-storey link. Their wall
  // continues out of sight behind the café.
  const back = main.walls.find((w) => w.kind === 'step' && Math.hypot(w.q[0] - w.p[0], w.q[1] - w.p[1]) > 24)
  onFront(k, site, 2, (s) => {
    cafeFront(k, s, cut, cafe)
    offices(k, s)
    if (back) {
      const a = s.local(toWorld(plan.frame, back.p)),
        b = s.local(toWorld(plan.frame, back.q))
      const { x0, x1 } = back.stretches.at(-1)!
      onEdge(k, along(a, b, x0), along(a, b, x1), (len) => k.at(len / 2, 0, 0, 0, () => hoist(k)))
    }
  })
  const walls = main.walls.map((w) => {
    if (w.source.includes(2) || w.source.includes(3)) return { ...w, foot: 5.634, openings: [] }
    if (w.source.includes(5)) return { ...w, foot: 5.119, openings: [] }
    if (w === back) return { ...w, openings: [] }
    return w
  })
  paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...other] })
}
