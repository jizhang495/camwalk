import { terrain, type Kit } from '../../kit'
import { paintBlockPlan } from '../homeBlockPaint'
import { planBlock } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { alongParts, glazed, pave, sheet } from '../placeParts'
import { angle, corner, fence, north, south, wall } from './plans/grangeRugby'

// CURUFC looking west from Grange Road, Stephen Craven, 25 August 2025.
// https://www.geograph.org.uk/photo/8138668
// The east gallery, external stair, board and timber fence are visible.
// Later proposals include a different bottom flight and entrance gates.
// https://docs.planning.org.uk/20251224/179/T7FC2VDXHT500/ymb9uhn1ymic5in3.pdf
// Keep the dated view and open drive. The EA eaves and ridge, far return
// and side openings come from w163615826. Gallery depth and levels,
// plan of the lower flight, apron edges and obscured bays are estimates.
const pavilion = planBlock(
  [
    'w163615823',
    'store',
    {
      front: 3,
      eaves: 3.4,
      ridge: 8.4,
      roof: 'gable',
      bars: [
        { at: [0, 33.45, 0, 17.1] },
        { at: [33.4, 36.7, 0, 17.1], roof: 'flat', ridge: 3.4, cover: 'felt:#454447' },
        { at: [-9.25, 0.8, -0.53, 9.53], roof: 'hip', ridge: 5.7 },
      ],
      cover: 'slate:#575459',
      wall: 'brick:#82513c:#81654e:0.7',
      frame: '#ece3d3',
      walls: { 3: ['wDwwwwwwwwDw'], 4: ['.'], 5: ['.s.s.s.s.s.'], 8: ['wdw'], 9: ['ww'] },
      piers: 0.12,
      canopy: 'slab',
      door: '#3b5556',
      paths: false,
    },
  ],
  []
)

const white = '#eeeae1',
  steel = 'enamel:#242322',
  brick = 'brick:#e6c4b0:#836957:0.7'

function stairs(k: Kit) {
  const rail = (a: number, b: number, y: number, h: number, z: number) => {
    const n = Math.ceil((b - a) / 0.204)
    for (let i = 0; i <= n; i++)
      k.box(a + ((b - a) * i) / n, y + ((h - y) * i) / n + 0.51, z, 0.046, 1.04, 0.046, steel)
    for (const lift of [0.08, 1.04]) k.rod(a, y + lift, z, b, h + lift, z, 0.045, steel, 6)
  }
  const flight = (a: number, b: number, y: number, rise: number, z: number) => {
    const tread = (b - a) / 12
    for (let i = 0; i < 12; i++)
      k.box(a + (i + 0.5) * tread, y + ((i + 0.5) * rise) / 12 - 0.04, z, tread, 0.08, 1.08, steel)
    for (const edge of [z - 0.53, z + 0.53]) {
      k.rod(a, y - 0.06, edge, b, y + rise - 0.06, edge, 0.106, steel, 6)
      rail(a, b, y, y + rise, edge)
    }
  }
  // Two upper flights meet the lower landing. The descent turns back
  // against the brick wall, leaving the front of the stair open.
  for (const [a, b, h] of [
    [4.95, 8.86, 4.4],
    [11.68, 12.86, 2.2],
    [15.88, 17.05, 4.4],
  ]) {
    k.box((a + b) / 2, h - 0.1, 1.2, b - a, 0.2, 2.32, steel)
    rail(a, b, h, h, 2.33)
    for (const x of [a + 0.07, b - 0.07]) k.box(x, h / 2 - 0.06, 2.3, 0.12, h + 0.12, 0.12, steel)
  }
  flight(8.86, 11.68, 4.4, -2.2, 1.8)
  flight(12.86, 15.88, 2.2, 2.2, 1.8)
  flight(12.86, 15.88, 2.2, -2.2, 0.64)
}

function gallery(k: Kit) {
  k.box(5.65, 5.8, -1.5, 11.3, 4.94, 3.22, brick)
  k.box(14.15, 3.87, -1.5, 5.7, 1.06, 3.22, brick)
  k.box(8.51, 8.24, -1.45, 17.25, 0.22, 3.74, white)
  k.box(8.51, 8.39, -1.45, 17.33, 0.08, 3.78, 'metal:#858784')
  k.box(14.13, 8.06, -1.45, 5.74, 0.15, 3.62, '#464643')
  for (const x of [11.35, 14.14, 16.94]) k.box(x, 6.24, 0.12, 0.14, 3.81, 0.14, white)
  for (const z of [-1.32, -2.81]) k.box(16.94, 6.24, z, 0.14, 3.81, 0.14, white)
  k.box(12.74, 4.99, 0.13, 2.75, 1.2, 0.09, white)
  for (let i = 0; i < 5; i++) k.box(12.74, 4.55 + i * 0.24, 0.18, 2.72, 0.018, 0.018, '#928f88')
  k.cyl(16.99, 8.72, 0.31, 0.061, 0.096, 8.89, white, 8)
  k.ball(16.99, 13.2, 0.31, 0.09, 0.09, 0.09, '#514c48')
  // The large upper sash has four horizontal rows. Keep the lower
  // spandrel opaque, with the opening onto the left landing beside it.
  k.at(0, 0, 0.12, 0, () => {
    k.box(2.43, 4.72, 0.06, 4.86, 2.52, 0.1, '#c8cbca')
    for (let i = 0; i < 3; i++) k.box(2.43, 4.11 + 0.63 * i, 0.116, 4.86, 0.023, 0.016, '#9d9d99')
    glazed(k, 6.65, 4.4, 3.63, 1.66, { lights: 4, frame: white, sill: '' })
    for (const [x, w, lights] of [
      [2.43, 4.83, 10],
      [6.69, 3.67, 8],
    ]) {
      glazed(k, x, 6, w, 2.06, { lights, frame: white, transom: 0.5, glass: 'glass:#293641' })
      for (const y of [6.53, 7.53]) k.box(x, y, 0.049, w, 0.062, 0.046, white)
    }
    for (const x of [9.1, 9.85]) k.ball(x, 5.9, 0.09, 0.195, 0.195, 0.13, white)
  })
  // White paired entrance doors and the narrow light over the ground floor.
  k.at(0, 0, 0.12, 0, () => {
    glazed(k, 3.01, 0.04, 1.94, 2.7, { transom: 0.48, sill: '' })
    k.box(3.01, 3.04, 0.23, 3.55, 0.64, 0.52, '#aebabc')
    k.box(3.01, 3.36, 0.24, 3.61, 0.09, 0.57, '#36373a')
    glazed(k, 6.92, 2.06, 1.39, 1.77, { transom: 0.58 })
    // The lower glazing is visible beneath the central landing. Leave
    // the small fascia unlettered where the parked cars obscure it.
    glazed(k, 12.22, 0.14, 4.66, 1.93, { lights: 5, transom: 0.66, frame: '#ccd2cc' })
  })
  stairs(k)
  k.box(12.25, 2.09, 2.39, 4.71, 0.54, 0.08, '#d9ded9')
  k.box(12.25, 1.78, 2.41, 4.82, 0.1, 0.19, '#4f3135')
  for (const x of [10.23, 14.27]) k.box(x, 2.1, 2.44, 0.3, 0.28, 0.02, '#913334', 0, 0, 0.71)
}

function stroke(k: Kit, x: number, y: number, u: number, v: number, z: number, w: number, tint: string) {
  const r = (0.5 * w) / Math.hypot(u - x, v - y)
  const dx = (y - v) * r,
    dy = (u - x) * r
  sheet(
    k,
    [
      [x - dx, y - dy, z],
      [u - dx, v - dy, z],
      [u + dx, v + dy, z],
      [x + dx, y + dy, z],
    ],
    tint
  )
}

// A simplified heraldic lion in flat ink. The paws and curled tail are
// separate strokes so the distant silhouette stays readable on the board.
function lion(k: Kit) {
  const red = '#a21d37'
  sheet(
    k,
    [
      [-0.19, -0.1, 0],
      [0.22, -0.033, 0],
      [0.17, 0.07, 0],
      [-0.21, 0.06, 0],
    ],
    red
  )
  sheet(
    k,
    [
      [-0.27, -0.06, 0],
      [-0.12, -0.1, 0],
      [-0.08, 0.15, 0],
      [-0.21, 0.21, 0],
    ],
    red
  )
  for (const [x, y, u, v, w] of [
    [-0.19, 0.15, -0.3, 0.13, 0.073],
    [-0.23, -0.01, -0.34, 0.03, 0.053],
    [-0.33, 0.012, -0.35, 0.13, 0.049],
    [-0.18, -0.056, -0.28, -0.17, 0.066],
    [-0.25, -0.17, -0.34, -0.17, 0.05],
    [0.07, 0.02, 0.11, -0.12, 0.076],
    [0.11, -0.1, 0.02, -0.15, 0.046],
    [0.16, 0.016, 0.29, -0.09, 0.085],
    [0.28, -0.069, 0.34, -0.16, 0.058],
    [0.35, -0.16, 0.26, -0.18, 0.043],
    [0.15, 0.017, 0.26, 0.061, 0.024],
    [0.25, 0.053, 0.23, 0.126, 0.022],
    [0.24, 0.118, 0.15, 0.147, 0.02],
    [0.16, 0.147, -0.014, 0.123, 0.025],
  ])
    stroke(k, x, y, u, v, 0.001, w, red)
  stroke(k, -0.21, 0.149, -0.183, 0.144, 0.004, 0.018, white)
}

function board(k: Kit) {
  k.box(0, 3.45, 0, 2.68, 1.67, 0.08, '#f3f5f5')
  k.at(0, 3.42, 0.049, 0, () => lion(k))
  const title = { height: 0.95, weight: 600, border: false, pixelsPerMetre: 248, font: 'Georgia,serif' }
  const lower = { ...title, font: 'Arial,sans-serif' }
  const ink = '#55192a'
  k.sign(0, 4.06, 0.055, 2.27, 0.22, 'Cambridge University', 'transparent', ink, 0, title)
  k.sign(0, 3.81, 0.055, 2.53, 0.208, 'Rugby Union Football Club', 'transparent', ink, 0, title)
  k.sign(0, 3.08, 0.055, 2.06, 0.145, 'Welcome to Grange Road,', 'transparent', ink, 0, lower)
  k.sign(0, 2.93, 0.055, 1.88, 0.115, 'the Home of Light Blue Rugby', 'transparent', ink, 0, lower)
}

function parking(k: Kit) {
  k.box(0, 0, 0, 1.08, 0.31, 0.026, '#eeefed')
  const print = { height: 0.88, font: 'Arial,sans-serif', border: false, pixelsPerMetre: 246 }
  k.sign(-0.38, 0, 0.018, 0.228, 0.228, 'P', '#355c7d', '#f2f3ee', 0, print)
  k.sign(0.129, 0.049, 0.018, 0.7, 0.112, 'Authorised', 'transparent', '#343434', 0, print)
  k.sign(0.129, -0.055, 0.018, 0.7, 0.112, 'vehicles only', 'transparent', '#343434', 0, print)
}

export default {
  homes: {
    w163615823(k) {
      paintBlockPlan(k, pavilion)
      k.at(corner[0], 0, corner[1], angle, () => gallery(k))
    },
  },
  *paint(k) {
    // The surfaced parking area widens towards the pavilion. Continue the
    // tarmac over the private lane, short of the Grange Road carriageway.
    pave(
      k,
      [
        wall[0],
        [-843.7, 160.83],
        [-843.7, 159.1],
        [-846.23, 158.65],
        [-846.46, 160.43],
        [-892.22, 152.98],
        corner,
        [-889.2, 131],
        [-874, 134],
        [-841, 149.3],
        [-831.3, 156.7],
        north,
        [-827.78, 161.55],
      ],
      -0.012,
      'asphalt:#afa79b'
    )
    yield
    yield* alongParts(k, wall, 3.1, (w) => {
      k.box(0, 0.61, 0, w, 1.47, 0.35, brick)
      k.cyl(0, 1.33, 0, 0.197, 0.197, w, 'castConcrete:#7e776b', 10, 0, 0, Math.PI / 2)
      for (let i = 0; i < 5; i++)
        k.cyl(w * ((i + 0.5) / 5 - 0.5), 1.33, 0, 0.2, 0.2, 0.018, '#534e46', 10, 0, 0, Math.PI / 2)
    })
    const tints = ['#8c887e', '#78776d', '#9a978b', '#817f75', '#918d81']
    yield* alongParts(k, fence, 2.05, (w, section) => {
      const n = Math.round(w / 0.177)
      k.box(0, 0.045, 0, w, 0.215, 0.084, 'castConcrete:#90887b')
      k.box(0, 1.13, -0.011, w, 2.01, 0.012, 'matte:#443e39')
      for (const y of [0.54, 1.81]) k.box(0, y, -0.029, w, 0.092, 0.044, 'matte:#665e50')
      for (let i = 0; i < n; i++) {
        const tint = tints[(section * 3 + i * 7 + Math.floor(i / 3)) % tints.length]
        const x = w * ((i + 0.5) / n - 0.5)
        k.box(x, 1.148, 0.02, w / n - 0.01, 2.026, 0.046, 'matte:' + tint)
        if (i % 3 !== 1) {
          const split = (i * 0.47 + section * 0.28) % 1
          stroke(k, x - 0.006, 0.14, x - 0.012, 0.26 + split * 0.3, 0.045, 0.011, '#655f54')
          stroke(k, x + 0.044, 2.16, x + 0.037, 2.07 - split * 0.18, 0.045, 0.009, '#6c685d')
        }
      }
    })
    terrain(k, () => {
      k.box(south[0], 1.04, south[1], 0.29, 2.28, 0.29, 'castConcrete:#938c7e', 0, 0.16)
      k.box(north[0], 1.09, north[1], 0.28, 2.41, 0.28, 'matte:#675e52', 0, 0.16)
      k.cyl(north[0], 2.369, north[1], 0.121, 0.2, 0.15, 'matte:#60574c', 4, 0, Math.PI / 4 + 0.16)
      k.at(-826.81, 1.6, 156.45, 1.49, () => parking(k))
      k.at(-826.61, 1.6, 153.97, 1.49, () => parking(k))
      // Two posts behind the timber line carry the plate on brackets.
      // The plate faces the approach, so the northern bracket is longer.
      for (const [x, z, end] of [
        [-826.95, 157.01, -826.87],
        [-826.8, 155.21, -826.08],
      ]) {
        k.cyl(x, 2.43, z, 0.048, 0.048, 0.71, 'metal:#a5aeae', 8)
        k.rod(x, 2.73, z, end, 2.73, z, 0.043, 'metal:#959c9e', 8)
      }
      k.at(-826.5, 0, 156.18, 1.12, () => board(k))
    })
  },
} satisfies Place
