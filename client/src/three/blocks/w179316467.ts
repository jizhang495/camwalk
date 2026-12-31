import type { Kit } from '../kit'
import { glazed } from '../regional/placeParts'
import { opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import { face } from './grantchesterSchool'
import { alarm, casement, drop, frame, joint, plinth, roof, white, works } from './grantchesterWorks'
import { bottleShelf } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// John Sutton, https://www.geograph.org.uk/photo/7077248 and /5681260.
// The three sheets run almost to the ground. A single layer of glazing
// looks into the first bay, with the production area hidden beyond.
const eaves = 5.322
const trim = '#e7e7dd'
const oak = '#805d41'
const blue = '#a4c2c4'

function display(k: Kit, i: number) {
  // Low plinths with risers, boxed stock, bottles and little label cards.
  const w = i === 1 ? 1.616 : 1.144
  k.box(0, 0.307, 0, w, 0.395, 0.564, '#49413a')
  k.box(0, 0.511, 0, w + 0.061, 0.045, 0.614, '#c09d75')
  k.box(0, 0.705, -0.134, w - 0.107, 0.342, 0.234, oak)
  for (const j of [-1, 0, 1]) {
    const x = j * 0.264
    const y = j === 0 || i === 1 ? 0.879 : 0.536
    const z = y > 0.6 ? -0.143 : 0.131
    const body = j === i - 1 ? 'glass:#c4ad72' : 'glass:#77b0b3'
    k.cyl(x, y + 0.093, z, 0.053, 0.057, 0.184, body, 8)
    k.cyl(x, y + 0.216, z, 0.017, 0.034, 0.072, body, 8)
    k.cyl(x, y + 0.269, z, 0.019, 0.019, 0.047, '#b59b62', 8)
    k.box(x, y + 0.087, z + 0.054, 0.076, 0.086, 0.008, '#f2e5cb')
    if (y > 0.6) {
      k.box(x - 0.066, 0.701, 0.082, 0.129, 0.333, 0.123, j === 0 ? '#e1cfad' : '#728982')
      k.box(x - 0.066, 0.744, 0.147, 0.088, 0.055, 0.006, trim)
    }
  }
  k.box(0.316, 0.945, -0.034, 0.146, 0.156, 0.012, '#e1dcc8', -0.213)
}

function showroom(k: Kit, o: Opening) {
  const { x, w, head, sill, depth } = o
  k.at(x, 0, 0, 0, () => {
    k.box(0, 0.072, -2.246, w + 0.249, 0.089, 4.449, '#766454')
    k.box(0, 2.565, -2.272, w + 0.244, 0.147, 4.51, '#a59b86')
    k.box(0, 1.287, -4.451, w + 0.241, 2.46, 0.135, '#344340')
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.059), 1.208, -2.2, 0.137, 2.586, 4.373, '#4a5350')
      k.at(s * 1.794, 0.117, -4.373, 0, () => bottleShelf(k, 1.357, oak))
      k.box(s * 1.892, 2.21, -1.071, 2.897, 0.046, 0.054, frame)
      for (let i = -2; i <= 2; i++) {
        const u = s * 1.892 + i * 0.558
        k.cyl(u, 2.146, -1.071, 0.054, 0.062, 0.098, frame, 7)
        k.cyl(u, 2.08, -1.071, 0.045, 0.045, 0.041, 'light:#ffd491', 7)
      }
      k.box(s * 1.892, 2.359, -1.071, 0.022, 0.278, 0.022, frame)
    }
    // Counter visible between the cases. Leave the middle aisle open.
    k.box(0.349, 0.55, -2.979, 2.867, 0.885, 0.617, '#506361')
    k.box(0.349, 1.019, -2.979, 2.979, 0.074, 0.699, '#bc9767')
    for (const [i, u] of [-w / 3, 0.196, w / 3].entries())
      k.at(u, 0, i === 1 ? -0.959 : -0.731, i === 2 ? -0.128 : 0, () => display(k, i))

    const h = head - sill
    panel(k, 0, (sill + head) / 2, -depth, w, h, 'plateGlass:#a1b7be')
    for (let i = 0; i <= 3; i++)
      k.box((i / 3 - 0.5) * (w - 0.076), (sill + head) / 2, -depth + 0.056, 0.076, h, 0.143, trim)
    for (const y of [sill + 0.048, head - 0.043]) k.box(0, y, -depth + 0.055, w, 0.086, 0.142, trim)
    // The later window graphic is a continuous ring. Share the radial
    // edges so there are no slivers of light between the segments.
    const rim = (a: number, r: number): Point => [r * Math.cos(a), 1.293 + r * Math.sin(a), -depth + 0.012]
    for (let i = 0; i < 28; i++) {
      const a = (Math.PI * i) / 14,
        b = (Math.PI * (i + 1)) / 14
      sheet(k, rim(a, 0.58), rim(a, 0.686), rim(b, 0.686), rim(b, 0.58), blue)
    }
    k.box(0, 0.034, 0.026, w + 0.156, 0.173, 0.174, 'stone:#b7b6ad')
    k.box(0, 2.444, 0.079, 8.166, 0.551, 0.192, 'enamel:#bad6d4')
    k.box(0, 2.746, 0.13, 8.257, 0.086, 0.303, '#d9dcd6')
    k.box(0, 2.157, 0.086, 8.181, 0.035, 0.214, '#577472')
    k.sign(0, 2.45, 0.184, 4.557, 0.388, 'CAMBRIDGE DISTILLERY', 'transparent', '#263d47', 0, {
      font: 'Arial, sans-serif',
      weight: 600,
      height: 0.919,
      tracking: 0.038,
      border: false,
    })
  })
}

// The east wall beyond the hedge has a dark boarded projection with
// a small pitched hood. Its lower part is screened in both views.
function east(k: Kit, d: number) {
  const lights = [
    opening(d - 14.9, 1.672, 3.961, 4.67, 0.099),
    opening(d - 13.06, 1.113, 3.971, 4.681, 0.099),
    opening(d - 6.08, 0.922, 4.164, 4.979, 0.104),
    opening(d - 3.71, 1.327, 3.833, 5.046, 0.104),
  ]
  const rear = d - joint
  face(k, rear, eaves - drop, [lights[0]], white)
  k.at(rear, 0, 0, 0, () =>
    face(
      k,
      joint,
      eaves,
      lights.slice(1).map((o) => ({ ...o, x: o.x - rear })),
      white
    )
  )
  for (const o of lights) casement(k, o, o.w > 1.176)
  k.at(d - 9.46, 0, 0, 0, () => {
    k.box(0, 3.678, 0.114, 3.795, 2.405, 0.336, '#3c3b34')
    for (let i = 0; i < 16; i++) k.box(0, 2.555 + i * 0.147, 0.295, 3.803, 0.138, 0.047, '#4a4942', -0.084)
    k.box(0, 5.036, 0.207, 3.961, 0.09, 0.629, roof, 0.711)
    k.box(0, 4.819, 0.443, 3.937, 0.134, 0.096, frame)
    k.at(0, 0, 0.322, 0, () => {
      glazed(k, -0.754, 3.264, 1.368, 1.235, { frame, glass: 'glass:#969888', lights: 4, sill: frame })
      for (const x of [0.477, 1.406])
        glazed(k, x, 4.069, 0.559, 0.606, { frame, glass: 'glass:#78807e', lights: 1, sill: frame })
    })
  })
  for (const x of [d - 13.965, d - 7.418]) {
    const h = x < rear ? eaves - drop : eaves
    k.cyl(x, h / 2 - 0.046, 0.063, 0.043, 0.043, h, frame, 7)
  }
}

export default {
  id: 'w179316467',
  name: 'Cambridge Distillery, Grantchester',
  aliases: ['Cambridge Distillery'],
  tenantUnverified: true,
  view: [-1585.58, 2643.047, -1587.7, 2657.3, 2.44],
  wall: white,
  roof,
  eaves,
  roofRise: 7.413 - eaves,
  mass(k, b) {
    works(k, b, eaves, 7.413, true, (w, d) => {
      const shop = opening(4.213, 7.177, 0.118, 2.163, 0.104)
      const lights = [
        opening(1.96, 1.175, 3.665, 4.966, 0.087),
        opening(4.307, 1.606, 3.665, 4.966, 0.087),
        opening(6.597, 1.064, 3.665, 4.966, 0.087),
      ]
      face(k, w, eaves, [shop, ...lights], white)
      for (const [i, o] of lights.entries()) casement(k, o, i === 1)
      plinth(k, 0, shop.x - shop.w / 2)
      plinth(k, shop.x + shop.w / 2, w)
      showroom(k, shop)
      alarm(k, 0.581, 3.189)
      k.box(w - 0.397, 2.837, 0.084, 0.269, 0.175, 0.136, '#c0c2bf')
      k.at(0, 0, -d, -Math.PI / 2, () => east(k, d))
      k.at(w, 0, 0, Math.PI / 2, () => {
        face(k, joint, eaves, [], white)
        k.at(joint, 0, 0, 0, () => face(k, d - joint, eaves - drop, [], white))
        for (const x of [3.486, 8.312, 14.623])
          glazed(k, x, 3.725, 1.348, 1.181, { frame, transom: 0.693, sill: frame })
        // Closed service entrance on the drive between the gables.
        k.box(2.579, 1.136, 0.038, 1.367, 2.241, 0.081, frame)
        k.box(2.579, 1.121, 0.086, 1.246, 2.199, 0.042, 'enamel:#d5d6d2')
        k.box(2.952, 1.028, 0.129, 0.128, 0.035, 0.039, frame)
      })
    })
    return true
  },
} satisfies BuildingDetail
