import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { glazedEntrance } from './shopDisplays'
import { deck } from '../regional/histonParts'
import { threshold, walls } from '../regional/placeParts'

// David Howard, 24 October 2021, https://www.geograph.org.uk/photo/7000149
// South elevation behind the pumps. The vans obscure the centre doors and
// some of the shelves. Use the OSM outline and the EA 4 m flat roof. The
// canopy and its columns belong to the separate histonFillingStation plan.
const steel = 'enamel:#363738',
  panel = 'enamel:#9d9a96',
  rim = 'metal:#797d7c',
  brick = 'brick:#a17962:#9c8d7a:0.62'

// The shelves are visible through the right-hand panes in Howard's view.
// Set the end units forward of the centre run, leaving a sightline to the
// rear wall. Contents and shelf depths are illustrative.
function windowBay(k: Kit, w: number, h: number, side: number) {
  const colours = ['#dbc99f', '#813837', '#806a44', '#436961', '#b49752', '#55546a']
  const pitch = w / 4
  k.box(0, h / 2, -1.51, w, h, 0.09, '#443c33')
  k.box(0, 0.12, -0.71, w, 0.27, 1.6, steel)
  k.box(0, h - 0.04, -0.71, w, 0.08, 1.6, steel)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.02), h / 2, -1.14, 0.04, h, 0.77, steel)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * pitch,
      end = i === 0 || i === 3,
      z = end ? -0.57 : -1.13,
      rows = end ? 3 : 4
    for (const s of [-1, 1]) k.box(x + s * (pitch / 2 - 0.027), 1, z - 0.17, 0.041, 1.57, 0.055, rim)
    for (let j = 0; j < rows; j++) {
      const y = 0.48 + 0.425 * j
      k.box(x, y, z, pitch - 0.01, 0.045, 0.43, rim)
      k.box(x, y, z + 0.221, pitch - 0.01, 0.048, 0.018, '#c8bfa5')
      if ((i + j + side) % 5 === 0) continue
      for (let n = -2; n <= 2; n++) {
        const u = x + n * 0.195,
          tall = 0.21 + 0.044 * ((n + 2 + i + j) % 4),
          tint = colours[(i + j * 2 + side + (n > 0 ? 2 : 0)) % colours.length]
        if (j === 1 && i % 2 === 0) {
          k.cyl(u, y + 0.134, z + 0.07, 0.07, 0.07, 0.225, tint, 6)
          k.cyl(u, y + 0.265, z + 0.07, 0.034, 0.067, 0.044, rim, 6)
        } else k.box(u, y + 0.022 + tall / 2, z + 0.05, 0.163, tall, 0.221, tint)
      }
    }
  }
  k.box(0, h - 0.096, -0.93, w - 0.36, 0.032, 0.085, 'light:#e2d6b7')
  k.box(0, (h + 0.23) / 2, 0, w, h - 0.23, 0.009, 'plateGlass:#82969e')
  for (let j = -2; j <= 2; j++) k.box(j * pitch, h / 2, 0.018, 0.059, h, 0.124, steel)
  for (const y of [0.25, h - 0.38]) k.box(0, y, 0.036, w, 0.062, 0.089, steel)
}

const model: BuildingDetail = {
  id: 'w122106970',
  name: 'Histon Road filling station',
  tenantUnverified: true,
  view: [-423.95, -1711.73, -420.78, -1726.55, 1.86],
  eaves: 4,
  roofRise: 0,
  wall: panel,
  roof: 'metal:#767779',
  mass(k, site) {
    deck(k, site.points, 3.97, 'metal:#767779')
    walls(k, site, 4, (face, base, edge) => {
      const { w } = face
      k.box(0, 3.954, 0, w + 0.056, 0.092, 0.164, rim)
      if (edge !== 3) {
        k.box(0, (3.94 + base) / 2, -0.09, w, 3.94 - base, 0.18, brick)
        k.box(0, 0.1, 0.011, w, 0.49, 0.042, steel)
        if (edge === 0) {
          // Four broad silver panels turn from the corner past the pylon.
          k.box(0, 2.07, 0.018, w, 3.68, 0.05, steel)
          for (let j = 0; j < 4; j++)
            for (const y of [1.15, 2.99])
              k.box((j - 1.5) * (w / 4), y, 0.051, w / 4 - 0.014, 1.822, 0.025, panel)
        }
        return
      }
      const ground = threshold(k, site, face, 0),
        top = 2.61,
        door = 2.13,
        span = w - 1.86,
        bay = (span - door) / 2
      k.box(0, (ground + base) / 2, -0.4, w, ground - base, 0.97, steel)
      k.box(0, 3.26, -0.39, w, 1.31, 0.89, panel)
      k.box(0, 2.97, 0.081, span + 0.28, 0.736, 0.222, steel)
      k.box(0, 2.6, 0.11, span + 0.32, 0.046, 0.23, '#1e2021')
      for (const s of [-1, 1]) {
        k.box(s * (w / 2 - 0.465), (top + base) / 2, -0.41, 0.93, top - base, 0.97, panel)
        for (const y of [0.26, 1.85, 3.34]) k.box(s * (w / 2 - 0.465), y, 0.078, 0.93, 0.018, 0.01, rim)
        k.box(s * (door / 2 + 0.034), (ground + top) / 2, -0.4, 0.073, top - ground, 0.98, steel)
        k.at((s * (door + bay)) / 2, ground, 0, 0, () => windowBay(k, bay, top - ground, s + 1))
      }
      k.at(0, ground, -0.19, 0, () => glazedEntrance(k, door, top - ground, steel, true))
    })
    return true
  },
}
export default model
