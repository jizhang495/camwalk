import type { Vec2 } from '../../geo'
import { climber } from '../climber'
import type { Kit } from '../kit'
import { coat, face, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import type { BuildingDetail } from './types'

// D06 B784-01, the low classroom wing to the east of Peter Hall.
// The composite surface (EA TL4555) puts the long roof at 3.4 m
// and the high edge of its sloping sedum strip at about 4.8 m.
// https://democracy.cambridge.gov.uk/documents/s29455/142070FUL%20-%20Report.pdf#page=8
const brick = coat('gault:#caaf93')
const steel = 'metal:#333135'
const roof = 'matte:#837e64'
const parapet = 3.61

function casement(k: Kit, x: number, w: number) {
  // Dark frames and a bank of acoustic louvres below the glass.
  k.box(x, 1.572, 0.013, w, 1.824, 0.059, steel)
  sheet(k, x - w / 2 + 0.073, x + w / 2 - 0.073, 1.14, 2.41, 0.049, 'streetWindow:#627785')
  for (let i = 0; i < 4; i++) k.box(x, 0.777 + i * 0.085, 0.071, w - 0.124, 0.031, 0.058, 'metal:#5c5852')
  k.box(x, 0.657, 0.039, w + 0.04, 0.067, 0.176, 'metal:#545352')
}

// IMG_1660 looks down the glazed return from this low parapet.
// https://ehsmithclayproducts.co.uk/case_studies/perse-school-performing-arts-centre/
function posters(k: Kit) {
  for (const x of [5.21, 6.042]) casement(k, x, 0.824)
  for (const x of [8.804, 9.699, 10.594]) {
    k.box(x, 1.581, 0.058, 0.739, 1.083, 0.11, steel)
    sheet(k, x - 0.312, x + 0.312, 1.104, 2.058, 0.115, '#e6e5db')
  }
  for (const x of [7.34, 11.84])
    climber(k, [
      [x, 0.024],
      [x + 0.078, 0.334],
      [x - 0.193, 0.651],
    ])
}

function classrooms(k: Kit, width: number) {
  const span = width - 4.11
  for (let i = 0; i < 5; i++) {
    const centre = ((i + 0.5) * span) / 5
    for (const offset of [-1.93, -0.965, 0, 0.965, 1.93]) casement(k, centre + offset, 0.957)
  }
  // The mapped end of w1513929114 meets the door of the last bay.
  const x = width - 2.042
  k.box(x, 1.239, 0.068, 2.43, 2.489, 0.17, steel)
  for (const d of [-0.565, 0.565]) {
    sheet(k, x + d - 0.519, x + d + 0.519, 0.214, 2.376, 0.158, 'glass:#596870')
    k.box(x + d * 0.214, 1.125, 0.214, 0.032, 0.619, 0.066, 'metal:#a39b8c')
  }
}

function sedum(k: Kit) {
  const x = 7.94,
    r = 11.135,
    z = -8.61,
    end = -38.281
  k.tri([x, 3.457, z], [r, 4.813, z], [r, 4.813, end], 'matte:#996c59')
  k.tri([x, 3.457, z], [r, 4.813, end], [x, 3.457, end], 'matte:#996c59')
  for (const t of [z, end]) {
    face(
      k,
      [
        [x, 3.349, t],
        [r, 3.349, t],
        [r, 4.91, t],
      ],
      brick,
      [
        [0, 0],
        [r - x, 0],
        [r - x, 1.561],
      ]
    )
    k.box(
      (x + r) / 2,
      4.139,
      t,
      Math.hypot(r - x, 1.52),
      0.153,
      0.202,
      'castConcrete:#cbb499',
      0,
      0,
      Math.atan2(1.52, r - x)
    )
  }
  k.box(r, 4.132, (z + end) / 2, 0.092, 1.494, z - end, 'streetWindow:#52636b')
  for (let j = 0; j < 18; j++) k.box(r, 4.132, z + (j * (end - z)) / 17, 0.121, 1.472, 0.089, steel)
}

export default {
  id: 'w1513761945',
  name: 'Rouse Building',
  partOf: 'w648181527',
  view: [1487.99, 2643.54, 1483.83, 2649.14, 2.23],
  wall: brick.tint,
  roof,
  eaves: parapet,
  roofRise: 0,
  mass(k, b) {
    const p = b.points
    for (const [i, a] of p.entries()) {
      onFacet(k, a, p[(i + 1) % p.length], (w) => {
        panel(k, 0, w, -0.49, parapet, 0, brick)
        k.box(w / 2, parapet, 0, w + 0.025, 0.071, 0.23, 'castConcrete:#c5ab8c')
        if (i === 6) {
          posters(k)
          sedum(k)
        }
        if (i === 3) classrooms(k, w)
        if (i === 2)
          for (const x of [1.11, 3.32, 6.04])
            climber(k, [
              [x, 0.034],
              [x - 0.215, 0.68],
              [x + 0.516, 1.489],
              [x + 0.48, 2.05],
            ])
      })
    }
    const top = ([x, z]: Vec2): [number, number, number] => [x, 3.365, z]
    // Three convex sections around the two returns.
    for (const [a, b, c, d] of [
      [0, 1, 4, 7],
      [1, 2, 3, 4],
      [4, 5, 6, 7],
    ]) {
      k.tri(top(p[a]), top(p[b]), top(p[c]), roof)
      k.tri(top(p[a]), top(p[c]), top(p[d]), roof)
    }
    return true
  },
} satisfies BuildingDetail
