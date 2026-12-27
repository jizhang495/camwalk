import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { pitch } from '../regional/magdaleneRiver'
import { cover, strip } from '../regional/wallFrame'
import { at, elevation, masonry, mix, opening, panel, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The 2015 view from the north-east shows the low boards, splayed corners,
// projecting square roof and glazed screens. Show its later refreshment use.
// https://www.geograph.org.uk/photo/4350364
const green = 'enamel:#244039'
const dark = '#302a24'
const eaves = 2.56
const sides = [-1, 1]

function planks(k: Kit, x: number, w: number, base: number, top: number) {
  const colours = ['#5c4134', '#634637', '#594339']
  for (let i = 0; top - i * 0.15 > base; i++) {
    const y = top - i * 0.15
    const h = Math.min(y - base, 0.146)
    k.box(x, y - h / 2, 0.016, w, h, 0.05, colours[i % 3], -0.061)
  }
}

// The hatches face the park. Keep one sheet of clear glass over each counter.
function serving(k: Kit, o: Opening, east: boolean) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2
  panel(k, x, y, -depth, w, head - sill, '#665643', 0.88, 0.48)
  k.box(x, sill + 0.029, -0.221, w + 0.162, 0.069, 0.893, '#b39164')
  k.box(x, 1.556, -0.492, w - 0.123, 0.056, 0.271, '#866044')
  // Stacks of cups and a row of bottled drinks against the back.
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.052), y, 0.027, 0.115, head - sill, 0.143, green)
    k.box(x + s * w * 0.177, y, 0.028, 0.055, head - sill, 0.081, green)
    const u = x + s * (w / 2 - 0.238)
    k.cyl(u, 1.205, -0.206, 0.082, 0.066, 0.292, '#efe3cd', 8)
    for (let i = 0; i < 4; i++) k.cyl(u, 1.238 + i * 0.034, -0.206, 0.088, 0.088, 0.018, '#b9a78a', 8)
  }
  for (let i = 0; i < 7; i++) {
    const u = x + (i - 3) * 0.197
    const tint = ['#a05c3a', '#8a9d83', '#dca048'][(i + Number(east)) % 3]
    k.cyl(u, 1.677, -0.446, 0.056, 0.056, 0.196, tint, 6)
    k.cyl(u, 1.803, -0.446, 0.026, 0.026, 0.061, 'metal:#ceccb3', 6)
    k.box(u, 1.67, -0.395, 0.077, 0.075, 0.008, '#e2ddcc')
  }
  if (east) {
    k.box(x + 0.15, 1.24, -0.341, 0.511, 0.36, 0.351, 'metal:#b5af9e')
    k.box(x + 0.15, 1.32, -0.161, 0.524, 0.137, 0.062, '#242628')
    k.box(x + 0.15, 1.132, -0.145, 0.379, 0.106, 0.04, '#3c3c3b')
  }
  panel(k, x, y, -0.019, w, head - sill, 'plateGlass:#b0c9c2')
  k.box(x, head + 0.025, 0.058, w + 0.268, 0.156, 0.147, green)
}

function poster(k: Kit, x: number, iceCream: boolean) {
  k.box(x, 1.507, 0.053, 0.643, 0.914, 0.053, green)
  panel(k, x, 1.507, 0.087, 0.587, 0.844, iceCream ? '#99b4ad' : '#813c32')
  if (iceCream) {
    k.tri([x, 1.178, 0.094], [x + 0.149, 1.61, 0.094], [x - 0.149, 1.61, 0.094], '#ce9555')
    for (const s of sides)
      k.ball(x + s * 0.079, 1.645, 0.102, 0.117, 0.124, 0.01, s > 0 ? '#f3e3bc' : '#e6a498')
    k.ball(x, 1.75, 0.112, 0.118, 0.119, 0.008, '#f8eee3')
  } else {
    panel(k, x, 1.463, 0.099, 0.304, 0.325, '#f6ead1')
    panel(k, x, 1.613, 0.106, 0.359, 0.069, '#ccac8e')
    panel(k, x, 1.451, 0.113, 0.306, 0.108, '#bc8545')
    panel(k, x, 1.299, 0.117, 0.45, 0.028, '#e6ceac')
  }
}

export default {
  id: 'w1047168474',
  name: 'Christ’s Pieces Kiosk',
  view: [487.538, -152.697, 479.29, -152.247, 1.67],
  wall: '#604537',
  roof: 'slate:#76654b',
  eaves,
  roofRise: 1.71,
  mass(k, site) {
    const p = site.points
    const centre = mix(p[0], p[2], 0.5)
    const apex = at(centre, eaves + 1.71)
    const rim = p.map((q) => at(mix(centre, q, 1.32), eaves))
    pitch(
      k,
      rim.map(([x, , z]): Point => [x, eaves - 0.123, z]),
      '#4d4337'
    )
    // The exposed canopy extends well outside the mapped walls. Only the
    // attached posts are modelled so the walk around the kiosk stays clear.
    for (let i = 0; i < 4; i++) {
      const a = rim[i],
        b = rim[(i + 1) % 4]
      cover(k, [a, b, apex], coat(i % 2 ? 'plain:#675b47' : 'plain:#6b6049'))
      strip(k, a, apex, 0.092, 0.131, '#605840')
      strip(k, a, b, 0.167, 0.129, 'enamel:#333b33')
      strip(k, [a[0], a[1] - 0.117, a[2]], [b[0], b[1] - 0.117, b[2]], 0.089, 0.106, dark)
    }
    // Clip the corners above a full rectangular plinth. The greatest setback
    // at walking height is 24 cm, inside the player's collision radius.
    const corners = p.flatMap((q, i) => {
      const r = p[(i + 1) % 4]
      const f = 0.34 / Math.hypot(q[0] - r[0], q[1] - r[1])
      elevation(k, site, q, r, (w, base) => panel(k, 0, (base + 0.18) / 2, 0, w, 0.18 - base, 'stone:#897c6c'))
      return [mix(q, r, f), mix(r, q, f)]
    })
    pitch(
      k,
      p.map((q) => at(q, 0.18)),
      'stone:#978c7b'
    )
    corners.forEach((a, i) =>
      elevation(k, site, a, corners[(i + 1) % 8], (w, base, grade) => {
        if (i % 2) {
          k.box(0, (0.18 + eaves) / 2, -0.047, w, eaves - 0.18, 0.094, green)
          k.box(0, 1.55, 0.021, w - 0.125, 1.06, 0.058, 'glass:#40554f')
          k.box(0, 1, 0.036, w + 0.064, 0.07, 0.166, dark)
          return
        }
        const rear = i === 0,
          east = i === 2
        const bay = rear ? opening(0, 1.054, 0.18, 2.197, 0.17) : opening(0, w - 1.866, 0.989, 2.122, 0.63)
        masonry(k, w, 0.18, eaves, dark, [bay])
        for (const s of sides) k.box(s * (w / 2 - 0.043), 1.315, 0.047, 0.116, 2.37, 0.129, green)
        if (rear) {
          const foot = grade(0)
          const mid = (foot + bay.head) / 2
          panel(k, 0, (bay.sill + bay.head) / 2, -bay.depth, bay.w, bay.head - bay.sill, '#251d19')
          k.box(0, mid, -0.123, 0.924, bay.head - foot, 0.057, green)
          for (let j = -3; j <= 3; j++)
            panel(k, j * 0.112, mid, -0.087, 0.012, bay.head - foot - 0.12, '#102e26')
          for (const s of sides) {
            k.box(s * 0.5, mid, -0.017, 0.086, bay.head - foot, 0.135, '#4a3731')
            planks(k, (s * (w + 1.054)) / 4, (w - 1.054) / 2, 0.18, 2.285)
          }
          k.box(0, (0.208 + base) / 2, 0.036, 1.1, 0.208 - base, 0.361, 'stone:#9e9180')
          k.box(-0.359, foot + 1.097, -0.053, 0.155, 0.034, 0.112, 'metal:#c5b994')
          k.box(0, 2.214, 0.033, 1.152, 0.106, 0.116, green)
        } else {
          serving(k, bay, east)
          planks(k, 0, w, 0.18, bay.sill)
          for (const s of sides) {
            const u = s * (w / 2 - 0.472)
            planks(k, u, 0.935, bay.sill, 2.231)
            if (s === 1 || east) poster(k, u, east ? s === 1 : i === 4)
          }
        }
        k.box(0, 2.303, 0.037, w, 0.152, 0.167, green)
      })
    )
    return true
  },
} satisfies BuildingDetail
