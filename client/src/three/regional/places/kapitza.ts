import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Plan } from '../conduitShell'
import { framed, on, saddle, shell, step, windows } from '../huntingdonShell'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pave, shrub, stack } from '../placeParts'

// Two private Hughes houses on the south-west side of Huntingdon Road.
// September 2025 heritage assessment §3.2.89: built-in garage now enclosed
// and tall corner window at 171, replacement windows at 173.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.18_HERITAGE-STATEMENT_SEPTEMBER-2025.pdf#page=36
// Redmayne Arnold & Harris, particulars for 173 (listed November 2015,
// photos undated). Tiled attic, green doors, balcony, garden dormer and gravel.
// https://cambsedition.co.uk/property/nobel-prize-winner-s-home-for-sale-in-cambridge/
// https://media.onthemarket.com/properties/1949701/doc_0_0.pdf
// https://capturingcambridge.org/castle/huntingdon-road/173-huntingdon-road-kapitza-house/
// 16 Dec 2026 OSM outlines. 171 inferred from sequence after the named
// house. EA regional composite gives 6.2/7.8 m on w161654405 only. Other
// heights, exact openings, roof breaks, drive alignment and colours estimated.
const white = '#eeeae1'
const joinery = { frame: white, transom: 0.74 }
const roof = 'slate:#d4aa92'
const iron = 'metal:#414b45'

function kapitza(k: Kit, site: Feature) {
  // X along the road towards Girton, positive Z out to the footway.
  framed(k, [site.points[1], [-0.8404, -0.5419]], () => {
    const main: Plan = [0.04, 12.64, -8.76, 0],
      wall = 'stock:#ceb39a'
    shell(k, main, 6.06, wall)
    saddle(k, main, { ridge: [-4.36, 9.18], eaves: 6.06, wall, finish: roof, course: 0.33, over: 0.21 })
    for (const y of [0.46, 2.85, 5.64]) {
      k.box(6.34, y, 0.009, 12.64, 0.13, 0.029, 'stock:#976451')
      k.box(6.34, y, -8.77, 12.64, 0.13, 0.029, 'stock:#976451')
      for (const x of [0.03, 12.65]) k.box(x, y, -4.38, 0.029, 0.13, 8.77, 'stock:#976451')
    }
    // A long stair light and a stepped, contrasting brick surround.
    on(k, main, 'front', 5.75, () => {
      const y = step(k, site)
      houseDoor(k, 0, y, '#2c5345', white, false)
      for (const s of [-1, 1]) {
        k.box(s * 0.68, 1.16 + y, 0.11, 0.21, 2.42, 0.25, 'stock:#9e6651')
        k.box(s * 0.86, 1.13 + y, 0.05, 0.15, 2.33, 0.17, 'stock:#d7b489')
      }
      k.box(0, y + 2.32, 0.14, 1.62, 0.19, 0.33, 'stock:#9e6651')
      k.box(0, y + 2.5, 0.16, 2.13, 0.14, 0.52, 'stone:#e1cfaf')
      glazed(k, 0, 2.97, 1.66, 2.58, { lights: 3, frame: white, transom: 0.51 })
    })
    on(k, main, 'front', 10.65, () => garageDoor(k, 0, step(k, site), 2.72, '#325747'))
    windows(
      k,
      main,
      'front',
      joinery,
      [2.2, 0.92, 2.16, 1.4, 3],
      [2.2, 3.84, 2.16, 1.4, 3],
      [7.98, 1.53, 1.05, 0.8, 2],
      [8.01, 4.27, 1.13, 0.98, 2],
      [10.72, 3.89, 2.19, 1.38, 3]
    )
    windows(
      k,
      main,
      'left',
      joinery,
      [-2.3, 1.12, 1.5, 1.25, 2],
      [-2.3, 4.1, 1.5, 1.25, 2],
      [-6.2, 4, 1.55, 1.36, 2],
      [-4.35, 6.48, 1.94, 1.36, 3]
    )
    windows(
      k,
      main,
      'right',
      joinery,
      [-6.63, 1.1, 1.32, 1.23, 2],
      [-5.54, 3.92, 1.94, 1.35, 3],
      [-3.01, 6.42, 1.21, 1.06, 2],
      [-5.73, 6.42, 1.21, 1.06, 2]
    )
    windows(
      k,
      main,
      'back',
      joinery,
      [1.86, 0.12, 2.32, 2.2, 4],
      [6.2, 0.1, 2.81, 2.23, 4],
      [10.68, 0.88, 2.38, 1.45, 3],
      [1.86, 3.92, 2.22, 1.45, 3],
      [6.2, 3.1, 2.45, 2.23, 4],
      [10.68, 3.9, 2.4, 1.45, 3]
    )
    // Narrow balcony and one broad, shallow dormer over it.
    k.box(6.2, 3, -9.35, 4.42, 0.17, 1.31, 'stone:#c9b99d')
    for (const y of [3.18, 3.6, 4.03]) {
      k.box(6.2, y, -9.96, 4.38, 0.04, 0.04, iron)
      for (const x of [4.03, 8.37]) k.box(x, y, -9.36, 0.04, 0.04, 1.2, iron)
    }
    for (let i = 0; i < 9; i++) k.box(4.03 + i * 0.5425, 3.55, -9.96, 0.04, 0.99, 0.04, iron)
    const dormer: Plan = [4, 8.42, -8.21, -6.11]
    shell(k, dormer, 7.84, 'matte:#ded7c7', ['left', 'right', 'back'], 6.35)
    windows(k, dormer, 'back', { frame: white }, [6.21, 6.53, 4.02, 1.14, 6])
    k.box(6.21, 7.9, -7.1, 4.62, 0.16, 2.57, iron)
    stack(k, 9.85, -4.31, 8, 9.9, wall, 3)
  })
}

function cornerHouse(k: Kit, site: Feature) {
  framed(k, [site.points[3], [-0.8277, -0.5612]], () => {
    const main: Plan = [-6.96, 7.01, -13.34, -3.68],
      returnWing: Plan = [0, 7.02, -7.9, 0]
    const wall = 'stock:#cdb696'
    shell(k, main, 6.2, wall, ['left', 'right', 'back'])
    shell(k, [-6.96, 0, -13.34, -3.68], 6.2, wall, ['front'])
    shell(k, [0, 7.02, -3.68, 0], 6.2, wall, ['left', 'front', 'right'])
    saddle(k, main, {
      finish: roof,
      wall,
      eaves: 6.2,
      ridge: [-8.5, 7.8],
      ends: [
        [6.2, 3.9],
        [6.2, 3.9],
      ],
      over: 0.2,
      gaps: [[0, 7.1]],
    })
    saddle(k, returnWing, {
      finish: roof,
      wall,
      eaves: 6.2,
      ridge: [3.51, 7.68],
      ends: [[6.2, 3.48], 'joined'],
      axis: 'z',
      over: 0.2,
    })
    windows(
      k,
      returnWing,
      'front',
      joinery,
      [1.26, 1.44, 1.14, 4.01, 2],
      [4.98, 0.81, 2.77, 1.55, 4],
      [4.98, 3.91, 2.77, 1.55, 4]
    )
    windows(k, returnWing, 'left', joinery, [-0.99, 1.44, 1.23, 4.01, 2])
    on(k, returnWing, 'front', 2.85, () => {
      houseDoor(k, 0, step(k, site), '#334844')
      k.box(0, 2.59, 0.41, 1.79, 0.11, 0.91, 'stone:#c9c2ad')
    })
    windows(k, main, 'front', joinery, [-3.5, 0.92, 3.58, 1.52, 5], [-3.5, 3.98, 3.58, 1.48, 5])
    windows(
      k,
      main,
      'back',
      joinery,
      [-4.6, 0.91, 2.52, 1.51, 3],
      [0, 0.11, 3.57, 2.38, 5],
      [4.6, 0.9, 2.5, 1.55, 3],
      [-4.6, 3.91, 2.52, 1.51, 3],
      [0, 3.91, 2.5, 1.51, 3],
      [4.6, 3.91, 2.52, 1.51, 3]
    )
    for (const end of ['left', 'right'] as const)
      windows(
        k,
        main,
        end,
        joinery,
        [-6.02, 1.28, 1.52, 1.17, 2],
        [-9.8, 0.91, 2.13, 1.52, 3],
        [-6.02, 4.19, 1.52, 1.17, 2],
        [-9.8, 3.91, 2.13, 1.52, 3]
      )
    stack(k, 3.2, -8.52, 7.1, 8.6, wall, 2)
  })
}

export default {
  homes: { w161654391: kapitza, w161654405: cornerHouse },
  *paint(k) {
    // Short apron at the green doors feeds a single drive up to w141699667.
    pave(
      k,
      [
        [-1271.48, -1745.79],
        [-1277.9, -1749.95],
        [-1268.55, -1764.63],
        [-1265.66, -1762.3],
        [-1272.35, -1751.86],
        [-1268.95, -1749.65],
      ],
      -0.03,
      'aggregate:#c2b49e'
    )
    yield
    pave(
      k,
      [
        [-1251.66, -1731.45],
        [-1254.24, -1733.21],
        [-1245.65, -1745.91],
        [-1243.22, -1743.86],
      ],
      -0.03,
      'pavers:#b29784'
    )
    yield
    shrub(k, -1267.78, -1748.5, 1.45)
    shrub(k, -1266.38, -1747.27, 1.1, '#758b4e')
    shrub(k, -1255.88, -1736.21, 1.26)
  },
} satisfies Place
