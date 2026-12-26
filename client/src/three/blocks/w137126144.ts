import type { Kit } from '../kit'
import { pitched, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { hole, level, pierced, quad, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Barnwell Priory, the Cellarer's Chequer. The site record gives the
// two public views, listing and fabric. Leave the door shut. The stone
// in the filled lancets is set back a little from the surviving dressings.
const rubble = 'rubble:#c2b59e'
const ashlar = 'stone:#d3c5a6'
const worn = 'stone:#afa48c'
const iron = 'metal:#342f28'
const tile = 'slate:#9a563d'

function pointed(
  k: Kit,
  x: number,
  foot: number,
  spring: number,
  r: number,
  kind: 'door' | 'blocked' | 'slit'
): Hole {
  const door = kind === 'door'
  const deep = door ? 0.33 : kind === 'slit' ? 0.26 : 0.12
  const rise = 1.36 * r
  const apex = spring + rise
  const width = door ? 0.28 : 0.18
  const opening = hole(x, 2 * r, foot, apex - foot, deep)

  // The centres lie on the springing line. The intrados, rear of the
  // reveal, two receding orders and weathered outer rim share these arcs.
  const radius = (r * r + rise * rise) / (2 * r)
  const angle = Math.asin(rise / radius)
  const segments = door ? 8 : 5
  for (const side of [-1, 1]) {
    const stone = (i: number) => (i % 3 === 0 ? worn : ashlar)
    const at = (i: number, d: number, z: number): P3 => {
      const a = (i * angle) / segments
      return [x + side * (r - radius + (radius + d) * Math.cos(a)), spring + (radius + d) * Math.sin(a), z]
    }
    for (let i = 0; i < segments; i++) {
      const face = (points: P3[], finish: string) => sheet(k, side > 0 ? points : points.reverse(), finish)
      face([at(i + 1, 0, 0), at(i, 0, 0), [at(i, 0, 0)[0], apex, 0], [at(i + 1, 0, 0)[0], apex, 0]], rubble)
      face([at(i, 0, 0), at(i + 1, 0, 0), at(i + 1, 0, -deep), at(i, 0, -deep)], worn)
      face([at(i, 0, 0.065), at(i, 0.085, 0.065), at(i + 1, 0.085, 0.065), at(i + 1, 0, 0.065)], stone(i))
      face([at(i, 0, 0), at(i, 0, 0.065), at(i + 1, 0, 0.065), at(i + 1, 0, 0)], ashlar)
      face(
        [at(i, 0.085, 0.065), at(i, width, 0.035), at(i + 1, width, 0.035), at(i + 1, 0.085, 0.065)],
        stone(i + 1)
      )
      if (i === segments - 1)
        face([at(segments, 0, 0.065), at(segments, width, 0.035), [x, apex + width, 0.045]], ashlar)
    }
    const n = Math.ceil((spring - foot) / 0.32)
    for (let i = 0; i < n; i++) {
      const h = (spring - foot) / n
      k.box(x + side * (r + width / 2), foot + (i + 0.5) * h, 0.011, width, h - 0.012, 0.066, stone(i))
    }
    k.box(x + side * (r + 0.035), (foot + spring) / 2, 0.046, 0.08, spring - foot, 0.056, ashlar)
    k.box(x + side * (r + width / 2), spring, 0.052, width + 0.11, 0.105, 0.118, worn)
  }
  quad(k, x - r, x + r, foot, apex, -deep, door ? '#29241d' : kind === 'blocked' ? 'rubble:#a59a82' : '#2d2c29')
  if (door) {
    // Individual boarding follows the curve. Strap hinges and the
    // meeting stile sit inside the reveal.
    const height = (u: number) => spring + Math.sqrt(Math.max(0, radius ** 2 - (radius - r + Math.abs(u)) ** 2))
    for (let i = -6; i < 6; i++) {
      const l = (i * r) / 6 + 0.006,
        b = ((i + 1) * r) / 6 - 0.006
      sheet(
        k,
        [
          [x + l, foot, -deep + 0.02],
          [x + b, foot, -deep + 0.02],
          [x + b, height(b), -deep + 0.02],
          [x + l, height(l), -deep + 0.02],
        ],
        i % 3 === 0 ? '#5e4736' : '#4b392c'
      )
    }
    for (const side of [-1, 1])
      for (const y of [foot + 0.43, spring - 0.24]) {
        k.box(x + side * r * 0.62, y, -deep + 0.049, r * 0.65, 0.073, 0.045, iron)
        k.box(x + side * r * 0.32, y, -deep + 0.05, 0.096, 0.137, 0.045, iron)
      }
    k.box(x, (foot + apex) / 2, -deep + 0.043, 0.055, apex - foot, 0.046, '#3c2e22')
    k.box(x - 0.12, foot + 1.04, -deep + 0.079, 0.12, 0.18, 0.06, iron)
  } else {
    k.box(x, foot - 0.058, 0.02, r * 2 + width * 2, 0.116, 0.18, worn)
    if (kind === 'slit')
      for (const u of [-0.3, 0.3]) k.box(x + u * r, spring - 0.14, -deep + 0.04, 0.027, 1.48, 0.03, iron)
  }
  return opening
}

export default {
  id: 'w137126144',
  name: "Cellarer's Chequer",
  aliases: ['Barnwell Priory'],
  eaves: 5.1,
  roofRise: 1.9,
  view: [1478, -608, 1474.6, -617.7, 2.83],
  mass(k, site) {
    walls(k, site, 5.1, (face, base, i) => {
      const half = face.w / 2
      const holes: Hole[] = []
      if (i === 0) {
        holes.push(pointed(k, -1.54, Math.max(base, threshold(k, site, face, -1.54)), 2.03, 1.02, 'door'))
        holes.push(pointed(k, 1.94, 0.32, 2.17, 0.79, 'blocked'))
      } else if (i === 1) {
        holes.push(pointed(k, -2.16, 1.34, 2.86, 0.47, 'slit'))
        holes.push(pointed(k, 1.28, 1.19, 2.84, 0.55, 'blocked'))
        // A narrow brick repair beside the broken edge.
        quad(k, 2.58, half - 0.43, 1.19, 2.42, 0.011, 'stock:#b4a17f')
        quad(k, 3.27, half - 0.43, 2.42, 3.18, 0.011, 'stock:#b4a17f')
      } else if (i === 2) holes.push(pointed(k, 2.42, 1.38, 2.85, 0.44, 'blocked'))
      else {
        holes.push(pointed(k, -1.92, 1.26, 2.88, 0.49, 'blocked'))
        holes.push(pointed(k, 1.96, 1.39, 2.72, 0.45, 'slit'))
      }
      pierced(k, [-half, half], [base, 5.1], holes, rubble)
      for (const side of [-1, 1])
        for (let j = 0; j < 13; j++) {
          const width = (i + j) % 2 ? 0.39 : 0.62
          const h = (4.78 - base) / 13
          quad(
            k,
            side * half - (side > 0 ? width : 0),
            side * half + (side < 0 ? width : 0),
            base + j * h + 0.01,
            base + (j + 1) * h - 0.004,
            0.017,
            j % 4 === 0 ? ashlar : worn
          )
        }
      k.box(0, 4.87, 0, face.w, 0.22, 0.08, 'stock:#b0a183')
      if (i === 0) {
        k.at(0, 0, -4.66, 0, () =>
          pitched(k, {
            w: half,
            d: 4.66,
            eaves: 5.1,
            ridge: 7,
            wall: rubble,
            finish: tile,
            hips: [4.63, 4.63],
            over: 0.23,
            trim: '#5e5146',
          })
        )
      }
    })
    level(k, site.points, 5.08, '#584f43')
    return true
  },
} satisfies BuildingDetail
