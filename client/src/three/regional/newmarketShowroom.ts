import { lining } from '../blocks/displayJoinery'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import { lights, opening } from './gwydirParts'
import { coat } from './homeFinish'
import { paintWall } from './homeFronts'

// Sofology, Unit 5b. The photographer stood at the edge of the car park.
// The eaves of the long retail row continue across the roof behind the sign.
// https://www.geograph.org.uk/photo/6883138 (Hugh Venables, 25 June 2021)
// https://www.sofology.co.uk/stores/cambridge
const frame = '#363c40'

function suite(k: Kit, fabric: string, trim: string) {
  const oak = '#8f6542'
  k.box(0, 0.014, 0.34, 3.362, 0.021, 2.471, '#b19c81')
  k.box(0, 0.264, 0, 2.276, 0.268, 0.869, fabric)
  for (const side of [-1, 1]) {
    k.box(side * 1.108, 0.44, -0.042, 0.182, 0.425, 0.882, fabric)
    for (const z of [-0.271, 0.284]) k.box(0.975 * side, 0.113, z, 0.061, 0.188, 0.061, oak)
    k.box(side * 0.503, 0.412, 0.105, 0.985, 0.154, 0.701, fabric)
    k.box(side * 0.51, 0.663, -0.301, 1.008, 0.554, 0.231, fabric, -0.113)
    k.box(side * 0.742, 0.694, -0.055, 0.417, 0.401, 0.139, trim, -0.153, 0, side * 0.204)
  }
  k.cyl(0.081, 0.403, 1.123, 0.422, 0.422, 0.047, oak, 10)
  k.cyl(0.081, 0.209, 1.123, 0.082, 0.213, 0.364, frame, 8)
  k.cyl(1.504, 0.729, 0, 0.019, 0.02, 1.442, oak, 6)
  k.cyl(1.504, 1.406, 0, 0.183, 0.241, 0.241, '#e9d6b4', 8)
  k.cyl(1.504, 1.287, 0, 0.216, 0.216, 0.012, 'light:#ffedb7', 8)
}

function display(k: Kit, w: number) {
  lining(k, w, 7.69, 8.2, '#bdb9a9', '#99785c')
  for (const [x, colour, trim] of [
    [-7.314, '#627362', '#d9c399'],
    [-3.37, '#aa7448', '#e8c7a0'],
    [3.37, '#708692', '#dca350'],
    [7.314, '#bdafa0', '#725854'],
  ] as const) {
    const side = Math.sign(x)
    k.at(x, 0, -2.265, -0.289 * side, () => suite(k, colour, trim))
    k.at(x, 0, -6.338, 0.37 * side, () => suite(k, trim, colour))
    k.box(x, 1.486, -8.129, 2.981, 2.975, 0.041, colour)
    k.box(x, 1.826, -8.085, 1.128, 1.266, 0.041, '#ede3cc')
    k.box(x, 1.826, -8.057, 0.894, 1.034, 0.017, trim)
  }
  for (const z of [-1.523, -5.623]) {
    k.box(0, 4.354, z, w, 0.095, 0.086, frame)
    for (let i = -5; i <= 5; i++) {
      const x = i * 1.838
      k.cyl(x, 4.238, z, 0.068, 0.09, 0.166, frame, 6)
      k.cyl(x, 4.152, z, 0.08, 0.08, 0.013, 'light:#ffead4', 6)
      if (i % 2) k.box(x, 6.013, z, 0.021, 3.262, 0.021, '#787b77')
    }
  }
}

export function showroom(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const x = w / 2
  const floor = ground(x) + 0.052
  const entrance = opening(x, 2.07, ground(x) - 0.05, ground(x) + 2.45, 0.27)
  const half = x - 1.683
  const sides = [
    opening(0.648 + half / 2, half, floor, 7.236),
    opening(w - 0.648 - half / 2, half, floor, 7.236),
  ]
  const high = opening(x, entrance.w, entrance.top, 7.236)
  const clay = coat('brick:#ba8256')
  paintWall(k, {
    w,
    base,
    tops: [
      [0, 10.038],
      [w, 10.038],
    ],
    holes: [entrance, ...sides, high].map((o) => ({ ...o, kind: 'window', lights: 1 })),
    paint: () => clay,
  })
  for (const side of sides) lights(k, side, { parts: 6, transom: 3.597, frame, glass: clearPane })
  lights(k, high, { parts: 2, frame, transom: 3.597, glass: clearPane })
  lights(k, entrance, { parts: 2, frame, glass: clearPane })
  k.box(x, entrance.low + 0.14, -0.246, 2.014, 0.28, 0.033, 'metal:#475a58')
  for (const dir of [-1, 1]) {
    k.box(x + dir * 0.115, floor + 1.15, -0.179, 0.036, 0.44, 0.05, 'metal:#bdbbb4')
    k.box(x + dir * 3.181, 3.715, 0.124, 0.262, 7.331, 0.259, 'metal:#a9adab')
  }
  k.at(x, floor, -0.28, 0, () => display(k, w - 0.207))
  k.box(x, 7.97, 0.041, w, 1.475, 0.103, 'glass:#6d8484')
  k.box(x, 9.027, 0.068, w, 0.652, 0.165, '#883e2d')
  k.box(x, 9.655, 0.171, w, 0.709, 0.355, 'metal:#636569')
  for (let i = 0; i <= 11; i++) k.box((w * i) / 11, 7.978, 0.126, 0.061, 1.477, 0.074, frame)
  k.box(x, 5.649, 0.344, 5.846, 3.18, 0.204, '#272a2e')
  k.sign(x + 0.11, 5.731, 0.457, 4.287, 0.951, 'Sofology', 'transparent', '#f5f3ef', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.938,
  })
  for (const [i, tint] of ['#58aaca', '#d74572', '#815994', '#f6d558'].entries())
    k.box(x - 2.368 + (i % 2) * 0.216, 6.121 + Math.floor(i / 2) * 0.216, 0.468, 0.198, 0.198, 0.029, tint)
}
