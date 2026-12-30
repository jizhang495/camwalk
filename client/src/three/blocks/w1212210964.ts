import { bistro, counter as serviceCounter, lining } from './displayJoinery'
import type { Kit } from '../kit'
import { arcadeHouse, black, chimney, dormer, ivory, shopDoor, shopGlass, sides } from './andrewArcadeRow'

// The Chalice. The 2019 view has the arms and parapet, the 2022 view
// from next door shows the passage, and the 2024 review shows the counter.
// https://www.geograph.org.uk/photo/6221774
// https://capturingcambridge.org/centre/st-andrews-street/21-st-andrews-street-the-chalice/
// https://commons.wikimedia.org/wiki/File:22_St_Andrew%27s_Street,_Cambridge.jpg
// https://cambridgefoodies.me.uk/2024/11/11/moana-hawaiian-poke-bowls-in-cambridge/
// https://www.moanapoke.co.uk/locations
// https://www.greatercambridgeplanning.org/media/l5ffwrjg/st-andrew-s-street.pdf#page=6
// https://ratings.food.gov.uk/business/1696773
const stone = 'portland:#f0d8ab',
  red = 'brick:#db9882',
  tile = 'slate:#9d5b46'
const paint = '#dbe4d9',
  oak = '#b47c48'

// Layered, painted leaves above the preparation bench. Colours and
// exact shapes of the tropical decoration are inferred.
function foliage(k: Kit, x: number, y: number, z: number, angle: number, span: number, tint: string) {
  const dx = Math.sin(angle),
    dy = Math.cos(angle)
  const tip = x + span * dx,
    top = y + span * dy
  for (const side of sides) {
    const u = x + span * (0.467 * dx + side * 0.151 * dy)
    const v = y + span * (0.467 * dy - side * 0.151 * dx)
    if (side > 0) k.tri([x, y, z], [u, v, z], [tip, top, z], tint)
    else k.tri([x, y, z], [tip, top, z], [u, v, z], tint)
  }
}

function lights(k: Kit, x: number, y: number, h: number) {
  k.box(x, y, 0.045, 1.941, h, 0.13, stone)
  k.box(x, y, 0.111, 1.671, h - 0.27, 0.037, 'glass:#2e3949')
  for (const s of sides) k.box(x + s * 0.291, y, 0.145, 0.098, h - 0.21, 0.122, stone)
  k.box(x, y + 0.224, 0.161, 1.781, 0.107, 0.152, stone)
  k.box(x, y - h / 2, 0.105, 1.992, 0.12, 0.206, stone)
}

function arms(k: Kit) {
  k.box(0, 8.794, 0.178, 1.368, 2.06, 0.179, stone)
  const relief = 'stone:#b39b73'
  k.box(0, 8.794, 0.265, 1.144, 1.818, 0.082, 'stone:#5f5040')
  for (const s of sides) {
    k.box(s * 0.315, 8.19, 0.343, 0.387, 0.134, 0.068, relief, 0, 0, -s * 0.576)
    k.box(s * 0.302, 8.86, 0.343, 0.057, 0.815, 0.068, relief, 0, 0, -s * 0.046)
    k.box(s * 0.147, 8.412, 0.346, 0.338, 0.059, 0.062, relief, 0, 0, -s * 0.136)
    k.box(s * 0.145, 9.28, 0.346, 0.328, 0.063, 0.061, relief, 0, 0, -s * 0.17)
    k.box(s * 0.171, 9.482, 0.342, 0.375, 0.129, 0.074, relief, 0, 0, -s * 0.254)
  }
  // The 2022 photograph resolves a lion on the shield above the cup.
  // Limit the relief to its silhouette at this height.
  k.ball(-0.042, 9.096, 0.376, 0.091, 0.103, 0.059, stone)
  k.box(-0.111, 9.075, 0.372, 0.119, 0.058, 0.067, stone)
  for (const [x, y, u, v] of [
    [-0.034, 9.068, 0.088, 8.741],
    [-0.003, 8.997, -0.211, 9.066],
    [-0.211, 9.066, -0.225, 8.996],
    [0.015, 8.953, -0.181, 8.878],
    [0.088, 8.741, -0.095, 8.744],
    [-0.095, 8.744, -0.178, 8.649],
    [0.088, 8.741, 0.143, 8.56],
    [0.143, 8.56, 0.038, 8.54],
    [0.088, 8.741, 0.207, 8.821],
    [0.207, 8.821, 0.157, 8.991],
    [0.157, 8.991, 0.208, 9.091],
  ])
    k.rod(x, y, 0.387, u, v, 0.387, 0.027, stone, 6)
  k.cyl(0, 8.253, 0.353, 0.115, 0.029, 0.158, relief, 9)
  k.cyl(0, 8.129, 0.353, 0.026, 0.031, 0.116, stone, 8)
  k.cyl(0, 8.065, 0.353, 0.034, 0.129, 0.066, stone, 8)
}

export default arcadeHouse({
  id: 'w1212210964',
  name: 'Heraldic panel at 21 St Andrew’s Street',
  // Sight through the panel to keep the shop door marker clear.
  view: [379.551, -7.502, 363.675, 0.895, 7.949],
  shopTop: 4.28,
  threshold: 0.936,
  wall: red,
  eaves: 10.912,
  roof: tile,
  profile: [
    [0.437, 4.02],
    [0.632, 2.81],
    [0.844, 4.88],
  ],
  street(k, w) {
    for (const s of sides) {
      const x = s * 2.289
      lights(k, x, 5.892, 2.209)
      lights(k, x, 8.798, 2.054)
      dormer(k, x, 11.132, 1.496, 0.706, tile)
      k.box(s * 3.793, 7.639, 0.053, 0.369, 6.673, 0.156, red)
      k.box(s * 0.818, 7.597, 0.081, 0.196, 6.576, 0.198, 'brick:#c48469')
      k.box(s * 3.769, 10.978, 0.079, 0.427, 0.178, 0.264, stone)
      k.ball(s * 3.769, 11.209, 0.075, 0.169, 0.174, 0.168, 'stone:#958675')
    }
    k.box(0, 9.222, 0.059, 1.596, 3.379, 0.136, red)
    arms(k)
    for (const y of [7.389, 10.138, 10.914]) k.box(0, y, 0.13, w, 0.1, 0.203, 'stone:#dcc398')
    for (let j = -11; j <= 11; j++) {
      const x = j * 0.319
      k.box(x, 10.529, 0.138, 0.093, 0.344, 0.04, '#422f2b')
      k.box(x - 0.087, 10.505, 0.16, 0.079, 0.507, 0.125, 'brick:#bf8369')
    }
    k.box(-3.566, 7.425, 0.173, 0.095, 6.196, 0.096, 'metal:#363233')
    chimney(k, 3.218, 15.539, -3.886, red)

    // Recessed closed entrance to the left, under a deep dark lintel.
    const left = -3.054
    k.box(left, 1.736, -0.209, 1.903, 3.479, 0.199, '#1f2022')
    k.box(left, 2.883, -0.088, 1.472, 0.658, 0.068, 'glass:#29323a')
    k.box(left, 3.816, -0.042, 1.942, 0.947, 0.352, black)
    for (const s of sides) {
      const x = left + s * 0.804
      k.box(x, 1.664, 0.039, 0.244, 3.413, 0.218, black)
      k.box(x, 0.158, 0.067, 0.269, 0.644, 0.239, 'stone:#968875')
      k.box(x, 3.326, 0.081, 0.301, 0.166, 0.252, '#343437')
      k.box(left + s * 0.358, 1.303, -0.083, 0.652, 2.387, 0.073, '#26272b')
      k.box(left + s * 0.358, 1.31, -0.035, 0.518, 2.154, 0.051, '#1a1b1f')
    }
    k.box(left, 4.258, 0.131, 1.96, 0.128, 0.269, '#343437')

    const shop = 0.936
    k.at(shop, 0.014, 0, 0, () => lining(k, 5.63, 3.508, 4.172, '#e3d2b1', '#b18253'))
    shopGlass(k, shop, 5.707, 3.519, paint, 0.021)
    shopDoor(k, shop, 1.182, 2.619, paint)
    k.box(shop, 2.653, 0.074, 5.761, 0.071, 0.103, paint)
    k.box(shop, 3.893, 0.043, 6.113, 0.758, 0.158, paint)
    k.box(shop, 4.251, 0.107, 6.146, 0.118, 0.217, '#78948a')
    k.box(shop, 3.556, 0.121, 6.1, 0.092, 0.195, '#a5bbb0')
    for (const s of sides) {
      k.box(shop + s * 2.86, 1.81, 0.068, 0.391, 3.618, 0.174, paint)
      k.box(shop + s * 1.631, 0.239, 0.074, 2.129, 0.812, 0.124, '#a5bbb0')
      k.box(shop + s * 1.631, 0.331, 0.134, 1.928, 0.423, 0.067, paint)
      for (const d of [0.565, 1.612]) k.box(shop + s * d, 2.091, 0.065, 0.076, 2.897, 0.093, paint)
    }
    // Slatted servery, three barrel shades and the planting above.
    const counter = shop - 1.664
    k.box(counter, 0.571, -0.925, 1.944, 1.128, 0.745, black)
    for (let i = 0; i < 8; i++) k.box(counter, 0.148 + i * 0.131, -0.544, 1.956, 0.083, 0.045, oak)
    k.box(counter, 1.142, -0.89, 1.99, 0.081, 0.88, '#d09753')
    k.sign(counter, 0.89, -0.508, 1.81, 0.307, 'MOANA POKÉ', '#241e1d', ivory, 0, {
      font: 'Arial, sans-serif',
      height: 0.868,
      weight: 600,
    })
    for (let i = 0; i < 5; i++) {
      const x = counter - 0.752 + 0.376 * i
      k.cyl(x, 1.253, -0.742, 0.172, 0.095, 0.139, '#eadcc8', 9)
      k.cyl(x, 1.335, -0.742, 0.148, 0.165, 0.047, ['#b0543c', '#78964a', '#e69a57'][i % 3], 9)
    }
    // Keep the view through the middle door open between the two displays.
    k.at(shop + 1.649, 0.014, -2.419, 0, () => bistro(k, oak, '#547665'))
    k.at(counter, 0.014, -3.344, 0, () => serviceCounter(k, 1.988, '#78948a', ivory))
    k.box(-0.137, 1.185, -4.093, 3.306, 0.406, 0.087, '#91af98')
    k.box(-0.137, 1.388, -4.002, 3.306, 0.083, 0.24, oak)
    for (const x of [-0.855, 0.583]) {
      for (let i = -2; i <= 2; i++)
        foliage(
          k,
          x,
          1.425,
          -4.073 + i * 0.006,
          i * 0.433,
          1.382 - Math.abs(i) * 0.189,
          i % 2 ? '#80a075' : '#477261'
        )
      for (let i = 0; i < 5; i++)
        foliage(k, x + 0.144, 1.965, -4.038, (2 * i * Math.PI) / 5, 0.218, i % 2 ? '#f3b158' : '#d86e52')
    }
    // Nested takeaway bowls and ingredient trays behind the servery.
    for (const x of [counter - 0.65, counter - 0.242]) {
      k.cyl(x, 1.101, -3.328, 0.156, 0.096, 0.295, '#d3b285', 8)
      for (let i = 0; i < 4; i++) k.cyl(x, 1.118 + i * 0.045, -3.328, 0.162, 0.161, 0.013, ivory, 8)
    }
    for (let i = 0; i < 4; i++) {
      const x = counter - 0.617 + i * 0.416
      k.box(x, 1.231, -1.1, 0.391, 0.097, 0.269, 'metal:#9e9c93')
      k.box(x, 1.288, -1.1, 0.331, 0.037, 0.214, ['#c97246', '#5d833e', '#edb243', '#925749'][i])
    }
    const shelf = shop + 1.598
    k.box(shelf, 1.134, -0.863, 1.927, 0.078, 0.67, oak)
    for (const s of sides) {
      const x = shelf + s * 0.591
      k.box(x, 0.58, -0.89, 0.066, 1.137, 0.383, black)
      k.cyl(x, 1.303, -0.796, 0.168, 0.127, 0.26, '#cfa179', 8)
      k.ball(x, 1.537, -0.796, 0.215, 0.187, 0.181, 'foliage:#709045')
      k.ball(x + s * 0.131, 1.603, -0.811, 0.088, 0.172, 0.086, 'foliage:#547d44')
      k.box(x, 1.971, -4.113, 0.604, 0.688, 0.04, '#fbe5c7')
      for (let i = 0; i < 4; i++) k.box(x, 2.164 - i * 0.109, -4.072, 0.399, 0.031, 0.019, '#78533b')
    }
    for (const x of [shop - 1.73, shop, shop + 1.73]) {
      k.rod(x, 2.38, -0.85, x, 3.577, -0.85, 0.014, black)
      k.cyl(x, 2.259, -0.85, 0.163, 0.243, 0.378, oak, 11)
      k.cyl(x, 2.148, -0.85, 0.233, 0.237, 0.047, '#4e3528', 11)
      k.cyl(x, 2.062, -0.85, 0.232, 0.229, 0.024, '!#ffbe6b', 11)
      k.box(x, 2.647, -1.593, 1.73, 0.09, 0.37, oak)
      k.box(x, 2.849, -1.593, 1.723, 0.331, 0.28, 'foliage:#637f42')
      for (const s of sides) {
        k.box(x + s * 0.611, 3.087, -1.593, 0.021, 0.879, 0.021, black)
        k.ball(x + s * 0.41, 2.691, -1.434, 0.15, 0.194, 0.118, 'foliage:#75984a')
        for (const a of [2.561, 3.264, 4.045])
          foliage(k, x + s * 0.41, 2.753, -1.305, a, 0.244 + (s === 1 ? 0.142 : 0.034), '#6a8741')
      }
    }
  },
})
