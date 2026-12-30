import type { Kit } from '../kit'
import { bistro, counter, lining } from './displayJoinery'

const gold = 'metal:#b18f5b'
const steel = 'metal:#b4b2af'
const charcoal = '#37312d'
const china = '#f9efe0'

// In the stepped St Andrew's Street range the rear party lines converge.
// Taper the display rooms, particularly at Zara's oblique south return.
export function streetRoom(k: Kit, w: number, h: number, unit: 'Metro Bank' | 'H&M' | 'Zara') {
  const bank = unit === 'Metro Bank',
    zara = unit === 'Zara'
  const depth = 6.55
  const left = -w / 2 + 0.045,
    right = -left
  const a = left + 0.36,
    b = right - (zara ? 1.96 : 0.36)
  const wall = bank ? '#e8c182' : zara ? 'plaster:#d4b794' : 'plaster:#f0dbbc'
  const floor = bank ? '#a6a09b' : zara ? 'honedStone:#ac8d71' : 'honedStone:#cfb59a'
  // The ground rises under the far side of the display. Bring the
  // sales floor up to the sill and keep a small inset at the entrance.
  const lift = bank ? 0 : 0.184
  for (const [x, u] of [
    [left, a],
    [right, b],
  ]) {
    const angle = Math.atan2(x - u, depth)
    k.box((x + u) / 2, h / 2, -depth / 2, 0.072, h, Math.hypot(depth, u - x), wall, 0, angle)
    if (!bank)
      k.at((x + u) / 2, lift, -depth / 2, angle - (Math.sign(x) * Math.PI) / 2, () =>
        accessories(k, zara, x < 0 ? 1 : -1)
      )
  }
  k.box((a + b) / 2, h / 2, -depth, b - a, h, 0.116, wall)
  k.tri([left, lift, 0], [right, lift, 0], [a, lift, -depth], floor)
  k.tri([a, lift, -depth], [right, lift, 0], [b, lift, -depth], floor)
  if (!bank) k.box(0, lift / 2, -0.042, w - 0.09, lift, 0.084, floor)
  k.tri([left, h, 0], [a, h, -depth], [right, h, 0], china)
  k.tri([a, h, -depth], [b, h, -depth], [right, h, 0], china)
  for (let i = 1; i <= 4; i++) {
    const x = a + (i * (b - a)) / 5
    k.box(x, h - 0.033, -3.12, 0.122, 0.062, 5.35, bank ? steel : charcoal)
    for (const z of [-1.72, -3.36, -4.96]) k.box(x, h - 0.078, z, 0.113, 0.041, 1.18, '!#fff0c8')
  }
  if (bank) bankingHall(k, w)
  else k.at(0, lift, 0, 0, () => fashionFloor(k, zara))
}

// The sign and warm end wall are based on the December 2018 street view.
// Welcome desk, lounge and wall machines are illustrative.
function bankingHall(k: Kit, w: number) {
  const navy = '#164381',
    red = '#c02f42'
  // Shallow brochure bays follow the slight splay of the two side walls.
  for (const s of [-1, 1]) {
    k.at(s * (w / 2 - 0.222), 0, -3.22, s * (Math.atan2(0.36, 6.55) - Math.PI / 2), () => {
      k.box(0, 1.22, 0.092, 3.18, 2.44, 0.102, navy)
      k.box(0, 2.289, 0.18, 3.011, 0.077, 0.094, '!#ffefa5')
      for (const x of [-0.973, 0, 0.973]) {
        k.box(x, 1.717, 0.159, 0.901, 0.953, 0.027, china)
        k.box(x, 1.893, 0.176, 0.815, 0.511, 0.019, x === 0 ? red : '#5f9cc3')
        for (const y of [1.412, 1.511]) k.box(x, y, 0.176, 0.653, 0.047, 0.017, navy)
      }
      k.box(0, 0.873, 0.305, 3.18, 0.084, 0.341, china)
      for (let j = -3; j <= 3; j++)
        k.box(j * 0.398, 1.041, 0.263, 0.194, 0.267, 0.077, j % 2 ? '#89beda' : red, -0.203)
      k.box(0, 0.968, 0.337, 2.797, 0.103, 0.029, steel)
    })
  }
  k.box(0, 1.786, -6.431, 7.68, 0.923, 0.084, navy)
  k.sign(0, 1.775, -6.368, 3.49, 0.524, 'METRO BANK', 'transparent', china, 0, { font: 'Arial', weight: 800 })
  k.at(-0.862, 0, -4.764, 0, () => counter(k, 4.534, navy, china))
  k.at(-2.488, 0, -2.47, 0.35, () => {
    counter(k, 2.183, '#cf995c', china)
    k.box(0, 0.699, 0.323, 1.621, 0.238, 0.027, red)
    k.sign(0, 0.701, 0.347, 1.152, 0.215, 'Welcome', 'transparent', china)
  })
  for (const x of [2.118, 3.311]) {
    k.box(x, 1.104, -5.433, 1.136, 2.208, 0.718, navy)
    k.box(x, 1.202, -5.027, 0.813, 0.944, 0.105, steel)
    k.box(x, 1.376, -4.963, 0.552, 0.352, 0.043, '#466e84')
    k.box(x, 1.056, -4.958, 0.417, 0.057, 0.043, charcoal)
    k.box(x, 0.798, -4.898, 0.759, 0.057, 0.316, steel)
    k.sign(x, 1.91, -5.049, 0.738, 0.207, 'Cash', 'transparent', china)
  }
  k.box(2.98, 0.224, -2.094, 2.461, 0.448, 0.817, red)
  k.box(2.98, 0.684, -2.357, 2.461, 0.532, 0.21, red)
  for (const x of [1.831, 4.13]) k.box(x, 0.543, -2.094, 0.184, 0.227, 0.812, red)
  k.cyl(2.968, 0.227, -1.013, 0.043, 0.125, 0.454, steel, 8)
  k.cyl(2.968, 0.473, -1.013, 0.372, 0.372, 0.05, china)
  k.box(2.89, 0.526, -1.029, 0.221, 0.06, 0.286, navy, 0, 0.242)
}

function handbag(k: Kit, x: number, y: number, z: number, leather: string) {
  k.box(x, y + 0.126, z, 0.369, 0.252, 0.153, leather)
  k.box(x, y + 0.188, z + 0.081, 0.351, 0.092, 0.022, leather)
  k.box(x, y + 0.146, z + 0.096, 0.054, 0.034, 0.014, gold)
  for (const s of [-1, 1]) k.box(x + s * 0.088, y + 0.295, z, 0.022, 0.111, 0.027, leather, 0, 0, s * 0.268)
  k.box(x, y + 0.35, z, 0.165, 0.022, 0.027, leather)
}

// Shallow illuminated cabinets turn along the party walls, with straps,
// bags and folded knitwear visible obliquely between the street columns.
function accessories(k: Kit, zara: boolean, side: number) {
  const finish = zara ? '#694838' : '#bd8150'
  const tones = zara ? ['#c99e74', charcoal, '#943b32'] : ['#29394d', '#df6344', '#f3d293']
  k.box(0, 1.195, 0.074, 5.75, 2.39, 0.067, finish)
  for (const i of [-1, 0, 1]) {
    const x = side * i * 1.857
    k.box(x, 1.293, 0.122, 1.769, 1.992, 0.025, zara ? '#bc9875' : '#ecceaf')
    for (const y of [0.347, 0.956, 1.572, 2.184]) {
      k.box(x, y, 0.304, 1.77, 0.052, 0.373, finish)
      if (y > 0.4) k.box(x, y - 0.032, 0.431, 1.675, 0.015, 0.023, '!#ffe2b8')
    }
    for (const j of [-1, 0, 1]) {
      const u = x + j * 0.53
      handbag(k, u, 1.6, 0.303, tones[(i + j + 3) % 3])
      for (const y of [0.377, 0.984])
        k.box(u, y + 0.142, 0.296, 0.433, 0.284, 0.304, tones[(j + (y > 0.4 ? 1 : 2)) % 3])
    }
  }
}

function fashionFloor(k: Kit, zara: boolean) {
  const rail = zara ? '#4c4138' : steel
  const oak = zara ? '#8b6646' : '#d2a566'
  const colours = zara
    ? ['#383333', '#b29672', '#eee4d1', '#745e50']
    : ['#c65844', '#7185a0', '#efe4cc', '#5c4350']
  k.at(1.01, 0, -5.746, 0, () => counter(k, 2.524, oak, china))
  // Narrow timber slats flank the brand panel. A second, lower rail
  // faces the window, leaving the central sightline to the counter.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 13; i++) k.box(s * (1.484 + i * 0.274), 1.217, -6.436, 0.19, 2.434, 0.095, oak)
    const u = s * (zara ? 2.349 : 4.926)
    k.at(u, 0, zara ? -2.032 : -1.368, s * -0.202, () => {
      for (const j of [-1, 1]) {
        k.box(j * 0.668, 0.796, 0, 0.032, 1.592, 0.032, rail)
        k.box(j * 0.668, 0.031, 0, 0.082, 0.062, 0.584, rail)
      }
      k.box(0, 1.592, 0, 1.399, 0.034, 0.037, rail)
      for (let i = 0; i < 8; i++) {
        const at = (i - 3.5) * 0.137
        const cloth = colours[(Math.floor(i / 2) + s + 1) % 4]
        const drop = (zara ? 0.992 : 0.789) + (i % 3) * 0.061
        k.box(at, 1.511, 0, 0.021, 0.144, 0.021, rail)
        k.box(at, 1.442 - drop / 2, 0, 0.112, drop, 0.392, cloth)
        k.box(at, 1.177, 0.21, 0.109, 0.503, 0.119, cloth, -0.126)
        if (i % 3 === 1) k.box(at, 1.226, 0.284, 0.059, 0.089, 0.011, china)
      }
    })
    // Keep the small stepped display clear of the outer dress forms.
    const x = s * (zara ? 6.063 : 5.643)
    if (s < 0) {
      // A suspended collection card above the bag stand, clear of the glass.
      for (const j of [-1, 1]) k.box(x + j * 0.337, 2.265, -0.803, 0.011, 0.836, 0.011, rail)
      k.box(x, 1.567, -0.803, 1.019, 0.836, 0.033, zara ? '#6c4232' : '#bb3b30')
      k.sign(x, 1.638, -0.778, 0.923, 0.256, zara ? 'STUDIO' : 'DENIM', 'transparent', china, 0, {
        font: zara ? 'Georgia' : 'Arial',
        weight: zara ? 400 : 800,
      })
      k.box(x, 1.44, -0.78, 0.613, 0.012, 0.008, china)
    }
    k.box(x, 0.287, -0.444, 0.758, 0.574, 0.553, oak)
    k.box(x, 0.594, -0.444, 0.804, 0.041, 0.591, china)
    handbag(k, x, 0.615, -0.444, zara ? '#734033' : '#962d43')
  }
  k.sign(
    0,
    1.828,
    -6.474,
    zara ? 2.13 : 1.53,
    0.572,
    zara ? 'ZARA' : 'H&M',
    'transparent',
    zara ? charcoal : '#bd2437',
    0,
    {
      font: zara ? 'Georgia' : 'Arial',
      weight: zara ? 400 : 800,
    }
  )
  for (const s of [-1, 1]) {
    // Display tables sit clear of the mannequin risers in the windows.
    k.at(s * (zara ? 4.44 : 2.84), 0, zara ? -2.382 : -1.924, s * 0.169, () => {
      for (const j of [-1, 1]) k.box(j * 0.844, 0.44, 0, 0.066, 0.88, 0.729, rail)
      k.box(0, 0.884, 0, 1.969, 0.081, 0.838, oak)
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.451
        for (let row = 0; row < 3 + ((i + 1) % 3); row++)
          k.box(x, 0.968 + row * 0.084, row % 2 ? 0.086 : 0.048, 0.39, 0.078, 0.442, colours[(i + s + 1) % 4])
        k.box(x, 0.884, 0.427, 0.156, 0.057, 0.019, china)
      }
    })
    k.at(s * (zara ? 3.56 : 4.274), 0, zara ? -4.928 : -4.113, s * (zara ? -0.13 : -0.418), () => {
      k.box(0, 0.075, 0, 3.097, 0.15, 0.579, oak)
      for (const u of [-1.47, 1.47]) k.box(u, 1.031, 0, 0.045, 1.951, 0.045, rail)
      k.box(0, 1.997, 0, 2.962, 0.047, 0.048, rail)
      for (let i = 0; i < 6; i++) {
        const drop = (zara ? 1.089 : 0.782) + (i % 3) * 0.087
        const colour = colours[(Math.floor(i / 2) + s + 1) % 4]
        k.at((i - 2.5) * 0.482, 1.902, 0, s * 0.656, () => {
          k.box(0, 0.054, 0, 0.024, 0.109, 0.024, rail)
          k.box(0, -drop / 2, 0, 0.346, drop, 0.14, colour)
          for (const d of [-1, 1]) k.box(d * 0.191, -0.29, 0, 0.113, 0.563, 0.141, colour, 0, 0, d * 0.099)
          k.box(0, -0.019, 0.054, 0.114, 0.044, 0.038, rail)
        })
      }
    })
  }
}

// Unit 8. Blue upholstery, flowers and a dark counter picked out in gold.
// https://www.squaremeal.co.uk/restaurants/heavenly-desserts-cambridge_23762
// Unit 9. Paper shades and sushi pass are interpretations of table service.
// https://cambridgefoodies.me.uk/2024/11/16/sushimania-%F0%9F%8D%A3/
export function laneRestaurant(k: Kit, w: number, h: number, desserts: boolean) {
  const wood = desserts ? '#ebe1cd' : '#a9724e'
  const seat = desserts ? '#365579' : '#812e2c'
  const trim = desserts ? gold : charcoal
  const lamp = desserts ? '!#ffe9c0' : '!#ffca90'
  lining(
    k,
    w,
    h,
    5.92,
    desserts ? 'plaster:#d5b3a8' : 'plaster:#594032',
    desserts ? 'honedStone:#b8ada1' : 'honedStone:#936947'
  )
  const x = desserts ? -0.59 : -1.848
  k.at(x, 0, -4.283, 0, () => counter(k, 3.327, charcoal, wood))
  k.box(x, 2.037, -5.803, 3.19, 0.735, 0.083, trim)
  k.box(x, 2.037, -5.748, 3.102, 0.657, 0.038, desserts ? seat : '#782d21')
  k.sign(
    x,
    2.037,
    -5.72,
    2.861,
    0.431,
    desserts ? 'HEAVENLY DESSERTS' : 'SUSHIMANIA',
    'transparent',
    china,
    0,
    {
      font: desserts ? 'Georgia' : 'Arial',
      weight: desserts ? 400 : 700,
    }
  )
  const end = w / 2 - 1.664
  if (desserts) {
    // The waiting bench sits to one side of the entrance, clear of the aisle.
    k.at(-w / 2 + 0.114, 0, -2.92, Math.PI / 2, () => {
      k.box(0, 0.236, 0.344, 3.722, 0.472, 0.692, seat)
      k.box(0, 0.094, 0.698, 3.724, 0.071, 0.024, gold)
      for (let i = -5; i <= 5; i++) k.box(0.337 * i, 0.817, 0.114, 0.324, 0.732, 0.208, seat, -0.114)
      for (const i of [-1, 0, 1]) {
        k.box(i * 1.269, 1.904, 0.011, 1.126, 1.375, 0.142, gold)
        k.box(i * 1.269, 1.904, 0.091, 1.059, 1.303, 0.035, 'glass:#b5a594')
        k.box(i * 1.269, 2.596, 0.081, 0.913, 0.051, 0.132, lamp)
      }
    })
    // A coffee machine with twin spouts and a stack of cups.
    k.box(x - 0.88, 1.183, -4.332, 0.869, 0.428, 0.426, steel)
    k.box(x - 0.88, 1.134, -4.102, 0.71, 0.243, 0.049, charcoal)
    for (const u of [x - 1.075, x - 0.684]) {
      k.box(u, 1.209, -4.046, 0.048, 0.119, 0.086, steel)
      k.cyl(u, 1.493, -4.332, 0.071, 0.05, 0.194, china, 8)
    }
    // Break up the foliage over the banquette with small clusters of blossom.
    k.box(end - 0.699, 1.81, -5.822, 3.833, 1.702, 0.083, 'foliage:#58634b')
    k.box(end - 0.699, 2.664, -5.732, 3.875, 0.052, 0.237, gold)
    for (let i = 0; i < 10; i++) {
      const u = end - 2.274 + i * 0.348
      const y = 1.92 + 0.373 * Math.cos(i * 1.711)
      k.ball(u, y, -5.719, 0.258, 0.194, 0.107, i % 3 ? '#768258' : '#8c9557')
      for (const j of [-1, 0, 1])
        k.ball(
          u + j * 0.119,
          y + 0.083 * Math.sin(i + j * 2.15),
          -5.637,
          0.105,
          0.101,
          0.08,
          ['#d67c76', '#edb1b2', '#ffe1bf'][(i + j + 1) % 3]
        )
    }
    k.box(end - 0.699, 0.248, -5.285, 3.826, 0.496, 0.73, seat)
    k.box(end - 0.699, 0.862, -5.598, 3.826, 0.917, 0.245, seat)
    for (const u of [end - 1.562, end + 0.162]) {
      k.cyl(u, 0.369, -4.589, 0.035, 0.083, 0.738, gold, 8)
      k.box(u, 0.765, -4.589, 1.147, 0.054, 0.593, wood)
    }
  } else {
    // Low rails and warmly lit paper screens return down both side walls.
    for (const s of [-1, 1])
      k.at(s * (w / 2 - 0.097), 0, -2.938, (-s * Math.PI) / 2, () => {
        k.box(0, 0.881, 0, 5.673, 0.097, 0.153, wood)
        k.box(0, 1.821, 0, 4.912, 1.669, 0.107, '#c58e5c')
        for (let j = -5; j <= 5; j++) k.box(j * 0.494, 1.821, 0.072, 0.06, 1.78, 0.051, charcoal)
        for (let j = -2; j <= 2; j++) k.box(0, 1.821 + j * 0.423, 0.081, 5.012, 0.054, 0.052, charcoal)
      })
    // A slatted timber booth divider and lanterns beside the pass.
    for (let i = 0; i < 10; i++) k.box(0.36 + i * 0.349, 1.266, -5.745, 0.079, 2.531, 0.102, wood)
    for (let i = 0; i < 3; i++) {
      const u = 0.813 + i * 0.991
      k.box(u, (1.91 + h) / 2, -4.415, 0.027, h - 1.91, 0.027, charcoal)
      k.cyl(u, 1.911, -4.415, 0.207, 0.207, 0.579, seat, 10)
      for (const y of [1.674, 2.148]) k.cyl(u, y, -4.415, 0.212, 0.212, 0.043, lamp, 10)
    }
    k.at(1.85, 0, -4.25, 0, () => bistro(k, wood, seat))
  }
  const tables = desserts ? [-0.84, 1.931, 4.248] : [0.174, 2.497]
  for (const u of tables) {
    k.at(u, 0, -1.806, u * 0.084, () => {
      bistro(k, wood, seat)
      if (desserts) {
        k.cyl(-0.134, 0.83, 0, 0.092, 0.041, 0.158, china, 8)
        k.ball(-0.134, 0.918, 0, 0.081, 0.077, 0.081, u < 0 ? '#d97974' : '#9b6545')
        k.box(-0.163, 1.013, 0, 0.038, 0.186, 0.042, '#dfad6e', 0, 0, 0.292)
      } else {
        k.cyl(-0.154, 0.772, 0, 0.121, 0.087, 0.042, china, 8)
        k.cyl(0.079, 0.833, -0.173, 0.031, 0.053, 0.164, charcoal, 8)
        k.box(0.079, 0.926, -0.173, 0.087, 0.031, 0.065, '#ba402e')
        for (const z of [0.176, 0.204]) k.box(-0.124, 0.761, z, 0.24, 0.016, 0.016, charcoal)
      }
    })
    k.box(u, (h + 2.04) / 2, -1.806, 0.018, h - 2.04, 0.018, trim)
    k.cyl(u, 2.041, -1.806, 0.11, 0.225, 0.222, trim, 10)
    k.cyl(u, 1.926, -1.806, 0.201, 0.201, 0.017, lamp, 10)
  }
  // Clear cases in front of the first window, away from the door.
  const centre = desserts ? 2.951 : -2.131
  const z = desserts ? -0.541 : -1.064
  k.box(centre, 0.432, z, 2.679, 0.864, 0.651, desserts ? charcoal : wood)
  k.box(centre, 0.886, z, 2.741, 0.057, 0.692, trim)
  for (const y of [0.169, 0.749]) k.box(centre, y, z + 0.336, 2.673, 0.034, 0.023, trim)
  k.box(centre, 1.179, z + 0.322, 2.655, 0.549, 0.013, 'plateGlass:#d4e6e2')
  k.box(centre, 1.461, z, 2.714, 0.038, 0.678, trim)
  k.box(centre, 1.428, z + 0.227, 2.64, 0.034, 0.061, lamp)
  for (const s of [-1, 1]) k.box(centre + s * 1.328, 1.171, z, 0.038, 0.549, 0.673, trim)
  if (desserts) {
    const cakes = ['#995f3d', '#db8688', '#694134', '#d2a34c', '#93724d']
    for (const [i, colour] of cakes.entries()) {
      const u = centre + (i - 2) * 0.503
      k.cyl(u, 0.939, z, 0.215, 0.151, 0.055, china, 10)
      for (let j = 0; j < 4; j++)
        k.cyl(u, 0.996 + 0.057 * j, z, 0.174, 0.174, 0.057, j % 2 ? china : colour, 10)
      for (const j of [-1, 0, 1]) k.ball(u + j * 0.074, 1.215, z, 0.036, 0.041, 0.036, '#a82331')
    }
  } else {
    for (let i = 0; i < 4; i++) {
      const u = centre + (i - 1.5) * 0.611
      k.box(u, 0.99, z, 0.519, 0.156, 0.452, charcoal)
      k.box(u, 1.045, z + 0.222, 0.524, 0.021, 0.023, '#bd452b')
      k.box(u, 0.966, z + 0.234, 0.164, 0.08, 0.024, china)
      for (let j = -1; j <= 1; j++) {
        const at = u + j * 0.143
        if (i % 2) {
          k.cyl(at, 1.129, z + 0.092, 0.063, 0.063, 0.127, '#263933', 8)
          k.cyl(at, 1.195, z + 0.092, 0.052, 0.052, 0.017, china, 8)
          k.cyl(at, 1.209, z + 0.092, 0.023, 0.023, 0.015, i === 1 ? '#ddb765' : '#e88862', 6)
        } else {
          k.box(at, 1.102, z + 0.083, 0.099, 0.083, 0.176, china)
          k.box(at, 1.157, z + 0.085, 0.12, 0.041, 0.215, i ? '#e88862' : '#b2423d')
        }
      }
    }
  }
}
