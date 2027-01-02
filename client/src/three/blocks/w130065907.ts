import type { Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { archBand, hipped, pane, sash } from '../regional/groveParts'
import { tiledSlope } from '../regional/stEdmundsHomes'
import { sheet, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Huntingdon Road Surgery, built about 1910 as a house called Rolleston. The practice
// gives this address beside its news of 16 October 2026:
//   https://www.huntingdonroadsurgery.nhs.uk/
// Walls and roof with their sources: regional/streets/w4195886.ts.
// N Chadwick, 24 September 2019, https://www.geograph.org.uk/photo/6663692
// Curved hood, divided lights, bracketed cornice and triple dormer window.
// Dimensions estimated from the six bays. The campaign banner was temporary.
const paint = '#f8f6ed'
const oak = '#533826'

// The glass is recessed in the street model. Lay the bars of each sliding
// sash in the reveal, with a deeper meeting rail between the upper and lower.
function bars(k: Kit, x: number, w: number, top: number, high = 1.8) {
  const half = w / 2 - 0.04
  // Painted casing at the face of the brickwork.
  for (const u of [x - w / 2, x + w / 2]) k.box(u, top - high / 2, 0.009, 0.068, high, 0.062, paint)
  for (const y of [top - high, top]) k.box(x, y, 0.009, w + 0.067, 0.064, 0.062, paint)
  if (w > 0.5) {
    for (const u of [x - half / 3, x + half / 3])
      pane(k, u - 0.014, u + 0.014, top - high + 0.04, top - 0.04, -0.047, paint)
  }
  for (const f of [0.25, 0.75]) {
    const y = top - high * f
    pane(k, x - half, x + half, y - 0.013, y + 0.013, -0.052, paint)
  }
  k.box(x, top - high / 2, -0.046, 2 * half, 0.055, 0.06, paint)
}

function cornice(k: Kit, width: number) {
  k.box(0, 5.99, 0.05, width, 0.056, 0.1, '#806b57')
  const n = Math.round(width / 0.36)
  for (let i = 0; i < n; i++) {
    const x = width * ((i + 0.5) / n - 0.5)
    k.box(x, 6.08, 0.115, 0.095, 0.13, 0.23, '#806f5b')
  }
}

function doorway(k: Kit) {
  // Glazed top of the oak leaf behind the cream doorcase.
  k.box(0, 1.14, 0.005, 0.83, 2.14, 0.036, oak)
  for (const x of [-0.18, 0.18]) {
    k.box(x, 0.51, 0.033, 0.29, 0.58, 0.02, '#674832')
    for (const y of [1.04, 1.42, 1.8]) pane(k, x - 0.13, x + 0.13, y - 0.13, y + 0.13, 0.031, 'glass:#9a9992')
  }
  k.box(-0.31, 0.88, 0.061, 0.11, 0.03, 0.055, 'metal:#b39859')
  for (const side of [-1, 1]) {
    k.box(0.5 * side, 1.16, 0.042, 0.135, 2.22, 0.105, paint)
    const x = 0.705 * side
    k.box(x, 1.18, 0.095, 0.2, 2.24, 0.21, '#eae6dd')
    k.box(x, 0.23, 0.115, 0.245, 0.35, 0.235, paint)
    k.box(x, 2.27, 0.14, 0.28, 0.13, 0.28, paint)
    k.box(x, 2.38, 0.17, 0.34, 0.075, 0.34, paint)
  }
  k.box(0, 2.32, 0.079, 1.22, 0.206, 0.16, paint)
  k.box(0, 2.46, 0.2, 1.94, 0.095, 0.42, '#f3efe7')

  // Three concentric edges to the hood. Carry the soffit back to the
  // wall so the curved opening also reads when approached along the path.
  const edge = (i: number, trim: number, z: number): P3 => {
    const a = Math.PI * (1 - i / 14)
    return [(0.78 + trim) * Math.cos(a), 2.5 + (0.34 + trim) * Math.sin(a), z]
  }
  for (let i = 0; i < 14; i++) {
    const j = i + 1
    sheet(k, [[0, 2.5, 0.03], edge(j, 0, 0.03), edge(i, 0, 0.03)], '#332d2a')
    sheet(k, [edge(i, 0, 0.03), edge(j, 0, 0.03), edge(j, 0, 0.42), edge(i, 0, 0.42)], '#d4cfc3')
    sheet(k, [edge(i, 0, 0.42), edge(j, 0, 0.42), edge(j, 0.14, 0.42), edge(i, 0.14, 0.42)], paint)
    sheet(k, [edge(i, 0.14, 0.42), edge(j, 0.14, 0.42), edge(j, 0.19, 0.47), edge(i, 0.19, 0.47)], '#bbb5ad')
    sheet(k, [edge(i, 0.19, 0.47), edge(j, 0.19, 0.47), edge(j, 0.24, 0.47), edge(i, 0.24, 0.47)], paint)
    sheet(k, [edge(i, 0.24, 0.47), edge(j, 0.24, 0.47), edge(j, 0.24, 0), edge(i, 0.24, 0)], '#7d7973')
  }
  k.cyl(0, 2.655, 0.24, 0.041, 0.036, 0.105, '#dedbc9', 6)
}

// The practice's August 2024 exterior photograph shows the sign just
// below the single window, on the right of the tiled entrance canopy.
// The owner link and estimated dimensions are in the site record.
const frame = '#482f25'
const lime = 'painted:#dedcd3'
const cedar = '#a56b42'

function practiceGable(k: Kit, w: number) {
  const half = w / 2,
    eaves = 5.76,
    rise = 2.56
  sheet(
    k,
    [
      [-half, eaves, 0.025],
      [half, eaves, 0.025],
      [0, eaves + rise, 0.025],
    ],
    lime
  )
  for (const fraction of [0, 1 / 3, 2 / 3])
    k.box(0, eaves + fraction * rise, 0.054, (1 - fraction) * w, 0.072, 0.047, frame)
  for (let i = -5; i <= 5; i += 2) {
    const height = (1 - Math.abs(i) / 6) * rise
    k.box((i * w) / 12, eaves + height / 2, 0.051, 0.074, height, 0.061, frame)
  }
  for (const side of [-1, 1]) {
    // Carry the bargeboard back to the wall. The soffit is visible
    // from Buckingham Road and from the path beside the surgery.
    const angle = -Math.atan2(rise, half) * side
    const x = (half * side) / 2,
      y = eaves + rise / 2,
      length = Math.hypot(half, rise)
    k.box(x, y, 0.149, length + 0.18, 0.12, 0.384, '#694c39', 0, 0, angle)
    k.box(x, y, 0.36, length + 0.19, 0.179, 0.097, frame, 0, 0, angle)
    k.box(x, y + 0.048, 0.417, length + 0.17, 0.052, 0.035, '#936b52', 0, 0, angle)
  }
  k.box(0, 4.25, 0.033, 0.982, 1.323, 0.082, frame)
  pane(k, -0.408, 0.408, 3.67, 4.838, 0.079, 'glass:#606668')
  k.box(0, 4.702, 0.093, 0.876, 0.036, 0.032, frame)
  k.box(0, 3.55, 0.087, 1.06, 0.069, 0.165, 'brick:#a36547')
  // Two lines of dark serif lettering, slightly inset from the left.
  k.box(0, 2.924, 0.069, 2.15, 0.574, 0.126, '#d7d3c9')
  k.box(0, 2.924, 0.136, 2.122, 0.552, 0.013, 'matte:#f5f3ed')
  const type = { border: false, weight: 500, font: 'Georgia', height: 0.965, pixelsPerMetre: 576 }
  k.sign(0, 2.993, 0.153, 1.818, 0.166, 'HUNTINGDON ROAD', 'transparent', '#30353c', 0, type)
  k.sign(-0.456, 2.816, 0.153, 0.883, 0.165, 'SURGERY', 'transparent', '#30353c', 0, type)
  for (const side of [-1, 1])
    for (const y of [2.717, 3.131])
      k.cyl(side * 0.996, y, 0.149, 0.013, 0.013, 0.012, 'metal:#807d73', 6, Math.PI / 2)
}

function practicePorch(k: Kit, w: number) {
  const half = w / 2
  // A timber screen connects the house to the gabled wing. Keep
  // the glazed leaf shut and leave a level approach under the eaves.
  pane(k, -half + 0.02, half - 0.02, 0.25, 3.92, 0.028, lime)
  for (const u of [-half + 0.09, -2.23, 1.25, 2.36, half - 0.07])
    k.box(u, 2.064, 0.081, 0.094, 3.76, 0.087, frame)
  for (const y of [0.41, 1.52, 2.612, 3.54]) k.box(0, y, 0.078, w - 0.02, 0.082, 0.078, frame)
  k.box(-0.481, 1.432, 0.061, 2.496, 2.405, 0.202, cedar)
  for (const u of [-1.066, 0.104]) {
    pane(k, u - 0.498, u + 0.498, 0.469, 2.456, 0.167, 'glass:#485354')
    for (const y of [1.023, 1.418]) k.box(u, y, 0.189, 0.991, 0.021, 0.024, '#d8dbd8')
    const x = u < -0.5 ? u + 0.387 : u - 0.387
    k.rod(x, 0.979, 0.237, x, 1.683, 0.237, 0.019, 'metal:#b0aaa0', 6)
  }
  k.box(-0.48, 0.203, 0.109, 2.532, 0.082, 0.439, 'stone:#a19888')
  k.box(0.973, 1.35, 0.132, 0.162, 0.224, 0.096, '#545354')
  k.cyl(0.973, 1.357, 0.191, 0.045, 0.045, 0.043, '#c8b678', 9, Math.PI / 2)
  // The projecting canopy continues the pitch of the lean-to above it.
  const eave = 2.627,
    front = 1.601
  k.box(0, eave, front, w + 0.24, 0.19, 0.143, frame)
  k.box(0, eave - 0.139, front - 0.2, w + 0.07, 0.176, 0.169, cedar)
  tiledSlope(
    k,
    [-half - 0.1, eave + 0.1, front],
    [half + 0.1, eave + 0.1, front],
    [half + 0.1, 4.369, -0.301],
    [-half - 0.1, 4.369, -0.301],
    'agedClay:#675244'
  )
  for (const side of [-1, 1]) {
    const u = (half + 0.05) * side
    k.box(u, 3.396, 0.774, 0.14, 0.167, 2.408, '#563a2c', Math.atan(0.86))
    sheet(
      k,
      [
        [u, 2.575, 0.01],
        [u, 2.575, 1.582],
        [u, 3.965, 0.01],
      ],
      lime
    )
    k.box(u, 2.594, 0.816, 0.15, 0.082, 1.674, frame)
  }
  for (const u of [-2.39, 1.446]) {
    k.box(u, 1.348, 1.39, 0.149, 2.405, 0.156, cedar)
    k.box(u, 0.315, 1.39, 0.16, 0.21, 0.164, 'metal:#827769')
    k.box(u, 2.172, 1.11, 0.123, 0.126, 0.765, cedar, Math.PI / 4)
  }
  for (const u of [-2.167, -0.787, 0.609, 1.994]) {
    k.box(u, 5.166, -1.133, 1.154, 0.136, 1.27, frame, 0.71)
    k.box(u, 5.234, -1.079, 1.003, 0.068, 1.08, 'glass:#828584', 0.71)
  }
}

export default {
  id: 'w130065907',
  name: 'Huntingdon Road Surgery',
  // Face the sign by the working entrance. Keep the name in view on narrow screens.
  view: [-506.84, -1138.32, -515.17, -1134.45, 2.64],
  extra(k, { points: P }) {
    facing(k, P[9], P[10], (w) => practicePorch(k, w))
    facing(k, P[11], P[12], (w) => practiceGable(k, w))
    for (const i of [3, 7]) {
      facing(k, P[i], P[i + 1], (w) => {
        cornice(k, w)
        if (i === 3) {
          k.box(0, 5.52, 0.066, 0.244, 0.276, 0.168, '#a9a69c')
          k.box(0, 5.5, 0.163, 0.172, 0.126, 0.045, '#6b6961')
        } else {
          k.box(-w / 2 + 0.36, 4.98, 0.077, 0.217, 0.229, 0.165, '#eddca4')
          k.box(-w / 2 + 0.36, 4.837, 0.076, 0.128, 0.07, 0.122, paint)
        }
        for (const x of [-0.2 * w, (i === 3 ? 0.15 : 0.2) * w]) {
          bars(k, x, 0.97, 2.69)
          bars(k, x, 0.97, 5.79)
          archBand(k, { x, w: 1.01, y: 0.89, h: 1.8, rise: 0.31 }, 0.17, 'brick:#ffdac0')
          k.box(x, 3.93, 0.053, 1.1, 0.066, 0.16, '#c4ad8a')
        }
      })
    }
    facing(k, P[5], P[6], (width) => {
      cornice(k, width)
      doorway(k)
      const bay = (width * 7) / 22
      for (const x of [(bay - width) / 2, (width - bay) / 2]) {
        bars(k, x, bay - 0.3, 5.79)
        bars(k, x, 0.49, 2.69, 1.72)
        archBand(k, { x, w: 0.49, y: 0.97, h: 1.72, rise: 0.13 }, 0.14, 'brick:#ffdac0')
      }
      const face = -1.35,
        back = -4.6
      k.box(0, 7.68, (face + back) / 2, 2.25, 1.56, face - back, '#62594f')
      pane(k, -1.08, 1.08, 7, 8.46, face + 0.01, paint)
      for (const x of [-0.695, 0, 0.695]) {
        sash(k, x, 7.12, 0.695, 1.29, face + 0.02, {
          cols: 2,
          rows: 4,
          fine: true,
          rail: true,
          frame: 0.051,
          glass: 'glass:#87979a',
          paint,
        })
      }
      k.box(0, 7.055, face + 0.05, 2.24, 0.075, 0.15, paint)
      hipped(k, [-1.28, back - 0.6, 1.28, face + 0.15], [8.46, 9.25], 'agedClay:#574d40', {
        ends: [1.28, 1.28],
        trim: '#493d34',
      })
    })
  },
} satisfies BuildingDetail
