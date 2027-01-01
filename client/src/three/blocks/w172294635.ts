import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// 190–196 Cherry Hinton Road. The entrance photograph shows a rounded
// canopy, black posts and scallops in front of the paired glazed doors.
// The courtyard and the urns around its posts are in cherryRoadside.
// https://sorrentohotel.co.uk/
// https://www.geograph.org.uk/photo/6916737
const iron = 'enamel:#37322e'
const canvas = 'matte:#f3ecdf'
const white = 'matte:#faf8f3'

function porch(k: Kit) {
  const half = 1.54
  const lip = 1.66
  const y = 2.362
  const steps = 16
  const arch = (i: number) => {
    const t = (Math.PI * i) / steps
    return [-half * Math.cos(t), y + 0.795 * Math.sin(t)]
  }
  // Faceted hoops carry the cloth back to the wall over the glazed doors.
  for (let i = 0; i < steps; i++) {
    const [a, b] = arch(i)
    const [c, d] = arch(i + 1)
    k.tri([0, y, lip], [c, d, lip], [a, b, lip], canvas)
    k.box(
      (a + c) / 2,
      (b + d) / 2,
      lip / 2,
      Math.hypot(c - a, d - b) + 0.008,
      0.026,
      lip,
      canvas,
      0,
      0,
      Math.atan2(d - b, c - a)
    )
    k.rod(a, b, lip, c, d, lip, 0.014, '#937e68', 5)
  }
  k.box(0, y, lip, half * 2, 0.082, 0.095, iron)
  k.box(0, y - 0.095, lip, half * 2, 0.108, 0.035, canvas)
  for (let i = 0; i < 11; i++) {
    const r = half / 11
    k.cyl((i - 5) * 2 * r, y - 0.126, lip, r, r, 0.029, white, 12, Math.PI / 2)
  }
  k.cyl(0, 2.736, lip + 0.012, 0.316, 0.316, 0.022, white, 24, Math.PI / 2)
  k.cyl(0, 2.736, lip + 0.03, 0.283, 0.283, 0.025, iron, 24, Math.PI / 2)
  k.sign(0, 2.736, lip + 0.05, 0.479, 0.298, 'SH', 'transparent', '#fffaf1', 0, { font: 'Georgia,serif' })
  // Complete the second door leaf beside the glazed leaf in the street model.
  for (const s of [-1, 1]) {
    k.box(s * half, 1.154, lip, 0.075, 2.496, 0.075, iron)
    k.box(s * half, 2.362, lip / 2, 0.063, 0.074, lip, iron)
    k.box(s * 0.535, 1.031, -0.017, 0.919, 0.066, 0.061, white)
    k.box(s * 0.069, 1.134, 0.048, 0.037, 0.237, 0.075, 'metal:#b5a587')
  }
  k.box(0.969, 1.053, -0.032, 0.096, 2.035, 0.035, white)
  for (const v of [0.182, 2.118]) k.box(0.536, v, -0.037, 0.917, 0.134, 0.047, white)
  k.box(1.782, 1.451, 0.082, 0.523, 0.695, 0.077, 'metal:#a88a52')
  k.box(1.782, 1.568, 0.128, 0.454, 0.378, 0.029, '#8f3630')
  k.sign(1.782, 1.586, 0.154, 0.385, 0.084, 'HOTEL', 'transparent', '#f6df9e')
}

export default {
  id: 'w172294635',
  name: 'Sorrento Hotel',
  view: [1976.2, 1811.6, 1968.56, 1820.04, 3.18],
  extra(k, { points: p }) {
    k.at(p[7][0], 0, p[7][1], yawOf(p[7], p[8]), () => {
      k.at(10.454, 0, 0, 0, () => porch(k))
      // Raised panels and roundels in the white aprons below the upper
      // bays and along the parapets of the two lower projections.
      for (const x of [1.62, 6.36, 14.55, 19.29]) {
        for (const y of [2.307, 2.811]) k.box(x, y, 0.625, 1.82, 0.07, 0.08, white)
        for (const u of [-0.56, 0, 0.56]) {
          k.cyl(x + u, 2.572, 0.634, 0.132, 0.132, 0.037, white, 12, Math.PI / 2)
          k.cyl(x + u, 2.572, 0.659, 0.077, 0.077, 0.027, '#e3ddd1', 12, Math.PI / 2)
        }
      }
    })
  },
} satisfies BuildingDetail
