import type { Kit } from '../kit'
import { black, ivory, shopGlass, sides } from './andrewArcadeRow'

// One business behind two distinct fascias. A new door on the 19 side
// would conflict with the surviving narrow brick pier and tablet.
const iron = '#28292e',
  mahogany = '#8e6044',
  brass = 'metal:#b89b6c'

export function cafe(k: Kit, x: number, w: number, door: boolean) {
  shopGlass(k, x, w, 3.567, black, door ? 0.012 : 0.224)
  k.box(x, 3.968, 0.054, w, 0.909, 0.18, black)
  k.box(x, 4.006, 0.149, w - 0.524, 0.492, 0.032, '#52b2eb')
  k.box(x, 4.413, 0.12, w + 0.041, 0.123, 0.216, iron)
  k.box(x, 3.681, 0.113, w - 0.334, 0.108, 0.134, iron)
  k.sign(x, 4.002, 0.176, 3.055, 0.415, 'CAFFÈ NERO', 'transparent', '#faf6e7', 0, {
    font: 'Arial, sans-serif',
    height: 0.985,
    weight: 900,
    tracking: 0.078,
    raised: true,
  })
  k.sign(x, 3.611, 0.19, 2.211, 0.149, 'THE ITALIAN COFFEE HOUSE', 'transparent', ivory, 0, {
    font: 'Arial, sans-serif',
    height: 0.904,
    weight: 600,
    tracking: 0.044,
  })
  for (const s of sides) {
    const u = x + s * (w / 2 - 0.141)
    k.box(u, 2.199, 0.069, 0.266, 4.415, 0.192, iron)
    k.box(u, 2.273, 0.162, 0.16, 3.782, 0.053, '#34343a')
    k.box(u, 0.154, 0.091, 0.287, 0.591, 0.237, 'stone:#9d907f')
    k.box(u, 4.252, 0.123, 0.318, 0.112, 0.203, black)
    k.box(u, 3.792, 0.134, 0.303, 0.127, 0.197, black)
  }
  // The doorway half has a deeper coffee bar behind the tables.
  if (door) return
  // Behind the window seats at No. 19 a short dresser carries the
  // existing cup trays. Line its recess and return the woodwork to floor.
  const span = w - 0.62
  k.box(x - span / 2, 1.772, -0.89, 0.082, 3.544, 1.78, '#ae7b52')
  k.box(x, 2.427, -1.75, span, 2.253, 0.079, '#d6ac80')
  k.box(x, 3.56, -0.887, span, 0.102, 1.77, '#e2d0ae')
  k.box(x, 0.769, -1.49, span, 1.51, 0.477, '#66432e')
  k.box(x, 1.537, -1.462, span + 0.036, 0.069, 0.61, '#b08761')
  for (let i = 0; i < 6; i++)
    k.box(x + span * ((i + 0.5) / 6 - 0.5), 0.795, -1.242, span / 6 - 0.057, 1.295, 0.038, mahogany)
  k.box(x, 2.756, -1.539, span, 0.095, 0.415, mahogany)
  k.box(x, 2.69, -1.364, span - 0.125, 0.044, 0.058, 'light:#ffdea5')
  for (const s of sides) {
    const u = x + s * 0.581
    k.box(u, 2.104, -1.664, 1.098, 0.873, 0.107, '#2c2324')
    k.sign(u, 2.363, -1.597, 0.736, 0.122, s < 0 ? 'COFFEE' : 'TEA', 'transparent', ivory)
    for (let i = 0; i < 4; i++)
      k.box(u, 2.213 - i * 0.12, -1.604, 0.729 - (i % 2) * 0.161, 0.026, 0.027, '#d6c6a8')
    k.at(x + s * 1.831, 1.934, -1.711, 0, () => coffeeShelf(k))
  }
}

// Folded coffee bags with a pale printed panel and pinched top seam.
export function coffeeShelf(k: Kit) {
  k.box(0, 0, 0.152, 1.039, 0.057, 0.334, mahogany)
  for (const [i, colour] of ['#3784b4', '#3784b4', '#30292c', '#cc8642', '#cc8642'].entries()) {
    const u = (i - 2) * 0.183
    k.box(u, 0.169, 0.168, 0.163, 0.284, 0.139, colour)
    k.box(u, 0.305, 0.172, 0.166, 0.063, 0.058, colour)
    k.box(u, 0.173, 0.241, 0.098, 0.082, 0.013, ivory)
  }
}

export function cafeTable(k: Kit, x: number) {
  k.rod(x, 2.267, -0.715, x, 3.578, -0.715, 0.012, iron)
  k.cyl(x, 2.244, -0.715, 0.069, 0.185, 0.226, brass, 10)
  k.cyl(x, 2.122, -0.715, 0.18, 0.147, 0.038, '!#ffcc87', 10)
  k.cyl(x, 0.387, -0.576, 0.045, 0.053, 0.747, black, 8)
  k.cyl(x, 0.066, -0.576, 0.244, 0.254, 0.052, iron, 10)
  k.cyl(x, 0.778, -0.576, 0.416, 0.416, 0.058, mahogany, 14)
  k.cyl(x + 0.127, 0.818, -0.451, 0.089, 0.073, 0.021, ivory, 9)
  k.cyl(x + 0.127, 0.877, -0.451, 0.057, 0.042, 0.098, ivory, 9)
  k.cyl(x + 0.127, 0.928, -0.451, 0.044, 0.044, 0.007, '#5c321e', 9)
  k.ball(x + 0.185, 0.881, -0.451, 0.022, 0.025, 0.014, ivory)
  k.box(x - 0.117, 0.911, -0.578, 0.168, 0.211, 0.032, '#b2926b', -0.126)
  for (const s of sides) {
    const u = x + s * 0.541
    k.box(u, 0.465, -0.673, 0.42, 0.093, 0.43, '#925c3e')
    k.box(u + s * 0.176, 0.683, -0.673, 0.067, 0.423, 0.431, '#6b412d', 0, 0, -s * 0.12)
    for (const d of [-0.163, 0.163]) k.box(u + s * 0.061, 0.223, -0.673 + d, 0.048, 0.439, 0.051, '#573929')
  }
}
