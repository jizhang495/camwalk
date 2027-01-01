import { band, envelope, graphite, louvres } from '../regional/babbageParts'
import { auroraWall, auroraFront } from './auroraFront'
import type { BuildingDetail } from './types'

// Retain the original four fingers and the service ranges around the court.
const eaves = 7.91
const detail: BuildingDetail = {
  id: 'r2192010',
  name: 'British Antarctic Survey',
  aliases: ['Aurora Innovation Centre'],
  view: [-2493, -963, -2503, -952, 4.9],
  eaves,
  roofRise: 0,
  mass(k, site) {
    envelope(
      k,
      site,
      eaves,
      'brick:#b58063',
      (face, i, court) => {
        const { w } = face
        if (w > 4) {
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
      },
      undefined,
      (face, i, base) => auroraWall(k, site, face, i, base)
    )
    auroraFront(k, site)
    return true
  },
}
export default detail
