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
  const counter = door ? x + 1.115 : x,
    span = door ? 2.814 : w - 0.58
  k.box(counter, 1.124, -1.5, span, 0.786, 0.443, mahogany)
  k.box(counter, 1.537, -1.469, span + 0.06, 0.069, 0.516, '#b08761')
  k.box(x, 2.086, -1.695, w - 0.92, 0.882, 0.12, '#241f22')
  for (const d of [-1.15, 0, 1.15]) {
    k.box(x + d, 2.105, -1.619, 1.021, 0.666, 0.036, '#44352e')
    for (let i = 0; i < 4; i++)
      k.box(x + d, 2.312 - i * 0.127, -1.592, 0.729 - (i % 2) * 0.161, 0.026, 0.027, '#d6c6a8')
  }
}

export function cafeTable(k: Kit, x: number) {
  k.rod(x, 2.267, -0.715, x, 3.578, -0.715, 0.012, iron)
  k.cyl(x, 2.244, -0.715, 0.047, 0.136, 0.226, brass, 10)
  k.cyl(x, 2.122, -0.715, 0.125, 0.101, 0.028, '!#ffcc87', 10)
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
