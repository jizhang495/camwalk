import type { Vec2 } from '../../../geo'
import { terrain } from '../../kit'
import { yawOf } from '../../streetPlan'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { board } from '../gwydirParts'
import { along, pave, shrub } from '../placeParts'
import { kerbOf } from '../sturtonKerb'
import { bed, beside, fence, from, kerbs, machine, planter, plate, pole, posts, rails, tables } from './plans/norfolkStreetWest'

// The street end beside 5-7 Norfolk Street. The planter of old sleepers, the tables, the posts with
// their red and white bands and the double yellow lines are in
// https://www.geograph.org.uk/photo/3983832 (11 March 2014) and
// https://www.geograph.org.uk/photo/3998270 (20 April 2014). The planter still stood in January 2026:
// https://capturingcambridge.org/petersfield/norfolk-street/1-7-norfolk-street/. The places of the
// posts and of the cycle sign are measured in the first photograph. The rails, the
// ticket machine, the name plate and the tree at Caroline Place are in the photograph of 11 September 2020 on
// https://capturingcambridge.org/petersfield/norfolk-street/13-norfolk-street/. The extent of the bed
// to the west and south is an estimate, and so are the kerbs.
const sides = new Map(
  (Object.keys(kerbs) as (keyof typeof kerbs)[]).map((id) => [
    id as string,
    { [-1]: kerbOf(kerbs[id][-1], [], []), 1: kerbOf(kerbs[id][1], [], []) },
  ])
)
const oak = ['matte:#6f6250', 'matte:#65594a', 'matte:#776a57', 'matte:#5d5346'],
  steel = 'metal:#8c8f90',
  black = '#222326'

export default {
  ribbon(k, f, index, section) {
    const edges = sides.get(f.id)!
    kerbside(k, f, index, section, -1, edges[-1])
    kerbside(k, f, index, section, 1, edges[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    // Paving between the pavement and the café, the bed and the wall of the back yard.
    pave(k, [from(0, -0.9), from(0, 10.2), from(3.5, 10.2), from(3.5, 1), from(12.4, 1), from(12.4, -0.9)], -0.012, 'herringbone:#c9bdb0')
    pave(k, [beside(-0.3, 0), beside(13.3, 0), beside(13.3, 3.6), beside(-0.3, 3.6)], -0.014, 'herringbone:#c4b7a8')
    // Smooth tarmac where the cycle route leaves the street. It lies below the mapped ways.
    pave(k, [[1153.5, -122.2], [1140.3, -132.4], [1138, -127.4], [1137.2, -124.6], [1146.4, -120.8]], -0.029, 'asphalt:#c4bab0')
    // Yard behind the shops up to the lane, an estimate.
    pave(
      k,
      [[1155, -98.2], [1156.2, -102.2], [1160.4, -100.7], [1164.1, -99.4], [1167.9, -98], [1166.9, -95.4], [1174.6, -92.7], [1175.6, -88.6], [1155, -95.5]],
      -0.029,
      'asphalt:#a39c93'
    )
    // The wedge between the two roads at the end of the pavement.
    pave(k, [from(1.6, -0.9), from(6, -0.9), from(6, -3.2), from(1.6, -3.2)], -0.043, 'asphalt:#c4bab0')
    yield
    const ring: Vec2[] = [...bed, bed[0]]
    let n = 0
    along(k, ring, 2.4, (size) => {
      for (let i = 0; i < 5; i++)
        k.box((n % 2 ? 0.04 : -0.04) * (i % 2), 0.02 + i * 0.2, 0.1, size + 0.06, 0.19, 0.2 - (i % 2) * 0.015, oak[(n * 3 + i) % 4])
      n++
    })
    // Soil and planting. Its crown hangs over the front boards.
    terrain(k, () => k.convexGround(bed, planter - 0.12, 'soil:#5b4a3a'))
    yield
    const greens = ['#58743f', '#6b8449', '#7d8f52', '#4d6b3c']
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 7; j++) {
        const [x, z] = from(4 + i * 1 + (j % 2) * 0.35, 1.5 + j * 1.05 + (i % 2) * 0.3)
        // Low flowers along the street, taller shrubs behind them.
        const size = 0.62 + ((i * 5 + j * 3) % 4) * 0.14 + j * 0.11
        k.at(0, planter - 0.2, 0, 0, () => shrub(k, x, z, size, greens[(i + j * 3) % 4]))
        yield
      }
    along(k, fence, 1.6, (size) => {
      for (let i = 0; i < 8; i++) k.box(-size / 2 + ((i + 0.5) * size) / 8, 0.95, 0, size / 8 - 0.015, 1.9, 0.03, i % 3 ? '#54493e' : '#5f5347')
      for (const y of [0.35, 1.6]) k.box(0, y, -0.03, size, 0.08, 0.04, '#4b4138')
      for (let i = 0; i < 5; i++) k.ball(-size / 2 + (i + 0.4) * 0.34, 1.55 + (i % 2) * 0.22, 0.03, 0.26, 0.3, 0.12, 'foliage:#4e6a3a')
    })
    // Two tables with chairs under the awning.
    for (const [[x, z], turn] of tables) {
      terrain(k, () =>
        k.at(x, 0, z, turn, () => {
          k.cyl(0, 0.72, 0, 0.36, 0.36, 0.03, '#a9794a', 16)
          k.cyl(0, 0.36, 0, 0.03, 0.03, 0.7, steel, 6)
          k.cyl(0, 0.02, 0, 0.22, 0.24, 0.03, steel, 10)
          for (const s of [-1, 1]) {
            k.box(s * 0.62, 0.45, 0, 0.4, 0.03, 0.4, '#7c3b33')
            k.box(s * 0.82, 0.68, 0, 0.03, 0.34, 0.38, '#7c3b33')
            for (const [u, v] of [
              [-0.17, -0.17],
              [0.17, -0.17],
              [-0.17, 0.17],
              [0.17, 0.17],
            ])
              k.box(s * 0.62 + u, 0.22, v, 0.022, 0.45, 0.022, steel)
          }
        })
      )
    }
    yield
    for (const [i, [x, z]] of posts.entries())
      terrain(k, () =>
        k.at(x, 0, z, yawOf(from(0, 0), from(1, 0)), () => {
          k.box(0, 0.5, 0, 0.15, 1.02, 0.15, oak[i % 4])
          k.box(0, 1.02, 0, 0.13, 0.03, 0.13, '#554a3d')
          k.box(0, 0.86, 0, 0.156, 0.16, 0.156, '#c9c8c2')
          if (!i) k.box(0, 0.86, 0, 0.158, 0.09, 0.158, '#a2342f')
        })
      )
    // Blue sign at the end of the cycle route, turned to the people who leave it.
    terrain(k, () =>
      k.at(pole[0], 0, pole[1], yawOf(from(0, 0), from(0, 1)) + Math.PI, () => {
        k.cyl(0, 1.5, 0, 0.038, 0.038, 3, '#8f9496', 8)
        k.box(0, 2.62, 0.05, 0.48, 0.66, 0.015, '#8d9296')
        board(k, 0, 2.62, 0.0595, 0.47, 0.65, (c, w, h) => {
          c.fillStyle = '#1f5fae'
          c.fillRect(0, 0, w, h)
          c.fillStyle = c.strokeStyle = '#f1f3f4'
          c.lineWidth = w * 0.014
          c.strokeRect(w * 0.03, w * 0.03, w * 0.94, h - w * 0.06)
          c.font = `600 ${Math.round(h * 0.15)}px Arial,sans-serif`
          c.fillText('END OF', w / 2, h * 0.15, w * 0.8)
          c.fillText('ROUTE', w / 2, h * 0.88, w * 0.8)
          // Bicycle.
          c.lineWidth = w * 0.035
          const [l, r, y, R] = [w * 0.29, w * 0.71, h * 0.58, w * 0.155]
          for (const x of [l, r]) {
            c.beginPath()
            c.arc(x, y, R, 0, 7)
            c.stroke()
          }
          c.beginPath()
          const top = y - R * 1.35
          c.moveTo(l, y)
          c.lineTo(w * 0.41, top)
          c.lineTo(w * 0.62, top)
          c.lineTo(w * 0.48, y)
          c.lineTo(l, y)
          c.moveTo(w * 0.38, top - R * 0.4)
          c.lineTo(w * 0.48, y)
          c.moveTo(r, y)
          c.lineTo(w * 0.6, top - R * 0.6)
          c.lineTo(w * 0.7, top - R * 0.6)
          c.stroke()
        })
      })
    )
    for (const line of rails)
      along(k, line, 4, (size) => {
        const h = size / 2
        for (const s of [-1, 1]) {
          k.cyl(s * h, 0.45, 0, 0.026, 0.026, 0.94, steel, 7)
          k.rod(s * h, 0.92, 0, s * (h - 0.12), 1.02, 0, 0.026, steel, 7)
        }
        k.rod(0.12 - h, 1.02, 0, h - 0.12, 1.02, 0, 0.026, steel, 7)
        k.rod(-h, 0.5, 0, h, 0.5, 0, 0.022, steel, 7)
      })
    // Ticket machine, and the plate of Caroline Place on two short legs.
    terrain(k, () => {
      k.at(machine[0], 0, machine[1], yawOf(beside(0, 0), beside(-1, 0)) + Math.PI / 2, () => {
        k.box(0, 0.85, 0, 0.38, 1.72, 0.32, black)
        k.box(0, 1.74, 0.02, 0.42, 0.08, 0.38, '#17181a')
        k.box(0.05, 1.3, 0.165, 0.22, 0.52, 0.02, '#a9adae')
        k.box(0.05, 1.42, 0.178, 0.12, 0.16, 0.01, '#27323a')
        k.box(-0.13, 1.5, 0.17, 0.1, 0.14, 0.012, '#2f5da8')
      })
    })
    along(k, plate, 2, (size) => {
      for (const s of [-1, 1]) k.box(s * 0.36, 0.3, -0.02, 0.05, 0.75, 0.04, black)
      k.box(0, 0.68, 0.01, size, 0.17, 0.03, '#e8e7e1')
      k.box(0, 0.68, 0.005, size + 0.03, 0.2, 0.026, black)
      k.sign(0, 0.68, 0.028, size - 0.04, 0.14, 'CAROLINE PLACE', '#e8e7e1', '#1b1c1e', 0, { height: 0.62 })
    })
  },
} satisfies Place
