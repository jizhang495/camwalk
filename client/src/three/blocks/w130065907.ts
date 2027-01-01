import type { Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { archBand, hipped, pane, sash } from '../regional/groveParts'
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

export default {
  id: 'w130065907',
  name: 'Huntingdon Road Surgery',
  view: [-499, -1130, -505.35, -1123.65, 3.4],
  extra(k, { points: P }) {
    for (const i of [3, 7]) {
      facing(k, P[i], P[i + 1], (w) => {
        cornice(k, w)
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
          rows: 3,
          rail: false,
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
