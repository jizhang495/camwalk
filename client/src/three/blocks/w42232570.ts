import type { Kit } from '../kit'
import { threshold, walls } from '../regional/placeParts'
import { cladding, deliveries, display, frame, retailRoof, showWall, slidingDoors } from './henleyPark'
import type { BuildingDetail, Elevation } from './types'

const eaves = 8.3
const rise = 1.2

// Paired cushions, low feet and a throw on each of the floor displays.
function seating(k: Kit, w: number, index: number) {
  const cover = ['#8d7565', '#b6ac96', '#bd774d', '#63818a', '#64776e', '#9e604c'][index % 6]
  const span = Math.min(w - 0.27, index % 3 === 1 ? 1.09 : 2.02)
  for (const s of [-1, 1]) {
    k.box(s * (span / 2 - 0.144), 0.238, -0.046, 0.075, 0.155, 0.118, '#7b502f')
    k.box(s * (span / 2 - 0.102), 0.548, -0.173, 0.204, 0.445, 0.369, cover)
    k.box((s * (span - 0.38)) / 4, 0.585, -0.12, (span - 0.44) / 2, 0.167, 0.228, cover)
  }
  k.box(0, 0.394, -0.185, span - 0.133, 0.206, 0.332, cover)
  k.box(0, 0.788, -0.304, span - 0.25, 0.634, 0.106, cover)
  k.box(-span * 0.16, 0.845, -0.196, 0.36, 0.355, 0.105, index % 2 ? '#cd964f' : '#d8cfc0', 0, 0, -0.134)
  if (index % 3 === 1) {
    const x = span / 2 + 0.266
    k.cyl(x, 0.883, -0.182, 0.019, 0.019, 1.47, frame, 7)
    k.cyl(x, 1.653, -0.182, 0.134, 0.216, 0.282, '#f4ddb1', 10)
    k.cyl(x, 0.181, -0.182, 0.135, 0.135, 0.045, frame, 10)
  }
}

// Unit 7 has a straight lower awning and a panelled parapet, just before
// the turn into the two taller, curved shop fronts.
function showroom(k: Kit, { w, h }: Elevation, base: number, y: number) {
  showWall(k, w, h, base)
  const top = 5.83
  const pitch = (w - 3.68) / 12
  k.at(0, 0, 0.013, 0, () => cladding(k, w, 9.48, top))
  for (const s of [-1, 1]) {
    k.at(s * (w / 2 - 0.92), 0, 0, 0, () => cladding(k, 1.84, top - 0.04, base))
  }
  k.box(0, (top + 2.52) / 2, -0.02, 12 * pitch, top - 2.52, 0.101, 'glass:#445562')
  for (let i = 0; i <= 12; i++) {
    const x = (i - 6) * pitch
    const low = i === 6 ? 2.52 : base
    k.box(x, (top + low) / 2, 0.071, 0.089, top - low, 0.172, frame)
    if (i === 6) slidingDoors(k, 0, pitch * 2 - 0.083, y)
    if (i < 12 && i !== 5 && i !== 6) {
      display(k, x + pitch / 2, pitch, () => seating(k, pitch, i))
    }
  }
  // Set both rails behind the mullions and the sliding-door motor cover.
  for (const level of [2.525, 4.98]) k.box(0, level, 0.07, pitch * 12, 0.082, 0.102, frame)
  k.box(0, top + 0.044, 0.621, w + 0.113, 0.19, 1.5, frame)
  k.box(0, top - 0.052, 0.614, w - 0.076, 0.039, 1.371, '#ae6c42')
  k.box(0, top + 0.12, 1.359, w + 0.15, 0.127, 0.093, 'metal:#929fa2')
  k.box(0, 4.16, 0.196, 5.31, 3.104, 0.155, 'enamel:#1476a4')
  k.sign(0, 4.897, 0.292, 4.62, 1.205, 'Furniture', 'transparent', '#f3f5eb', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.91,
  })
  k.sign(0, 3.631, 0.295, 4.53, 1.622, 'Village', 'transparent', '#faf8eb', 0, {
    font: 'cursive',
    weight: 500,
    height: 0.948,
  })
}

export default {
  id: 'w42232570',
  name: 'Furniture Village Cambridge',
  aliases: ['Furniture Village'],
  view: [1969.202, -644.233, 1986.793, -626.808, 3.735],
  eaves,
  roofRise: rise,
  mass(k, site) {
    retailRoof(k, site, eaves, rise, [1989.5, -624.3], [2023.2, -603.4], [0, 1])
    walls(k, site, eaves, (face, base, i) => {
      if (i === 2) showroom(k, face, base, threshold(k, site, face, 0))
      else if (i === 0) deliveries(k, site, face, base, [-0.965], 2.254)
      else k.box(0, (base + eaves) / 2, -0.11, face.w + 0.014, eaves - base, 0.22, 'metal:#a9b2b6')
    })
    return true
  },
} satisfies BuildingDetail
