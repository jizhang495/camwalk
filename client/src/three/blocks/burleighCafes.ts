import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cornerRoom } from './burleighCorners'
import { bistro, counter, lining } from './displayJoinery'

const bronze = 'metal:#b6854e'
const cream = '#f9f1e3'
const black = '#2b2525'

function pendant(k: Kit, x: number, z: number, h: number, shade: string) {
  k.box(x, h - 0.229, z, 0.015, 0.458, 0.015, black)
  k.cyl(x, h - 0.566, z, 0.066, 0.199, 0.218, shade, 10)
  k.cyl(x, h - 0.684, z, 0.145, 0.145, 0.021, 'light:#ffe5a7', 10)
}

// White espresso cups on the warming shelf, twin groups and drip tray.
function espresso(k: Kit, colour: string) {
  const steel = 'metal:#c1c2be'
  k.box(0, 0.99, 0, 0.82, 0.1, 0.472, steel)
  k.box(0, 1.14, -0.117, 0.794, 0.218, 0.232, black)
  k.box(0, 1.363, 0, 0.82, 0.24, 0.466, colour)
  k.box(0, 1.492, 0, 0.812, 0.02, 0.451, steel)
  for (const x of [-0.18, 0.18]) {
    k.cyl(x, 1.217, 0.117, 0.062, 0.062, 0.075, steel, 8)
    k.box(x + 0.056, 1.202, 0.195, 0.034, 0.032, 0.206, black, 0, 0.58)
    k.cyl(x, 1.37, 0.24, 0.046, 0.046, 0.019, cream, 8, Math.PI / 2)
    for (const dx of [-0.076, 0.076]) k.cyl(x + dx, 1.556, 0.075, 0.032, 0.053, 0.108, cream, 8)
  }
}

// The March 2026 account describes a very small practical dining room,
// a booklet menu and grilled fish in a sharing bowl. The layout, menu
// display and lanterns are estimates.
// https://cambridgefoodies.me.uk/2026/03/20/xiao-spots-shang-wei-burleigh-street/
export function shangWei(k: Kit, h: number) {
  const red = '#a03526'
  k.at(2.075, 0, -0.172, 0, () => lining(k, 3.35, h, 6.78, '#ddcdb6', '#a18973'))
  for (const s of [-1, 1]) {
    const x = 2.075 + s * 1.607
    k.box(x, 0.466, -3.589, 0.037, 0.707, 6.607, '#94624a')
    k.box(x, 0.826, -3.589, 0.054, 0.036, 6.607, '#57382d')
  }
  // Leave the right side as a clear aisle to the till. Set out a booklet,
  // condiments and a sharing dish on different tables.
  for (const [i, z] of [-1.134, -2.762, -4.283].entries()) {
    const x = i === 1 ? 1.677 : 1.423
    k.at(x, 0, z, i === 2 ? 0.12 : -0.076, () => {
      bistro(k, '#a25c36', '#83302d')
      if (i === 0) {
        k.cyl(-0.082, 0.819, -0.076, 0.179, 0.106, 0.138, black, 12)
        k.cyl(-0.082, 0.89, -0.076, 0.161, 0.161, 0.014, red, 12)
        k.box(-0.081, 0.907, -0.072, 0.245, 0.025, 0.074, '#da9d59', 0, -0.198)
        for (const s of [-1, 1]) {
          k.box(-0.082 + s * 0.183, 0.861, -0.076, 0.082, 0.029, 0.05, black)
          k.box(-0.082 + s * 0.021, 0.909, -0.084 + s * 0.064, 0.063, 0.026, 0.029, '#748338', 0, s * 0.38)
        }
      } else if (i === 1) {
        k.box(-0.086, 0.764, -0.056, 0.211, 0.028, 0.297, red, 0, -0.173)
        k.box(-0.086, 0.776, -0.056, 0.202, 0.012, 0.289, cream, 0, -0.173)
      } else {
        for (const u of [-0.161, -0.053]) {
          k.cyl(u, 0.831, -0.104, 0.037, 0.045, 0.162, '#5c3123', 8)
          k.cyl(u, 0.926, -0.104, 0.03, 0.03, 0.036, u < -0.1 ? red : black, 8)
        }
      }
      for (const s of [-1, 1]) k.box(-0.088, 0.757, 0.16 + s * 0.011, 0.231, 0.014, 0.011, '#53382c')
    })
    // Narrow ribs and tapered ends on the lantern shades.
    k.box(x, h - 0.148, z, 0.014, 0.296, 0.014, black)
    for (const s of [-1, 1]) {
      k.cyl(x, h - 0.46 + s * 0.081, z, s > 0 ? 0.093 : 0.167, s > 0 ? 0.167 : 0.093, 0.162, red, 12)
      k.cyl(x, h - 0.46 + s * 0.167, z, 0.095, 0.095, 0.028, bronze, 12)
    }
    k.cyl(x, h - 0.46, z, 0.17, 0.17, 0.022, '#792928', 12)
    k.cyl(x, h - 0.645, z, 0.081, 0.081, 0.012, 'light:#ffdb86', 10)
  }
  // https://www.ubereats.com/gb/store/shang-wei/9QwygpF6R8-E_kBWEyIkrQ
  // A printed menu inside the door, clear of the pull.
  k.at(3.661, 1.527, -1.838, -Math.PI / 2, () => {
    k.box(0, 0, 0, 0.927, 1.024, 0.047, '#613628')
    k.box(0, 0, 0.026, 0.856, 0.949, 0.012, '#f6e5c1')
    k.sign(0, 0.335, 0.036, 0.664, 0.124, 'SHANG WEI', 'transparent', red, 0, { border: false, weight: 700 })
    for (const [i, text] of ['Sichuan grilled fish', 'Spicy dry hot pot', 'Chongqing noodles'].entries()) {
      const y = 0.12 - i * 0.194
      k.box(0, y + 0.094, 0.035, 0.747, 0.008, 0.003, '#ad7946')
      k.sign(0, y, 0.037, 0.762, 0.078, text, 'transparent', black, 0, { border: false, pixelsPerMetre: 400 })
    }
  })
  k.sign(2.458, 1.182, -0.482, 0.355, 0.129, 'CASH ONLY', cream, red, 0, {
    weight: 700,
    height: 0.49,
    pixelsPerMetre: 640,
  })
  k.box(2.772, 0.007, -1.141, 0.936, 0.014, 0.872, '#534740')
  k.at(2.06, 0, -5.58, 0, () => counter(k, 2.86, '#513832', '#a4603d'))
  k.box(1.539, 1.512, -6.864, 1.887, 1.127, 0.04, '#413436')
  k.box(1.539, 0.966, -6.756, 1.98, 0.057, 0.3, bronze)
  k.box(1.539, 1.992, -6.749, 1.993, 0.152, 0.295, 'metal:#777674')
  k.box(1.539, 1.909, -6.677, 1.626, 0.02, 0.082, 'light:#ffe4b1')
  for (const x of [0.958, 1.247, 1.971]) k.cyl(x, 1.081, -6.705, 0.098, 0.074, 0.173, cream, 8)
  for (let i = 0; i < 7; i++) k.box(2.744 + i * 0.139, 1.436, -6.862, 0.062, 1.913, 0.06, '#795138')
}

// Deluna. Teal upholstery, light tabletops and the pink floral wall
// visible in the café photographs. Case contents and layout estimated.
// https://deluna-cafe.wheree.com/
export function deluna(k: Kit, h: number) {
  k.at(2.465, 0, -0.082, 0, () => lining(k, 4.93, h, 6.62, '#f8e8e2', '#c7ab8d'))
  const teal = '#276c70'
  const petals = ['#f6d8cd', '#bc6879', '#e89296', '#fbe7da', '#db818a']
  k.at(0.08, 0, -2.61, Math.PI / 2, () => {
    k.box(0, 1.56, 0, 4.652, 1.904, 0.052, '#dea2a7')
    k.box(0, 0.355, 0.023, 4.652, 0.71, 0.096, teal)
    for (let i = 0; i < 14; i++) {
      for (let j = 0; j < 4; j++) {
        const x = (i - 6.5) * 0.317 + 0.044 * Math.cos(i + j)
        const y = 0.973 + j * 0.416 + 0.075 * Math.sin(i * 3 + j)
        const z = 0.037 + ((i + j) % 2) * 0.015
        // Scalloped petals. Lift the points above each fold and vary
        // the angle and diameter to break up the grid.
        const r = 0.182 + 0.027 * Math.sin(i * 2.89 - j)
        for (let petal = 0; petal < 6; petal++) {
          const a = i + 2 * j + (petal * Math.PI) / 3
          const tip: [number, number, number] = [x + Math.cos(a) * r, y + Math.sin(a) * r, z + 0.057]
          for (const side of [-1, 1]) {
            const b = a + (side * Math.PI) / 6
            k.tri(
              [x, y, z + 0.021],
              tip,
              [x + Math.cos(b) * r * 0.708, y + Math.sin(b) * r * 0.708, z],
              petals[(i * 3 + j) % 5]
            )
          }
        }
        k.cyl(x, y, z + 0.025, 0.062, 0.062, 0.1, petals[(i * 3 + j + 2) % 5], 7, Math.PI / 2)
      }
    }
  })
  for (const [i, z] of [-1.027, -2.62, -4.113].entries()) {
    k.at(1.709, 0, z, i === 2 ? -0.11 : 0, () => bistro(k, cream, teal))
    pendant(k, 1.709, z, h, bronze)
    if (i === 0) {
      // Deluna advertised fruit pancakes in June 2026.
      // https://www.restaurants10.com/GB/Cambridge/103477232433585/Deluna-cafe
      k.cyl(1.597, 0.762, z - 0.089, 0.164, 0.136, 0.024, cream, 10)
      for (const y of [0.792, 0.832, 0.872]) k.cyl(1.597, y, z - 0.089, 0.126, 0.124, 0.036, '#c1874f', 10)
      for (const x of [1.543, 1.611, 1.668]) k.cyl(x, 0.914, z - 0.087, 0.018, 0.03, 0.048, '#ac3535', 6)
      continue
    }
    k.cyl(1.612, 0.836, z - 0.087, 0.045, 0.073, 0.172, '#d79691', 8)
    k.rod(1.612, 0.907, z - 0.087, 1.631, 1.072, z - 0.079, 0.008, '#497650', 5)
    k.ball(1.631, 1.074, z - 0.079, 0.062, 0.05, 0.059, '#e8a4aa')
  }
  k.at(2.359, 0, -5.421, 0, () => {
    counter(k, 4.02, '#b2757b', cream)
    k.at(-0.177, 0, 0, 0, () => espresso(k, teal))
    k.box(-1.3, 1.445, 0, 1.18, 0.047, 0.542, bronze)
    for (const x of [-1.863, -0.737]) k.box(x, 1.18, 0.226, 0.033, 0.48, 0.036, bronze)
    k.box(-1.3, 1.18, 0.23, 1.086, 0.48, 0.008, 'plateGlass:#c9e3df')
    for (const y of [0.956, 1.196]) {
      k.box(-1.3, y, 0, 1.108, 0.032, 0.416, cream)
      for (const x of [-1.629, -1.3, -0.971]) {
        k.cyl(x, y + 0.076, 0, 0.126, 0.126, 0.12, x === -1.3 ? '#74422d' : '#d18e56', 10)
        k.cyl(x, y + 0.145, 0, 0.128, 0.128, 0.018, y > 1 ? '#eeacaa' : cream, 10)
      }
    }
  })
  k.box(2.445, 1.941, -6.616, 3.324, 0.685, 0.068, teal)
  k.sign(2.445, 1.941, -6.576, 2.5, 0.397, 'Deluna Café', 'transparent', cream, 0, {
    border: false,
    font: 'Georgia, serif',
  })
}

// Giovanni’s Caffè and Pizzeria. In the frame of Adam and Eve Street,
// the splay looks diagonally across the tables to the coffee bar. Stop
// the room before the service shutters and the private door on Burleigh.
// https://360-view.co.uk/cambridge-giovannis-caffe-and-pizzeria-google-tour/
export function giovannis(k: Kit, a: Vec2, b: Vec2, burleigh: Vec2) {
  const h = 2.693
  const wood = '#a26037'
  const inset = 1.895 / Math.hypot(...burleigh)
  const back: Vec2 = [burleigh[0] * (1 - inset), burleigh[1] * (1 - inset)]
  cornerRoom(k, [a, b, [12.882, 0], [12.882, back[1]], back], h, '#dfc5a0', '#94755c')
  for (const [x, d, yaw] of [
    [2.039, 4.617, 1.725],
    [2.443, 7.785, 1.725],
    [4.635, 1.495, 0],
    [7.668, 1.495, 0],
    [10.843, 1.495, 0],
    [5.095, 4.569, 0],
    [8.137, 4.446, 0],
    [11.053, 4.543, 0],
  ]) {
    k.at(x, 0, -d, yaw, () => {
      bistro(k, wood, '#6f3628')
      if (d > 3) {
        k.cyl(-0.081, 0.77, -0.075, 0.166, 0.166, 0.04, '#ce8a48', 12)
        k.cyl(-0.081, 0.796, -0.075, 0.143, 0.143, 0.016, '#efc971', 12)
        for (const dx of [-0.065, 0.065])
          for (const dz of [-0.065, 0.065])
            k.cyl(dx - 0.081, 0.808, dz - 0.075, 0.032, 0.032, 0.008, '#aa3630', 7)
      }
      pendant(k, 0, 0, h, '#61352b')
    })
  }
  // Down the return wall, a shallow shelf of bottles above wood panelling.
  // Keep the side windows clear to see across to the coffee bar.
  k.at(12.733, 0, -5.022, -Math.PI / 2, () => {
    k.box(0, 0.548, 0, 7.918, 1.096, 0.075, '#85583b')
    k.box(0, 1.114, 0.026, 7.936, 0.042, 0.121, wood)
    k.box(0, 1.503, 0.067, 6.108, 0.062, 0.214, wood)
    for (let i = 0; i < 15; i++) {
      const x = (i - 7) * 0.385
      const bottle = i % 3 === 0 ? '#623022' : '#3b4a35'
      k.cyl(x, 1.679, 0.079, 0.055, 0.055, 0.29, bottle, 7)
      k.cyl(x, 1.882, 0.079, 0.019, 0.029, 0.117, bottle, 7)
      k.box(x, 1.677, 0.13, 0.079, 0.114, 0.01, cream)
    }
  })
  k.at(7.949, 0, -7.242, 0, () => {
    counter(k, 6.212, '#7d3326', wood)
    k.at(-0.658, 0, 0, 0, () => espresso(k, '#b43e2d'))
    for (const x of [-2.683, -2.118, -1.592]) {
      k.cyl(x, 1.026, 0, 0.033, 0.05, 0.173, bronze, 8)
      k.cyl(x, 1.127, 0, 0.221, 0.221, 0.034, cream, 10)
      k.cyl(x, 1.224, 0, 0.182, 0.182, 0.16, x < -2.5 ? '#6c412e' : '#d89e62', 10)
      k.cyl(x, 1.325, 0, 0.182, 0.182, 0.042, cream, 10)
    }
  })
  k.box(6.291, 1.788, -back[1] + 0.135, 4.927, 0.666, 0.06, black)
  k.sign(6.291, 1.788, -back[1] + 0.172, 3.347, 0.442, 'Giovanni’s', 'transparent', cream, 0, {
    border: false,
    font: 'Georgia,serif',
    weight: 700,
  })
  // Tiled oven dome and the dark arched mouth above a projecting hearth.
  k.box(10.376, 0.548, -8.736, 2.491, 1.096, 1.238, '#7c4631')
  k.ball(10.376, 1.054, -8.736, 1.192, 0.978, 0.629, '#ac6139')
  k.cyl(10.376, 1.209, -8.148, 0.531, 0.531, 0.169, '#512e22', 14, Math.PI / 2)
  k.cyl(10.376, 1.209, -8.05, 0.413, 0.413, 0.042, black, 14, Math.PI / 2)
  k.box(10.376, 1.034, -8.023, 1.282, 0.379, 0.084, '#7c4631')
  k.box(10.376, 1.196, -8.045, 2.397, 0.102, 0.384, '#b7a688')
  k.box(10.376, 1.295, -8.011, 0.601, 0.073, 0.025, 'light:#ff9644')
  k.cyl(10.376, 2.308, -8.736, 0.209, 0.209, 0.77, black, 10)
}
