import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { blade, drain, ivory } from '../GreenBend'
import { chocolateShop, cloudSalon, vintageShop } from './bevanHostelShops'

// Bevan Hostel. The 1948 block sits in front of the Trinity College court
// outline. Preserve its long parapet, brown brick and two upper floors.
// https://greatercambridgeplanning.org/media/iqkh5sid/green-street.pdf#page=4
// https://www.geograph.org.uk/photo/7416908 (Feb 2023, the cafe's brick
// stallrisers, recessed entrance, blue joinery and two projecting signs).
// Door, sign and confections (p. 23). Display layout is an approximation.
// https://indiecambridge.com/wp-content/uploads/2025/07/The-Indie-16-Digital.pdf#page=23
// Goldrush has a timber fascia with dark letters, left entrance, stepped
// brickwork, display rail and large leaf planting.
// https://www.love-cambridge.com/hidden-gems/meet-the-owners/meet-david/
// https://cloudandcocambridge.co.uk/contact-us
const blue = '#a2c7d0'
const brick = 'stock:#b89874'
const metal = 'metal:#393436'
const timber = '#955a39'
const enamel = '#f5f2eb'
const gold = '#a68042'

function upstairs(k: Kit, w: number, h: number, bays: number) {
  k.box(0, (h + 2.651) / 2, 0.017, w, h - 2.651, 0.106, brick)
  for (const y of [3.34, h - 0.34, h - 0.053]) k.box(0, y, 0.122, w, 0.107, 0.189, 'portland:#c8b69d')
  for (let i = 0; i < bays; i++) {
    const x = ((i + 0.5) / bays - 0.5) * w
    for (const y of [5.264, 8.541]) {
      const tall = y < 6 ? 1.894 : 1.642
      k.box(x, y, 0.09, 1.675, tall + 0.21, 0.135, 'stock:#6e5548')
      k.box(x, y, 0.143, 1.541, tall + 0.102, 0.078, ivory)
      k.box(x, y, 0.179, 1.424, tall, 0.04, 'glass:#536067')
      for (const d of [-1, 1]) k.box(x + d * 0.346, y, 0.203, 0.047, tall, 0.049, ivory)
      k.box(x, y + tall * 0.218, 0.21, 1.46, 0.046, 0.063, ivory)
      k.box(x, y - tall / 2 - 0.091, 0.206, 1.76, 0.126, 0.274, 'portland:#d0bfa5')
    }
  }
}

function cafe(k: Kit, w: number) {
  const cocoa = '#4c3027'
  const half = w / 2
  k.at(0, 0.119, 0.078, 0, () => chocolateShop(k))
  k.box(0, 1.453, 0.171, 1.799, 1.731, 0.012, 'plateGlass:#9aaba8')
  for (const side of [-1, 1]) {
    // Pair of deep projecting display windows with the door in between.
    const a = half - 1.046
    const x = side * (a / 2 + 0.948)
    k.box(x, 1.586, 0.406, a - 0.145, 1.781, 0.012, 'plateGlass:#a7bfc8')
    k.box(x, 0.363, -0.067, a, 0.484, 0.195, '#875b45')
    k.box(x, 0.655, -0.038, a, 0.103, 0.398, ivory)
    k.box(x, 0.313, 0.207, a, 0.602, 0.375, 'stock:#cbab89')
    k.box(x, 0.483, 0.313, a + 0.037, 0.052, 0.236, brick)
    k.box(x, 0.656, 0.308, a + 0.153, 0.118, 0.318, blue)
    for (const d of [-1, 1]) {
      k.box(x + d * (a / 2 - 0.053), 1.671, 0.242, 0.104, 2.165, 0.298, blue)
      k.box(x + d * (a / 2 - 0.056), 1.692, 0.389, 0.04, 2.142, 0.034, ivory)
    }
    k.box(x, 2.493, 0.24, a, 0.123, 0.275, blue)
    k.box(x, 2.667, 0.295, a, 0.27, 0.068, cocoa)
    k.sign(x, 2.668, 0.333, a - 0.062, 0.218, 'C A F E   a u   C H O C O L A T', blue, cocoa, 0, {
      weight: 600,
      height: 0.798,
    })
    k.box(x, 2.874, 0.234, a + 0.035, 0.134, 0.431, brick)
    const u = side * (half - 0.641)
    blade(k, u, 2.848, 1.043, 0.592, '', cocoa, blue, 0.472)
    for (const s of [-1, 1]) {
      // The outer board has a dark timber border and a smaller text strip.
      const z = 1.09,
        yaw = (s * Math.PI) / 2
      k.sign(u + s * 0.046, 3.014, z, 0.968, 0.183, 'CAFÉ au', blue, cocoa, yaw, { height: 0.82 })
      k.sign(u + s * 0.046, 2.831, z, 0.968, 0.183, 'CHOCOLAT', blue, cocoa, yaw, { height: 0.76 })
      k.sign(u + s * 0.046, 2.681, z, 0.968, 0.118, 'COFFEE · CHOCOLATES · CRÊPES', cocoa, ivory, yaw, {
        font: 'Arial',
        height: 0.57,
      })
    }
  }
  k.box(0, 0.066, 0.214, 1.875, 0.108, 0.46, 'stone:#948371')
  for (const x of [-0.876, 0, 0.876]) k.box(x, 1.26, 0.193, 0.156, 2.39, 0.12, ivory)
  k.box(0, 0.361, 0.194, 1.832, 0.496, 0.12, ivory)
  k.box(0, 2.373, 0.194, 1.832, 0.151, 0.12, ivory)
  for (const sign of [-1, 1]) k.box(sign * 0.073, 1.484, 0.261, 0.058, 0.466, 0.023, 'metal:#8b7c6e')
  k.sign(-0.466, 1.837, 0.188, 0.371, 0.149, 'OPEN', '#cfb485', cocoa)
  k.box(0, 2.956, 0.159, 1.911, 0.916, 0.186, brick)
  k.sign(0, 2.618, 0.268, 1.881, 0.214, 'CAFÉ au CHOCOLAT', blue, cocoa, 0, { height: 0.678 })
  k.sign(0, 2.466, 0.268, 1.881, 0.091, 'COFFEE   ·   CHOCOLATES   ·   CRÊPES', cocoa, ivory, 0, {
    height: 0.59,
    font: 'Arial',
  })
  // A pair of brass-edged glass shelves on the left.
  for (const x of [-4.482, -1.647]) k.rod(x, 0.721, 0.259, x, 1.406, 0.259, 0.015, 'metal:#b49367')
  for (let tier = 0; tier < 2; tier++) {
    const y = 0.891 + tier * 0.374
    k.box(-3.064, y, 0.261, 3.107, 0.024, 0.206, 'glass:#b3ccbe')
    k.box(-3.064, y, 0.364, 3.107, 0.018, 0.025, 'metal:#b49367')
    for (let i = 0; i < 8; i++) {
      const u = -4.329 + i * 0.363
      const pink = (i + tier) % 3 === 1
      k.cyl(u, y + 0.023, 0.26, 0.131, 0.106, 0.022, ivory)
      k.cyl(u, y + 0.078, 0.26, 0.102, 0.103, 0.101, pink ? '#eda2a3' : i % 2 ? cocoa : '#bb7438')
      k.cyl(u, y + 0.134, 0.26, 0.106, 0.102, 0.017, pink ? '#fff3d5' : i % 2 ? '#cf9861' : '#f1d78d')
      k.ball(u + 0.016, y + 0.151, 0.26, 0.024, 0.019, 0.027, pink ? '#b3454a' : cocoa)
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = 1.52 + i * 0.183
    k.box(x, 0.869, 0.245, 0.146, 0.301, 0.114, i % 2 ? cocoa : blue)
    k.box(x, 0.872, 0.313, 0.088, 0.105, 0.025, ivory)
  }
  for (const x of [3.2, 4.212]) {
    k.cyl(x, 0.792, 0.259, 0.137, 0.092, 0.156, '#b07458')
    for (const sign of [-1, 1])
      k.ball(x + sign * 0.059, 0.953, 0.237, 0.116, 0.124, 0.084, sign > 0 ? '#536c39' : '#7a8544')
  }
}

function goldrush(k: Kit, w: number) {
  const gap = 1.203
  const x = (gap - w) / 2
  const pane = gap / 2
  k.at(0, 0.206, 0.135, 0, () => vintageShop(k))
  k.box(pane, 1.591, 0.299, w - gap - 0.137, 1.877, 0.012, 'plateGlass:#9fb4b9')
  k.box(x, 1.46, 0.201, gap - 0.137, 2.124, 0.012, 'plateGlass:#8c9c9e')
  k.box(pane, 0.412, -0.01, w - gap - 0.115, 0.408, 0.261, timber)
  k.box(0, 2.886, 0.18, w, 0.501, 0.228, timber)
  k.box(0, 3.175, 0.223, w, 0.074, 0.318, timber)
  k.box(0, 2.581, 0.195, w, 0.122, 0.246, timber)
  k.box(pane, 0.322, 0.205, w - gap, 0.571, 0.22, brick)
  k.box(pane, 0.616, 0.255, w - gap, 0.092, 0.24, timber)
  for (const dx of [-w / 2 + 0.059, w / 2 - 0.059, x + gap / 2]) {
    k.box(dx, 1.35, 0.189, 0.139, 2.706, 0.235, timber)
    k.box(dx, 0.332, 0.222, 0.19, 0.597, 0.234, timber)
  }
  k.box(x, 0.121, 0.232, gap, 0.174, 0.338, 'stone:#978b7a')
  k.box(x, 0.299, 0.212, gap - 0.111, 0.216, 0.084, timber)
  k.box(x, 2.18, 0.224, gap, 0.086, 0.121, timber)
  k.rod(x - 0.319, 0.917, 0.288, x - 0.319, 1.397, 0.288, 0.024, 'metal:#bd9365')
  for (const y of [0.917, 1.397]) k.rod(x - 0.319, y, 0.201, x - 0.319, y, 0.288, 0.019, 'metal:#bd9365')
  k.sign(0, 2.9, 0.299, w - 0.327, 0.431, 'Goldrush', timber, '#121824', 0, {
    height: 0.943,
    tracking: 0.063,
    raised: true,
    weight: 700,
  })
  k.box(pane, 0.362, 0.271, w - gap, 0.069, 0.177, brick)
  k.box(pane, 0.623, -0.113, w - gap - 0.25, 0.079, 0.509, timber)
  k.at(-0.305, 0, -0.282, 0, () => {
    k.cyl(-0.79, 0.809, 0.258, 0.152, 0.123, 0.306, 'metal:#6a7a70')
    for (const s of [-1, 1]) {
      k.rod(-0.79, 0.881, 0.264, -0.79 + s * 0.132, 1.362, 0.27, 0.017, '#324f2f')
      for (let n = 0; n < 3; n++)
        k.ball(
          -0.79 + s * (0.108 + 0.05 * (n % 2)),
          1.018 + 0.173 * n,
          0.296,
          0.11,
          0.154,
          0.053,
          n === 2 ? '#768442' : '#497141'
        )
    }
  })
  k.at(0.138, 0, -0.589, 0, () => {
    for (const s of [-1, 1]) k.rod(pane + s * 1.562, 2.091, 0.228, pane + s * 1.562, 2.682, 0.228, 0.012, metal)
    k.rod(pane - 1.62, 2.091, 0.228, pane + 1.62, 2.091, 0.228, 0.015, metal)
    for (const [i, colour] of ['#a26436', '#542a25', '#947c5f', '#596381', '#b89777'].entries()) {
      const u = pane + (i - 2) * 0.59
      k.rod(u, 2.078, 0.215, u, 1.923, 0.215, 0.012, metal)
      for (const side of [-1, 1])
        k.box(u + side * 0.181, 1.693, 0.22, 0.164, 0.354, 0.057, colour, 0, 0, side * 0.425)
      k.box(u, 1.431, 0.244, 0.433, 0.861, 0.061, colour, 0, 0, 0.036 * (i - 2))
      k.box(u, 1.811, 0.274, 0.146, 0.131, 0.031, '#d3b797')
    }
  })
}

// The entrance at 14 is alongside the downpipe. The window looks down
// the lane around the ribbed brick corner. The bend radius is estimated.
// https://www.geograph.org.uk/photo/7023902
// https://commons.wikimedia.org/?curid=159449654
// https://commons.wikimedia.org/?curid=159781517
// https://figandform.co.uk/assets/seasonal-storefront-christmas-CAPdgu_2.jpeg
function bandedBrick(k: Kit, width: number) {
  k.box(0, 1.246, 0.012, width, 2.792, 0.17, brick)
  for (let i = 0; i < 7; i++) k.box(0, 0.487 + i * 0.325, 0.081, width, 0.229, 0.111, 'stock:#c3a57e')
}

function salonDoor(k: Kit) {
  k.at(0, 0.149, 0, 0, () => cloudSalon(k))
  k.at(-2.404, 0, 0, 0, () => bandedBrick(k, 0.623))
  k.at(0.374, 0, 0, 0, () => bandedBrick(k, 2.537))
  for (let i = 0; i < 6; i++) {
    const angle = ((i + 0.5) * Math.PI) / 12
    k.at(1.632 + 1.063 * Math.sin(angle), 0, -1.063 + 1.063 * Math.cos(angle), angle, () => {
      bandedBrick(k, 0.312)
      k.box(0, 2.768, 0.126, 0.339, 0.418, 0.163, enamel)
    })
  }
  k.box(-0.262, 2.768, 0.126, 3.823, 0.418, 0.163, enamel)
  k.sign(-0.283, 2.771, 0.218, 2.925, 0.342, 'Cloud & Co', 'transparent', gold, 0, {
    height: 0.81,
    weight: 500,
    raised: true,
  })
  k.at(-1.489, 0, -0.213, 0, () => {
    k.box(0, 0.004, 0.159, 1.21, 0.291, 0.441, 'stone:#a69278')
    k.box(0, 2.53, 0.157, 1.233, 0.078, 0.438, enamel)
    for (const s of [-1, 1]) {
      k.box(s * 0.574, 1.335, 0.147, 0.067, 2.405, 0.427, enamel)
      k.box(s * 0.447, 1.327, 0, 0.196, 2.359, 0.087, enamel)
    }
    k.box(0, 0.373, 0, 0.71, 0.458, 0.088, enamel)
    k.box(0, 2.407, 0, 0.71, 0.211, 0.088, enamel)
    k.box(0, 1.451, 0, 0.714, 1.71, 0.012, 'plateGlass:#8a999f')
    k.box(0, 0.267, 0.053, 1.052, 0.222, 0.016, 'metal:#a5a191')
    k.box(0, 0.483, 0.054, 0.342, 0.096, 0.028, 'metal:#a5a191')
    k.box(0, 0.494, 0.071, 0.282, 0.021, 0.013, metal)
    k.box(0.449, 1.036, 0.059, 0.075, 0.194, 0.039, 'metal:#878273')
    k.sign(0, 2.402, 0.051, 0.235, 0.138, '14', 'transparent', '#302d2b', 0, { weight: 600 })
    k.sign(0, 1.604, 0.017, 0.651, 0.177, 'Cloud & Co', 'transparent', ivory, 0, { height: 0.81 })
  })
}

function salonWindow(k: Kit, w: number) {
  const middle = 2.618
  const width = 3.102
  k.box(middle, 0.293, 0.016, width, 0.883, 0.178, brick)
  k.box(middle, 0.752, 0.091, width + 0.116, 0.109, 0.276, enamel)
  k.box(middle, 1.677, 0.119, width, 1.787, 0.012, 'plateGlass:#aeb8b5')
  for (const s of [-1, 1]) k.box(middle + s * 1.519, 1.677, 0.112, 0.089, 1.851, 0.227, enamel)
  k.box(middle, 2.768, 0.126, width + 0.082, 0.418, 0.163, enamel)
  k.sign(middle, 2.771, 0.218, 2.81, 0.314, 'Cloud & Co Cambridge', 'transparent', gold, 0, {
    height: 0.757,
    weight: 500,
  })
  k.at((w + 4.166) / 2, 0, 0, 0, () => bandedBrick(k, w - 4.166))
}

export default {
  id: 'w1288648570',
  name: 'Cafe au Chocolat',
  aliases: ['16 Green Street', '17 Green Street', '16-17 Green Street', 'Café au Chocolat', 'Bevan Hostel'],
  view: [93.56, -283.13, 90.78, -288.11, 2.391],
  wall: brick,
  shopOpenings: [
    { from: [85.98, -285.57], to: [105.16, -295.73], head: 2.652 },
    { from: [105.16, -295.73], to: [101.29, -302.66], head: 2.652, span: [0, 0.531] },
  ],
  facade(k, { a, w, h, yaw }) {
    if (a[0] === 105.16 && a[1] === -295.73) {
      upstairs(k, w, h, 3)
      k.at(-w / 2, 0, 0, 0, () => salonWindow(k, w))
      return true
    }
    if (w < 20 || Math.cos(yaw) < 0.8) return false
    upstairs(k, w, h, 8)
    k.box(-w / 8, -0.05, -0.054, w * 0.75, 0.286, 0.25, brick)
    for (const x of [-w / 2 + 0.049, 0, w / 4]) k.box(x, 1.344, 0.024, 0.103, 2.69, 0.182, brick)
    k.at(-w / 4, 0, 0, 0, () => cafe(k, w / 2 - 0.025))
    k.at(w / 8, 0, 0, 0, () => goldrush(k, w / 4 - 0.035))
    k.at((3 * w) / 8, 0, 0, 0, () => salonDoor(k))
    for (const x of [-w / 2 + 0.038, 0.002, w / 4]) drain(k, x, h)
    return true
  },
} satisfies BuildingDetail
