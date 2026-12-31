import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { counter, lining } from '../blocks/displayJoinery'
import { banquette, charcoal, diningTable } from './millRoadTables'
import { panel } from './millPanels'
import { glazedEntrance } from '../blocks/shopDisplays'

// The short room at No. 60 has a run of counter seats and a beaded
// curtain. The positions of the seats and serving hatch are estimates.
// https://www.varsity.co.uk/lifestyle/28215
function bibimbap(k: Kit, w: number, h: number) {
  const oak = '#a46b41'
  lining(k, w, h, 6.188, '#d7ba98', '#765344')
  k.at(-0.071, 0, -0.433, Math.PI, () => banquette(k, 1.865, '#935e45'))
  k.at(-0.071, 0, -1.138, 0, () => diningTable(k, 1.293, oak))
  k.at(-w / 2 + 0.352, 0, -3.543, Math.PI / 2, () => banquette(k, 1.892, '#89583e'))
  k.at(-w / 2 + 1.115, 0, -3.543, Math.PI / 2, () => diningTable(k, 1.331, oak))
  const x = w / 2 - 0.423
  k.box(x, 0.47, -2.348, 0.544, 0.94, 3.546, '#57372c')
  k.box(x, 0.975, -2.348, 0.713, 0.07, 3.683, oak)
  for (let i = 0; i < 4; i++) {
    const z = -0.98 - i * 0.882
    k.cyl(x - 0.631, 0.02, z, 0.163, 0.191, 0.04, '#342f2d', 8)
    k.cyl(x - 0.631, 0.348, z, 0.044, 0.078, 0.695, '#342f2d', 8)
    k.cyl(x - 0.631, 0.691, z, 0.197, 0.197, 0.062, '#cd974f', 10)
    k.cyl(x - 0.052, 1.067, z, 0.138, 0.081, 0.115, '#353238', 10)
    k.cyl(x - 0.052, 1.124, z, 0.119, 0.117, 0.024, '#f4d992', 10)
    k.cyl(x - 0.079, 1.149, z, 0.051, 0.054, 0.026, '#d99425', 8)
  }
  k.box(0.233, 1.53, -6.102, 2.304, 0.992, 0.07, '#523a30')
  k.box(0.233, 1.529, -6.046, 2.167, 0.801, 0.054, '#37312d')
  for (const y of [1.097, 1.944]) k.box(0.233, y, -5.922, 2.353, 0.062, 0.388, oak)
  for (let i = -3; i <= 3; i++)
    k.cyl(0.233 + 0.29 * i, 1.181, -5.884, 0.109, 0.063, 0.105, i % 2 ? '#ded2b9' : '#7a948e', 8)
  k.box(0.233, 1.898, -5.829, 2.207, 0.04, 0.049, 'light:#ffe1ac')
  k.at(-1.548, 0, -5.23, 0, () => counter(k, 1.591, '#674536', oak))
  k.box(1.999, 1.132, -6.09, 0.997, 2.264, 0.068, '#493d35')
  for (let i = -7; i <= 7; i++)
    k.box(1.999 + 0.062 * i, 1.267, -6.022, 0.027, 1.924, 0.026, i % 2 ? '#976040' : '#d9b17b')
}

// Mill Road Bridges recorded the window grill in 2021. The estimated
// dining area stops before the step in the western wall at 6.96 m.
// https://mill-road.com/foudil-rerizani/
function alCasbah(k: Kit, w: number, h: number) {
  const navy = '#2e556e'
  const brass = 'metal:#b89c66'
  lining(k, w, h, 6.474, '#d1a576', '#8d6244')
  k.at(-0.52, 0, -0.437, 0, () => charcoal(k, 2.319, h))
  k.at(-0.536, 0, -1.883, 0, () => counter(k, 2.62, navy, '#bc9a70'))
  for (const z of [-3.372, -5.12]) {
    k.at(-1.776, 0, z, Math.PI / 2, () => banquette(k, 1.695, '#934532'))
    k.at(-1.045, 0, z, Math.PI / 2, () => diningTable(k, 1.17, '#84512f'))
    k.cyl(-1.045, h - 0.268, z, 0.01, 0.01, 0.536, brass, 6)
    k.cyl(-1.045, h - 0.599, z, 0.044, 0.153, 0.135, brass, 8)
    k.cyl(-1.045, h - 0.782, z, 0.127, 0.109, 0.231, 'light:#ffbc65', 8)
    k.cyl(-1.045, h - 0.939, z, 0.132, 0.037, 0.091, brass, 8)
    for (const s of [-1, 1]) k.box(-1.045 + s * 0.069, h - 0.781, z + 0.097, 0.018, 0.239, 0.02, brass)
  }
  k.box(0, 0.654, -6.377, w - 0.11, 1.304, 0.071, navy)
  k.box(0, 1.331, -6.364, w - 0.089, 0.059, 0.122, brass)
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.343
    k.box(x, 1.085, -6.325, 0.232, 0.232, 0.022, '#d0bb90', 0, 0, Math.PI / 4)
    k.box(x, 1.085, -6.309, 0.122, 0.122, 0.021, '#398583', 0, 0, Math.PI / 4)
  }
  k.box(1.28, 1.124, -6.268, 1.123, 2.248, 0.099, '#6e422b')
  panel(k, 1.28, 1.092, -6.211, 0.947, 2.18, '#442e28')
}

// Two adjacent Mill Road windows, each set to the grade of its own door.
// The aluminium strip and fascia project outside the window. Leave enough
// depth for a continuous counter behind the glass and for the transom.
export function millRoadDining(k: Kit, b: Feature, grill: boolean) {
  const edge = grill ? 2 : 1
  const a = b.points[edge],
    c = b.points[edge + 1],
    yaw = yawOf(a, c),
    w = length(a, c)
  const door = grill ? 1.04 : 1.24
  const side = grill ? 1 : -1
  const trim = grill ? '#225281' : '#484a50'
  const ink = grill ? '#e0be7a' : '#f0e9dd'
  const x = side * (w / 2 - 0.17 - door / 2)
  const u = (a[0] + c[0]) / 2,
    v = (a[1] + c[1]) / 2
  const y =
    k.scope === 'building'
      ? 0
      : walkHeight(u + x * Math.cos(yaw) + 0.25 * Math.sin(yaw), v - x * Math.sin(yaw) + 0.25 * Math.cos(yaw)) -
        foundationLevel(b)
  const head = 2.42 - y,
    span = w - door - 0.34
  k.at(u, y, v, yaw, () => {
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.09), head / 2, 0.1, 0.18, head + 0.04, 0.23, trim)
    k.at(x, 0, 0, 0, () => glazedEntrance(k, door, head, grill ? '#765442' : trim, false, true))
    k.at(0, 0.036, 0.033, 0, () => {
      if (grill) alCasbah(k, w - 0.32, head + 0.21)
      else bibimbap(k, w - 0.32, head + 0.21)
    })
    k.box(0, head + 0.301, 0.115, w - 0.025, 0.6, 0.25, trim)
    k.box(0, head + 0.611, 0.15, w, 0.065, 0.34, 'metal:#3f4142')
    k.sign(
      0,
      head + 0.318,
      0.247,
      grill ? 2.23 : 3.54,
      0.35,
      grill ? 'Al Casbah' : 'Bibimbap House',
      'transparent',
      ink,
      0,
      { font: grill ? 'Georgia,serif' : 'Arial,sans-serif', border: false, tracking: 0.035 }
    )
    k.at((-side * door) / 2, 0, 0, 0, () => {
      k.box(0, 0.237, 0.122, span, 0.49, 0.276, trim)
      k.box(0, 0.71, 0.112, span, 0.42, 0.144, grill ? '#605f57' : '#875c3f')
      k.box(0, 0.94, 0.132, span, 0.047, 0.174, grill ? '#adaaa4' : '#bb8657')
      if (!grill) {
        for (const s of [-1, 1]) {
          const t = s * span * 0.249
          k.cyl(t, head - 0.29, 0.138, 0.012, 0.012, 0.58, '#383631', 6)
          k.cyl(t, head - 0.66, 0.138, 0.045, 0.098, 0.166, '#e2ba78', 8)
          for (let i = -1; i <= 1; i++) k.cyl(t + i * 0.31, 1.015, 0.137, 0.099, 0.042, 0.096, '#d8cdb8', 8)
        }
      }
      k.box(0, (head + 0.51) / 2, 0.26, span - 0.03, head - 0.51, 0.014, 'plateGlass:#a4baba')
      const count = grill ? 2 : 3
      for (let i = 0; i <= count; i++)
        k.box(span * (i / count - 0.5), (head + 0.48) / 2, 0.266, 0.067, head - 0.48, 0.073, trim)
      k.box(0, head - 0.36, 0.262, span, 0.063, 0.084, trim)
      k.box(0, 0.49, 0.217, span, 0.075, 0.25, 'stone:#c7bb9f')
    })
  })
}
