import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, walls, type P3 } from '../regional/placeParts'
import { hippedCover, lapBoards, shedDoor } from './sheepsGreen'
import type { BuildingDetail } from './types'

// Cam Valley Forum's photographs from both directions along the quayside,
// the learners' changing rooms and the 1970s view of the hipped pavilions.
// https://camvalleyforum.uk/wp-content/uploads/2023/11/21486-CAMBRIDGE-redacted-final-bathing_water_application.pdf#page=20
const tile = 'slate:#d27a57',
  fascia = '#623e32',
  timber = '#4b3931',
  frost = '#e4e8dc',
  pool = '#5f9790'
const eaves = 3.28

const mix = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]

// The 1 m surface has a continuous north-east ridge falling slightly
// past the boat store and a short crossing ridge on the west projection.
function clubHips(k: Kit, plan: Vec2[]) {
  const corners = plan.map(([x, z]): P3 => [x, eaves, z])
  const peak = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  const south = mix(plan[4], plan[13], 0.5)
  const centre = mix(plan[5], plan[9], 0.46)
  const north = mix(plan[7], plan[8], 0.5)
  const l = peak(mix(south, centre, 0.31), 5.4),
    m = peak(mix(south, centre, 0.64), 5.4)
  const n = peak(mix(centre, north, 0.114), 5.19),
    r = peak(mix(centre, north, 0.681), 5.12)
  const t = peak(mix(mix(plan[10], plan[11], 0.5), mix(south, centre, 0.64), 0.472), 5.14)
  const cap = (a: P3, b: P3) => k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.078, '#b96849', 6)
  const [, , , , a, b, c, d, e, f, g, h, i, j] = corners
  for (const points of [
    [a, b, n, m, l],
    [b, c, n],
    [c, d, r, n],
    [d, e, r],
    [e, f, n, r],
    [f, g, t],
    [g, h, t],
    [h, i, t],
    [i, j, l],
    [j, a, l],
    [f, t, m, n],
    [i, l, m, t],
    [j, corners[14], a],
  ])
    sheet(k, points, tile)
  for (const [from, to] of [
    [a, l],
    [j, l],
    [l, m],
    [m, n],
    [n, r],
    [d, r],
    [e, r],
    [t, m],
    [g, t],
    [h, t],
  ])
    cap(from, to)
}

function boatShutter(k: Kit, x: number, width: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.37, 0.036, width + 0.26, 2.79, 0.085, '#281f20')
    k.box(0, 1.389, 0.095, width, 2.645, 0.055, 'metal:#989997')
    for (let i = 1; i < 16; i++) k.box(0, 0.064 + i * 0.164, 0.125, width, 0.018, 0.021, 'metal:#737879')
    for (const s of [-1, 1]) {
      k.box(s * (width / 2 + 0.063), 1.42, 0.115, 0.102, 2.81, 0.14, 'metal:#544d47')
      k.box(s * 0.4, 0.395, 0.15, 0.21, 0.05, 0.056, 'metal:#484745')
    }
    k.box(0, 2.82, 0.159, width + 0.31, 0.23, 0.297, '#c8beb0')
    k.box(0, 0.114, 0.145, width, 0.1, 0.075, 'metal:#3c3c3c')
  })
}

function poolFront(k: Kit, w: number) {
  // Keep the door plane at the collision line. Only the head projects
  // out over the path, with the changing screens just behind its posts.
  k.box(0, 1.154, 0.032, w, 2.41, 0.088, '#c79769')
  for (let j = 1; j < 28; j++) k.box((j / 28 - 0.5) * w, 1.149, 0.08, 0.016, 2.39, 0.022, '#af815f')
  k.box(0, 2.24, 0.1, w, 0.205, 0.107, frost)
  for (const x of [-4.96, -2.03, 0.06]) shedDoor(k, x, 0.055, pool, frost)
  for (let i = 0; i < 3; i++) {
    const x = 2.32 + i * 1.88
    k.box(x, 1.12, 0.112, 1.82, 2.09, 0.064, i === 1 ? '#3c6057' : '#9bbab4')
    k.box(x - 0.913, 1.174, 0.155, 0.11, 2.35, 0.15, frost)
  }
  k.box(w / 2 - 0.08, 1.18, 0.155, 0.13, 2.37, 0.15, frost)
  k.box(4.2, 2.37, 0.415, 5.76, 0.139, 0.89, frost)
}

function shutteredWindow(k: Kit, x: number) {
  k.box(x, 1.66, 0.051, 1.67, 1.33, 0.14, '#d0bda6')
  k.box(x, 1.66, 0.116, 1.54, 1.195, 0.068, 'glass:#687c84')
  for (let i = -3; i <= 3; i++) k.box(x + 0.21 * i, 1.66, 0.174, 0.032, 1.184, 0.049, 'metal:#454546')
  for (const y of [1.07, 1.65, 2.25]) k.box(x, y, 0.201, 1.57, 0.046, 0.039, 'metal:#514d47')
  k.box(x, 0.977, 0.108, 1.766, 0.088, 0.234, 'stone:#c7ab94')
}

export default {
  id: 'w210068668',
  name: 'Cambridge Canoe Club and Sheep’s Green Learner Pool',
  aliases: ['Cambridge Canoe Club', 'Sheep’s Green Learner Pool'],
  // End of the concrete walk w975669832, looking at the boat store.
  view: [-53.217, 880.195, -61.901, 874.768, 1.88],
  eaves,
  roofRise: 2.12,
  wall: timber,
  roof: tile,
  mass(k, site) {
    const p = site.points
    const change = mix(p[14], p[15], 0.292)
    const changing = [p[0], p[1], change, p[15]]
    const kiosk = [p[2], p[3], p[14], change]
    sheet(
      k,
      changing.map(([x, z]): P3 => [x, 2.464, z]),
      'metal:#737677'
    )
    walls(k, site, 2.49, ({ w }) => k.box(0, 2.436, 0.035, w + 0.09, 0.155, 0.2, frost), changing)
    hippedCover(k, kiosk, 2.73, 1.32, 'slate:#c37251', fascia)
    clubHips(k, p)

    const enclosure = (a: Vec2, b: Vec2, h: number, paint: string) => {
      const dx = b[0] - a[0],
        dz = b[1] - a[1]
      k.box(
        (a[0] + b[0]) / 2,
        (h - 0.19) / 2,
        (a[1] + b[1]) / 2,
        Math.hypot(dx, dz) + 0.02,
        h + 0.19,
        0.12,
        paint,
        0,
        Math.atan2(-dz, dx)
      )
    }
    enclosure(p[1], change, 2.73, timber)
    enclosure(p[4], p[14], eaves, timber)
    walls(k, site, eaves, ({ w }, base, i) => {
      const h = i === 0 || i >= 14 ? 2.49 : i <= 3 ? 2.73 : eaves
      if (i >= 4 && i <= 13) {
        k.box(0, h - 0.08, 0.036, w + 0.091, 0.159, 0.113, fascia)
        k.box(0, h - 0.016, 0.115, w + 0.118, 0.089, 0.113, 'metal:#624e47')
      }
      const shade =
        i === 14 || i === 15 ? '#ac8b6b' : i === 0 ? '#c29570' : i >= 6 && i <= 11 ? '#633f35' : timber
      k.box(0, (h + base) / 2, -0.092, w + 0.05, h - base, 0.184, shade)
      if (i !== 0) lapBoards(k, w, h, '#392e28')
      if (w > 4.4 && i !== 0) {
        k.box(0, 0.084, 0.026, w, 0.33, 0.074, 'paintedStock:#554e45')
        k.cyl(0.21 - w / 2, h / 2 - 0.05, 0.088, 0.052, 0.052, h - 0.04, 'metal:#504740', 7)
      }
      if (i === 0) poolFront(k, w)
      if (i === 2) {
        k.box(-1.45, 1.04, 0.074, 1.99, 2.11, 0.125, '#dee7e1')
        k.box(-1.45, 1.05, 0.14, 1.77, 2.01, 0.073, '#43685f')
        k.box(-1.45, 1.06, 0.182, 0.066, 2.03, 0.05, frost)
        k.box(-1.45, 2.27, 0.22, 2.18, 0.16, 0.56, frost)
        k.box(0.879, 1.57, 0.083, 1.66, 0.61, 0.113, '#94755b')
        k.sign(0.879, 1.59, 0.148, 1.53, 0.48, 'LEARNER POOL', '#3a7553', '#f2f2df', 0, { height: 0.39 })
      }
      if (i === 4) {
        boatShutter(k, -3.04, 3.08)
        shutteredWindow(k, 0.35)
        boatShutter(k, 3.42, 2.96)
      }
      if (i === 6) {
        shedDoor(k, -2.41, 0.081, '#694538', '#c8b492')
        k.box(-1.4, 1.6, 0.117, 0.49, 0.53, 0.2, '#a6bc57')
        k.box(-1.4, 1.6, 0.221, 0.373, 0.377, 0.037, '#d9ddae')
        for (const x of [0.3, 2.95]) shutteredWindow(k, x)
      }
      if (i === 7 || i === 8) {
        const n = i === 7 ? 2 : 3
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) / n - 0.5) * w
          k.box(x, 2.21, 0.061, 1.52, 0.59, 0.107, '#d2c8b8')
          k.box(x, 2.21, 0.121, 1.36, 0.45, 0.049, 'glass:#495b60')
          k.box(x, 2.21, 0.146, 0.062, 0.48, 0.055, fascia)
        }
      }
      if (i === 10) shedDoor(k, -1.43, -0.065, '#5f3b2f', '#8f6251')
      if (i === 14) {
        // Northern end of the long rear wall rises to the pool pavilion.
        const len = w * 0.292
        k.box((len - w) / 2, 2.598, -0.066, len + 0.019, 0.27, 0.145, timber)
        shedDoor(k, 1.83, -0.01, '#6d9080', '#c9cfbb')
      }
    })
    return true
  },
} satisfies BuildingDetail
