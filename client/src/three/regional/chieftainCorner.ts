import type { Vec2 } from '../../geo'
import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { boards, buff, casement, entrance, face, iron } from './chieftainJoinery'
import { eastYaw } from './places/plans/chieftainCorners'

// No. 103 from across Chieftain Way, and the cover of Sharman
// Quinney's January 2026 brochure looking down Circus Drive.
// https://alto-live.s3.amazonaws.com/f9K3ToAXQleAQ29SV9AeSrFLnMI/iCydPbaGOnsu7zFGBgDa8wN9F88/Brochure/%5B0%5D/UaO8EtzloEGeDDIs8yWc5A.pdf#page=1
// https://media.rightmove.co.uk/property-brochure/3d1baaab8/164954726/3d1baaab88b55a84631bf98bf663e70e.pdf#page=1
const blush = 'render:#e6c3b9'
const cap = 'render:#f5e3d9'
const soffit = 'render:#d8b9a9'
const tall = 11.96
const chamfer = 1.64

function corner(k: Kit) {
  // The cut grows deeper at first floor level. Above the third
  // landing it closes back to a sharp, unsupported parapet.
  const low = 1.008
  const high = 9.514
  const level = 2.928
  const a: Point = [0, level, -chamfer]
  const b: Point = [chamfer, level, 0]
  const c: Point = [0, high, -chamfer]
  const d: Point = [chamfer, high, 0]
  const toe: Point = [0, 2.143, -low]
  const foot: Point = [low, 2.143, 0]
  const apex: Point = [0, 10.377, 0]
  sheet(k, toe, foot, b, a, soffit, 0.88, 0.66)
  k.tri(c, d, apex, 'render:#af9284')
  k.tri(toe, a, [0, 2.143, -chamfer], blush)
  k.tri([chamfer, 2.143, 0], b, foot, blush)
  sheet(k, [0, -0.53, -chamfer], [0, -0.53, -low], toe, [0, 2.143, -chamfer], blush)
  sheet(k, [low, -0.53, 0], [chamfer, -0.53, 0], [chamfer, 2.143, 0], foot, blush)
  sheet(k, c, apex, [0, tall, 0], [0, tall, -chamfer], cap)
  sheet(k, apex, d, [chamfer, tall, 0], [0, tall, 0], cap)
  face(k, [0, low], [low, 0], (w) => {
    panel(k, w / 2, 0.805, 0, w, 2.68, blush)
    casement(k, w / 2, 0.565, 1.04, 1.392, 3)
  })
  face(k, [0, chamfer], [chamfer, 0], (w) => {
    panel(k, w / 2, (level + high) / 2, 0, w, high - level, blush, 0.96, 0.79)
    k.box(w / 2, level + 0.048, 0.039, w + 0.02, 0.101, 0.102, 'metal:#77736e')
    for (let j = 0; j < 3; j++) casement(k, w / 2, 3.061 + 2.666 * j, 0.761, 1.055, 6 + j)
  })
}

function whiteWing(k: Kit) {
  corner(k)
  for (const north of [true, false]) {
    face(k, north ? [0, 9.77] : [chamfer, 0], north ? [0, chamfer] : [8.621, 0], (w) => {
      panel(k, w / 2, 4.489, 0, w, 10.05, blush)
      panel(k, w / 2, (9.514 + tall) / 2, 0, w, tall - 9.514, cap)
      const bank = north ? 2.627 : 4.628
      const air = north ? 5.415 : 2.207
      const timber = north ? 5.948 : 2.974
      boards(k, north ? timber / 2 : w - timber / 2, timber, -0.53, 2.449)
      for (let i = 0; i < 4; i++) {
        const y = i * 2.667
        const rail = i > 0 && i < 3
        casement(k, bank, y + (rail ? 0.153 : 0.502), 0.962, rail ? 1.973 : 1.137, 8 + i, rail)
        casement(k, air, y + 0.875, 0.961, 0.886, 6 + i)
      }
    })
  }
  k.box(4.318, tall + 0.028, -4.892, 8.743, 0.082, 9.923, iron)
}

function brickWing(k: Kit) {
  const eave = 11.576
  const roof = 'metal:#696c6f'
  face(k, [8.621, 0], [20.06, 0], (w) => {
    panel(k, w / 2, 5.523, 0, w, 12.106, buff)
    boards(k, 5.254, 7.89, -0.53, 2.498)
    entrance(k, 1.637)
    for (let j = 0; j < 4; j++) {
      const y = j * 2.704
      if (j) casement(k, 1.732, y + 0.223, 1.259, 1.959, 15 + j, j < 3)
      casement(k, 4.588, y + 0.711, 1.148, 1.403, 4 + j)
      casement(k, 7.43, y + 0.213, 1.482, 1.933, 6 + j, j > 0)
      casement(k, w - 1.176, y + 0.835, 0.737, 1.187, 9 + j)
    }
    k.cyl(0.445, 5.527, 0.078, 0.047, 0.058, 11.733, iron, 6)
  })
  // The stair turns the corner beside No. 99. Keep the glazed
  // landing slits and timber over the closed pedestrian entrance.
  face(k, [1, 12.637], [1, 9.77], (w) => {
    panel(k, w / 2, 5.524, 0, w, 12.108, buff)
    boards(k, w / 2, w, 2.248, eave)
    for (const y of [3.837, 6.55, 9.265]) casement(k, w / 2, y, 2.067, 0.432, 4)
    entrance(k, w / 2)
  })
  face(k, [1, 9.77], [0, 9.77], (w) => panel(k, w / 2, 5.715, 0, w, 12.49, blush))
  face(k, [8.621, 0], [8.621, 9.77], (w) => panel(k, w / 2, 11.743, 0, w, 0.44, cap))
  face(k, [8.621, 9.77], [1, 9.77], (w) => panel(k, w / 2, 11.743, 0, w, 0.44, cap))
  const back: Vec2[] = [
    [20.06, 0],
    [20.06, 6.541],
    [16.34, 6.541],
    [16.34, 9.656],
    [11.37, 9.656],
    [11.37, 12.68],
    [7.82, 12.52],
    [1, 12.637],
  ]
  for (let i = 1; i < back.length; i++) {
    face(k, back[i - 1], back[i], (w) => {
      panel(k, w / 2, 5.523, 0, w, 12.106, buff)
      k.box(w / 2, eave - 0.026, 0.012, w + 0.054, 0.092, 0.096, roof)
      if (i === 7) return
      const n = Math.round(w / 2.863)
      for (let j = 0; j < 4; j++)
        for (let m = 0; m < n; m++)
          casement(k, (w * (m + 0.5)) / n, 0.871 + 2.713 * j, i === 3 ? 0.813 : 1.337, 1.245, 21 + i + j + m)
    })
  }
  k.box(14.342, eave - 0.044, -3.258, 11.551, 0.09, 6.668, roof)
  k.box(12.474, eave - 0.045, -8.106, 7.789, 0.09, 3.16, roof)
  k.box(6.19, eave - 0.047, -11.15, 10.474, 0.09, 3.101, roof)
}

export function chieftainCorner(k: Kit) {
  k.at(58.9, 0, -3377.7, eastYaw, () => {
    whiteWing(k)
    brickWing(k)
  })
}
