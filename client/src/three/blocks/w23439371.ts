import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { plainSash } from './sashWindow'
import { pitched, walls } from '../regional/placeParts'
import { deck } from '../regional/observatoryParts'
import { carving } from '../regional/fitzwilliam'
import {
  ashlar,
  cap,
  chimney,
  coping,
  endFront,
  facing,
  lip,
  mainDoor,
  portico,
  southFront,
  westPorch,
} from '../regional/observatoryFront'
import { yawOf } from '../streetPlan'

// https://historicengland.org.uk/listing/the-list/list-entry/1126156
// The gilt stars are visible below the verdigris dome in Peel's 2026
// portrait. The shutter direction and star spacing are approximate.
function lantern(k: Kit) {
  const copper = 'enamel:#68907c'
  const r = 2.493,
    rise = 2.457,
    spring = 2.261
  k.cyl(0, 0.915, 0, r - 0.083, r - 0.083, 1.83, facing, 32)
  k.cyl(0, 1.63, 0, r + 0.028, r + 0.028, 0.137, lip, 32)
  k.cyl(0, 1.965, 0, r, r, 0.603, copper, 32)
  k.cyl(0, 1.897, 0, r + 0.055, r + 0.055, 0.112, 'metal:#395a54', 32)
  // The patina on the south side is diffuse. Lay out the ribs from
  // crown to drum, with the raised shutter rails over the east side.
  carving(
    k,
    Array.from({ length: 10 }, (_, i) => {
      const t = (i * Math.PI) / 18,
        radius = i === 9 ? 0 : r * Math.cos(t)
      return [0, spring + rise * Math.sin(t), 0, radius, radius]
    }),
    copper,
    40,
    0.009
  )
  for (let j = 0; j < 16; j++) {
    const tilt = ((j + 0.5) * Math.PI) / 16
    for (const sign of [-1, 1])
      k.box(
        (r - 0.009) * Math.cos(tilt),
        spring + (rise - 0.009) * Math.sin(tilt),
        sign * 0.43,
        0.071,
        0.491,
        0.052,
        'metal:#668374',
        0,
        0,
        tilt
      )
  }
  for (let i = 0; i < 24; i++) {
    const angle = (i * Math.PI) / 12
    k.at((r + 0.013) * Math.sin(angle), 2.218, (r + 0.013) * Math.cos(angle), angle, () => {
      for (let j = 0; j < 4; j++) k.box(0, 0, 0, 0.047, 0.271, 0.019, '#fff1bb', 0, 0, (j * Math.PI) / 4)
    })
  }
  k.cyl(0, 4.872, 0, 0.024, 0.03, 0.438, 'metal:#b5ac9c', 8)
  k.box(0.061, 4.855, 0, 0.731, 0.041, 0.057, 'metal:#aca79c')
}

const model: BuildingDetail = {
  id: 'w23439371',
  name: 'Cambridge Observatory',
  aliases: ['Institute of Astronomy Library', 'University Observatory'],
  // Look north from permissive Observatory Drive, short of the private loop.
  view: [-1516.61, -1127.8, -1516.9, -1167.5, 5.6],
  eaves: 6.8,
  roofRise: 1.9,
  mass(k, site) {
    // Both mapped projections are treated separately below. The small
    // west hood has a sash above it. The portico stays open to its stair
    // w137226470 and follows the skew of its own edge, points 6 and 7.
    const ring = site.points.filter((_, i) => ![2, 3, 6, 7].includes(i))
    const height = 6.8
    const axis = (site.points[5][0] + site.points[8][0]) / 2
    walls(
      k,
      site,
      height,
      ({ w, x }, bottom, i) => {
        k.box(0, (bottom + height) / 2, -0.12, w + 0.026, height - bottom, 0.24, i < 5 ? facing : ashlar)
        k.box(0, 0.38, 0, w + 0.05, 0.37, 0.17, coping)
        k.box(0, 6.36, 0, w + 0.16, 0.18, 0.23, i < 5 ? lip : cap)
        k.box(0, 6.73, 0, w + 0.25, 0.18, 0.32, coping)
        if (i === 3) return mainDoor(k)
        if (i < 5) {
          southFront(k, x - axis, w)
          if (i === 1) westPorch(k, bottom)
          return
        }
        if (i === 5 || i === ring.length - 1) return endFront(k, w, i === 5)
        if (i === 14 || w < 2.55) return
        const bays = Math.max(1, Math.round(w / 3.56))
        for (let j = 0; j < bays; j++) {
          const u = w * ((j + 0.5) / bays - 0.5)
          for (const y of [1.89, 4.96]) {
            plainSash(k, u, y, 0, 1.18, 1.92)
            k.box(u, y - 1, 0.065, 1.42, 0.128, 0.216, cap)
          }
        }
      },
      ring
    )
    const a = site.points[6],
      b = site.points[7]
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.at(0, 0, -5.5, 0, () => portico(k))
    })
    deck(k, ring, height)
    const hip = (x: number, z: number, w: number, d: number, yaw: number, ridge: number) =>
      k.at(x, 0, z, yaw, () =>
        pitched(k, {
          w,
          d,
          eaves: 6.74,
          ridge,
          wall: ashlar,
          finish: 'slate:#929294',
          hips: [d, d],
          over: 0.05,
        })
      )
    // Low front roof behind the parapet, with the higher survey ridge
    // retained on both rear wings.
    hip(-1516.9, -1177.4, 25.72, 4.13, 0.006, 7.63)
    hip(-1538, -1182.1, 8.81, 3.97, Math.PI / 2, 8.7)
    hip(-1499.4, -1185.6, 10.99, 5.75, Math.PI / 2, 8.7)
    chimney(k, -1537.95, -1180.42, 2, 8.806)
    chimney(k, -1534.91, -1178.67, 6, 8.378)
    chimney(k, -1496.36, -1179.36, 2, 8.897)
    chimney(k, -1496.91, -1187.81, 3, 9.697)
    k.at(-1516.9, 7.2, -1177.5, 0, () => lantern(k))
    return true
  },
}
export default model
