import { bottleRack, cornerRoom } from './hillsDisplay'
import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bistro, cup } from './shopProps'
import type { Point } from './magdaleneRiver'

// Cambridge Wine Merchants, 31 Bridge Street. The dark blue fronts, lettering
// and long outdoor tables are in the operator's Bridge Street photographs.
// https://www.cambridgewine.com/our-stores/
// CAMRA lists the Bridge Street Wine Bar at No. 31.
// https://camra.org.uk/pubs/bridge-street-wine-bar-cambridge-131429
const brass = '#d7ad75',
  oak = '#755033',
  ink = '#392c24',
  linen = '#f3e1c9'
const type = { border: false, font: 'Georgia, serif', height: 0.84, weight: 600, pixelsPerMetre: 413 }

export function merchantSign(k: Kit, w: number, side: boolean) {
  if (!side) {
    k.sign(w / 2, 3.644, 0.196, w - 0.322, 0.391, 'CAMBRIDGE WINE MERCHANTS', 'transparent', brass, 0, type)
    for (const x of [1.79, 5.339]) {
      const half = x < 3 ? 1.375 : 1.054
      const pts: Point[] = [
        [x - half, 2.791, 0.957],
        [x + half, 2.791, 0.957],
        [x + half, 3.141, 0.103],
        [x - half, 3.141, 0.103],
      ]
      for (const [a, b, c] of [
        [0, 1, 2],
        [0, 2, 3],
        [1, 0, 2],
        [2, 0, 3],
      ])
        k.tri(pts[a], pts[b], pts[c], '#222729')
      k.box(x, 2.702, 0.952, half * 2, 0.173, 0.022, '#24282b')
      k.sign(x - half + 0.493, 2.713, 0.967, 0.871, 0.108, 'cambridgewine.com', 'transparent', linen, 0, type)
      for (const s of [-1, 1]) k.rod(x + half * s, 2.864, 0.065, x + half * s, 2.783, 0.947, 0.014, ink, 5)
    }
    return
  }
  // Small gilded bottle marks either end of the board.
  for (const x of [1.831, w - 0.63]) {
    k.box(x, 3.558, 0.209, 0.105, 0.217, 0.017, brass)
    k.box(x, 3.708, 0.209, 0.044, 0.117, 0.018, brass)
  }
  k.box(4.409, 3.619, 0.207, 3.682, 0.467, 0.032, '#202831')
  for (const y of [3.563, 3.671]) k.box(4.409, y, 0.231, y > 3.6 ? 2.233 : 2.942, 0.023, 0.009, '#b9945f')
}

export function bridgeWineBar(k: Kit) {
  // The display occupies the two adjoining window walls. Its depth and
  // counter position are estimates. Leave the way through the yard open.
  // The side wall meets Bridge Street at a slight angle.
  k.at(0, 0.352, 0, 0, () =>
    cornerRoom(
      k,
      [
        [0.639, -6.482],
        [0.104, -0.094],
        [6.592, -0.094],
        [6.592, -6.482],
      ],
      2,
      2.776,
      ink,
      '#9b724f'
    )
  )
  k.at(3.68, 0.352, -6.281, 0, () => bottleRack(k, 4.332, 4, oak))
  k.at(6.263, 0.352, -3.734, -Math.PI / 2, () => bottleRack(k, 4.332, 4, oak))
  k.at(3.394, 0.357, -4.354, 0, () => counter(k, 2.612, ink, oak))
  k.at(1.613, 0.357, -1.722, 0, () => bistro(k, oak, ink))
  k.at(1.689, 0.357, -4.225, 0, () => bistro(k, oak, ink))
  // Bottles on the raised stand behind the street window.
  k.box(5.287, 0.743, -0.672, 1.657, 0.771, 0.581, oak)
  k.box(5.287, 1.131, -0.661, 1.724, 0.072, 0.631, ink)
  for (let i = 0; i < 8; i++) {
    const x = 4.594 + i * 0.198
    cup(k, x, 1.292, -0.468, 0.061, 0.069, 0.264, i % 3 ? '#414628' : '#392324', 6)
    cup(k, x, 1.493, -0.468, 0.023, 0.04, 0.14, i % 2 ? '#742b34' : '#976839', 5)
    k.box(x, 1.282, -0.402, 0.105, 0.107, 0.026, i % 3 ? linen : brass)
  }
  for (const x of [1.603, 4.911])
    for (const z of [-1.616, -4.232]) {
      k.cyl(x, 2.861, z, 0.014, 0.014, 0.511, ink, 6)
      cup(k, x, 2.548, z, 0.074, 0.194, 0.211, brass, 9)
      cup(k, x, 2.432, z, 0.119, 0.11, 0.052, 'light:#ffdf97', 7)
    }
}
