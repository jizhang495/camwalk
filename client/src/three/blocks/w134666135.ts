import type { Vec2 } from '../../geo'
import type { BuildingDetail } from './types'
import { face, light, masonry, opening, slope, strip, type Light } from '../regional/barnabasChurch'
import { archedDoor, sash } from '../regional/devonshireParts'
import { sheet, type P3 } from '../regional/placeParts'

// The former Railway Mission Hall at 4 Devonshire Road. The February 2006
// report describes the full-depth single hall, gable to the pavement, doors
// on the north side and windows on both flanks. The trust took over in 2008.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20060208/Agenda/Item%208.4%20-%20051228FUL%204%20Devonshire%20Road.pdf
// https://cambridgeislamiccentre.org/about-us/
// The report predates changes of use. Retain the steep pitch and take the
// present ridge estimate from the EA composite. Individual lights, brick
// tints, guttering and the roof over the wider rear rooms are estimates.
const brick = 'stock:#caba96'
const dress = 'brick:#994f3a'
const slate = 'slate:#696e76'
const metal = 'metal:#373b3e'
const eaves = 5.1
const ridge = 9.4

const model: BuildingDetail = {
  id: 'w134666135',
  name: 'Masjid Al Ikhlas & Cambridge Islamic Centre',
  aliases: ['Masjid Al-Ikhlas', 'Railway Mission Hall', '4 Devonshire Road'],
  view: [1481.2, 588.9, 1473, 586.6, 4.25],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const at = ([x, z]: Vec2, y: number): P3 => [x, y, z]
    const front: P3 = [1473, ridge, 586.6]
    const back: P3 = [1455.8, ridge, 581.5]
    // Main hall. The door sits in the lane on the right when facing the gable.
    for (const i of [1, 3]) {
      const a = p[i],
        b = p[i + 1]
      face(k, a, b, (w) => {
        const lights: Light[] = []
        for (let j = 0; j < 5; j++) {
          const x = ((j + 0.5) * w) / 5
          if (i === 3 && j === 0) {
            archedDoor(k, x, 0.08, '#334542', {
              w: 1.52,
              h: 2.18,
              rise: 0.5,
              head: dress,
              light: 'glass:#4e5a5c',
              step: 0.2,
            })
          } else lights.push({ x, sill: 1.38, spring: 3.26, w: 1.08, splay: 0.1, n: 3 })
        }
        masonry(
          k,
          [
            [0, -1],
            [w, -1],
            [w, eaves],
            [0, eaves],
          ],
          lights.map(opening),
          brick
        )
        for (const o of lights) light(k, o)
        k.box(w / 2, eaves - 0.18, 0.028, w, 0.16, 0.074, dress)
        k.box(w / 2, eaves, 0.055, w, 0.12, 0.16, metal)
        for (const x of [0.2, w - 0.2]) k.cyl(x, eaves / 2, 0.08, 0.052, 0.052, eaves, metal, 6)
      })
      slope(k, [at(a, eaves), at(b, eaves), i === 1 ? front : back, i === 1 ? back : front], slate)
    }
    k.rod(...front, ...back, 0.08, dress, 6)
    face(k, p[2], p[3], (w) => {
      const mid = w / 2
      const lights: Light[] = [-1, 0, 1].map((s) => ({
        x: mid + 2.1 * s,
        sill: 1.68,
        spring: s ? 4.1 : 5.45,
        w: 1.28,
        splay: 0.15,
      }))
      masonry(
        k,
        [
          [0, -1],
          [w, -1],
          [w, eaves],
          [mid, ridge],
          [0, eaves],
        ],
        lights.map(opening),
        brick
      )
      for (const o of lights) light(k, o)
      strip(
        k,
        [
          [0, eaves],
          [mid, ridge],
          [w, eaves],
        ],
        0.15,
        -0.07,
        0.2,
        dress
      )
      strip(
        k,
        [
          [0.29, eaves - 0.22],
          [mid, ridge - 0.5],
          [w - 0.29, eaves - 0.22],
        ],
        0.055,
        0,
        0.08,
        dress
      )
      for (const x of [0.3, w - 0.3]) {
        k.box(x, eaves / 2, 0.06, 0.46, eaves + 0.48, 0.18, brick)
        for (const y of [0.5, 1.56, 4.8, 5.29]) k.box(x, y, 0.085, 0.54, 0.16, 0.22, dress)
      }
      for (const y of [0.42, 1.47]) k.box(mid, y, 0.034, w - 0.9, 0.12, 0.086, dress)
    })
    // The rear range projects beyond both sides of the hall.
    face(k, p[4], p[1], (w) =>
      masonry(
        k,
        [
          [0, 4.25],
          [w, 4.25],
          [w, eaves],
          [w / 2, ridge],
          [0, eaves],
        ],
        [],
        brick
      )
    )
    const rear = [p[4], p[5], p[6], p[7], p[0], p[1]]
    for (let i = 0; i < rear.length - 1; i++)
      face(k, rear[i], rear[i + 1], (w) => {
        masonry(
          k,
          [
            [0, -1],
            [w, -1],
            [w, 4.3],
            [0, 4.3],
          ],
          [],
          brick
        )
        if (i === 2) for (const f of [0.16, 0.38, 0.62, 0.84]) sash(k, w * f, 1.12, 1.2, 1.98, dress)
        if (i === 1 || i === 3) sash(k, w / 2, 1.28, 1.03, 1.72, dress)
        k.box(w / 2, 4.28, 0.02, w, 0.09, 0.11, metal)
      })
    sheet(
      k,
      [p[5], p[6], p[7], p[0]].map((q) => at(q, 4.3)),
      'matte:#777673'
    )
    return true
  },
}
export default model
