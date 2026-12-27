import type { Kit } from '../kit'
import { panel, reveal } from '../regional/eddingtonElevations'
import type { BuildingDetail } from './types'

// Robin Lee Architecture's cricket plan and section, RIBA 2019, and
// the end facing the Garrod Street path on 7 March 2021.
// https://www.riba.org/explore/awards/uk-awards/regional-awards/2019/east/north-west-cambridge-utility-buildings/
// https://www.geograph.org.uk/photo/6771848
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.20_LANDSCAPE-STRATEGY_MARCH-2026-1-30.pdf#page=28
const cream = 'paintedStock:#f0e4cb',
  shade = 'paintedStock:#b8a986',
  concrete = '#efede5',
  frame = 'metal:#302f2b',
  steel = 'metal:#a7aaa8',
  head = 2.79,
  top = 3.43

function leaves(k: Kit, x: number, width: number, sill: number, glazed: boolean) {
  const height = head - sill,
    y = sill + height / 2
  panel(k, x, y, 0.013, width, height, frame)
  // Set the liner inside the leaf surround, clear of the masonry,
  // the steel threshold and the underside of the canopy.
  reveal(k, x, y, width - 0.044, height - 0.046, 0.013, 0.14, frame)
  for (const side of [-1, 1]) {
    const centre = x + (side * width) / 4
    panel(k, centre, y, 0.05, width / 2 - 0.038, height - 0.06, '#47413a')
    if (glazed) panel(k, centre, y + 0.03, 0.064, width / 2 - 0.19, height - 0.29, 'glass:#394747')
    const pull = x + side * 0.112
    k.rod(pull, sill + 0.81, 0.12, pull, sill + 1.41, 0.12, 0.015, steel, 6)
    for (const h of [0.85, 1.37]) k.box(pull, sill + h, 0.092, 0.023, 0.023, 0.07, steel)
  }
  k.box(x, sill - 0.038, 0.091, width, 0.076, 0.178, steel)
}

function lid(k: Kit) {
  const y = (head + top) / 2
  k.box(0, y, 0, 24.56, top - head, 11.88, concrete)
  k.box(0, top + 0.01, 0, 23.87, 0.02, 11.21, '#a9a69d')
  for (const side of [-1, 1]) {
    for (const x of [-7.37, -2.46, 2.46, 7.37]) panel(k, x, y, side * 5.949, 0.017, top - head, '#b3b1a9')
    for (const z of [-1.79, 1.99]) k.box(side * 12.282, y, z, 0.012, top - head, 0.017, '#b3b1a9')
    for (const z of [-2.02, 1.86]) {
      k.box(side * 7.33, top + 0.093, z, 1.49, 0.186, 1.13, steel)
      k.box(side * 7.33, top + 0.21, z, 1.35, 0.048, 0.996, 'glass:#8b9e9e')
    }
  }
}

// X follows the pitch elevation from the Garrod Street end. The four
// broad club-room leaves stand between blank cheeks and the changing rooms.
function pitch(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(s * 7.67, 1.17, 0.212, 4.12, 3.24, 0.41, cream)
    k.box(s * 4.635, 1.17, 0.103, 1.95, 3.24, 0.204, '#544b41')
    leaves(k, s * 10.745, 1.96, s === -1 ? 0.39 : 0.15, false)
    leaves(k, s * 1.83, 3.66, 0.446, true)
    k.box(s * 3.635, 1.601, 0.18, 0.049, 2.377, 0.167, frame)
    k.box(s * 1.83, 1.624, 0.086, 0.045, 2.332, 0.109, frame)
  }
  k.box(0, 1.601, 0.18, 0.064, 2.377, 0.167, frame)
  k.box(0, 2.732, 0.167, 7.32, 0.116, 0.204, frame)
}

// The mapped solid covers the two porches. Compress their reveals to
// the collision line but retain the detached-looking pier and vent row.
function end(k: Kit, side: number) {
  k.at(side * 11.975, 0, 0, (side * Math.PI) / 2, () => {
    // Lay courses along the short end in metres, independent of the long shell.
    panel(k, 0, 1.17, 0.014, 9.64, 3.24, shade)
    k.box(-side * 4.65, 1.17, 0.127, 0.81, 3.24, 0.298, cream)
    k.box(side * 3.57, 1.17, 0.114, 2.97, 3.24, 0.28, cream)
    for (let i = 0; i < 4; i++) panel(k, side * (2.91 + 0.49 * i), 2.153, 0.269, 0.078, 0.08, '#4b453a')
    panel(k, side * 1.759, 1.174, 0.027, 0.63, 3.217, frame)
    k.box(side * 1.533, 1.178, 0.052, 0.031, 3.216, 0.073, '#595046')
  })
}

export default {
  id: 'w501347151',
  name: 'Eddington Cricket Pavilion',
  view: [-1919.861, -1515.006, -1933.495, -1503.01, 1.84],
  wall: cream,
  eaves: top,
  roofRise: 0,
  mass(k) {
    k.at(-1937.25, 0, -1499.75, Math.atan2(18.3, -16.1), () => {
      k.box(0, 1.17, 0, 23.95, 3.24, 9.64, shade)
      lid(k)
      k.at(0, 0, 4.82, 0, () => pitch(k))
      k.at(0, 0, -4.82, Math.PI, () => {
        for (const s of [-1, 1]) {
          k.box(s * 7.85, 1.17, 0.107, 8.66, 3.24, 0.218, cream)
          k.box(s * 2.31, 1.17, 0.057, 2.42, 3.24, 0.118, 'paintedStock:#dfd3bd')
        }
        leaves(k, 0, 2.2, -0.043, true)
      })
      end(k, 1)
      end(k, -1)
    })
    return true
  },
} satisfies BuildingDetail
