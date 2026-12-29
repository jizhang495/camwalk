import type { Kit } from './kit'
import { panel } from './wallPanel'

const walnut = '#513021'
const leather = '#763a2d'
const brass = 'metal:#b38951'
const iron = 'enamel:#352d28'
const both = [-1, 1]

// A bentwood chair pulled up to the inside edge of a two-top.
function chair(k: Kit) {
  k.cyl(0, 0.445, 0, 0.219, 0.219, 0.053, walnut, 12)
  for (const s of both) {
    k.rod(s * 0.178, 0, 0.165, s * 0.137, 0.434, 0.136, 0.018, walnut)
    k.rod(s * 0.174, 0, -0.185, s * 0.158, 0.854, -0.172, 0.019, walnut)
    k.rod(s * 0.158, 0.854, -0.172, s * 0.101, 0.919, -0.215, 0.019, walnut)
    k.rod(s * 0.158, 0.703, -0.172, 0, 0.622, -0.21, 0.02, walnut)
  }
  k.rod(-0.101, 0.919, -0.215, 0.101, 0.919, -0.215, 0.019, walnut)
}

function table(k: Kit, turn: number) {
  k.cyl(0, 0.025, 0, 0.23, 0.23, 0.05, iron)
  k.cyl(0, 0.38, 0, 0.052, 0.052, 0.732, iron, 8)
  k.cyl(0, 0.74, 0, 0.434, 0.434, 0.057, '#a06a42', 18)
  k.at(0.04, 0, -0.622, turn, () => chair(k))
  for (const s of both) {
    // Folded linen, knife and stemware, set for opposite seats.
    k.box(0, 0.778, s * 0.25, 0.158, 0.018, 0.224, '#efe6d7')
    k.box(s * 0.142, 0.776, s * 0.241, 0.015, 0.011, 0.205, 'metal:#e6dbc8')
    const x = s * 0.187
    const z = 0.071 * s
    k.cyl(x, 0.773, z, 0.035, 0.035, 0.008, '#c3b8a6', 8)
    k.cyl(x, 0.827, z, 0.006, 0.006, 0.106, '#ded7c9', 6)
    k.cyl(x, 0.923, z, 0.045, 0.03, 0.097, 'plateGlass:#ebeee7', 8)
    k.cyl(x, 0.972, z, 0.045, 0.045, 0.004, '#ddd1b5', 8)
  }
  k.box(-0.27, 0.873, 0, 0.029, 0.214, 0.147, '#803429', 0, -0.282)
  k.box(-0.27, 0.879, 0, 0.033, 0.179, 0.128, '#efe1bf', 0, -0.282)
}

// Back edge at z = 0, looking into the room along -Z.
function banquette(k: Kit, count: number) {
  const span = 1.51 * count
  k.box(0, 0.201, -0.244, span, 0.4, 0.444, walnut)
  k.box(0, 0.729, -0.036, span, 0.631, 0.11, leather, -0.091)
  k.box(0, 1.04, -0.016, span, 0.038, 0.131, '#984f34')
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 1.51
    k.box(x, 0.436, -0.29, 1.506, 0.102, 0.523, '#894636')
    for (let j = 0; j < 6; j++) {
      const y = 0.686 + (j % 2) * 0.155
      k.cyl(
        x + (j - 2.5) * 0.25,
        y,
        -0.092 + 0.09 * (y - 0.729),
        0.019,
        0.019,
        0.014,
        '#41261f',
        6,
        Math.PI / 2
      )
    }
    k.at(x, 0, -0.972, 0, () => table(k, i % 2 ? -0.113 : 0.15))
  }
}

function pendant(k: Kit, x: number, z: number) {
  k.rod(x, 1.996, z, x, 2.548, z, 0.01, iron, 6)
  k.cyl(x, 1.998, z, 0.044, 0.044, 0.105, brass, 8)
  k.cyl(x, 1.893, z, 0.055, 0.156, 0.128, iron, 12)
  k.cyl(x, 1.824, z, 0.154, 0.154, 0.015, brass, 12)
  k.ball(x, 1.81, z, 0.061, 0.077, 0.061, '!#ffe3af')
}

function bar(k: Kit) {
  k.box(0, 0.509, 1.618, 4.34, 1.018, 0.553, walnut)
  k.box(0, 1.035, 1.618, 4.51, 0.07, 0.741, '#996039')
  k.rod(-2.142, 0.188, 2.033, 2.142, 0.188, 2.033, 0.021, brass)
  for (const x of [-2.074, 0, 2.074]) k.rod(x, 0.188, 1.891, x, 0.188, 2.033, 0.022, brass)
  for (let i = -2; i <= 2; i++) {
    k.box(i * 0.851, 0.563, 1.904, 0.772, 0.728, 0.035, '#724331')
    panel(k, i * 0.851, 0.563, 1.923, 0.681, 0.651, '#583426')
  }
  k.box(0, 0.551, 0.214, 4.262, 1.102, 0.431, walnut)
  panel(k, 0, 1.668, 0.029, 4.243, 1.231, '#342521')
  const bottles = ['#40523a', '#73613b', '#80502d', '#452f2d']
  for (let i = 0; i < 2; i++) {
    const y = 1.117 + i * 0.516
    k.box(0, y - 0.022, 0.18, 4.313, 0.044, 0.358, '#996039')
    for (let j = 0; j < 21; j++) {
      const x = (j - 10) * 0.181
      const tint = bottles[(j + i) % bottles.length]
      const h = 0.212 + ((j * 7 + i) % 3) * 0.023
      k.cyl(x, y + h / 2, 0.18, 0.048, 0.048, h, tint, 6)
      k.cyl(x, y + h + 0.042, 0.18, 0.019, 0.019, 0.09, tint, 6)
      k.cyl(x, y + 0.106, 0.18, 0.049, 0.049, 0.094, j % 3 ? '#dec6a0' : '#823d34', 6)
    }
  }
  for (const s of both) {
    k.cyl(s * 0.184, 1.227, 1.586, 0.029, 0.029, 0.317, brass, 8)
    k.rod(s * 0.184, 1.36, 1.586, s * 0.184, 1.36, 1.764, 0.022, brass)
    k.cyl(s * 0.184, 1.316, 1.767, 0.015, 0.015, 0.104, brass, 8)
    pendant(k, s * 1.06, 1.61)
  }
}

// King's Parade coordinates. The floor follows the mitred windows round
// to the last door post, and sits flush with the upper terracotta step.
export function diningRoom(k: Kit) {
  const plan: [number, number][] = [
    [0.047, 0.06],
    [9.978, 0.06],
    [9.461, -4.732],
    [7.408, -11.125],
    [0.047, -11.125],
  ]
  k.convexGround(plan, 0.307, 'weatheredOak:#82563a')
  k.convexGround(plan, 2.848, 'plaster:#e1ceb2')
  k.at(0, 0.307, 0, 0, () => {
    k.box(0.253, 1.269, -5.546, 0.139, 2.567, 11.11, 'plaster:#e4d2b3')
    k.box(0.253, 0.512, -5.546, 0.192, 1.024, 11.11, walnut)
    k.box(0.253, 1.036, -5.546, 0.236, 0.047, 11.11, '#946040')
    k.at(0.326, 0, -5.407, Math.PI / 2, () => {
      for (let i = -5; i <= 5; i++) k.box(i * 0.913, 0.512, 0.038, 0.052, 1.012, 0.041, '#6d4332')
      k.box(0, 1.714, 0.041, 2.122, 1.093, 0.081, walnut)
      panel(k, 0, 1.714, 0.085, 2.011, 0.992, '#30332d')
      for (const [i, words] of ['~  CHOP HOUSE  ~', 'STEAK & ALE PIE', 'SUNDAY ROAST'].entries()) {
        k.sign(0, 1.98 - i * 0.261, 0.089, 1.531, 0.185, words, 'transparent', i ? '#f8ead3' : '#ecc784', 0, {
          font: 'Georgia, serif',
          height: 0.8,
          border: false,
          weight: 400,
        })
      }
      for (const x of [-3.38, -1.968, 1.968, 3.38]) {
        k.box(x, 1.74, 0.022, 0.864, 0.788, 0.044, walnut)
        panel(k, x, 1.74, 0.05, 0.778, 0.705, '#ccb284')
        panel(k, x, 1.74, 0.056, 0.724, 0.655, 'glass:#6e6354')
      }
    })
    k.box(3.801, 1.265, -11.044, 7.277, 2.585, 0.155, 'plaster:#decbb1')
    k.box(1.067, 1.059, -10.94, 1.213, 2.118, 0.065, walnut)
    for (const y of [0.595, 1.599]) k.box(1.067, y, -10.89, 1.02, 0.827, 0.035, '#6d4332')
    k.box(1.527, 1.067, -10.827, 0.161, 0.041, 0.094, brass)
    k.box(7.324, 0.007, -9.58, 0.958, 0.014, 1.447, '#462f28', 0, 0.304)
    k.at(4.09, 0, -10.984, 0, () => bar(k))
    k.at(3.882, 0, -0.06, 0, () => banquette(k, 4))
    for (const x of [1.616, 3.126, 4.637, 6.148]) pendant(k, x, -0.962)
    // Short, separately angled runs trace the upholstered corner.
    k.at(9.57, 0, -2.386, 1.677, () => banquette(k, 2))
    k.at(8.847, 0, -6.206, 1.874, () => banquette(k, 2))
    pendant(k, 8.61, -2.31)
    pendant(k, 7.924, -6.49)
    k.at(3.91, 0, -5.322, Math.PI, () => banquette(k, 2))
    k.at(3.91, 0, -5.46, 0, () => banquette(k, 2))
    k.box(3.91, 0.533, -5.39, 3.021, 1.065, 0.205, walnut)
    k.box(3.91, 1.086, -5.39, 3.091, 0.053, 0.28, '#956346')
  })
}
