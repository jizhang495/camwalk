import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { backBar, bench, millRoom, pendant } from './millRoadWindowRooms'
import { bistro, cup } from './shopProps'

const ink = '#242426',
  steel = 'metal:#b6bcbd',
  wood = '#a16b41',
  green = '#406555',
  ivory = '#f6efe5'
const sides = [-1, 1]
const quarter = Math.PI / 2

// Scott’s All Day occupies two surveyed plots. The floor meets at their
// shared edge between the piers in the 2025 plan. Room depth is estimated.
// https://docs.planning.org.uk/20250807/179/T0BPAXDXI8Q00/ywampqkx9unhcwl4.pdf#page=6
// https://www.scottsallday.com/
function cafeTable(k: Kit) {
  k.cyl(0, 0.026, 0, 0.218, 0.247, 0.052, ink, 10)
  k.cyl(0, 0.38, 0, 0.042, 0.058, 0.66, ink, 8)
  k.cyl(0, 0.738, 0, 0.389, 0.389, 0.056, wood, 14)
  cup(k, 0.193, 0.823, -0.133, 0.059, 0.046, 0.114, steel, 8)
  for (const s of sides) {
    k.box(0.193 + s * 0.018, 0.921, -0.133, 0.024, 0.147, 0.043, s < 0 ? ivory : steel, 0, 0, -s * 0.157)
    for (const t of sides) k.box(s * 0.178, 0.213, 0.74 + t * 0.175, 0.036, 0.426, 0.036, '#62452f')
  }
  k.box(0, 0.452, 0.74, 0.444, 0.054, 0.442, wood)
  k.box(0, 0.653, 0.94, 0.414, 0.434, 0.058, '#765232', -0.07)
  // The plate, pizza and toppings rest on solid surfaces, hiding each base.
  cup(k, -0.072, 0.778, 0, 0.153, 0.137, 0.024, ivory, 12)
  cup(k, -0.072, 0.802, 0, 0.132, 0.13, 0.024, '#c67d38', 12)
  for (let i = 0; i < 6; i++)
    cup(
      k,
      -0.072 + 0.083 * Math.cos(i),
      0.818,
      0.083 * Math.sin(i),
      0.027,
      0.025,
      0.01,
      i % 2 ? '#a63c27' : '#e7bb5c',
      5
    )
}

// Scott's oven photographed behind the stainless steel counter.
// https://images.squarespace-cdn.com/content/v1/65816d064e3f2d3e3a508868/f0fd445d-7297-43be-996e-67736a51bdae/Scott%27s%2BAll%2BDay-46.jpeg
function pizzaOven(k: Kit, h: number) {
  const r = 0.8,
    d = 1.1,
    z = d / 2 - 0.069
  k.box(0, 0.08, 0, 2.02, 0.16, d - 0.08, ink)
  k.box(0, 0.56, 0, 2.13, 0.8, d, steel)
  k.box(0, 0.995, 0, 2.154, 0.07, d + 0.022, ink)
  k.ball(0, 1.033, 0, r, 0.65, d * 0.488, '#8f492e')
  k.cyl(0, (h + 1.535) / 2, -d * 0.16, 0.118, 0.118, h - 1.535, steel, 8)
  k.box(0, 1.196, z, 0.709, 0.332, 0.136, ink)
  k.box(0, 1.165, z + 0.071, 0.639, 0.222, 0.009, '!#bc4a23')
  for (let j = -2; j <= 2; j++) {
    k.cyl(j * 0.103, 1.122, z + 0.084, 0.007, 0.032, 0.104 + (j % 2) * 0.042, '!#ffae39', 6)
  }
  k.box(0, 1.037, z, 0.798, 0.026, 0.201, steel)
}

export function scottsCorner(k: Kit, w: number, h: number) {
  // A standalone street export ends here. In the district the adjoining
  // room continues through the openings between piers into No. 113.
  const sides = k.scope === 'building' ? [1, 2] : [2]
  millRoom(
    k,
    [
      [0, 0],
      [w, 0],
      [w + 0.079, -7.303],
      [-1.643, -7.303],
      [-1.724, -2.119],
    ],
    sides,
    h,
    'stock:#a88868',
    '#80624d'
  )
  k.at(-1.32, 0, -3.846, quarter, () => bench(k, 3.14, green))
  for (const z of [-3.102, -4.47]) {
    k.at(-0.503, 0, z, quarter, () => cafeTable(k))
    pendant(k, -0.503, z, h, steel)
  }
  k.at(2.225, 0, -1.21, 0, () => bistro(k, wood, green))
  k.at(2.242, 0, -3.355, 0.163, () => bistro(k, wood, green))
  for (const [x, z] of [
    [2.225, -1.21],
    [2.242, -3.355],
    [1.237, -5.312],
    [3.272, -5.312],
  ])
    pendant(k, x, z, h, steel)
  for (const [x, z, d] of [
    [4.03, -0.95, 1.82],
    [2.096, -4.491, 0.42],
    [4.099, -4.538, 0.66],
  ]) {
    k.box(x, h / 2, z, 0.212, h, d, 'stock:#dfceb2')
    k.box(x, 0.076, z, 0.24, 0.152, d + 0.03, '#654b38')
    k.box(x, h - 0.054, z, 0.261, 0.108, d + 0.049, ivory)
  }
  k.at(1.32, 0, -5.64, 0, () => counter(k, 5.371, '#754328', steel))
  k.at(2.917, 0, -6.701, 0, () => pizzaOven(k, h))
  k.at(0.13, 0, -7.041, 0, () => backBar(k, 2.824))
  for (const x of [-0.975, -0.55, -0.193])
    for (let i = 0; i < 4; i++) k.cyl(x, 0.95 + 0.025 * i, -5.528, 0.139, 0.104, 0.024, ivory, 10)
}

export function scottsDining(k: Kit, w: number, h: number) {
  const sides = k.scope === 'building' ? [1, 2, 3] : [1, 2]
  millRoom(
    k,
    [
      [0, 0],
      [w - 0.064, 0],
      [w + 0.081, -7.3],
      [0.024, -7.3],
    ],
    sides,
    h,
    'stock:#b49c7e',
    '#80624d'
  )
  k.at(2.62, 0, -0.519, Math.PI, () => bench(k, 4.01, green))
  for (const x of [1.342, 2.613, 3.904]) {
    k.at(x, 0, -1.33, Math.PI, () => cafeTable(k))
    pendant(k, x, -1.33, h, steel)
  }
  for (const [x, z, a] of [
    [1.379, -3.581, quarter],
    [4.176, -3.713, -0.17],
    [4.228, -5.381, 0],
  ]) {
    k.at(x, 0, z, a, () => bistro(k, wood, green))
    pendant(k, x, z, h, steel)
  }
  k.box(3.715, h / 2, -4.585, 0.391, h, 0.191, 'stock:#dfceb2')
  k.at(1.282, 0, -7.041, 0, () => backBar(k, 2.364))
  k.at(4.177, 0, -7.041, 0, () => backBar(k, 2.284))
  k.sign(2.749, 2.48, -7.287, 2.85, 0.412, "SCOTT'S ALL DAY", '#342e26', '#f8cb88')
}

function barberChair(k: Kit, w: number, d: number, h: number) {
  const z = -d * 0.108
  k.cyl(0, 0.041, z, 0.242, 0.273, 0.082, steel, 10)
  k.cyl(0, (h - 0.07) / 2, z, 0.083, 0.069, h - 0.186, steel)
  k.box(0, h - 0.073, z, w - 0.053, 0.146, 0.553, ink)
  k.box(0, h + 0.254, z - 0.224, w - 0.147, 0.508, 0.11, ink)
  k.box(0, h + 0.552, z - 0.23, 0.204, 0.112, 0.106, ink)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.044), h + 0.079, z, 0.037, 0.261, 0.15, steel)
    k.box(s * (w / 2 - 0.044), h + 0.194, z, 0.088, 0.052, 0.446, ink)
    k.rod(s * 0.177, h - 0.065, z + 0.183, s * 0.177, 0.15, d * 0.33, 0.019, steel, 6)
  }
  k.box(0, 0.146, d * 0.354, 0.45, 0.047, 0.177, ink)
}

// The central door and pole follow the survey. The facing mirrors,
// clippers and wash station are estimates based on the trade.
// https://media.onthemarket.com/properties/15840036/1517248038/image-0-1024x1024.jpg
function station(k: Kit) {
  k.box(0, 0.423, 0, 1.36, 0.846, 0.355, ink)
  k.box(0, 0.866, 0, 1.401, 0.04, 0.402, wood)
  k.box(0, 1.547, -0.153, 1.224, 1.322, 0.057, ink)
  panel(k, 0, 1.547, -0.117, 1.098, 1.238, 'metal:#88999c')
  for (const s of sides) {
    panel(k, s * 0.556, 1.547, -0.112, 0.029, 1.256, 'light:#ffe5c6')
    k.box(-0.237 + s * 0.057, 0.91, 0.054, 0.069, 0.048, 0.156, s < 0 ? '#9b2427' : ink)
    k.box(-0.237 + s * 0.057, 0.92, 0.141, 0.062, 0.026, 0.027, steel)
  }
  for (let i = 0; i < 3; i++) {
    const x = 0.323 + i * 0.105,
      h = 0.149 + 0.035 * i
    k.cyl(x, 0.886 + h / 2, 0.026, 0.042, 0.042, h, ['#a43642', ivory, '#546964'][i], 8)
    k.cyl(x, 0.902 + h, 0.026, 0.028, 0.028, 0.032, ink, 6)
  }
  k.at(0, 0, 1.147, Math.PI, () => barberChair(k, 0.73, 1.06, 0.57))
}

export function moda(k: Kit, h: number) {
  millRoom(
    k,
    [
      [-2.92, 0],
      [2.914, 0],
      [2.425, -3.534],
      [2.306, -7.686],
      [-3.162, -7.686],
    ],
    [1, 2, 3, 4],
    h,
    '#c3ae91',
    '#67594f'
  )
  k.at(-2.593, 0, -1.335, quarter, () => bench(k, 1.94, ink))
  k.at(1.587, 0, -0.575, Math.PI, () => bench(k, 1.652, ink))
  for (const x of [-1.5, 0, 1.5]) k.box(x, h - 0.029, -3.846, 0.109, 0.058, 6.447, 'light:#fff2da')
  for (const [i, z] of [-2.085, -3.965, -5.885].entries()) {
    k.at(i ? 2.096 : 2.253, 0, z, -quarter, () => station(k))
    k.at(-2.771, 0, z - 0.984, quarter, () => station(k))
  }
  k.at(0.792, 0, -7.261, 0, () => counter(k, 1.867, '#723a31', ink))
  k.sign(0.48, 1.967, -7.67, 2.45, 0.513, 'MODA BARBERS', ink, ivory)
  k.box(-0.99, 0.421, -7.263, 1.29, 0.842, 0.782, ink)
  k.cyl(-0.99, 0.938, -7.263, 0.267, 0.174, 0.192, ivory, 12)
  k.cyl(-0.99, 1.034, -7.263, 0.221, 0.221, 0.008, '#526773', 12)
  k.cyl(-0.99, 1.021, -7.514, 0.025, 0.025, 0.366, steel, 8)
  k.box(-0.99, 1.181, -7.426, 0.042, 0.048, 0.202, steel)
}
