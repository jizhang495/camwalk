import type { Kit } from '../kit'
import { sheet as glass } from '../regional/homeFinish'
import { sheet, walls, type P3 } from '../regional/placeParts'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// The shell, narrow shop door and neighbouring bay come from Keith Edkins,
// 1 April 2008, https://www.geograph.org.uk/photo/746949. The post office
// had already closed. Papa Johns is recorded here on 25 November 2026:
// https://ratings.food.gov.uk/business/1472645/papa-johns-cambridge
const wall = 'stock:#b9a98a'
const roof = 'ribbedMetal:#757671'
const trim = 'enamel:#353938'
const pale = '#ece6d7'
const green = '#35604d'
const red = '#b6362d'

function cartons(k: Kit, x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) {
    const h = y + 0.029 + 0.054 * i
    k.box(x, h, z, 0.447, 0.051, 0.447, i % 2 ? '#d4c7aa' : pale)
    k.box(x, h, z + 0.225, 0.18, 0.03, 0.009, i % 2 ? green : red)
  }
}

function collection(k: Kit) {
  lining(k, 5.72, 2.63, 4.46, '#d7cab4', '#918476')
  k.at(0.285, 0, -2.56, 0, () => counter(k, 3.97, green, '#ddd4bd'))
  cartons(k, -0.82, 0.94, -2.56, 3)
  k.box(0, 0.48, -4.04, 5.51, 0.94, 0.68, 'metal:#9c9d97')
  for (const x of [-2.16, -1.66, 1.73]) cartons(k, x, 0.95, -4.03, x < 0 ? 8 : 5)
  // Menu screens and a short bench on the collection side.
  for (const x of [-1.49, 0, 1.49]) {
    k.box(x, 2.023, -4.32, 1.446, 0.792, 0.152, trim)
    k.box(x, 2.023, -4.236, 1.393, 0.728, 0.016, x ? green : red)
    k.cyl(x - 0.333, 2.023, -4.212, 0.244, 0.244, 0.034, '#d59e56', 14, Math.PI / 2)
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 0.4
      k.cyl(
        x - 0.333 + 0.14 * Math.cos(a),
        2.023 + 0.14 * Math.sin(a),
        -4.192,
        0.044,
        0.044,
        0.012,
        '#ad4832',
        6,
        Math.PI / 2
      )
      k.box(x + 0.296, 2.211 - j * 0.098, -4.217, j % 2 ? 0.42 : 0.529, 0.027, 0.01, pale)
    }
  }
  k.box(2.55, 0.472, -1.24, 0.468, 0.066, 1.62, '#ae7d4d')
  for (const z of [-1.83, -0.65]) k.box(2.55, 0.221, z, 0.314, 0.442, 0.059, trim)
}

function frontage(k: Kit, w: number, base: number) {
  const half = w / 2,
    light = 2.882
  for (const s of [-1, 1])
    k.box((s * (half + light)) / 2, (4.03 + base) / 2, -0.124, half - light, 4.03 - base, 0.248, wall)
  k.box(0, 3.336, -0.127, light * 2, 1.388, 0.254, wall)
  k.box(0, 4.025, -0.146, w + 0.056, 0.11, 0.362, 'stone:#a5977e')
  k.box(0, 3.302, 0.078, w - 0.44, 1.036, 0.185, pale)
  k.sign(0, 3.318, 0.177, 4.39, 0.661, 'PAPA JOHNS', 'transparent', red, 0, {
    font: 'Arial, sans-serif',
    weight: 900,
    height: 0.94,
    border: false,
  })
  k.box(0, 2.713, 0.046, w - 0.61, 0.132, 0.228, green)
  k.box(0, (0.09 + base) / 2, -0.146, 2 * light, 0.09 - base, 0.292, trim)
  glass(k, -light, light, 0.093, 2.535, -0.099, 'plateGlass:#a9bdc3')
  for (const x of [-light, -1.69, -0.684, 1.086, light]) k.box(x, 1.37, -0.084, 0.091, 2.581, 0.156, trim)
  for (const y of [0.128, 2.276, 2.585]) k.box(0, y, -0.084, 2 * light, 0.097, 0.156, trim)
  for (const [x, d] of [
    [-2.283, 1.18],
    [1.099, 3.567],
  ])
    k.box(x, 0.334, -0.086, d, 0.319, 0.144, green)
  k.box(-0.817, 1.136, 0.025, 0.036, 0.61, 0.073, 'metal:#bdb9ac')
  k.at(0, 0.09, -0.26, 0, () => collection(k))
}

export default {
  id: 'w122821421',
  name: 'Papa Johns Pizza',
  aliases: ['Papa Johns Newmarket Road', '643 Newmarket Road'],
  view: [3165.79, -942.89, 3166.37, -949.35, 1.63],
  wall,
  roof,
  eaves: 2.97,
  roofRise: 0.74,
  mass(k, site) {
    // The EA surface slopes gently to the east behind a level parapet.
    const top = site.points.map(([x, z], i): P3 => [x, i === 0 || i === 3 ? 3.71 : 2.97, z])
    sheet(k, top, roof)
    walls(k, site, 2.97, ({ w, h }, base, i) => {
      if (i === 0) return frontage(k, w, base)
      const a = top[i],
        b = top[(i + 1) % 4]
      k.box(0, (h + base) / 2, -0.113, w, h - base, 0.226, wall)
      if (a[1] > h || b[1] > h)
        sheet(
          k,
          [
            [-w / 2, h, 0],
            [w / 2, h, 0],
            [w / 2, b[1], 0],
            [-w / 2, a[1], 0],
          ],
          wall
        )
      k.rod(-w / 2, a[1], 0, w / 2, b[1], 0, 0.069, trim, 6)
      if (i === 1) {
        for (const x of [-w / 2 + 0.21, w / 2 - 0.27]) k.cyl(x, 1.438, 0.031, 0.05, 0.05, 3.139, trim, 7)
        for (const x of [1.28, 2.39]) k.box(x, 1.992, 0.026, 0.82, 0.595, 0.082, 'perforated:#87847c')
      }
      if (i === 2) {
        k.box(0, 1.028, 0.025, 1.257, 2.165, 0.072, trim)
        k.box(0, 1.037, 0.066, 1.144, 2.048, 0.024, 'metal:#827f74')
      }
    })
    return true
  },
} satisfies BuildingDetail
