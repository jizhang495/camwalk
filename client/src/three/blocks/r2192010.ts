import type { Kit } from '../kit'
import { band, envelope, graphite, lobby, louvres } from '../regional/babbageParts'
import type { P3 } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// The 2017 Aurora addition is on the projecting High Cross elevation.
// https://adp-architecture.com/projects/the-aurora-centre-a-new-home-for-the-british-antarctic-survey/
// https://www.bas.ac.uk/news/science-minister-opens-new-aurora-innovation-centre/
const ice = ['glass:#aacad2', 'glass:#719aaa', 'glass:#d7e6e2', 'glass:#89adbd', 'glass:#c6dadc']
function crystal(k: Kit, w: number) {
  const r = 0.633
  panel(k, 0, 5.49, 0.044, w, 4.71, graphite)
  for (let column = 0; column * 1.5 * r + 2 * r < w; column++) {
    const u = -w / 2 + 0.7 + column * 1.5 * r
    for (let row = 0; row < 4; row++) {
      const v = 3.726 + (row + (column % 2) * 0.5) * r * Math.sqrt(3)
      const pane = ice[(column * 2 + row * 3) % ice.length]
      const point = (n: number): P3 => [
        u + (r - 0.012) * Math.cos((n * Math.PI) / 3),
        v + (r - 0.012) * Math.sin((n * Math.PI) / 3),
        0.079,
      ]
      for (let n = 1; n <= 4; n++) k.tri(point(0), point(n), point(n + 1), pane)
    }
  }
}
const eaves = 7.91
const detail: BuildingDetail = {
  id: 'r2192010',
  name: 'British Antarctic Survey',
  aliases: ['Aurora Innovation Centre'],
  view: [-2493, -963, -2503, -952, 4.9],
  eaves,
  roofRise: 0,
  mass(k, site) {
    envelope(k, site, eaves, 'brick:#b58063', (face, i, court) => {
      const { w } = face
      if (!court && i >= 29 && i <= 32) {
        crystal(k, w)
        band(k, 0, 1.61, w - 0.14, 2.84, Math.round(w / 1.36))
        if (i === 31) lobby(k, site, face, 0)
      } else if (w > 4) {
        const n = Math.max(1, Math.round(w / 4.4))
        for (let j = 0; j < n; j++) {
          const x = w * ((j + 0.5) / n - 0.5)
          const service = !court && [5, 43, 46, 56, 66].includes(i)
          if (service && j % 3 === 1) louvres(k, x, 2.03, w / n - 0.64, 2.21, 9)
          else if (!service || j % 2 === 0) band(k, x, 1.89, w / n - 1.08, 1.85, 2)
          band(k, x, 5.54, w / n - 0.96, 2.11, 3)
        }
        k.box(0, 3.81, 0.04, w, 0.17, 0.234, 'stone:#d9c9b4')
        if (!court && [9, 13, 17, 21, 37, 58].includes(i)) {
          // Plant on the four fingers and the two long wings, clear of the court.
          k.box(0, 8.81, -5, w * 0.75, 1.87, 6.03, 'metal:#a4aaa8')
          k.box(0, 9.79, -5, w * 0.75 + 0.18, 0.12, 6.18, graphite)
        }
      }
    })
    return true
  },
}
export default detail
