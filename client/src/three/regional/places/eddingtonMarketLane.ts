import { counter, lining } from '../../blocks/displayJoinery'
import { rigid, type Kit } from '../../kit'
import { sheet } from '../homeFinish'
import { espresso } from '../millEvenCafes'
import { bead, bistro, cup, disc } from '../shopProps'
import { tables, yaw } from './plans/eddingtonMarketLane'
import { plane } from '../conduitShell'
import { eaves, marketLane, soffit } from '../eddingtonMarketLane'
import { paintBlockPlan } from '../homeBlockPaint'
import { planBlock } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { glazed, threshold, walls } from '../placeParts'
import { square } from '../streets/w501347175'

// Keep the Market Square grid and the roof over the full outline of 2A.
// Below the first floor the building has a different footprint. See the
// 2021 ground floor plan in eddingtonMarketLane.ts for the open corner.
// Glazed shops and light upper brick facing the square, 6 August 2025.
// https://www.geograph.org.uk/photo/8164134
// Keith Edkins, 9 September 2017, looking west across the square.
// https://www.geograph.org.uk/photo/5530848
// The south face has single slots in flat pale piers above a buff brick
// strip. Estimate ten bays from the first four and the 28.73 m frontage.
const plinth = 5.32
const upper = planBlock(
  [
    'w501347103',
    'cityFlats',
    {
      ...square,
      eaves,
      front: 0,
      walls: {
        0: marketLane ? ['nnnnnnnnnn', '..........'] : ['FPFFPFFPF', 'XXXXDXXXX'],
        1: ['FPPFF', 'XXXLL'],
        3: ['PFFPF', 'XXXXX'],
      },
      sizes: { ...square.sizes, n: [0.94, 2.58, 1] },
      recesses: marketLane ? { 0: { deep: 0.34, sill: 0.26 } } : undefined,
      paths: false,
      solar: 10,
    },
  ],
  []
)
if (marketLane) {
  for (const wall of upper.volumes[0].walls) {
    wall.foot = soffit
    wall.openings = wall.openings.filter((o) => o.floor)
    if (!wall.source.includes(0)) continue
    wall.patches.push({
      x0: 0,
      x1: wall.bays.at(-1)!,
      y0: soffit,
      y1: plinth,
      finish: 'brick:#c4ad8a:#b9a785:0.7',
    })
    // Carry the slots from sill to band. The first row is shorter above
    // the shop fascia. Leave room for the 60 mm sill in the recess.
    for (const light of wall.openings) {
      const [at, height] = square.bands[light.floor - 1]
      light.low = (light.floor === 1 ? plinth : at + height) + 0.06
      light.top = square.bands[light.floor][0] - 0.035
    }
  }
}

export default {
  paint(k) {
    // The flags fall away from the windows. Each loose set stands on its
    // own level about 34 mm below terrain, independent of the shop floor.
    if (!marketLane) return
    for (const [i, [x, z]] of tables.entries()) {
      rigid(k, k.ground(x, z) - 0.038, () => {
        k.at(x, 0, z, yaw, () => pavementTable(k, i % 2 ? '#c9d6dc' : '#86c0ca'))
      })
    }
  },
  ribbon(k, _f, index) {
    if (!marketLane || index) return
    // Carry the flags the full width of the overhang. Follow the short
    // return of Market Square w501347148 to the corner of 2B on the west.
    k.convexGround([...marketLane.ceiling.roof, [-2052, -1610.3]], -0.029, 'flags:#c2b9af')
  },
  homes: {
    w501347103(k, site) {
      paintBlockPlan(k, upper)
      if (!marketLane) return
      // Dark inset jambs and a folded head below the projecting concrete.
      // The first three bays show the shadow at a raking angle. Keep the
      // individual glass and blind colours behind it. Depths estimated.
      if (!upper.far) {
        const { x, z, dx, dz } = upper.frame
        const front = upper.volumes[0].walls.find((wall) => wall.source.includes(0))!
        k.at(x, 0, z, Math.atan2(-dz, dx), () => {
          for (const { x: centre, w, top, low, deep } of front.openings) {
            const head = top - 0.09
            const left = centre - w / 2 + 0.024
            const right = centre + w / 2 - 0.024
            const lining = 'enamel:#504b44'
            // Only the face and underside of the fold are exposed.
            sheet(k, left, right, head, top, -0.04, lining)
            k.tri([left, head, -deep], [right, head, -deep], [right, head, -0.04], lining)
            k.tri([left, head, -deep], [right, head, -0.04], [left, head, -0.04], lining)
            for (const [u, a, b] of [
              [left, -0.04, -deep],
              [right, -deep, -0.04],
            ]) {
              k.tri([u, head, a], [u, low, a], [u, low, b], lining)
              k.tri([u, head, a], [u, low, b], [u, head, b], lining)
            }
          }
        })
      }
      plane(
        k,
        marketLane.ceiling.roof.map(([x, z]) => [x, soffit, z]),
        'render:#d3c8b3',
        true
      )
      // Fit the public frontage to the newer operator photographs.
      // The solid stair end stays closed along the east side of the walk.
      walls(
        k,
        site,
        soffit,
        (face, base, i) => {
          const { w, h } = face
          if (i === 0) {
            k.at(-w / 2 - 3.15, 0, 0, 0, () => dulcedo(k, w + 3.15, base))
            return
          }
          k.box(0, (base + h) / 2, -0.1, w, h - base, 0.2, square.base)
          if (i === 3) return
          const count = i === 1 ? 5 : 8
          const pitch = w / count
          for (let j = 0; j < count; j++) {
            const x = (j + 0.5 - count / 2) * pitch
            const y = threshold(k, site, face, x)
            if (i === 1 && j >= 3) {
              k.box(x, 1.58, 0.018, pitch - 0.44, 3.16, 0.05, square.panel)
              const l = x - pitch / 2 + 0.27,
                r = x + pitch / 2 - 0.27
              for (let row = 0; row < 18; row++) {
                const y = 0.12 + 0.17 * row
                // Thin angled blades on the solid service grilles.
                k.tri([l, y, 0.082], [r, y, 0.082], [r, y + 0.042, 0.044], square.frame)
                k.tri([l, y, 0.082], [r, y + 0.042, 0.044], [l, y + 0.042, 0.044], square.frame)
              }
            } else if (i === 2) {
              // The core behind the passage returns around this corner.
              if (j < count - 1) glazed(k, x, 0.76, 1.74, 1.94, { frame: square.frame, sill: square.sill })
            } else {
              const low = y + 0.14
              const height = 3.82 - low
              glazed(k, x, low, pitch - 0.36, height, {
                frame: square.frame,
                lights: 2,
                transom: (2.64 - low) / height,
                sill: '',
              })
            }
          }
        },
        marketLane.solid
      )
    },
  },
} satisfies Place

// The Indie, Spring/Summer 2025 p.17, looks across the pavement tables
// into a three-light bay. Bronze pilasters stand proud of the windows.
// https://indiecambridge.com/wp-content/uploads/2025/07/The-Indie-16-Digital.pdf#page=17
// https://eddington-cambridge.co.uk/news-and-updates/new-opening-dulcedo-social
const bronze = 'enamel:#534239'
const rail = '#292624'
const oak = 'plank:#be8a58'
const blue = '#2a848f'
const glass = 'plateGlass:#b8cbce'
const cream = '#f0e9ce'
function dulcedo(k: Kit, end: number, base: number) {
  // Origin at the outside corner above the passage. The stair and
  // service core occupy the wall before the first shop pier.
  k.box(6.13, (soffit + base) / 2, -0.105, 5.96, soffit - base, 0.21, square.base)
  const piers = [9.14, 15.26, 21.62, end - 0.16]
  for (const x of piers) k.box(x, 2, -0.29, 0.34, 4.08, 0.716, bronze)
  const pane = -0.535
  for (let index = 0; index < 3; index++) {
    const l = piers[index] + 0.17,
      r = piers[index + 1] - 0.17
    const x = (l + r) / 2
    k.box(x, 3.815, -0.287, r - l, 0.45, 0.706, bronze)
    k.box(x, 3.554, -0.414, r - l, 0.082, 0.954, rail)
    k.box(x, (0.087 + base) / 2, -0.349, r - l, 0.087 - base, 0.782, '#958878')
    for (const y of [3.62, 3.91]) sheet(k, l, r, y, y + 0.019, 0.071, rail)
    const stops = index === 0 ? [l, 11.02, 12.82, r] : index === 1 ? [l, 17.52, 19.4, r] : [l, 23.92, 26.16, r]
    sheet(k, l, r, 0.088, 3.514, pane, glass)
    for (const u of stops) k.box(u, 1.787, pane + 0.01, 0.089, 3.476, 0.144, rail)
    for (const y of [0.14, 3.472]) k.box(x, y, pane + 0.006, r - l, 0.084, 0.142, rail)
    for (let j = 0; j < 3; j++) {
      const a = stops[j] + 0.036,
        b = stops[j + 1] - 0.036
      if (index !== 1 && j === 0) {
        k.box((a + b) / 2, 2.399, pane + 0.006, b - a, 0.092, 0.121, bronze)
        for (const side of [-1, 1])
          k.box((a + b) / 2 + side * 0.089, 1.086, pane + 0.12, 0.031, 0.568, 0.047, 'metal:#c1b9ad')
        k.box((a + b) / 2, 1.23, pane + 0.006, 0.058, 2.238, 0.121, bronze)
        continue
      }
      if (index === 1) sheet(k, a, b, 0.186, 0.845, pane + 0.013, blue)
      if ((index === 1 && j !== 1) || (!index && j === 1) || (index === 2 && j === 2)) continue
      const mid = (a + b) / 2
      k.sign(mid, 2.187, pane + 0.014, 1.097, 0.232, 'DULCEDO', 'transparent', cream, 0, {
        height: 0.85,
        font: 'Arial',
        weight: 900,
        tracking: 0.13,
      })
      k.sign(mid, 1.961, pane + 0.014, 1.081, 0.218, 'SOCIAL', 'transparent', cream, 0, {
        height: 0.81,
        font: 'Arial',
        weight: 900,
        tracking: 0.21,
      })
    }
  }
  // The retractable awnings are partly out over the end bays.
  for (const [i, u] of [12.285, 25.202].entries()) {
    k.box(u, 3.39, 1.014, i ? 6.198 : 5.806, 0.075, 2.016, '#d0c4b4', 0.19)
    k.box(u, 3.147, 2.003, i ? 6.196 : 5.805, 0.158, 0.054, bronze)
  }
  k.at(18.77, 0.092, -0.585, 0, () => bakery(k))
}

// The pale chairs have narrow legs and a solid back. Use the same
// footprint as the upholstered sets behind the glass.
function pavementTable(k: Kit, seat: string) {
  cup(k, 0, 0.021, 0, 0.178, 0.218, 0.042, rail, 8)
  k.box(0, 0.374, 0, 0.064, 0.668, 0.064, rail)
  cup(k, 0, 0.729, 0, 0.348, 0.348, 0.042, '#675d55', 10)
  for (const s of [-1, 1]) {
    const x = 0.588 * s
    for (const z of [-0.16, 0.16]) {
      k.box(x - s * 0.156, 0.216, z, 0.029, 0.432, 0.029, seat)
      k.box(x + s * 0.167, 0.34, z, 0.029, 0.68, 0.029, seat)
    }
    k.box(x, 0.456, 0, 0.405, 0.048, 0.406, seat)
    k.box(x + s * 0.181, 0.681, 0, 0.041, 0.326, 0.406, seat, 0, 0, -s * 0.112)
  }
}

// Dulcedo’s own café photographs show a reeded counter to the left,
// checkerboard tiles, small round tables and suspended lamps. Keep
// the visible depth and the position of the loose furniture estimates.
// https://dulcedo.social/
function bakery(k: Kit) {
  lining(k, 19.23, 3.578, 6.9, '#b79779', '#a49178')
  // The chequered strip follows the long counter.
  k.box(-3.99, 0.005, -3.572, 9.246, 0.008, 1.715, '#796b58')
  for (let i = 0; i < 27; i++)
    for (let j = i % 2; j < 5; j += 2) {
      const x = -3.99 + (i - 13) * 0.342,
        z = -3.572 + (j - 2) * 0.342
      k.tri(
        [x - 0.171, 0.014, z - 0.171],
        [x + 0.171, 0.014, z + 0.171],
        [x + 0.171, 0.014, z - 0.171],
        '#e6d8bf'
      )
      k.tri(
        [x - 0.171, 0.014, z - 0.171],
        [x - 0.171, 0.014, z + 0.171],
        [x + 0.171, 0.014, z + 0.171],
        '#e6d8bf'
      )
    }
  k.at(-4.587, 0, -4.774, 0, () => {
    counter(k, 6.53, oak, rail)
    for (let i = -37; i <= 37; i++) sheet(k, i * 0.085, i * 0.085 + 0.025, 0.112, 0.814, 0.318, '#976539')
    k.at(-2.633, 0.94, 0, 0, () => espresso(k, blue))
    k.box(-0.211, 0.871, 0.312, 5.15, 0.027, 0.053, 'light:#f4c492')
    for (const x of [-1.73, -0.728, 0.271]) {
      k.box(x, 0.972, 0, 0.959, 0.06, 0.518, '#74503d')
      for (let j = -2; j <= 2; j++)
        bead(k, x + 0.175 * j, 1.051, 0.03, 0.081, 0.061, 0.119, x > 0 ? '#ac5732' : '#d59c58')
    }
    sheet(k, -2.214, 0.81, 0.963, 1.357, 0.282, glass)
    k.box(-0.702, 1.361, 0, 3.034, 0.021, 0.575, '#c8c9ba')
  })
  k.box(-8.237, 2.013, -6.74, 0.794, 1.226, 0.061, oak)
  k.box(-8.237, 2.013, -6.7, 0.715, 1.13, 0.04, '#3d3c3b')
  for (let n = 0; n < 5; n++)
    sheet(k, -8.498, -8.171 + (n % 3) * 0.058, 2.36 - 0.155 * n, 2.386 - 0.155 * n, -6.672, '#c6b9a6')
  for (const x of [-6.9, -4.11, -1.36]) {
    k.box(x, 2.114, -6.788, 2.2, 1.161, 0.11, '#493728')
    // Rows of white mugs and tins above the blue splashback.
    k.box(x, 1.359, -6.743, 2.214, 0.752, 0.07, blue)
    for (const [row, y] of [1.89, 2.19].entries()) {
      k.box(x, y, -6.646, 2.2, 0.049, 0.217, oak)
      for (let n = -5; n <= 5; n++) {
        const tint = row ? ['#ab855c', '#708b85', '#9b5945'][(n + 6) % 3] : '#eee4d8'
        const h = row ? 0.178 : 0.132
        const u = x + n * 0.186
        sheet(k, u - 0.066, u + 0.066, y + 0.025, y + 0.025 + h, -6.582, tint)
      }
    }
  }
  for (const u of [-5.15, -2.07, 0.49, 3.71, 6.4]) {
    k.at(u, 0, -1.123, 0, () => bistro(k, oak, '#ce9647'))
    if (u > 0) k.at(u, 0, -3.645, Math.PI / 2, () => bistro(k, oak, blue))
  }
  for (let i = 0; i < 5; i++) {
    const x = -7.266 + i * 1.287
    sheet(k, x - 0.012, x + 0.012, 2.64, 3.565, -4.152, rail)
    disc(k, x, 2.427, -4.152, 0.227, 'light:#ffdfaf', 12)
  }
  // Nested ceramic shades in warm and cool colours by the windows.
  const hues = ['#d77c38', blue, '#d6b586', '#a56a4a']
  for (const [i, u] of [-5.415, -2.745, -0.661, 1.427, 4.069, 6.371].entries()) {
    for (let j = 0; j < 3; j++) {
      const x = u + j * 0.187,
        y = 2.424 + ((i + j) % 3) * 0.277,
        z = -0.49 - j * 0.224
      sheet(k, x - 0.009, x + 0.009, y + 0.205, 3.566, z, rail)
      for (const step of [0, 1])
        cup(k, x, y + step * 0.139, z, 0.083, 0.146, 0.137, hues[(i + j + step) % 4], 6)
      cup(k, x, y - 0.076, z, 0.135, 0, 0.021, 'light:#ffe8bc', 6)
    }
  }
}
