import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { counter, lining } from './displayJoinery'
import { ivory, lead, rainPipe, sans } from '../AndrewWest'

function teaRoom(k: Kit, w: number) {
  const copper = 'metal:#ad7945'
  const stone = 'stone:#736554'
  lining(k, w - 0.255, 2.577, 3.888, '#dbc7a8', '#8b7560')
  k.at(-0.305, 0, -2.474, 0, () => counter(k, 3.124, '#997554', stone))
  // Cups and pump bottles at the till behind the glazed entrance.
  for (const x of [0.739, 0.964]) {
    k.cyl(x, 1.103, -2.431, 0.089, 0.079, 0.326, ivory, 8)
    for (let i = 0; i < 4; i++) k.cyl(x, 1.143 + i * 0.041, -2.431, 0.096, 0.096, 0.017, '#bb996c', 8)
  }
  k.box(0.64, 0.495, -3.543, 1.125, 0.99, 0.456, '#997554')
  for (const [i, tint] of ['#b67938', '#79321c', '#8e9860'].entries()) {
    const x = 0.346 + i * 0.278
    k.cyl(x, 1.156, -3.557, 0.083, 0.093, 0.334, tint, 8)
    k.cyl(x, 1.406, -3.557, 0.018, 0.026, 0.178, ivory, 6)
    k.box(x, 1.491, -3.506, 0.044, 0.032, 0.143, ivory)
  }
  // Dark tea urns with brass bands and spouts under a high canister shelf.
  for (const x of [-1.429, -0.871, -0.313]) {
    k.cyl(x, 1.292, -2.478, 0.206, 0.206, 0.7, lead, 10)
    for (const y of [1.133, 1.568]) k.cyl(x, y, -2.478, 0.214, 0.214, 0.049, copper, 10)
    k.cyl(x, 1.668, -2.478, 0.086, 0.218, 0.053, copper, 10)
    k.rod(x, 1.24, -2.287, x, 1.24, -2.168, 0.029, copper, 6)
    k.cyl(x, 1.22, -2.168, 0.021, 0.021, 0.113, lead, 6)
  }
  k.box(-0.121, 1.787, -3.66, 3.378, 0.053, 0.333, stone)
  for (let i = 0; i < 8; i++) {
    const x = -1.479 + i * 0.394
    k.cyl(x, 1.981, -3.647, 0.126, 0.126, 0.336, ['#72907b', '#975741', '#8f774f'][i % 3], 8)
    k.cyl(x, 2.168, -3.647, 0.133, 0.133, 0.042, copper, 8)
    k.box(x, 1.983, -3.518, 0.103, 0.141, 0.026, ivory)
  }
  // The brown sugar pan sits behind the sample cups on the window bar.
  k.box(-0.801, 0.521, -0.471, 2.251, 1.043, 0.794, '#8b674a')
  k.box(-0.801, 1.076, -0.435, 2.301, 0.066, 0.999, stone)
  k.cyl(-0.558, 1.228, -0.651, 0.344, 0.169, 0.238, copper, 12)
  k.cyl(-0.558, 1.35, -0.651, 0.316, 0.316, 0.016, '#623423', 12)
  k.rod(-0.588, 1.35, -0.621, -0.874, 1.712, -0.746, 0.018, '#ac8e68', 6)
}

// White two-storey inset between the former Post Office and No. 7.
// https://www.geograph.org.uk/photo/7481457
// https://ratings.food.gov.uk/business/1545268/xing-fu-tang-cambridge
// The white fascia, red stamp and projecting window follow the photograph.
// Unseen counter and tea display are estimates.
export default {
  id: 'w1300594468',
  name: 'Xing Fu Tang',
  aliases: ['8 St Andrew’s Street', '8 Saint Andrew’s Street', '幸福堂', 'Xing Fu Tang Cambridge'],
  // On the footway just north of S1, clear of the glass return and roof.
  view: [335, -73.71, 333.66, -69.78, 2.78],
  eaves: 6.782,
  shopOpenings: [{ from: [334.62, -67.81], to: [332.71, -71.74], head: 2.708, span: [0.03, 0.974] }],
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) < 0.82 || w > 5) return false
    const paint = '#f4f4ed',
      ink = '#282521'
    k.box(0, (h + 2.708) / 2, 0.017, w, h - 2.708, 0.063, 'plaster:#f0ece1')
    k.at(0.049, 0.126, 0.134, 0, () => teaRoom(k, w))
    k.box(0, h - 0.021, 0.105, w, 0.129, 0.291, lead)
    k.box(0, 5.025, 0.164, 2.636, 1.935, 0.304, 'glass:#525656')
    k.box(0, 6.011, 0.188, 2.778, 0.098, 0.393, lead)
    for (const i of [-1.5, -0.5, 0.5, 1.5]) k.box(i * 0.859, 5.015, 0.342, 0.067, 1.959, 0.083, '#999a94')
    for (const s of [-1, 1]) {
      k.at(s * 1.566, 4.998, 0.174, s * 0.505, () => {
        k.box(0, 0, 0, 0.553, 1.889, 0.034, 'glass:#555b5e')
        k.box(0, 0.956, 0, 0.566, 0.076, 0.115, lead)
        k.box(s * 0.267, 0, 0, 0.072, 1.921, 0.076, '#9a9994')
      })
    }
    k.box(0, 3.466, 0.222, w - 0.072, 0.999, 0.391, paint)
    k.box(0, 2.94, 0.273, w - 0.072, 0.089, 0.394, ivory)
    k.sign(-0.303, 3.599, 0.435, 1.61, 0.51, '幸福堂', 'transparent', ink, 0, {
      font: 'serif',
      height: 0.931,
      weight: 700,
    })
    k.sign(-0.277, 3.198, 0.439, 1.853, 0.193, 'XING FU TANG', 'transparent', ink, 0, {
      ...sans,
      height: 0.886,
      weight: 800,
    })
    k.box(-1.246, 3.668, 0.429, 0.146, 0.211, 0.024, '#b72323')
    k.box(0, 1.473, 0.183, w - 0.196, 2.872, 0.008, 'plateGlass:#adad9c')
    k.box(0, 2.758, 0.207, w - 0.09, 0.23, 0.281, ivory)
    for (const x of [-w / 2 + 0.081, 0.551, w / 2 - 0.083]) k.box(x, 1.351, 0.174, 0.138, 2.694, 0.239, paint)
    k.box(-0.771, 0.588, 0.182, 2.587, 1.14, 0.226, 'stock:#c5ad92')
    k.box(-0.771, 1.186, 0.214, 2.629, 0.098, 0.256, 'stone:#716a61')
    for (let i = 0; i < 3; i++) {
      const x = -1.582 + i * 0.788
      for (const side of [-1, 1])
        k.rod(x + side * 0.273, 2.408, -0.182, x + side * 0.273, 2.702, -0.182, 0.007, lead, 5)
      k.box(x, 2.177, -0.182, 0.719, 0.462, 0.038, ink)
      k.box(x, 2.177, -0.153, 0.657, 0.389, 0.023, '#d5c2a5')
      k.ball(x - 0.186, 2.172, -0.117, 0.096, 0.137, 0.019, ['#c49051', '#917455', '#719063'][i])
      for (let j = 0; j < 4; j++) k.box(x + 0.106, 2.258 - j * 0.058, -0.129, 0.274, 0.014, 0.019, ink)
      for (const s of [-1, 1]) {
        const u = x + s * 0.116
        k.cyl(u, 1.379, -0.077, 0.081, 0.06, 0.292, s < 0 ? '#c38859' : '#e1c59b', 10)
        k.box(u, 1.393, -0.004, 0.061, 0.087, 0.018, ivory)
        k.box(u + 0.014, 1.377, 0.007, 0.021, 0.033, 0.006, '#b72323')
        k.cyl(u, 1.529, -0.077, 0.084, 0.084, 0.019, ivory, 10)
        k.cyl(u, 1.607, -0.077, 0.013, 0.013, 0.148, ink, 8, -0.133)
        for (let p = -1; p <= 1; p++) k.ball(u + p * 0.036, 1.276, -0.018, 0.015, 0.016, 0.016, '#33241d')
      }
    }
    k.box(1.337, 0.067, 0.225, 1.446, 0.122, 0.439, 'stone:#a8a191')
    k.box(1.337, 2.231, 0.18, 1.43, 0.07, 0.102, paint)
    k.box(1.337, 0.217, 0.18, 1.43, 0.181, 0.102, paint)
    for (const y of [0.959, 1.331]) k.rod(0.839, y, 0.183, 0.839, y, 0.253, 0.017, lead, 6)
    k.rod(0.839, 0.938, 0.253, 0.839, 1.351, 0.253, 0.027, lead)
    k.sign(1.337, 2.433, 0.21, 0.206, 0.187, '8', 'transparent', ivory, 0, sans)
    rainPipe(k, w / 2 - 0.055, h, 4)
    return true
  },
} satisfies BuildingDetail
