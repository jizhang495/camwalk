import type { Feature } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { coat, type Coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import { dashes, mark } from '../laidPavement'
import { arrow, bollard, signal } from '../madingleyFurniture'
import { blisters, kerb } from '../madingleyRoad'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, hedge, lampColumn, pave, pitched, sheet, shrub, walls } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { strip, thicket } from '../ruralParts'
import {
  at,
  bank,
  byronYaw,
  cars,
  directory,
  end,
  forecourt,
  height,
  lamps,
  lowWall,
  markers,
  robinson,
  screen,
  signals,
  stone,
  turn,
  verge,
  yaw,
} from './plans/miltonCowley'

// 1 and 7, Cambridge Business Park. Numbering and security lodge plan:
// https://www.cambridgebusinesspark.co.uk/site-plan
// The EA 1 m survey TL4560 separates the tall Byron wing and the two
// lower hips by the drive. Window depths and unseen elevations estimated.
const steel = 'metal:#9a9c98'
const ivory = 'metal:#e8e8e1'
const dark = 'metal:#32383c'
const seam = 'metal:#9d9d92'
const brick = coat('brick:#784c39')
const band = coat('brick:#634e48')
const pale = coat('gault:#b1a59b')
const accent = coat('gault:#797678')
const grey = coat('slate:#787675').tint

function light(x: number, w: number, low: number, top: number, lights: number): Hole {
  return { kind: 'window', x, w, low, top, lights, deep: 0.135 }
}

// Recessed bands of blue-green glass. Short returns have single windows,
// stairs pass through the brick bands and the main elevations have long clerestories.
function officeFace(
  k: Kit,
  w: number,
  base: number,
  h: number,
  holes: Hole[],
  paint: (y: number) => Coat,
  frame: string
) {
  paintWall(k, {
    w,
    base,
    tops: [
      [0, h],
      [w, h],
    ],
    holes,
    paint,
  })
  for (const { x, w: wide, low, top, lights, deep } of holes) {
    const span = wide / lights,
      y = (low + top) / 2,
      high = top - low,
      left = x - wide / 2
    for (let i = 0; i < lights; i++) {
      const col = left + (i + 0.5) * span
      const seed = Math.round(col * 19 + low)
      windowGlass(
        k,
        col,
        y,
        -deep,
        span,
        high,
        seed,
        low < 2 && high < 5,
        (frame === ivory
          ? ['glass:#335773', 'glass:#416782', 'glass:#416c83']
          : ['glass:#4b7479', 'glass:#4d747c', 'glass:#56747b'])[seed % 3]
      )
    }
    for (let i = 0; i <= lights; i++) k.box(left + i * span, y, -0.083, 0.061, high + 0.013, 0.076, frame)
    const rows = high > 5 ? Math.round(high / 0.91) : 2
    for (let j = 0; j <= rows; j++) {
      const y = low + (j * high) / rows
      k.box(x, y, -0.075, wide, j % 4 === 0 ? 0.111 : 0.063, 0.085, frame)
    }
    k.box(x, low - 0.038, -0.019, wide + 0.066, 0.068, 0.177, frame)
  }
}

// Hugh Venables, 30 January 2025, across the guideway.
// https://www.geograph.org.uk/photo/7966891
function byron(k: Kit, site: Feature) {
  walls(k, site, 11.95, ({ w }, base, i) =>
    k.at(-w / 2, 0, 0, 0, () => {
      const panes: Hole[] = []
      const high = i === 0 || i === 1 || i === 8 || i === 9
      const h = high ? 11.95 : 7.18
      if (i === 9) {
        panes.push(light(w * 0.55, 3.3, 0.23, 11.46, 2))
      } else if (i === 0 || i === 8) {
        const lo = 5.96,
          hi = w - 3.8,
          n = i === 0 ? 6 : 2
        const step = (hi - lo) / n
        panes.push(light(3.25, 3.2, 0.23, 11.46, 2), light(w - 1.56, 2.57, 0.23, 11.46, 2))
        for (let j = 0; j < n; j++) {
          const x = lo + (j + 0.5) * step
          for (const y of [0.7, 4.91]) panes.push(light(x, step - 0.99, y, y + 1.71, 4))
        }
        panes.push(light((lo + hi) / 2, hi - lo - 0.99, 9.17, 11.39, n * 5))
        if (i === 0)
          for (const x of [5.88, lo + 3 * step, hi]) k.cyl(x, 5.7, 0.09, 0.052, 0.052, 12.3, ivory, 7)
      } else if (i === 1) {
        for (const y of [0.7, 4.91, 9.17]) panes.push(light(w / 2, w - 1.4, y, y + 1.78, 4))
      } else {
        const n = Math.max(1, Math.round(w / 7))
        for (let j = 0; j < n; j++) {
          const x = (w * (j + 0.5)) / n
          panes.push(light(x, w / n - 1.32, 0.65, 2.98, Math.max(2, Math.round(w / n / 1.72))))
        }
        panes.push(light(w / 2, w - 1.21, 4.49, 6.79, Math.round(w / 1.6)))
      }
      officeFace(
        k,
        w,
        base,
        h,
        panes,
        (y) => (Math.floor((y + 0.32) / 1.06) % 2 === 0 ? brick : band),
        high ? ivory : dark
      )
      if (i === 0 || i === 9) {
        // White rafter tails visible from the busway path.
        for (let x = 0.62; x < w; x += 1.58) k.box(x, 11.63, 0.43, 0.09, 0.15, 0.98, ivory, 0.31)
      }
      if (i === 9) k.cyl(w * 0.38, 5.74, 0.081, 0.055, 0.055, 12.26, ivory, 8)
    })
  )
  k.at(2176.8, 0, -2832.2, byronYaw, () => {
    // The low ranges meet the tall wing on its west and north faces.
    k.at(9.38, 0, 30.63, -Math.PI / 2, () =>
      pitched(k, {
        w: 30.67,
        d: 9.41,
        eaves: 11.95,
        ridge: 15.17,
        finish: grey,
        wall: brick.tint,
        hips: [9.41, 9.41],
        over: 0.93,
        trim: ivory,
      })
    )
    k.at(17.82, 0, 59.17, -Math.PI / 2, () =>
      pitched(k, {
        w: 16.38,
        d: 10.63,
        eaves: 7.18,
        ridge: 11.05,
        finish: grey,
        wall: brick.tint,
        hips: [10.63, 10.63],
        over: 0.84,
        trim: ivory,
      })
    )
    k.at(26.12, 0, 34.18, -Math.PI / 2, () =>
      pitched(k, {
        w: 8.79,
        d: 7.56,
        eaves: 7.18,
        ridge: 9.72,
        finish: grey,
        wall: brick.tint,
        hips: [7.56, 7.56],
        over: 0.68,
        trim: ivory,
      })
    )
    // Exposed returns above the lower roofs.
    k.box(18.64, 9.35, 43.4, 0.25, 5.2, 35.4, band.tint)
    k.box(13, 9.35, 61.1, 11.54, 5.2, 0.28, band.tint)
  })
}

// Mr Ignavy, 20 February 2017. The former EY sign has been left off.
// https://www.geograph.org.uk/photo/5505723
// 25/02022/FUL proposes new elevations. No evidence of completion yet.
// https://democracy.cambridge.gov.uk/documents/s70057/25-02022-ful-Robinson_house.pdf
function robinsonHouse(k: Kit, site: Feature) {
  walls(k, site, 7.47, ({ w }, base, i) =>
    k.at(-w / 2, 0, 0, 0, () => {
      const panes: Hole[] = []
      if (i <= 2) {
        // The dark connector and glazed vestibule face Cowley Park Road.
        panes.push(light(w / 2, w - 0.4, 0.14, 5.97, Math.ceil(w / 1.45)))
        officeFace(k, w, base, 6.38, panes, () => band, dark)
        if (i === 1) {
          k.box(w / 2, 3.16, 0.55, w + 0.65, 0.21, 1.23, dark)
          for (const s of [-1, 1]) {
            k.box(w / 2 + s * 1.18, 1.4, 0.004, 0.106, 2.86, 0.12, dark)
            k.cyl(w / 2 + s * 0.12, 1.28, 0.05, 0.027, 0.027, 1.17, steel, 7)
          }
          k.box(w / 2, 2.6, 0.01, 2.44, 0.087, 0.12, dark)
        }
        return
      }
      const n = Math.max(1, Math.round(w / 8.4))
      const span = w / n
      for (let j = 0; j < n; j++)
        panes.push(light((j + 0.5) * span, span - 1.83, 0.86, 3.2, Math.max(2, Math.round(span / 1.55))))
      panes.push(light(w / 2, w - 0.42, 4.59, 7.06, Math.round(w / 1.54)))
      officeFace(
        k,
        w,
        base,
        7.47,
        panes,
        (y) => ((y > 3.61 && y < 3.78) || (y > 1.82 && y < 2.01) ? accent : pale),
        dark
      )
      k.box(w / 2, 4.54, 0.022, w, 0.13, 0.14, dark)
      if (w > 16) k.cyl(w * 0.62, 3.47, 0.086, 0.05, 0.05, 7.45, ivory, 7)
    })
  )
  k.at(2203.8, 0, -2924.6, yaw, () => {
    k.at(10.14, 0, -50.73, 0, () =>
      pitched(k, {
        w: 16.42,
        d: 12.87,
        eaves: 7.47,
        ridge: 10.03,
        finish: 'metal:#757a7e',
        wall: pale.tint,
        hips: [11.95, 11.95],
        over: 1.42,
        trim: ivory,
      })
    )
    k.box(13.85, 6.41, -36.3, 9.7, 0.21, 5.79, 'metal:#474c50')
    k.box(13.85, 6.54, -36.32, 9.54, 0.08, 5.56, 'metal:#82817c')
  })
}

// Smb1001, 2 December 2021. The tall frame over the drive belongs to
// Pembroke House, seen behind the security lodge from Milton Road.
// https://commons.wikimedia.org/wiki/File:BBC_Radio_Cambridgeshire,_Cambridge_Business_Park.jpg
// Carter Jonas shows three plain squares where the tenant's letters were.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20020137
function pembroke(k: Kit, site: Feature) {
  const aluminium = coat('board:#a7aaa9')
  walls(k, site, 7.23, ({ w }, base, i) =>
    k.at(-w / 2, 0, 0, 0, () => {
      const glass: Hole[] = []
      const short = i === 1
      const l = i === 2 ? 14.82 : 1.2,
        r = short ? w - 3.76 : w - 1.2
      if (i === 2) {
        glass.push(light(5.68, 11.24, 0.13, 7.04, 8), light(12.72, 2.52, 0.12, 2.52, 3))
        k.box(12.72, 4.79, 0.016, 2.57, 4.5, 0.088, 'matte:#a6593f')
        for (let j = 0; j < 15; j++) panel(k, 12.72, 2.57 + j * 0.31, 0.073, 2.563, 0.024, '#884329')
        for (const x of [11.43, 12.3, 13.14, 14.02]) k.box(x, 1.32, 0.038, 0.064, 2.56, 0.072, steel)
        k.box(12.72, 2.39, 0.06, 2.6, 0.09, 0.1, steel)
      } else if (short) glass.push(light(w - 1.57, 3.02, 0.13, 7.04, 2))
      for (const low of [1.18, 4.38])
        glass.push(light((l + r) / 2, r - l, low, low + 1.21, Math.round((r - l) / 1.21)))
      officeFace(k, w, base, 7.23, glass, () => aluminium, dark)
      for (const y of [1.03, 2.51, 3.4, 4.16, 5.71, 6.55])
        panel(k, (l + r) / 2, y, 0.011, r - l + 1.21, 0.016, '#767b7c')
      k.box(w / 2, 7.16, 0.014, w, 0.137, 0.135, dark)
    })
  )
  k.at(2203.8, 0, -2924.6, yaw, () => {
    k.box(57.71, 7.18, 18.84, 14.43, 0.13, 44.64, 'metal:#626968')
    for (const z of screen) {
      k.box(48.24, 4.07, z, 0.15, 9.04, 0.15, dark)
      k.box(49.75, 8.51, z, 3.18, 0.15, 0.144, dark)
      if (z === screen[0]) k.box(51.17, 4.07, z, 0.15, 9.04, 0.15, dark)
      else k.box(51.17, 7.8, z, 0.15, 1.51, 0.15, dark)
    }
    for (const x of [48.43, 51.08]) k.box(x, 8.12, 3.2, 0.18, 0.22, 20.18, dark)
    for (let i = 0; i < 60; i++) k.box(49.76, 8.08, -6.68 + i * 0.335, 2.64, 0.065, 0.34, 'metal:#898f93', 0.31)
    k.box(48.21, 7.49, -3.655, 0.12, 1.69, 2.78, 'metal:#d6d9d4')
    for (const z of [-4.51, -3.65, -2.79]) k.box(48.139, 7.52, z, 0.027, 0.69, 0.76, dark)
  })
}

function lodge(k: Kit, site: Feature) {
  walls(k, site, 2.97, ({ w }, base, i) =>
    k.at(-w / 2, 0, 0, 0, () => {
      const glazed = i > 0 && i < 4
      const length = w - 0.41
      const lights = glazed
        ? [light(w / 2, length, 0.24, 2.75, Math.floor(length / 1.18))]
        : i === 4
          ? [light(4.9, 7.6, 1.17, 2.55, 6), light(15.7, 7.3, 1.17, 2.55, 6)]
          : []
      officeFace(k, w, base, 2.97, lights, () => accent, dark)
      k.box(w / 2, 2.93, 0.17, w + 0.44, 0.23, 0.54, steel)
      if (i === 1) {
        for (let j = 0; j <= 4; j++) k.box((w * j) / 4, 1.49, 0.22, 0.128, 2.94, 0.128, dark)
        k.box(w / 2, 0.81, 0.275, w, 0.061, 0.053, steel)
        k.box(w / 2, 2.38, 0.276, w, 0.058, 0.055, steel)
      }
    })
  )
  k.at(2203.8, 0, -2924.6, yaw, () => {
    k.box(12.95, 2.99, -2.86, 16.74, 0.14, 6.07, 'metal:#5e6365')
    // Flat roof of the angled west end.
    sheet(
      k,
      [
        [0, 3, 0],
        [5.3, 3, 0],
        [5.3, 3, -6.1],
        [2.9, 3, -2.49],
      ],
      'metal:#52595c'
    )
    k.box(13.8, 2.95, -6.1, 14.9, 0.12, 1.45, steel)
  })
}

// N Chadwick, 1 December 2019 and 20 February 2016.
// https://www.geograph.org.uk/photo/6753992
// https://www.geograph.org.uk/photo/4965803
function nameWall(k: Kit) {
  const finish = 'render:#d4d2c6'
  for (let i = 0; i < stone.length - 1; i++) {
    const [x, z] = stone[i],
      [u, v] = stone[i + 1]
    const d = Math.hypot(u - x, v - z),
      left = height[i],
      right = height[i + 1]
    const delta = (right - left) / d
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      for (const side of [1, -1]) {
        const p = side * 0.263
        const corners: [number, number, number][] = [
          [-0.055, -0.26, p],
          [d + 0.055, -0.26, p],
          [d + 0.055, right, p],
          [-0.055, left, p],
        ]
        sheet(k, side > 0 ? corners : corners.reverse(), finish)
        if (side === -1) continue
        for (const h of [0.36, 1.31, 2.26]) {
          const w = right >= h ? d : (h - left) / delta
          if (w > 0) panel(k, w / 2, h, p + 0.008, w, 0.015, seam)
        }
        const count = i === 0 ? 6 : i === 1 ? 4 : 3
        for (let j = 1; j <= count; j++) {
          const pos = (d * j) / count,
            top = left + pos * delta
          panel(k, pos, top / 2, p + 0.01, 0.018, top, seam)
        }
      }
      k.box(
        d / 2,
        (left + right) / 2 + 0.047,
        0,
        Math.hypot(d, left - right) + 0.14,
        0.098,
        0.58,
        'stone:#d0cfc4',
        0,
        0,
        Math.atan(delta)
      )
      for (const j of [0, 1]) k.box(j * d, j ? right / 2 : left / 2, 0, 0.13, j ? right : left, 0.519, finish)
      if (i) return
      k.sign(5.47, 1.65, 0.312, 5.31, 0.78, 'CAMBRIDGE', 'transparent', '#535657', 0, {
        font: 'Arial,sans-serif',
        height: 1.03,
        tracking: 0.055,
        weight: 500,
        raised: true,
      })
      k.sign(5.47, 0.79, 0.312, 5.28, 0.6, 'BUSINESS PARK', 'transparent', '#666661', 0, {
        font: 'Arial,sans-serif',
        height: 1,
        weight: 400,
        tracking: 0.066,
        raised: true,
      })
      // Three folded metal fins.
      for (let j = 0; j < 3; j++) {
        const a = (j * Math.PI * 2) / 3
        const pt = (u: number, v: number, w: number): [number, number, number] => [
          1.93 + u * Math.cos(a) - v * Math.sin(a),
          2.42 + u * Math.sin(a) + v * Math.cos(a),
          0.331 + w,
        ]
        k.tri(pt(0.43, -0.25, 0), pt(0.82, 0, 0.11), pt(0.53, 0, 0), steel)
        k.tri(pt(0.53, 0, 0), pt(0.82, 0, 0.11), pt(0.43, 0.25, 0), dark)
      }
    })
  }
}

// Sandy B, 2 August 2010. Retain the island direction board. The track
// and signal layout follow the later mapping of the crossing.
// https://www.geograph.org.uk/photo/1994255
function board(k: Kit) {
  const [x, z] = turn
  const ink = '#16191c',
    white = '#e6e7df'
  k.at(x, 0, z, yaw - Math.PI + 0.39, () => {
    for (const side of [-1, 1]) k.cyl(side * 0.736, 1.46, 0, 0.044, 0.044, 3.25, steel, 8)
    for (const y of [2.55, 3.02]) k.box(0, y, 0.053, 2.39, 0.072, 0.059, steel)
    k.box(0, 2.79, 0.112, 2.54, 0.84, 0.065, ink)
    k.box(0, 2.79, 0.153, 2.462, 0.76, 0.022, white)
    for (const s of [-1, 1])
      for (let j = 0; j < 2; j++)
        k.box(-1.1 + j * 0.155, 2.79 + s * 0.168, 0.181, 0.123, 0.414, 0.016, ink, 0, 0, -s * 0.55)
    const face = { font: 'Arial,sans-serif', height: 0.9 }
    k.sign(0.17, 2.961, 0.182, 1.77, 0.32, 'Cambridge', white, ink, 0, face)
    k.sign(0.17, 2.614, 0.182, 2.024, 0.32, 'Business Park', white, ink, 0, face)
  })
}

// Cowley Park Road from the west, 1 December 2019.
// https://www.geograph.org.uk/photo/6753994
function crossing(k: Kit) {
  const island = [
    at(-18.55, -23.5),
    at(-18.35, -24.26),
    at(-17.8, -24.38),
    at(-16.52, -23.6),
    at(-13.24, -19.78),
    at(-10.48, -17.88),
    at(-10.12, -16.88),
    at(-10.43, -16.29),
    at(-16.63, -15.84),
    at(-17.45, -16.67),
  ]
  pave(k, island, 0.014, 'asphalt:#9e9d96')
  terrain(k, () => {
    kerb(k, { line: island, lift: island.map(() => 0.3) }, 1, true, 'stone:#b7b6ae')
    board(k)
    for (const [p, angle] of signals) signal(k, ...p, angle)
    for (const [x, z] of markers) bollard(k, x, z, yaw + 0.31)
    blisters(k, at(-8.09, -21.49), at(-5.96, -20.36), -0.92)
    blisters(k, at(-12.45, -9.17), at(-9.94, -9.32), 0.94)
    arrow(k, ...at(-17.34, -28.8), yaw - Math.PI + 0.46, -1)
  })
  mark(k, [at(-16.09, -22.92), at(-12.53, -25.92)], 0.22)
  mark(k, [at(-19.16, -24.23), at(-17.93, -25.56), at(-15.91, -24.16)], 0.13)
  dashes(k, [at(-17.93, -25.56), at(-19.93, -31.7), at(-21.6, -41.7)], 1.83, 1.33, 0.112)
  dashes(k, [at(-5.12, -12.64), at(1.21, -13), at(13.5, -11.8), at(32, -11.95)], 1.62, 1.68, 0.1)
  mark(k, [at(-3.8, -12.8), at(-3.67, -10.24)], 0.17)
  // Press studs at both edges of the toucan crossing.
  for (const side of [-1, 1])
    dashes(k, [at(-6.27 + side * 1.51, -19.79), at(-9.94 + side * 1.51, -9.95)], 0.119, 0.43, 0.109)
}

function flax(k: Kit, x: number, z: number) {
  const [u, v] = at(x, z)
  k.at(u, 0, v, 0, () => {
    for (let j = 0; j < 52; j++) {
      const r = 0.36 + (0.49 * ((j * 29) % 23)) / 22
      k.at(0, 0, 0, j * 2.4, () => {
        const shade = ['#927c44', '#7b7939', '#788142', '#5e692c'][j % 4]
        k.tri([-0.065, 0, 0.14], [0.065, 0, 0.14], [0, 1.31 - r * 0.88, r], shade)
        k.tri([0.065, 0, 0.14], [-0.065, 0, 0.14], [0, 1.31 - r * 0.88, r], shade)
      })
    }
  })
}

// The west end of the unguided section beside Byron House, Hugh Venables
// 23 June 2024 and 30 January 2025. Keep the busway surface and access.
// https://www.geograph.org.uk/photo/7818167
// https://www.geograph.org.uk/photo/7966891
function guideway(k: Kit) {
  const point = (x: number, r = 0) => end(x, -13.3 - (x + 3.5) * (x < -3.5 ? 0.126 : 0.104) + r)
  for (const side of [-2.89, -0.14, 0.14, 2.89]) {
    along(
      k,
      [-12.42, -3.5, 43.67].map((x) => point(x, side)),
      3.7,
      (w) => {
        k.box(0, 0.018, 0, w - 0.01, 0.144, 0.175, 'stone:#b0aa9b')
        k.box(0, 0.092, 0, w - 0.01, 0.009, 0.143, 'stone:#cbc6bb')
      }
    )
  }
  dashes(k, [point(-34), point(-14.1)], 3.13, 3.25, 0.113)
}

// Surface parking between the lodge and Byron House. Positions estimated
// from Hugh Venables, December 2014 and the operator's site plan.
// https://www.geograph.org.uk/photo/4276405
function* parking(k: Kit) {
  pave(
    k,
    [
      at(3, 0),
      at(22, 0),
      at(22, -2.3),
      at(33, -2.3),
      at(34.4, 4.16),
      at(43.45, 5.1),
      at(43.71, 9.82),
      at(4.44, 13.56),
    ],
    -0.026,
    'asphalt:#ada9a3'
  )
  for (let i = 0; i <= 4; i++) mark(k, [at(22.72 + i * 2.6, -0.46), at(22.72 + i * 2.6, 4.04)], 0.07)
  for (const car of cars) {
    parkedCar(k, { centre: car.at, yaw: car.yaw + Math.PI / 2, paint: car.paint, height: 1, scale: 0.97 })
    yield
  }
  // Leave the separately mapped path to the glass corner open.
  pave(k, [at(46.3, 3), at(50.9, 2.84), at(51.15, 40.88), at(47.48, 40.88)], -0.028, 'setts:#a68f77')
  for (let i = 0; i < 11; i++) mark(k, [at(46.9 + i * 0.064, 12 + i * 2.62), at(50.4, 12 + i * 2.62)], 0.074)
  hedge(k, forecourt, 1.41, 1.26, '#495e33')
  for (let i = 0; i < 4; i++) shrub(k, ...at(47.65, -1.14 + i * 0.46), 1.38, '#556d36')
  terrain(k, () =>
    k.at(directory[0], 0, directory[1], yaw - Math.PI / 2, () => {
      k.box(0, 0.88, 0, 1.37, 2.09, 0.165, steel)
      k.box(0, 1, 0.1, 1.16, 1.62, 0.05, 'metal:#cececa')
      k.box(0, 1.22, 0.132, 1.14, 0.035, 0.02, dark)
      k.sign(0, 1.5, 0.136, 1.07, 0.146, 'CAMBRIDGE', 'transparent', '#353c43', 0, {
        font: 'Arial,sans-serif',
        tracking: 0.055,
      })
      k.sign(0, 1.357, 0.136, 1.07, 0.124, 'BUSINESS PARK', 'transparent', '#353c43', 0, {
        font: 'Arial,sans-serif',
        tracking: 0.061,
      })
    })
  )
}

export default {
  ribbon(k, f, i, section) {
    streetParking(k, f.id, i)
    strip(k, section, -section.half, section.half, roadFinish(f, false, i), -0.009)
  },
  *paint(k) {
    terrain(k, () => nameWall(k))
    along(k, lowWall, 1.38, (w) => {
      k.box(0, 0.41, 0, w + 0.013, 1.37, 0.34, 'render:#d7d4c7')
      k.box(0, 1.11, 0, w + 0.016, 0.067, 0.375, 'stone:#dcd8ce')
      k.box(-w / 2, 0.5, 0, 0.012, 1.17, 0.352, seam)
      k.box(0, 0.57, 0, w, 0.017, 0.352, seam)
    })
    yield
    // Raised kerbs outside the mouth are retained. Drop the short links
    // where the paths cross the turn and meet the security lodge.
    pave(
      k,
      [
        at(-9.88, -2.15),
        at(-4.28, -5.9),
        at(0.7, -7.55),
        at(6.87, -7.7),
        at(7.18, -5.1),
        at(0.25, -0.25),
        at(-2.12, -0.87),
        at(-5.32, -0.44),
        at(-9.78, -0.24),
      ],
      -0.013,
      'asphalt:#9b9b94'
    )
    pave(
      k,
      [at(-10.36, -1.51), at(-2.1, -0.82), at(-6.47, 5.1), at(-9.87, 11.96), at(-10.46, 11.34)],
      -0.027,
      'grass:#799048'
    )
    terrain(k, () => {
      flax(k, -6.08, 0.13)
      flax(k, -6.72, 0.41)
      flax(k, -6.42, -24.15)
    })
    shrub(k, ...at(-6.83, -0.32), 1.1, '#516137')
    yield
    crossing(k)
    for (const [p, angle, h] of lamps) lampColumn(k, ...p, angle, h)
    yield
    yield* parking(k)
    hedge(k, robinson, 1.86, 1.68, '#53653e')
    hedge(k, verge, 1.21, 1.69, '#526636')
    for (let i = 0; i < 9; i++) shrub(k, ...at(-10.1, -61.55 + i * 1.4), 0.63 + (i % 3) * 0.17, '#697641')
    for (let i = 0; i < 9; i++) shrub(k, ...at(-10.04, -47.6 + i * 0.82), 1.93 - (i % 2) * 0.22, '#485b37')
    for (let i = 0; i < 7; i++) shrub(k, ...at(-7.12, -33.62 + i * 1.2), 1.45 + (i % 3) * 0.19, '#58703b')
    yield
    guideway(k)
    yield
    thicket(k, bank, 1.47, 1.55, { rough: 0.39, sprays: 4, core: ['#758348', '#647940', '#736f42'] })
    yield
    for (let i = 0; i < 16; i++)
      shrub(
        k,
        ...end(-18 + i * 2.42, -5.28 - i * 0.18),
        0.77 + ((i * 5) % 7) * 0.18,
        i % 2 ? '#5e743f' : '#7b7840'
      )
  },
  homes: {
    w70520874: lodge,
    w62319106: pembroke,
    w62319111: byron,
    w62319117: robinsonHouse,
  },
} satisfies Place
