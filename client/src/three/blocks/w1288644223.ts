import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { arch, bracket, brass, dark, door, pane, pipe, sans, shop, upper, white } from '../GreenNorth'

const oak = '#c38a52'
const walnut = '#78452d'
const green = '#0d625e'
const blue = '#153e7d'
const iron = 'metal:#52535a'

// The floor meets the existing stone steps. Each reveal extends under
// the fascia to meet the new head in both segments of the mapped wall.
function room(k: Kit, width: number, depth: number, wall: string, ceiling: string) {
  k.box(0, 0.022, -depth / 2, width, 0.6, depth, 'weatheredOak:#bd905f')
  k.box(0, 2.96, -depth / 2, width, 0.12, depth + 0.243, ceiling)
  k.box(0, 1.5, -depth + 0.05, width, 2.94, 0.1, wall)
  for (const side of [-1, 1]) {
    const x = side * (width / 2 - 0.09)
    k.box(x, 1.5, -depth / 2, 0.18, 2.94, depth + 0.176, wall)
    for (const y of [0.394, 2.81]) k.box(x, y, -depth / 2, 0.246, 0.16, depth, wall)
    k.box(side * width * 0.26, 2.879, -depth / 2, 0.038, 0.048, depth - 0.6, dark)
    for (let i = 0; i < 4; i++) {
      const z = -0.6 - (i * (depth - 1.2)) / 3
      k.cyl(side * width * 0.26, 2.794, z, 0.055, 0.055, 0.13, dark, 8)
      k.cyl(side * width * 0.26, 2.726, z, 0.047, 0.047, 0.009, white, 8)
    }
  }
}

function bottle(k: Kit, x: number, base: number, z: number, tint: string) {
  k.cyl(x, base + 0.103, z, 0.063, 0.063, 0.206, tint, 8)
  k.cyl(x, base + 0.24, z, 0.024, 0.024, 0.072, tint, 8)
  k.cyl(x, base + 0.28, z, 0.028, 0.028, 0.026, dark, 8)
  k.box(x, base + 0.11, z + 0.059, 0.085, 0.096, 0.012, white)
}

// Main vessel, sight port and copper return, with space behind the
// apparatus for the second rack of botanical flasks.
function still(k: Kit) {
  const copper = 'metal:#c08052'
  k.cyl(0, 1.52, 0, 0.3, 0.3, 0.564, 'metal:#d7bb8d', 16)
  k.ball(0, 1.81, 0, 0.303, 0.179, 0.303, copper)
  k.cyl(0, 2.105, 0, 0.063, 0.063, 0.355, copper)
  for (const y of [1.24, 1.785]) {
    k.cyl(0, y, 0, 0.334, 0.334, 0.048, brass, 16)
    for (let i = -3; i <= 3; i++)
      k.ball(0.326 * Math.sin(i * 0.416), y, 0.326 * Math.cos(i * 0.416), 0.016, 0.016, 0.016, iron)
  }
  k.cyl(0, 1.52, 0.294, 0.11, 0.11, 0.04, brass, 12, Math.PI / 2)
  k.cyl(0, 1.52, 0.317, 0.087, 0.087, 0.011, 'glass:#49403b', 12, Math.PI / 2)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.339, 1.57, 0, 0.021, 0.021, 1.183, iron, 8)
    k.rod(side * 0.339, 1.74, 0, side * 0.55, 1.46, 0, 0.015, blue)
    k.rod(side * 0.55, 1.46, 0, side * 0.339, 1.32, 0, 0.015, blue)
  }
  k.rod(0, 2.275, 0, 0.632, 2.385, 0, 0.042, copper)
  k.cyl(0.632, 1.918, 0, 0.04, 0.04, 0.938, copper, 8)
  k.cyl(0.632, 1.305, 0, 0.093, 0.093, 0.437, brass, 8)
}

function laboratory(k: Kit) {
  room(k, 4.578, 5.66, walnut, '#153631')
  // The window bay spans the full front. The room narrows slightly
  // behind its jambs where the boundary with no. 11 angles inwards.
  for (const side of [-1, 1]) {
    k.box(side * 2.31, 1.507, 0, 0.19, 2.902, 0.18, walnut)
    for (const y of [1.166, 2.675]) k.box(side * 2.093, y, -2.753, 0.059, 0.087, 5.529, '#583421')
    for (let i = 0; i < 5; i++) k.box(side * 2.088, 1.487, -0.496 - i * 1.127, 0.041, 2.341, 0.088, '#633b25')
  }
  // Window samples, viewed against the still from the street.
  k.box(-0.53, 0.49, -0.346, 3.086, 0.36, 0.628, walnut)
  k.box(-0.53, 0.744, -0.263, 3.188, 0.164, 0.951, '#503932')
  k.at(-0.831, 0, -0.396, 0, () => still(k))
  for (const s of [-1, 1]) k.box(-0.831 + s * 0.33, 0.928, -0.396, 0.05, 0.204, 0.047, iron)
  for (let i = 0; i < 11; i++) {
    const x = -1.939 + 0.285 * i
    if (i % 3 === 1) bottle(k, x, 0.826, 0.092, 'glass:#99b39b')
    else {
      k.box(x, 0.877, 0.088, 0.099, 0.101, 0.099, 'glass:#b9c5bd')
      k.cyl(x, 0.964, 0.088, 0.024, 0.024, 0.081, dark, 8)
      k.box(x, 0.877, 0.139, 0.078, 0.066, 0.006, white)
    }
  }
  // Stone fireplace and the refill station in the wood-panelled shop.
  k.at(-2.108, 0, -3.427, Math.PI / 2, () => {
    k.box(0, 0.745, 0.1, 1.833, 1.3, 0.211, 'portland:#e0d5bb')
    k.box(0, 0.665, 0.221, 1.372, 1.128, 0.042, dark)
    k.box(0, 1.391, 0.177, 1.99, 0.119, 0.398, white)
    k.box(0, 2.116, 0.043, 1.611, 0.941, 0.107, '#432d23')
    k.box(0, 2.116, 0.1, 1.476, 0.81, 0.019, '#d0ba93')
    k.sign(0, 2.116, 0.115, 1.299, 0.217, 'REFILL STATION', 'transparent', green, 0, sans)
    for (let i = -4; i <= 4; i++) bottle(k, 0.198 * i, 1.451, 0.223, i % 2 ? 'glass:#70401b' : 'glass:#91a783')
  })
  k.box(-0.718, 0.544, -2.355, 1.739, 0.889, 1.483, walnut)
  k.box(-0.718, 1.005, -2.355, 1.866, 0.08, 1.611, oak)
  for (let i = 0; i <= 3; i++) k.cyl(-1.44 + 0.493 * i, 1.976, -2.302, 0.018, 0.018, 1.861, iron, 8)
  for (let j = 0; j < 3; j++) {
    const y = 1.46 + j * 0.434
    k.box(-0.702, y, -2.301, 1.553, 0.022, 0.045, brass)
    for (let i = 0; i < 3; i++) {
      const x = -1.191 + i * 0.493
      k.ball(x, y + 0.051, -2.301, 0.145, 0.142, 0.145, 'plateGlass:#cddada')
      k.cyl(x, y - 0.071, -2.301, 0.113, 0.022, 0.184, 'plateGlass:#bacece', 8)
      k.cyl(x, y + 0.207, -2.301, 0.032, 0.032, 0.08, brass, 8)
      k.box(x, y - 0.157, -2.301, 0.116, 0.024, 0.033, iron)
    }
  }
  k.box(-0.917, 1.106, -1.745, 1.163, 0.121, 0.199, oak)
  for (let i = 0; i < 8; i++) {
    const x = -1.427 + i * 0.148
    k.ball(x, 1.204, -1.745, 0.122, 0.094, 0.111, i % 2 ? '#506832' : '#719337')
    if (i % 3 === 0) k.ball(x, 1.29, -1.712, 0.061, 0.055, 0.059, '#ae3746')
  }
  k.box(0, 0.538, -5.195, 4.19, 0.86, 0.687, walnut)
  k.box(0, 1, -5.195, 4.206, 0.075, 0.788, oak)
  for (let j = 0; j < 3; j++) {
    const y = 1.248 + j * 0.458
    k.box(0, y, -5.404, 3.913, 0.046, 0.335, dark)
    for (let i = -8; i <= 8; i++)
      bottle(k, i * 0.215, y + 0.023, -5.393, i % 4 ? 'glass:#8da89b' : 'glass:#65533e')
  }
  k.sign(0, 2.656, -5.534, 2.7, 0.21, 'CAMBRIDGE DISTILLERY', 'transparent', white, 0, sans)
  k.box(2.083, 1.59, -2.939, 0.081, 2.134, 1.281, '#573824')
  k.box(2.037, 1.59, -2.939, 0.02, 1.96, 1.106, white)
  for (const [i, text] of ['BLEND', 'YOUR', 'OWN', 'GIN'].entries())
    k.sign(2.015, 1.94 - i * 0.218, -2.939, 0.778, 0.21, text, 'transparent', green, -Math.PI / 2, sans)
}

const blends = ['#308c84', '#5b9d68', '#b3aa5f', '#f1b23f', '#de8441', '#c34a49', '#a75b89', '#704564']

function packets(k: Kit, x: number, y: number, z: number, count: number, seed: number) {
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * 0.21
    const h = 0.218 + ((seed + i) % 3) * 0.028
    k.box(u, y + h / 2, z, 0.183, h, 0.124, blends[(seed + Math.floor(i / 2)) % 8])
    k.box(u, y + h * 0.56, z + 0.064, 0.126, 0.092, 0.009, white)
    k.box(u, y + h * 0.63, z + 0.071, 0.069, 0.016, 0.008, dark)
  }
}

function teaShop(k: Kit) {
  // Clear the angled party wall just behind the eastern window jamb.
  room(k, 9.26, 6.28, 'render:#fae5be', white)
  const ink = '#23243b'
  // Five rows of twenty lidded caddies. The right-hand window stays
  // clear all the way to the wall behind the counter.
  k.box(1.729, 0.555, -5.917, 5.157, 0.894, 0.496, ink)
  for (let j = 0; j < 5; j++) {
    const y = 1.024 + j * 0.326
    k.box(1.729, y, -6, 5.161, 0.044, 0.343, walnut)
    for (let i = 0; i < 20; i++) {
      const x = -0.671 + i * 0.252
      const tint = blends[Math.floor(((i + 3 * j) % 20) * 0.4)]
      k.cyl(x, y + 0.145, -5.992, 0.1, 0.1, 0.247, tint, 8)
      k.cyl(x, y + 0.283, -5.992, 0.106, 0.106, 0.028, brass, 8)
      k.box(x, y + 0.157, -5.894, 0.115, 0.133, 0.01, white)
    }
  }
  k.box(1.605, 0.593, -4.138, 5.326, 0.972, 0.783, ink)
  k.box(1.605, 1.102, -4.138, 5.414, 0.063, 0.861, oak)
  k.sign(1.587, 0.752, -3.738, 3.231, 0.358, 'BIRD & BLEND', 'transparent', '#f5bf7b', 0, sans)
  packets(k, 0.043, 1.134, -3.919, 6, 0)
  k.box(3.465, 1.204, -4.016, 0.093, 0.164, 0.118, iron)
  k.box(3.465, 1.357, -4.018, 0.456, 0.264, 0.046, dark, -0.197)
  for (let i = 0; i < 3; i++)
    k.cyl(1.746 + i * 0.239, 1.222, -3.938, 0.067, 0.047, 0.178, i % 2 ? blue : white, 8)
  // Low merchandise island and long wall-mounted racks on the west side.
  k.box(-1.759, 0.567, -2.552, 1.61, 0.919, 1.138, ink)
  k.box(-1.759, 1.032, -2.552, 1.759, 0.056, 1.274, oak)
  for (let i = 0; i < 3; i++) packets(k, -1.76, 1.06, -2.113 - i * 0.424, 7, 3 * i)
  k.at(-4.488, 0, -3.824, Math.PI / 2, () => {
    k.box(0, 0.411, 0.27, 4.326, 0.605, 0.534, oak)
    for (let j = 0; j < 4; j++) {
      const y = 0.731 + j * 0.435
      k.box(0, y, 0.19, 4.321, 0.036, 0.38, walnut)
      packets(k, 0, y + 0.018, 0.279, 19, j)
    }
  })
  k.box(-2.736, 1.368, -6.15, 1.106, 2.521, 0.09, ink)
  k.box(-2.736, 1.368, -6.091, 0.951, 2.422, 0.056, blue)
  k.ball(-2.39, 1.195, -6.025, 0.052, 0.052, 0.052, brass)

  k.at(4.486, 0, -2.28, -Math.PI / 2, () => {
    k.box(0, 1.697, 0.025, 1.535, 1.245, 0.076, oak)
    k.box(0, 1.697, 0.075, 1.451, 1.161, 0.028, ink)
    k.sign(0, 2.031, 0.097, 1.078, 0.167, 'TEA BAR', 'transparent', white, 0, sans)
    for (let i = 0; i < 5; i++) {
      k.box(-0.145, 1.797 - i * 0.129, 0.092, 0.874 - (i % 3) * 0.092, 0.026, 0.011, white)
      k.box(0.458, 1.797 - i * 0.129, 0.092, 0.125, 0.026, 0.011, '#ffbf91')
    }
  })

  // Two tiers of loose tea and gift boxes on the left window table.
  k.box(-1.312, 0.949, -0.108, 3.414, 0.073, 0.637, oak)
  for (const side of [-1, 1]) {
    k.box(-1.209 + side * 1.099, 1.564, -0.224, 0.037, 1.178, 0.04, iron)
    k.box(-1.312 + side * 1.493, 0.521, -0.313, 0.076, 0.835, 0.081, iron)
  }
  for (let j = 0; j < 2; j++) {
    const y = 1.34 + 0.469 * j
    k.box(-1.209, y, -0.169, 2.31, 0.039, 0.337, oak)
    packets(k, -1.209, y + 0.02, -0.114, 10, 3 + j * 2)
  }
  k.box(-1.185, 1.846, 0.016, 0.911, 0.224, 0.044, ink)
  k.sign(-1.185, 1.846, 0.042, 0.815, 0.144, 'STICKY CHAI', 'transparent', '#f3bd64', 0, sans)
  for (let i = 0; i < 3; i++) {
    const x = -2.779 + i * 0.336
    const h = 0.515 - i * 0.118
    k.box(x, 0.985 + h / 2, 0.016, 0.317, h, 0.24, i % 2 ? '#ae5241' : '#387854')
    k.box(x, 0.985 + h / 2, 0.139, 0.126, 0.126, 0.009, white)
    k.box(x, 0.985 + h / 2, 0.144, 0.035, h, 0.012, brass)
  }
  packets(k, -0.437, 0.985, 0.046, 6, 2)
}

// The gin still sits behind the four arched panes at 10. The modern blue
// shop joins two historically separate bays, with a shared brick pier.
// https://www.love-cambridge.com/hidden-gems/wp-content/uploads/sites/2/2020/10/Cambridgerginlab-3-scaled.jpg
// https://www.birdandblendtea.com/cdn/shop/files/cambridge-tea-shop-store-front.jpg?v=1731346374&width=3200
export default {
  id: 'w1288644223',
  shopOpenings: [
    { from: [118.89, -304.55], to: [127.6, -309.76], head: 2.9 },
    { from: [127.6, -309.76], to: [131.08, -311.84], head: 2.9 },
  ],
  name: 'Bird and Blend',
  aliases: ['Bird & Blend', 'Bird & Blend Tea Co', '8 Green Street', '9 Green Street', '8-9 Green Street'],
  view: [130.1, -304.65, 127.2, -309.52, 2.42],
  facade(k, { w, h, yaw }) {
    if (w < 13 || Math.cos(yaw) < 0.81) return false
    k.at(-4.674, 0, 0, 0, () => {
      const mint = '#bcd6c8'
      upper(k, 4.846, h, 'brick:#cf9774', 2, false, false)
      shop(k, 4.827, mint)
      laboratory(k)
      k.box(-2.172, 1.449, 0.166, 0.081, 2.912, 0.156, mint)
      k.box(2.191, 1.449, 0.164, 0.072, 2.912, 0.149, mint)
      door(k, 1.639, 0.995, green, 0.322)
      pane(k, -0.536, 3.225, green, 0.638, 4)
      k.box(-0.536, 0.444, 0.295, 3.226, 0.281, 0.045, mint)
      k.box(0, 3.447, 0.197, 4.78, 0.098, 0.315, green)
      for (let i = -14; i <= 14; i++) k.ball(0.145 * i, 3.369, 0.261, 0.05, 0.054, 0.051, 'metal:#967354')
      k.sign(0, 3.177, 0.279, 3.558, 0.276, 'CAMBRIDGE GIN LABORATORY', 'transparent', '#394148', 0, {
        ...sans,
        weight: 500,
      })
      for (const s of [-1, 1]) {
        k.sign(s * 1.974, 3.144, 0.282, 0.276, 0.229, '10', 'transparent', green, 0, sans)
        k.box(2.28 * s, 3.112, 0.287, 0.31, 0.699, 0.163, mint)
        k.cyl(2.28 * s, 3.45, 0.281, 0.148, 0.148, 0.196, green, 12, Math.PI / 2)
      }
      bracket(k, -1.88, 'CAMBRIDGE', '#2c9689', white, 'GIN LABORATORY')
      for (let i = 0; i < 4; i++) arch(k, -1.745 + i * 0.805, 0.801, 2.765, 0.147, green, 0.276)
      for (const side of [-1, 1]) {
        k.box(1.639 + side * 0.43, 1.502, 0.139, 0.067, 1.952, 0.094, green)
        k.box(1.639 + side * 0.212, 0.465, 0.174, 0.341, 0.152, 0.027, '#165751')
      }
      k.box(1.639, 0.75, 0.139, 0.914, 0.073, 0.099, green)
    })
    k.at(2.414, 0, 0, 0, () => {
      k.at(-2.169, 0, 0, 0, () => upper(k, 5.021, h, 'brick:#daa276', 2, true))
      k.at(2.499, 0, 0, 0, () => upper(k, 4.364, h, 'stock:#c0ab97', 2))
      shop(k, 9.342, blue)
      teaShop(k)
      for (const side of [-1, 1]) k.box(-3.817 + side * 0.61, 1.449, 0.178, 0.112, 2.912, 0.174, blue)
      k.box(-3.817, 0.75, 0.149, 1.053, 0.069, 0.106, blue)
      door(k, -3.817, 1.134, blue, 0.322)
      k.box(0.784, 1.463, 0.186, 0.628, 2.928, 0.302, blue)
      k.box(0.784, 0.191, 0.198, 0.655, 0.382, 0.315, blue)
      k.sign(-1.865, 3.214, 0.274, 2.318, 0.324, 'BIRD & BLEND', 'transparent', white, 0, sans)
      k.sign(-2.685, 3.041, 0.274, 0.697, 0.121, 'TEA CO.', 'transparent', white, 0, sans)
      // Pair of leaves by the wordmark, and a brass letterbox at no. 8.
      k.rod(-0.666, 3.056, 0.278, -0.409, 3.311, 0.278, 0.009, white)
      k.ball(-0.488, 3.215, 0.284, 0.051, 0.062, 0.016, white)
      k.ball(-0.404, 3.144, 0.284, 0.082, 0.033, 0.021, white)
      k.box(3.942, 0.607, 0.304, 0.402, 0.092, 0.031, 'metal:#b5a176')
      k.box(3.942, 0.615, 0.321, 0.359, 0.039, 0.014, '#594f41')
      for (const x of [-1.346, 2.799]) {
        const len = x < 0 ? 3.596 : 3.358
        pane(k, x, len, blue, 0.874, 1)
        k.box(x, 2.366, 0.261, len, 0.081, 0.107, blue)
        k.box(x, 2.652, 0.258, len, 0.031, 0.082, blue)
        for (let i = -5; i <= 5; i++)
          k.box(x + (i * len) / 12, 2.655, 0.261, i % 4 ? 0.025 : 0.076, 0.543, 0.096, blue)
        k.box(x, 2.319, 0.157, len - 0.104, 0.038, 0.096, oak)
      }
    })
    k.box(-2.252, 1.46, 0.016, 0.068, 2.927, 0.19, dark)
    pipe(k, -2.245, h)
    return true
  },
} satisfies BuildingDetail
